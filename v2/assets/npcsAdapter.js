import * as maleStudent from './npcs/male-student.js';
import * as femaleStudent from './npcs/female-student.js';
import * as historyGeo from './npcs/history-geo-teacher.js';
import * as peTeacher from './npcs/pe-teacher.js';
import * as civicTeacher from './npcs/civic-teacher.js';
import * as police from './npcs/police.js';
import * as firefighter from './npcs/firefighter.js';
import * as canteenAunt from './npcs/canteen-aunt.js';
import * as streetVendor from './npcs/street-vendor.js';
import * as mrJohn from './npcs/mr-john.js';
import * as scienceTeacher from './npcs/science-teacher.js';
import * as cnVlogger from './npcs/cn-vlogger.js';
import * as repairman from './npcs/repairman.js';
import * as aiChatjpt from './npcs/ai-chatjpt.js';
import * as aiGeminy from './npcs/ai-geminy.js';
import * as aiClaudy from './npcs/ai-claudy.js';
import * as aiGrokx from './npcs/ai-grokx.js';

const ALL_NPCS = [
  maleStudent,
  femaleStudent,
  historyGeo,
  peTeacher,
  civicTeacher,
  police,
  firefighter,
  canteenAunt,
  streetVendor,
  mrJohn,
  scienceTeacher,
  cnVlogger,
  repairman,
  aiChatjpt,
  aiGeminy,
  aiClaudy,
  aiGrokx
];

/**
 * Registers all 11 polished school NPC blueprints directly onto TrollKit as first-class Actors.
 */
export function registerSchoolNPCs(engine) {
  ALL_NPCS.forEach(({ id, template }) => {
    engine.registerActor(id, {
      defaultPos: { left: '50%', bottom: '13%' },
      defaultSize: {
        width: 'clamp(96px, 9.6vw, 136px)',
        height: 'clamp(138px, 13.8vw, 194px)'
      },
      defaultZ: 10,
      defaultMood: 'normal',
      autoHideInitialSpeech: true,
      svg: template.svg,
      moods: template.moods || {
        normal: { text: template.defaultText || '' }
      }
    });
  });

  return ALL_NPCS.map(n => n.id);
}
