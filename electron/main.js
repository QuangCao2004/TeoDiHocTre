const { app, BrowserWindow, ipcMain, protocol, net } = require('electron');
const fs = require('node:fs');
const fsp = require('node:fs/promises');
const path = require('node:path');
const { pathToFileURL } = require('node:url');

const APP_ROOT = path.resolve(__dirname, '..');

protocol.registerSchemesAsPrivileged([
  {
    scheme: 'app',
    privileges: {
      standard: true,
      secure: true,
      supportFetchAPI: true,
      corsEnabled: true
    }
  }
]);

function getSavePath() {
  return path.join(app.getPath('userData'), 'save.json');
}

function readSaveSync() {
  try {
    const raw = fs.readFileSync(getSavePath(), 'utf8');
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

let writeQueue = Promise.resolve();

function queueSaveWrite(data) {
  const safeData = data && typeof data === 'object' && !Array.isArray(data) ? data : {};
  writeQueue = writeQueue
    .then(async () => {
      const savePath = getSavePath();
      const tmpPath = `${savePath}.tmp`;
      await fsp.mkdir(path.dirname(savePath), { recursive: true });
      await fsp.writeFile(tmpPath, JSON.stringify(safeData, null, 2), 'utf8');
      await fsp.rename(tmpPath, savePath);
    })
    .catch((err) => {
      console.error('[TrollKit] Failed to write save.json:', err);
    });
  return writeQueue;
}

function registerAppProtocol() {
  protocol.handle('app', (request) => {
    const url = new URL(request.url);
    let relPath = decodeURIComponent(url.pathname);
    if (!relPath || relPath === '/') relPath = '/index.html';
    const targetPath = path.resolve(APP_ROOT, `.${relPath}`);
    if (targetPath !== APP_ROOT && !targetPath.startsWith(`${APP_ROOT}${path.sep}`)) {
      return new Response('Forbidden', { status: 403 });
    }
    return net.fetch(pathToFileURL(targetPath).toString());
  });
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 760,
    minWidth: 960,
    minHeight: 570,
    useContentSize: true,
    autoHideMenuBar: true,
    backgroundColor: '#0f172a',
    title: "Tèo Đi Học Trễ — TrollKit v2",
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true
    }
  });

  win.setMenuBarVisibility(false);
  win.loadURL('app://game/index.html');
}

app.whenReady().then(() => {
  registerAppProtocol();

  ipcMain.on('save:read-sync', (event) => {
    event.returnValue = readSaveSync();
  });

  ipcMain.handle('save:write', (_event, data) => queueSaveWrite(data));

  createWindow();

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow();
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') {
    app.quit();
  }
});
