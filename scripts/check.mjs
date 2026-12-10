#!/usr/bin/env node
/**
 * Zero-dependency smoke check for Tèo Đi Học Trễ (TrollKit v2).
 * - Syntax checks all .js/.mjs files via `node --check`
 * - Verifies package.json version matches v2/main.js menu.version
 * - Verifies ALL_LEVELS entries exist and have unique level IDs
 * - Verifies static `new URL('./...', import.meta.url)` asset/CSS references exist on disk
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const TARGET_DIRS = ['engine', 'v2', 'electron', 'scripts'];

function collectJsFiles(dir) {
  const out = [];
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name.startsWith('.')) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectJsFiles(full));
    } else if (entry.isFile() && (entry.name.endsWith('.js') || entry.name.endsWith('.mjs'))) {
      out.push(full);
    }
  }
  return out;
}

function stripJsComments(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/^\s*\/\/.*$/gm, '')
    .replace(/,\s*\/\/.*$/gm, ',');
}

function rel(p) {
  return path.relative(ROOT_DIR, p).replace(/\\/g, '/');
}

const errors = [];

// 1. Syntax check every JS/MJS file
const jsFiles = TARGET_DIRS.flatMap(d => collectJsFiles(path.join(ROOT_DIR, d))).sort();
for (const file of jsFiles) {
  try {
    execFileSync(process.execPath, ['--check', file], { stdio: 'pipe' });
  } catch (err) {
    const stderr = err.stderr?.toString().trim() || err.message;
    errors.push(`[syntax] ${rel(file)}: ${stderr}`);
  }
}

// 2. Verify package.json version matches v2/main.js menu.version
const pkg = JSON.parse(fs.readFileSync(path.join(ROOT_DIR, 'package.json'), 'utf8'));
const mainJsPath = path.join(ROOT_DIR, 'v2/main.js');
const mainJs = fs.readFileSync(mainJsPath, 'utf8');

const menuBlockMatch = mainJs.match(/menu\s*:\s*\{[\s\S]*?version\s*:\s*['"]([^'"]+)['"]/);
if (!menuBlockMatch) {
  errors.push('[version] Could not find menu.version in v2/main.js');
} else {
  const rawMainVersion = menuBlockMatch[1];
  const normalizedMainVersion = rawMainVersion.replace(/^[Pv]/, '');
  if (normalizedMainVersion !== pkg.version) {
    errors.push(
      `[version] Version mismatch: package.json="${pkg.version}" vs v2/main.js menu.version="${rawMainVersion}"`
    );
  }
}

// 3. Verify ALL_LEVELS entries & unique level IDs
const importMap = new Map();
const importRe = /^\s*import\s*\{([^}]+)\}\s*from\s*['"]([^'"]+)['"]\s*;/gm;
for (const match of mainJs.matchAll(importRe)) {
  const specifiers = match[1].split(',').map(s => s.trim()).filter(Boolean);
  const specPath = match[2];
  for (const spec of specifiers) {
    const [imported, local] = spec.split(/\s+as\s+/).map(s => s.trim());
    importMap.set(local || imported, path.resolve(path.dirname(mainJsPath), specPath));
  }
}

const allLevelsMatch = mainJs.match(/const\s+ALL_LEVELS\s*=\s*\[([\s\S]*?)\]\s*;/);
let checkedLevelCount = 0;
if (!allLevelsMatch) {
  errors.push('[levels] Could not find `const ALL_LEVELS = [...]` in v2/main.js');
} else {
  const cleanedBody = stripJsComments(allLevelsMatch[1]);
  const levelVars = cleanedBody
    .split(',')
    .map(s => s.trim())
    .filter(Boolean);

  if (levelVars.length === 0) {
    errors.push('[levels] ALL_LEVELS is empty');
  }

  const seenVars = new Set();
  const seenIds = new Map();

  for (const varName of levelVars) {
    if (seenVars.has(varName)) {
      errors.push(`[levels] Duplicate variable "${varName}" in ALL_LEVELS`);
      continue;
    }
    seenVars.add(varName);

    const levelFile = importMap.get(varName);
    if (!levelFile || !fs.existsSync(levelFile)) {
      errors.push(`[levels] Missing source file for level "${varName}" (${levelFile || 'no import'})`);
      continue;
    }

    const levelSrc = fs.readFileSync(levelFile, 'utf8');
    const idMatch = levelSrc.match(/\bid\s*:\s*['"]([^'"]+)['"]/);
    if (!idMatch) {
      errors.push(`[levels] Missing level \`id\` in ${rel(levelFile)}`);
      continue;
    }

    const levelId = idMatch[1];
    if (seenIds.has(levelId)) {
      errors.push(
        `[levels] Duplicate level id "${levelId}" in ${rel(levelFile)} (already used in ${rel(seenIds.get(levelId))})`
      );
    } else {
      seenIds.set(levelId, levelFile);
    }
    checkedLevelCount += 1;
  }
}

// 4. Verify static `new URL('...', import.meta.url)` targets exist on disk
let checkedUrlCount = 0;
const staticUrlRe = /new\s+URL\(\s*['"]([^'"]+)['"]\s*,\s*import\.meta\.url\s*\)/g;
const assetScanFiles = jsFiles.filter(f => !rel(f).startsWith('scripts/'));
for (const file of assetScanFiles) {
  const src = stripJsComments(fs.readFileSync(file, 'utf8'));
  for (const match of src.matchAll(staticUrlRe)) {
    const targetRel = match[1];
    if (/^[a-z]+:\/\//i.test(targetRel) || targetRel.startsWith('data:')) continue;
    const resolved = path.resolve(path.dirname(file), targetRel);
    checkedUrlCount += 1;
    if (!fs.existsSync(resolved)) {
      errors.push(`[asset] Broken URL "${targetRel}" in ${rel(file)} -> ${rel(resolved)} not found`);
    }
  }
}

if (errors.length > 0) {
  console.error(`\n❌ Smoke check failed with ${errors.length} error(s):\n`);
  for (const err of errors) {
    console.error(`  - ${err}`);
  }
  process.exit(1);
}

console.log(
  `✅ Smoke check passed: ${jsFiles.length} JS files, version ${pkg.version}, ${checkedLevelCount} active levels, ${checkedUrlCount} asset URLs.`
);
