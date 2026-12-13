import { GameEngine, storage } from '../engine/index.js';
import { schoolFrontScene, schoolBackScene } from './assets/schoolScene.js';
import { schoolStreetScene } from './assets/schoolStreetScene.js';
import { oppositeStreetScene } from './assets/oppositeStreetScene.js';
import { roadCrossingScene } from './assets/roadCrossingScene.js';
import { roadTrafficJamScene } from './assets/roadTrafficJamScene.js';
import { teoBedroomScene } from './assets/teoBedroomScene.js';
import { sewerFrontScene } from './assets/sewerFrontScene.js';
import { sewerBackScene } from './assets/sewerBackScene.js';
import { sewerCrossingScene } from './assets/sewerCrossingScene.js';
import { cyberVoidScene } from './assets/cyberVoidScene.js';
import { registerCoreActors } from './assets/actors/index.js';
import { registerSchoolNPCs } from './assets/npcsAdapter.js';
import { ACHIEVEMENTS } from './assets/achievements.js';
import { AFTER_CREDITS } from './assets/afterCredit.js';

import { level0 } from './levels/level0/level0.js';
import { level1 } from './levels/level1/level1.js';
import { level2 } from './levels/level2/level2.js';
import { level3 } from './levels/level3/level3.js';
import { level4 } from './levels/level4/level4.js';
import { level5 } from './levels/level5/level5.js';
import { level6 } from './levels/level6/level6.js';
import { level7 } from './levels/level7/level7.js';
import { level8 } from './levels/level8/level8.js';
import { level9 } from './levels/level9/level9.js';
import { level10 } from './levels/level10/level10.js';
import { level11 } from './levels/level11/level11.js';
import { level12 } from './levels/level12/level12.js';
import { level13 } from './levels/level13/level13.js';
import { level14 } from './levels/level14/level14.js';
import { level15 } from './levels/level15/level15.js';
import { level16 } from './levels/level16/level16.js';
import { level17 } from './levels/level17/level17.js';
import { level18 } from './levels/level18/level18.js';
import { level19 } from './levels/level19/level19.js';
import { level20 } from './levels/level20/level20.js';
import { level21 } from './levels/level21/level21.js';
import { level22 } from './levels/level22/level22.js';
import { level23 } from './levels/level23/level23.js';
import { level24 } from './levels/level24/level24.js';
import { level25 } from './levels/level25/level25.js';
import { level26 } from './levels/level26/level26.js';
import { level27 } from './levels/level27/level27.js';
import { level28 } from './levels/level28/level28.js';
import { level29 } from './levels/level29/level29.js';
import { level30 } from './levels/level30/level30.js';
import { level31 } from './levels/level31/level31.js';
import { level32 } from './levels/level32/level32.js';
import { level33 } from './levels/level33/level33.js';
import { level34 } from './levels/level34/level34.js';
import { level35 } from './levels/level35/level35.js';
import { level36 } from './levels/level36/level36.js';
import { level37 } from './levels/level37/level37.js';
import { level38 } from './levels/level38/level38.js';
import { level39 } from './levels/level39/level39.js';
import { level40 } from './levels/level40/level40.js';
import { level41 } from './levels/level41/level41.js';
import { level42 } from './levels/level42/level42.js';
import { level43 } from './levels/level43/level43.js';
import { level44 } from './levels/level44/level44.js';
import { level45 } from './levels/level45/level45.js';
import { level46 } from './levels/level46/level46.js';
import { level47 } from './levels/level47/level47.js';
import { level48 } from './levels/level48/level48.js';
import { level49 } from './levels/level49/level49.js';
import { level50 } from './levels/level50/level50.js';
import { level51 } from './levels/level51/level51.js';
import { level52 } from './levels/level52/level52.js';
import { level53 } from './levels/level53/level53.js';
import { level54 } from './levels/level54/level54.js';
import { level55 } from './levels/level55/level55.js';
import { level56 } from './levels/level56/level56.js';
import { level57 } from './levels/level57/level57.js';
import { level58 } from './levels/level58/level58.js';
import { level59 } from './levels/level59/level59.js';
import { level60 } from './levels/level60/level60.js';
import { level61 } from './levels/level61/level61.js';
import { level62 } from './levels/level62/level62.js';
import { level63 } from './levels/level63/level63.js';
import { level64 } from './levels/level64/level64.js';
import { level65 } from './levels/level65/level65.js';
import { level66 } from './levels/level66/level66.js';
import { level67 } from './levels/level67/level67.js';
import { level68 } from './levels/level68/level68.js';
import { level69 } from './levels/level69/level69.js';
import { level70 } from './levels/level70/level70.js';
import { level71 } from './levels/level71/level71.js';
import { level72 } from './levels/level72/level72.js';
import { level73 } from './levels/level73/level73.js';
import { level74 } from './levels/level74/level74.js';
import { level77 } from './levels/level77/level77.js';
// TEMP PREVIEW: comment out after checking
// import { levelPlaceholderPreview } from './levels/placeholder/placeholderPreview.js';

const engine = new GameEngine({
  title: {
    vi: 'Tèo Đi Học Trễ (TrollKit v2)',
    en: "Tèo's Late for School (TrollKit v2)"
  },
  storageKey: 'trollkit_teo_completed',
  debug: false,
  hintInstant: false,
  antiTamper: {
    enabled: true,
    watchDom: false,
    actorId: 'author_fox',
    authorName: {
      vi: 'Cáo Tác Giả',
      en: 'Author Fox'
    }
  },
  menu: {
    enabled: true,
    version: 'P2.5.2',
    kicker: {
      vi: '🤡 GAME GIẢI ĐỐ TROLL',
      en: '🤡 TROLL PUZZLE GAME'
    },
    title: {
      vi: 'Tèo Đi Học Trễ',
      en: "Tèo's Late for School"
    },
    subtitle: {
      vi: '7h15 cổng đóng rồi! Giúp Tèo lách qua Thầy Hiệu Trưởng để vào lớp.',
      en: "It's 7:15 and the gate is shut! Help Tèo outsmart the Principal to sneak into class."
    },
    cast: ['teo', 'guard', 'principal'],
    changelog: [
      {
        version: 'P2.5.2',
        items: {
          vi: [
            'Ra mắt hệ thống 🏅 Thành Tựu (Achievements) với 6 danh hiệu ẩn & troll cực mạnh, đồng bộ qua file save.json',
            'Thêm màn hình 🎬 End Credits (After-Credit) 4 hồi có nút tua nhanh 3x — mở từ màn cuối hoặc mục 🏆 Credit',
            'Tinh gọn lại dữ liệu game và cải thiện trải nghiệm hoàn thành trò chơi'
          ],
          en: [
            'Added the 🏅 Achievements system with 6 unlockable & secret troll trophies, synced via save.json',
            'Added a 4-act 🎬 End Credits (After-Credit) roll with 3x fast-forward — accessible from the final level or 🏆 Credit',
            'Streamlined game data and polished the end-game experience'
          ]
        }
      },
      {
        version: 'P2.5.1',
        items: {
          vi: [
            'Thêm tính năng Xuất / Nhập file lưu (save.json) trong ⚙️ Cài đặt để mang tiến độ chơi qua lại giữa Web và bản PC',
            'Tối ưu hiệu năng, giảm dung lượng tải game và chuyển màn mượt hơn',
            'Sửa nhiều lỗi hiển thị giao diện và trau chuốt trải nghiệm ở các màn chơi'
          ],
          en: [
            'Added Save Export / Import (save.json) in ⚙️ Settings to transfer progress between Web and Desktop',
            'Optimized performance, reduced download size, and made level transitions smoother',
            'Fixed UI display issues and polished gameplay experience across levels'
          ]
        }
      },
      {
        version: 'P2.5.0',
        items: {
          vi: [
            'Mở rộng thêm 10 màn chơi mới (Màn 61–70): cống ngầm, Lõi Backend 0 & 1 và loạt màn meta mới',
            'Bổ sung 4 bối cảnh mới (Cống Trước/Sau, Vượt Cống, Lõi Backend)',
            'Cập nhật Cáo Tác Giả với nhiều pha xuất hiện trực tiếp trong màn chơi'
          ],
          en: [
            'Added 10 new levels (Levels 61–70): underground sewers, Backend Void (0 & 1), and new meta puzzles',
            'Added 4 new scenes (Sewer Front/Back, Sewer Crossing, Cyber Void)',
            'Expanded Author Fox with direct in-level meta appearances'
          ]
        }
      },
      {
        version: 'P2.4.0',
        items: {
          vi: ['Thêm mục Credit và Changelog vào menu chính', 'Bổ sung các màn chơi mới'],
          en: ['Added Credit and Changelog sections to the main menu', 'Added new levels']
        }
      }
    ],
    contact: {
      discord: 'wayne.0902',
      email: 'quangcao2004.dev@gmail.com'
    },
    characters: [
      {
        actorId: 'teo',
        name: 'Tèo',
        role: { vi: 'Học sinh', en: 'Student' },
        desc: {
          vi: 'Chuyên gia đi trễ lúc 7h15, đầu óc đầy mưu hèn kế bẩn để lách cổng trường.',
          en: 'Serial 7:15 latecomer with a head full of ridiculous schemes to sneak past the school gate.'
        }
      },
      {
        actorId: 'principal',
        name: { vi: 'Thầy Hiệu Trưởng', en: 'The Principal' },
        role: { vi: 'Hiệu trưởng', en: 'Principal' },
        desc: {
          vi: 'Cầm thước gỗ canh cổng chuẩn từng giây, rất dễ bị Tèo troll cho đau bụng hoặc lú.',
          en: 'Guards the gate with a wooden ruler down to the second—and easily falls for Tèo’s absurd traps.'
        }
      },
      {
        actorId: 'guard',
        name: { vi: 'Bác Bảo Vệ', en: 'Security Guard' },
        role: { vi: 'Bảo vệ', en: 'Security Guard' },
        desc: {
          vi: 'Ngồi chốt từ sáng tới chiều, không rõ lý do ở trường nhưng lúc nào cũng vô tri...',
          en: 'Sits in the booth from dawn till dusk—nobody knows what his actual job is, forever deadpan...'
        }
      },
      {
        actorId: 'author_fox',
        name: { vi: 'Cáo Tác Giả', en: 'Author Fox' },
        role: '???',
        desc: {
          vi: 'Tác giả kiêm trùm gác DevTools — bình thường chỉ xuất hiện khi bạn định hack, nhưng càng về sau càng hay đích thân nhảy ra tấu hài ở các màn phá tường thứ tư 🦊🤡',
          en: 'The creator & Anti-DevTools enforcer—normally only shows up if you tamper with the game, though in later levels he increasingly drops in himself for fourth-wall chaos 🦊🤡'
        }
      },
      {
        actorId: 'male_student',
        name: { vi: 'Nam Sinh', en: 'Male Student' },
        role: { vi: 'Học sinh', en: 'Student' },
        desc: {
          vi: 'Bạn cùng trường đi học đúng giờ, đôi khi bị vạ lây vì mấy trò của Tèo.',
          en: 'A punctual classmate who occasionally catches strays from Tèo’s shenanigans.'
        }
      },
      {
        actorId: 'female_student',
        name: { vi: 'Nữ Sinh', en: 'Female Student' },
        role: { vi: 'Học sinh', en: 'Student' },
        desc: {
          vi: 'Học sinh gương mẫu trước cổng trường, chứng kiến bao pha tấu hài.',
          en: 'A model student at the school gate who has witnessed far too many chaotic stunts.'
        }
      },
      {
        actorId: 'history_geo',
        name: { vi: 'Cô Sử - Địa', en: 'History & Geo Teacher' },
        role: { vi: 'Giáo viên', en: 'Teacher' },
        desc: {
          vi: 'Cầm bản đồ và sách giáo khoa đi ngang cổng trường.',
          en: 'Walks past the school gate carrying maps and heavy textbooks.'
        }
      },
      {
        actorId: 'pe_teacher',
        name: { vi: 'Thầy Thể Dục', en: 'P.E. Teacher' },
        role: { vi: 'Giáo viên', en: 'Teacher' },
        desc: {
          vi: 'Đeo còi, thể lực tràn đầy, sẵn sàng cho chạy 10 vòng sân.',
          en: 'Whistle ready, endless stamina, always eager to make you run 10 laps.'
        }
      },
      {
        actorId: 'civic_teacher',
        name: { vi: 'Cô GDCD', en: 'Civics Teacher' },
        role: { vi: 'Giáo viên', en: 'Teacher' },
        desc: {
          vi: 'Chuyên gia đạo đức và nội quy học đường.',
          en: 'Resident expert on school ethics and campus regulations.'
        }
      },
      {
        actorId: 'canteen_aunt',
        name: { vi: 'Cô Căn Tin', en: 'Canteen Auntie' },
        role: { vi: 'Nhân viên trường', en: 'School Staff' },
        desc: {
          vi: 'Người nắm giữ nguồn lương thực tối thượng của trường.',
          en: 'Keeper of the school’s supreme snack and lunch supply.'
        }
      },
      {
        actorId: 'street_vendor',
        name: { vi: 'Cô Xiên Bẩn', en: 'Street Skewer Auntie' },
        role: { vi: 'Bán hàng cổng trường', en: 'Gate Street Vendor' },
        desc: {
          vi: 'Chuyên bán xiên nướng và tương ớt địa ngục trước cổng trường.',
          en: 'Sells grilled skewers and hellfire chili sauce right outside the school gate.'
        }
      },
      {
        actorId: 'police',
        name: { vi: 'Chú Công An', en: 'Traffic Police' },
        role: { vi: 'Khách mời', en: 'Guest' },
        desc: {
          vi: 'Xuất hiện mỗi khi trật tự trước cổng trường có biến.',
          en: 'Shows up whenever chaos breaks out in front of the school gate.'
        }
      },
      {
        actorId: 'firefighter',
        name: { vi: 'Chú Cứu Hỏa', en: 'Firefighter' },
        role: { vi: 'Khách mời', en: 'Guest' },
        desc: {
          vi: 'Sẵn sàng ứng cứu mỗi khi có sự cố cháy nổ bất thường.',
          en: 'Ready to roll in whenever suspicious fires or explosions occur.'
        }
      },
      {
        actorId: 'mr_john',
        name: 'Mr. John',
        role: { vi: 'Giáo viên', en: 'Teacher' },
        desc: {
          vi: 'Thầy giáo người Anh thích học văn hóa tôn trọng cấp trên... nên rất dễ bị Tèo dụ 🤡',
          en: 'A British teacher eager to respect local hierarchy... making him an easy target for Tèo 🤡'
        }
      },
      {
        actorId: 'science_teacher',
        name: { vi: 'Thầy KHTN', en: 'Science Teacher' },
        role: { vi: 'Giáo viên', en: 'Teacher' },
        desc: {
          vi: 'Mặc blouse trắng, tay cầm ống nghiệm và nam châm — chuyên gia giải thích mọi pha tấu hài bằng định luật Vật lý.',
          en: 'Lab coat, test tube, and magnet in hand—explains every slapstick disaster with Physics.'
        }
      },
      {
        actorId: 'cn_vlogger',
        name: { vi: 'A Kiệt (Vlogger)', en: 'A Jie (Vlogger)' },
        role: { vi: 'Khách mời', en: 'Guest' },
        desc: {
          vi: 'Idol Vlogger gốc Trung Hoa cầm gậy livestream + micro đi khắp phố, toàn bắn tiếng Trung khiến người nghe hoang mang tột độ... nhưng cực dễ bị Tèo lợi dụng để troll Thầy Hiệu Trưởng 🤡',
          en: 'Chinese livestream idol roaming the street with a selfie stick and mic, rapid-firing Mandarin that baffles everyone... yet easily weaponized by Tèo to troll the Principal 🤡'
        }
      },
      {
        actorId: 'repairman',
        name: { vi: 'Chú Sửa Xe (Chú Tư)', en: 'Uncle Tư (Mechanic)' },
        role: { vi: 'Chủ tiệm sửa xe', en: 'Repair Shop Owner' },
        desc: {
          vi: 'Chủ tiệm Sửa Xe Chú Tư đối diện cổng trường — vá ép 5k, bơm hơi miễn phí nếu vui, hay cho Tèo mượn bình xịt sơn đen cực kỳ uy tín 🤡🔧',
          en: 'Owner of Uncle Tư\'s Repair Shop across from the gate—5k tire patches, free air if he\'s in a good mood, and generously lends Tèo pitch-black spray paint 🤡🔧'
        }
      }
    ]
  }
});

engine
  .registerScene('school_front', schoolFrontScene)
  .registerScene('school_back', schoolBackScene)
  .registerScene('school_street', schoolStreetScene)
  .registerScene('opposite_street', oppositeStreetScene)
  .registerScene('road_crossing', roadCrossingScene)
  .registerScene('road_traffic_jam', roadTrafficJamScene)
  .registerScene('teo_bedroom', teoBedroomScene)
  .registerScene('sewer_front', sewerFrontScene)
  .registerScene('sewer_back', sewerBackScene)
  .registerScene('sewer_crossing', sewerCrossingScene)
  .registerScene('cyber_void', cyberVoidScene);

registerCoreActors(engine);

registerSchoolNPCs(engine);

const ALL_LEVELS = [
  level0,
  level1,
  level2,
  level3,
  level4,
  level5,
  level6,
  level7,
  level8,
  level9,
  level10,
  level11,
  level12,
  level13,
  level14,
  level15,
  level16,
  level17,
  level18,
  level19,
  level20,
  level21,
  level22,
  level23,
  level24,
  level25,
  level26,
  level27,
  level28,
  level29,
  level30,
  level31,
  level32,
  level33,
  level34,
  level35,
  level36,
  level37,
  level38,
  level39,
  level40,
  level41,
  level42,
  level43,
  level44,
  level45,
  level46,
  level47,
  level48,
  level49,
  level50,
  level51,
  level52,
  level53,
  level54,
  level55,
  level56,
  level57,
  level58,
  level59,
  level60,
  level61,
  level62,
  level63,
  level64,
  level65,
  level66,
  level67,
  level68,
  level69,
  level70,
  level71,
  level72,
  level73,
  level74,
  level77
  // TEMP PREVIEW: comment out after checking
  // levelPlaceholderPreview
];

ALL_LEVELS.forEach(lvl => engine.registerLevel(lvl));
engine.registerAchievements(ACHIEVEMENTS);
engine.registerEndCredits(AFTER_CREDITS);

// Migrate legacy level IDs ('level1', 'level4') to unified 'level_<n>' format
try {
  const parsed = storage.getJSON(engine.storageKey, null);
  if (Array.isArray(parsed)) {
    const legacyMap = { level1: 'level_1', level4: 'level_4' };
    let migrated = false;
    const normalized = [
      ...new Set(
        parsed.map(id => {
          if (legacyMap[id]) {
            migrated = true;
            return legacyMap[id];
          }
          return id;
        })
      )
    ];
    if (migrated) {
      storage.setJSON(engine.storageKey, normalized);
    }
  }
} catch { }

engine.mount(document.getElementById('game-root'));

if (engine.debugEnabled) {
  window.TrollKitDemo = engine;
}
