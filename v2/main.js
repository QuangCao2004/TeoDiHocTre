import { GameEngine } from '../engine/index.js';
import { schoolFrontScene, schoolBackScene } from './assets/schoolScene.js';
import { schoolStreetScene } from './assets/schoolStreetScene.js';
import { teoBedroomScene } from './assets/teoBedroomScene.js';
import { teoActor, principalActor, guardActor, authorFoxActor } from './assets/actors.js';
import { registerSchoolNPCs } from './assets/npcsAdapter.js';

import { level0 } from './levels/level0.js';
import { level1 } from './levels/level1.js';
import { level2 } from './levels/level2.js';
import { level3 } from './levels/level3.js';
import { level4 } from './levels/level4.js';
import { level5 } from './levels/level5.js';
import { level6 } from './levels/level6.js';
import { level7 } from './levels/level7.js';
import { level8 } from './levels/level8.js';
import { level9 } from './levels/level9.js';
import { level10 } from './levels/level10.js';
import { level11 } from './levels/level11.js';
import { level12 } from './levels/level12.js';
import { level13 } from './levels/level13.js';
import { level14 } from './levels/level14.js';
import { level15 } from './levels/level15.js';
import { level16 } from './levels/level16.js';
import { level17 } from './levels/level17.js';
import { level18 } from './levels/level18.js';
import { level19 } from './levels/level19.js';
import { level20 } from './levels/level20.js';
import { level21 } from './levels/level21.js';
import { level22 } from './levels/level22.js';
import { level23 } from './levels/level23.js';
import { level24 } from './levels/level24.js';
import { level25 } from './levels/level25.js';
import { level26 } from './levels/level26.js';
import { level27 } from './levels/level27.js';
import { level28 } from './levels/level28.js';
import { level29 } from './levels/level29.js';
import { level30 } from './levels/level30.js';
import { level31 } from './levels/level31.js';
import { level32 } from './levels/level32.js';
import { level33 } from './levels/level33.js';
import { level34 } from './levels/level34.js';
import { level35 } from './levels/level35.js';
import { level36 } from './levels/level36.js';
import { level37 } from './levels/level37.js';
import { level38 } from './levels/level38.js';
import { level39 } from './levels/level39.js';
import { level40 } from './levels/level40.js';
// Giữ lại file levelBonus.js & levelShowcase.js trong v2/levels/ để tái sử dụng cơ chế sau, tạm ẩn khỏi bản public
// import { levelBonus } from './levels/levelBonus.js';
// import { levelShowcase } from './levels/levelShowcase.js';

const engine = new GameEngine({
  title: 'Tèo Đi Học Trễ (TrollKit v2)',
  storageKey: 'trollkit_teo_completed',
  debug: false,
  hintInstant: false,
  antiTamper: {
    enabled: true,
    actorId: 'author_fox',
    authorName: 'Cáo Tác Giả'
  },
  menu: {
    enabled: true,
    version: 'P2.2.0',
    kicker: '🤡 GAME GIẢI ĐỐ TROLL',
    title: 'Tèo Đi Học Trễ',
    subtitle: '7h15 cổng đóng rồi! Giúp Tèo lách qua Thầy Hiệu Trưởng để vào lớp.',
    cast: ['teo', 'guard', 'principal'],
    characters: [
      {
        actorId: 'teo',
        name: 'Tèo',
        role: 'Học sinh',
        desc: 'Chuyên gia đi trễ lúc 7h15, đầu óc đầy mưu hèn kế bẩn để lách cổng trường.'
      },
      {
        actorId: 'principal',
        name: 'Thầy Hiệu Trưởng',
        role: 'Hiệu trưởng',
        desc: 'Cầm thước gỗ canh cổng chuẩn từng giây, rất dễ bị Tèo troll cho đau bụng hoặc lú.'
      },
      {
        actorId: 'guard',
        name: 'Bác Bảo Vệ',
        role: 'Bảo vệ',
        desc: 'Ngồi chốt từ sáng tới chiều, không rõ lý do ở trường nhưng lúc nào cũng vô tri...'
      },
      {
        actorId: 'author_fox',
        name: 'Cáo',
        role: '???',
        desc: 'Chơi đàng hoàng hết game không bao giờ gặp đâu... trừ khi bạn định làm gì đó mờ ám 🤡'
      },
      {
        actorId: 'male_student',
        name: 'Nam Sinh',
        role: 'Học sinh',
        desc: 'Bạn cùng trường đi học đúng giờ, đôi khi bị vạ lây vì mấy trò của Tèo.'
      },
      {
        actorId: 'female_student',
        name: 'Nữ Sinh',
        role: 'Học sinh',
        desc: 'Học sinh gương mẫu trước cổng trường, chứng kiến bao pha tấu hài.'
      },
      {
        actorId: 'history_geo',
        name: 'Cô Sử - Địa',
        role: 'Giáo viên',
        desc: 'Cầm bản đồ và sách giáo khoa đi ngang cổng trường.'
      },
      {
        actorId: 'pe_teacher',
        name: 'Thầy Thể Dục',
        role: 'Giáo viên',
        desc: 'Đeo còi, thể lực tràn đầy, sẵn sàng cho chạy 10 vòng sân.'
      },
      {
        actorId: 'civic_teacher',
        name: 'Cô GDCD',
        role: 'Giáo viên',
        desc: 'Chuyên gia đạo đức và nội quy học đường.'
      },
      {
        actorId: 'canteen_aunt',
        name: 'Cô Căn Tin',
        role: 'Nhân viên trường',
        desc: 'Người nắm giữ nguồn lương thực tối thượng của trường.'
      },
      {
        actorId: 'street_vendor',
        name: 'Cô Xiên Bẩn',
        role: 'Bán hàng cổng trường',
        desc: 'Chuyên bán xiên nướng và tương ớt địa ngục trước cổng trường.'
      },
      {
        actorId: 'police',
        name: 'Chú Công An',
        role: 'Khách mời',
        desc: 'Xuất hiện mỗi khi trật tự trước cổng trường có biến.'
      },
      {
        actorId: 'firefighter',
        name: 'Chú Cứu Hỏa',
        role: 'Khách mời',
        desc: 'Sẵn sàng ứng cứu mỗi khi có sự cố cháy nổ bất thường.'
      },
      {
        actorId: 'mr_john',
        name: 'Mr. John',
        role: 'Giáo viên',
        desc: 'Thầy giáo người Anh thích học văn hóa tôn trọng cấp trên... nên rất dễ bị Tèo dụ 🤡'
      },
      {
        actorId: 'science_teacher',
        name: 'Thầy KHTN',
        role: 'Giáo viên',
        desc: 'Mặc blouse trắng, tay cầm ống nghiệm và nam châm — chuyên gia giải thích mọi pha tấu hài bằng định luật Vật lý.'
      },
      {
        actorId: 'cn_vlogger',
        name: 'A Kiệt (Vlogger)',
        role: 'Khách mời',
        desc: 'Idol Vlogger gốc Trung Hoa cầm gậy livestream + micro đi khắp phố, toàn bắn tiếng Trung khiến người nghe hoang mang tột độ... nhưng cực dễ bị Tèo lợi dụng để troll Thầy Hiệu Trưởng 🤡'
      }
    ]
  }
});

engine
  .registerScene('school_front', schoolFrontScene)
  .registerScene('school_back', schoolBackScene)
  .registerScene('school_street', schoolStreetScene)
  .registerScene('teo_bedroom', teoBedroomScene)
  .registerActor('teo', teoActor)
  .registerActor('principal', principalActor)
  .registerActor('guard', guardActor)
  .registerActor('author_fox', authorFoxActor);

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
  level40
  // levelBonus,
  // levelShowcase
];

ALL_LEVELS.forEach(lvl => engine.registerLevel(lvl));

// Migrate legacy level IDs ('level1', 'level4') to unified 'level_<n>' format
try {
  const raw = localStorage.getItem(engine.storageKey);
  if (raw) {
    const parsed = JSON.parse(raw);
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
        localStorage.setItem(engine.storageKey, JSON.stringify(normalized));
      }
    }
  }
} catch { }

engine.mount(document.getElementById('game-root'));

window.TrollKitDemo = engine;
