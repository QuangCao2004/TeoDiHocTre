import { createRoadCrossingController } from '../../assets/roadCrossingGame.js';
import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';

export const level68 = {
  id: 'level_68',
  styles: [new URL('./level68.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 68: Chú Bé Lọ Lem',
    en: 'Level 68: Tèo-derella'
  },
  hint: {
    vi: '07:15 trễ tiết 1 rồi! Nhưng Nữ Sinh & Nam Sinh tiết 3 mới học đang rảnh... thử biến mình thành Cô Bé Lọ Lem xem Thầy Hiệu Trưởng có lú không nhé 🤡🎃👠',
    en: '07:15 and late for Period 1! Luckily two Period-3 classmates are free... turn yourself into Cinderella and watch the Principal’s brain short-circuit 🤡🎃👠'
  },
  hints: [
    {
      vi: 'Ở Cổng Trước, bấm vào Nữ Sinh (tiết 3 mới học) để cô ấy vào túi làm 🪄 Tiên Đỡ Đầu. Sau đó dùng 🪄 Tiên Đỡ Đầu phù phép đủ 3 thứ: 🎃 Quả Bí Đỏ (Phố Cổng Trường), 🐀 Con Chuột dưới cống (Cổng Sau -> Nắp Cống), và 🧑 Nam Sinh ở trạm xe buýt (Bên Kia Đường)!',
      en: 'At the Front Gate, click the Girl Student (Period 3 class) to add her as 🪄 Fairy Godmother. Then use 🪄 Fairy Godmother to enchant 3 things: 🎃 Pumpkin (School Street), 🐀 Sewer Rat (Back Gate -> Manhole), and 🧑 Boy Student at the bus stop (Opposite Street)!'
    },
    {
      vi: 'Quả Bí Đỏ có thể nhặt ở Phố Cổng Trường rồi ghép với Tiên Đỡ Đầu trong túi (hoặc bấm trực tiếp Tiên Đỡ Đầu lên Bí Đỏ). Khi đã có đủ 🛷 Cỗ Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích, quay về Cổng Trước và nhớ điều kiện cuối: dùng 🪄 Tiên Đỡ Đầu bấm vào chính Tèo để mang 👠 Giày Pha Lê!',
      en: 'Grab the Pumpkin on School Street and combine with Fairy Godmother (or zap it directly). Once you have 🛷 Pumpkin Carriage + 🐎 Royal Steed + 🎩 Royal Coachman, return to the Front Gate and perform the final step: use 🪄 Fairy Godmother on Tèo himself for 👠 Glass Slippers!'
    },
    {
      text: {
        vi: '1) Ở Cổng Trước, bấm Nữ Sinh để nhận 🪄 Tiên Đỡ Đầu vào túi.\n2) Sang ⬅️ Phố Cổng Trường: nhặt/phù phép 🎃 Quả Bí Đỏ thành 🛷 Cỗ Xe Bí Đỏ.\n3) Sang ➡️ Cổng Sau: bấm mở Nắp Cống (#back-manhole), chui xuống và dùng 🪄 Tiên Đỡ Đầu lên Con Chuột (#sewer-rat-hole) thành 🐎 Tuấn Mã.\n4) Về Cổng Trước, bấm ⬇️ Sang Đối Diện Đường: dùng 🪄 Tiên Đỡ Đầu lên Nam Sinh ngay trạm xe buýt thành 🎩 Xà Ích.\n5) Về Cổng Trước, chọn 🪄 Tiên Đỡ Đầu bấm vào chính Tèo để mang 👠 Giày Pha Lê và triệu hồi xe ngựa khiến Thầy Hiệu Trưởng hoang mang cho vào lớp!',
        en: '1) At Front Gate, click the Girl Student to pocket 🪄 Fairy Godmother.\n2) Go ⬅️ School Street: enchant the 🎃 Pumpkin into 🛷 Pumpkin Carriage.\n3) Go ➡️ Back Gate: open #back-manhole, climb down, and use 🪄 Fairy Godmother on the Sewer Rat (#sewer-rat-hole) for 🐎 Royal Steed.\n4) Cross ⬇️ to Opposite Street: use 🪄 Fairy Godmother on the Boy Student by the bus stop for 🎩 Royal Coachman.\n5) Return to Front Gate, select 🪄 Fairy Godmother, and click Tèo himself for 👠 Glass Slippers to summon the royal parade and bewilder the Principal into letting you in!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.inCrossing) {
          return [
            {
              el: '#m41-crossing-hud',
              label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!')
            }
          ];
        }

        // Bước 1: Thu phục Nữ Sinh làm Tiên Đỡ Đầu
        if (!inv.has('tien_do_dau')) {
          if (s.currentScene === 'school_street') {
            return [{ el: '#scene-switch-right', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'school_back' || s.currentScene === 'sewer_front') {
            return [{ el: '#scene-switch-left', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'opposite_street') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Băng qua đường về trường!', '1️⃣ Cross back to school!') }];
          }
          return [
            {
              el: s.femaleEl,
              label: ctx.L('1️⃣ Bấm Nữ Sinh để làm 🪄 Tiên Đỡ Đầu!', '1️⃣ Click Girl for 🪄 Fairy Godmother!')
            }
          ];
        }

        // Bước 2: Kiếm & phù phép Quả Bí Đỏ ở Phố Cổng Trường
        if (!inv.has('co_xe_bi_do')) {
          if (inv.has('bi_do')) {
            if (inv.getSelected()?.id === 'tien_do_dau') {
              return [
                {
                  selector: '.tk-inv-slot[data-item-id="bi_do"]',
                  label: ctx.L('2️⃣ Ghép với Quả Bí Đỏ!', '2️⃣ Combine with Pumpkin!')
                }
              ];
            }
            return [
              {
                selector: '.tk-inv-slot[data-item-id="tien_do_dau"]',
                label: ctx.L('2️⃣ Chọn 🪄 Tiên Đỡ Đầu ghép Bí Đỏ!', '2️⃣ Select 🪄 Fairy Godmother!')
              }
            ];
          }
          if (s.currentScene === 'sewer_front' || s.currentScene === 'school_back') {
            return [{ el: '#scene-switch-left', label: ctx.L('2️⃣ Về Cổng Trước!', '2️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'opposite_street') {
            return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Băng qua đường về trường!', '2️⃣ Cross back to school!') }];
          }
          if (s.currentScene === 'school_front') {
            return [{ el: '#scene-switch-left', label: ctx.L('2️⃣ Sang Phố Cổng Trường tìm Bí Đỏ!', '2️⃣ Go to School Street for Pumpkin!') }];
          }
          return [
            {
              el: '#m68-pumpkin',
              label: ctx.L('2️⃣ Lấy / Phù phép 🎃 Quả Bí Đỏ!', '2️⃣ Grab / Enchant 🎃 Pumpkin!')
            }
          ];
        }

        // Bước 3: Phù phép Con Chuột dưới Cống Trước thành Tuấn Mã
        if (!inv.has('tuan_ma')) {
          if (s.currentScene === 'school_street') {
            return [{ el: '#scene-switch-right', label: ctx.L('3️⃣ Về Cổng Trước!', '3️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'opposite_street') {
            return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Băng qua đường về trường!', '3️⃣ Cross back to school!') }];
          }
          if (s.currentScene === 'school_front') {
            return [{ el: '#scene-switch-right', label: ctx.L('3️⃣ Sang Cổng Sau xuống cống!', '3️⃣ Go to Back Gate for sewer!') }];
          }
          if (s.currentScene === 'school_back') {
            if (!s.manholeOpened) {
              return [{ el: '#back-manhole', label: ctx.L('3️⃣ Mở Nắp Cống!', '3️⃣ Open Manhole!') }];
            }
            return [{ el: '#m68-open-manhole', label: ctx.L('3️⃣ Chui xuống Cống Trước!', '3️⃣ Climb into Sewer Front!') }];
          }
          if (inv.getSelected()?.id !== 'tien_do_dau') {
            return [
              {
                selector: '.tk-inv-slot[data-item-id="tien_do_dau"]',
                label: ctx.L('3️⃣ Chọn 🪄 Tiên Đỡ Đầu!', '3️⃣ Select 🪄 Fairy Godmother!')
              }
            ];
          }
          return [
            {
              el: '#sewer-rat-hole',
              label: ctx.L('3️⃣ Phù phép Con Chuột thành Tuấn Mã!', '3️⃣ Enchant Sewer Rat into Steed!')
            }
          ];
        }

        // Bước 4: Phù phép Nam Sinh ở Trạm Xe Buýt Bên Kia Đường
        if (!inv.has('nguoi_lai_ngua')) {
          if (s.currentScene === 'sewer_front' || s.currentScene === 'school_back') {
            return [{ el: '#scene-switch-left', label: ctx.L('4️⃣ Về Cổng Trước!', '4️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'school_street') {
            return [{ el: '#scene-switch-right', label: ctx.L('4️⃣ Về Cổng Trước!', '4️⃣ Back to Front Gate!') }];
          }
          if (s.currentScene === 'school_front') {
            return [{ el: '#m41-cross-btn', label: ctx.L('4️⃣ Sang Đối Diện Đường gặp Nam Sinh!', '4️⃣ Cross to Opposite Street!') }];
          }
          if (inv.getSelected()?.id !== 'tien_do_dau') {
            return [
              {
                selector: '.tk-inv-slot[data-item-id="tien_do_dau"]',
                label: ctx.L('4️⃣ Chọn 🪄 Tiên Đỡ Đầu!', '4️⃣ Select 🪄 Fairy Godmother!')
              }
            ];
          }
          return [
            {
              el: s.maleEl,
              label: ctx.L('4️⃣ Phù phép Nam Sinh thành Xà Ích!', '4️⃣ Enchant Boy into Coachman!')
            }
          ];
        }

        // Bước 5: Điều kiện cuối — Về Cổng Trước, Tiên Đỡ Đầu bấm vào chính Tèo cho mang Giày Pha Lê!
        if (s.currentScene === 'sewer_front' || s.currentScene === 'school_back') {
          return [{ el: '#scene-switch-left', label: ctx.L('5️⃣ Về Cổng Trước!', '5️⃣ Back to Front Gate!') }];
        }
        if (s.currentScene === 'school_street') {
          return [{ el: '#scene-switch-right', label: ctx.L('5️⃣ Về Cổng Trước!', '5️⃣ Back to Front Gate!') }];
        }
        if (s.currentScene === 'opposite_street') {
          return [{ el: '#m41-cross-btn', label: ctx.L('5️⃣ Băng qua đường về Cổng Trước!', '5️⃣ Cross back to Front Gate!') }];
        }
        if (!s.teoHasSlippers) {
          if (inv.getSelected()?.id !== 'tien_do_dau') {
            return [
              {
                selector: '.tk-inv-slot[data-item-id="tien_do_dau"]',
                label: ctx.L('5️⃣ Chọn 🪄 Tiên Đỡ Đầu!', '5️⃣ Select 🪄 Fairy Godmother!')
              }
            ];
          }
          return [
            {
              el: s.teoEl,
              label: ctx.L('5️⃣ Bấm vào chính Tèo để mang 👠 Giày Pha Lê!', '5️⃣ Click Tèo himself for 👠 Glass Slippers!')
            }
          ];
        }
        return [
          {
            el: s.teoEl,
            label: ctx.L('5️⃣ Bấm Tèo để triệu hồi Xe Ngựa Lọ Lem!', '5️⃣ Click Tèo to summon the Royal Carriage!')
          }
        ];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Tiết 1 rồi cháu ơi... trừ khi đi xe ngựa hoàng gia tới chứ bác không mở cổng đâu 🗿🎃',
        en: '... (Blank) Period 1 started, kid... unless you pull up in a royal carriage I ain’t opening it 🗿🎃'
      }
    },
    teo: {
      left: '10%',
      bottom: '13%',
      zIndex: 10,
      mood: 'panic',
      speech: {
        vi: '07:15 trễ tiết 1 nữa rồi!! Thầy Hiệu Trưởng đứng ngay cổng 220V luôn — ai cứu Tèo một màn cổ tích với!! 😱⏰',
        en: '07:15 and late for Period 1 again!! Principal is right at the 220V gate—someone give me a fairy-tale miracle!! 😱⏰'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:15 tiết 1 đã vào học rồi Tèo! Không có phép màu hay hoàng tử nào mở cổng cho em đâu!! 📏⚡',
        en: 'It’s 07:15 Period 1, Tèo! No magic or fairy godmother is getting you past this gate!! 📏⚡'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const femaleStudent = ctx.spawn('female_student', {
      left: '34%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: L(
        'Hôm nay tiết 3 tui mới học nên đang rảnh nè! Muốn tui làm 🪄 Tiên Đỡ Đầu vô túi phép thuật giúp cậu vào lớp không? 🤭✨',
        'My class isn’t until Period 3 so I’m free! Want me to hop in your bag as your 🪄 Fairy Godmother? 🤭✨'
      )
    });

    const streetVendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      mood: 'normal',
      speech: ''
    });
    streetVendor.setVisible(false);

    const maleStudent = ctx.spawn('male_student', {
      left: '26%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: ''
    });
    maleStudent.setVisible(false);

    const crossingCtrl = createRoadCrossingController(ctx);

    let currentScene = 'school_front'; // 'school_front' | 'school_street' | 'school_back' | 'sewer_front' | 'opposite_street' | 'road_crossing'
    let busy = false;
    let inCrossing = false;
    let fairyRecruited = false;
    let pumpkinTaken = false;
    let ratTransformed = false;
    let boyTransformed = false;
    let manholeOpened = false;
    let teoHasSlippers = false;
    let guardIdx = 0;
    let maleIdx = 0;

    const sewerFrontState = {
      lightOn: true,
      valveOpen: false,
      ratPeeking: true
    };

    const FAIRY_ITEM = {
      id: 'tien_do_dau',
      name: L('Tiên Đỡ Đầu (Nữ Sinh)', 'Fairy Godmother (Girl)'),
      icon: '🪄',
      desc: L(
        'Nữ sinh tiết 3 mới học — dùng để phù phép Bí Đỏ, Chuột, Nam Sinh, và cuối cùng là chính Tèo!',
        'Period-3 classmate turned Fairy Godmother—use her to enchant Pumpkin, Rat, Boy, and finally Tèo himself!'
      )
    };

    const CARRIAGE_ITEM = {
      id: 'co_xe_bi_do',
      name: L('Cỗ Xe Bí Đỏ', 'Pumpkin Carriage'),
      icon: '🛷',
      desc: L(
        'Quả bí đỏ được Tiên Đỡ Đầu phù phép thành Cỗ Xe Hoàng Gia lấp lánh!',
        'Giant pumpkin enchanted into a sparkling Royal Carriage!'
      )
    };

    const STEED_ITEM = {
      id: 'tuan_ma',
      name: L('Tuấn Mã (Chuột Cống)', 'Royal Steed (Sewer Rat)'),
      icon: '🐎',
      desc: L(
        'Bạch mã oai phong hóa phép từ con chuột cống (vẫn hơi thoang thoảng mùi cống).',
        'Majestic white steed transformed from a sewer rat (still smells faintly of sewer).'
      )
    };

    const COACHMAN_ITEM = {
      id: 'nguoi_lai_ngua',
      name: L('Xà Ích (Nam Sinh)', 'Royal Coachman (Boy)'),
      icon: '🎩',
      desc: L(
        'Nam sinh đứng trạm xe buýt đợi tiết 3 — bị ép hóa trang làm xà ích hoàng gia!',
        'Period-3 boy from the bus stop—magically drafted into being your royal coachman!'
      )
    };

    ctx.state.getHintState = () => ({
      currentScene,
      inCrossing,
      manholeOpened,
      teoHasSlippers,
      teoEl: teo.el,
      femaleEl: femaleStudent.el,
      maleEl: maleStudent.el
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 5, 14/05/20XX', 'Thu, 14/05/20XX')
    });

    // ---------------------------------------------------------------------
    // CÔNG THỨC GHÉP TRONG TÚI: Tiên Đỡ Đầu + Quả Bí Đỏ -> Cỗ Xe Bí Đỏ (giữ lại Tiên Đỡ Đầu)
    // ---------------------------------------------------------------------
    inventory.registerRecipe('tien_do_dau', 'bi_do', CARRIAGE_ITEM, () => {
      // Giữ lại Tiên Đỡ Đầu vì cô ấy cần phù phép tiếp Chuột, Nam Sinh và Tèo
      inventory.add(FAIRY_ITEM);
      sfx.combine();
      spawnMagicBurstAtEl(teo.el);
      teo.setMood(
        'troll',
        L(
          'ÚM BA LA!! 🎃 Quả Bí Đỏ hóa thành 🛷 Cỗ Xe Bí Đỏ hoàng gia rồi (vẫn giữ nguyên 🪄 Tiên Đỡ Đầu trong túi luôn)! ✨',
          'BIBBIDI-BOBBIDI-BOO!! 🎃 Pumpkin turned into a 🛷 Royal Pumpkin Carriage (and 🪄 Fairy Godmother stays in your bag)! ✨'
        )
      );
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Nắp cống mở (Cổng Sau), Quả Bí Đỏ (Phố), Magic FX, Cỗ Xe Lọ Lem
    // ---------------------------------------------------------------------
    const openManholeEl = document.createElement('div');
    openManholeEl.id = 'm68-open-manhole';
    openManholeEl.setAttribute('role', 'button');
    openManholeEl.setAttribute('aria-label', L('Hố cống đang mở', 'Open sewer manhole'));
    openManholeEl.innerHTML = `
      <svg viewBox="0 0 150 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="122" cy="40" rx="28" ry="10" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="122" cy="40" rx="19" ry="6" fill="none" stroke="#1e293b" stroke-width="1.8" />
        <ellipse cx="56" cy="36" rx="48" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="56" cy="36" rx="41" ry="13" fill="#020617" />
        <path d="M40 28 L40 44 M72 28 L72 44 M40 34 L72 34 M40 41 L72 41" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(openManholeEl);

    const pumpkinEl = document.createElement('div');
    pumpkinEl.id = 'm68-pumpkin';
    pumpkinEl.setAttribute('role', 'button');
    pumpkinEl.setAttribute('aria-label', L('Quả bí đỏ khổng lồ', 'Giant orange pumpkin'));
    pumpkinEl.innerHTML = `
      <svg viewBox="0 0 110 98" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="55" cy="89" rx="43" ry="8" fill="rgba(15, 23, 42, 0.28)" />
        <!-- Cuống bí xanh xoắn & 2 lá -->
        <path d="M50 26 C48 11, 59 5, 68 9 C71 13, 66 18, 61 18 C58 18, 58 23, 58 26 Z" fill="#15803d" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <path d="M48 24 C36 16, 30 22, 36 30 C42 30, 46 28, 48 24 Z" fill="#22c55e" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
        <path d="M60 24 C70 17, 77 22, 72 29 C67 29, 63 27, 60 24 Z" fill="#16a34a" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
        <!-- 5 múi quả bí đỏ nổi khối -->
        <ellipse cx="30" cy="57" rx="22" ry="30" fill="#c2410c" stroke="#0f172a" stroke-width="3.2" />
        <ellipse cx="80" cy="57" rx="22" ry="30" fill="#c2410c" stroke="#0f172a" stroke-width="3.2" />
        <ellipse cx="43" cy="57" rx="20" ry="32" fill="#ea580c" stroke="#0f172a" stroke-width="3.2" />
        <ellipse cx="67" cy="57" rx="20" ry="32" fill="#ea580c" stroke="#0f172a" stroke-width="3.2" />
        <ellipse cx="55" cy="57" rx="16" ry="33" fill="#f97316" stroke="#0f172a" stroke-width="3.2" />
        <!-- Vệt sáng bóng -->
        <path d="M47 34 Q43 49 46 65" fill="none" stroke="#fed7aa" stroke-width="3.6" stroke-linecap="round" opacity="0.85" />
        <circle cx="51" cy="73" r="2.2" fill="#fed7aa" opacity="0.85" />
      </svg>
    `;
    ctx.overlay(pumpkinEl);

    const magicFxEl = document.createElement('div');
    magicFxEl.id = 'm68-magic-fx';
    magicFxEl.innerHTML = `<div class="m68-magic-burst">✨🪄✨</div>`;
    ctx.overlay(magicFxEl);

    const paradeEl = document.createElement('div');
    paradeEl.id = 'm68-parade-overlay';
    paradeEl.innerHTML = `
      <div class="m68-coachman-bubble">${L('Ủa sao tui lại phải ngồi đánh xe ngựa cho thằng Tèo thế này?! 🎩😭', 'How did I end up driving Tèo’s royal horse carriage?! 🎩😭')}</div>
      <svg viewBox="0 0 540 270" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <!-- Bóng đổ mềm & ánh sáng đèn lồng -->
          <radialGradient id="m68-lantern-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#fef08a" stop-opacity="0.95" />
            <stop offset="55%" stop-color="#facc15" stop-opacity="0.35" />
            <stop offset="100%" stop-color="#facc15" stop-opacity="0" />
          </radialGradient>
          <linearGradient id="m68-gold-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#fef08a" />
            <stop offset="50%" stop-color="#facc15" />
            <stop offset="100%" stop-color="#ca8a04" />
          </linearGradient>
          <linearGradient id="m68-glass-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#e0f2fe" />
            <stop offset="50%" stop-color="#bae6fd" />
            <stop offset="100%" stop-color="#38bdf8" />
          </linearGradient>
        </defs>

        <!-- Bóng đổ tiếp xúc mặt đất -->
        <ellipse cx="166" cy="252" rx="132" ry="11" fill="rgba(15, 23, 42, 0.28)" />
        <ellipse cx="418" cy="252" rx="84" ry="10" fill="rgba(15, 23, 42, 0.26)" />

        <!-- Thanh kéo nối khung xe với yên ngựa & dây cương da -->
        <path d="M262 192 C308 192, 336 172, 392 162" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
        <path d="M262 192 C308 192, 336 172, 392 162" fill="none" stroke="#eab308" stroke-width="3.6" stroke-linecap="round" />
        <path d="M274 142 Q368 158 476 118" fill="none" stroke="#78350f" stroke-width="3" stroke-linecap="round" />

        <!-- 1. CỖ XE BÍ ĐỎ HOÀNG GIA (#m68-parade-coach) -->
        <g id="m68-parade-coach">
          <!-- Khung gầm uốn cổ thiên nga mạ vàng + bệ bước chân -->
          <path d="M58 214 C72 232, 108 232, 124 218 L186 218 C202 232, 234 226, 250 198 C258 184, 272 184, 282 192 L282 182 C268 172, 248 176, 238 192 C226 212, 204 214, 190 206 L118 206 C104 218, 78 218, 66 204 Z" fill="url(#m68-gold-grad)" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <rect x="128" y="216" width="44" height="9" rx="3.5" fill="#eab308" stroke="#0f172a" stroke-width="2.6" />

          <!-- Thân cỗ xe (có animation nhún nhẹ #m68-coach-body) -->
          <g id="m68-coach-body">
            <!-- Cuống bí xanh xoắn nghệ thuật + 2 lá bí -->
            <path d="M138 72 C136 52, 152 40, 166 45 C172 48, 170 57, 162 56 C155 55, 154 63, 155 72 Z" fill="#15803d" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
            <path d="M138 68 C122 58, 114 66, 120 76 C128 76, 134 73, 138 68 Z" fill="#22c55e" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M156 68 C172 58, 182 66, 176 76 C168 76, 162 73, 156 68 Z" fill="#16a34a" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
            <!-- Vương miện nhỏ mạ vàng trên đỉnh nóc -->
            <g transform="translate(148, 42)">
              <polygon points="-13,8 -16,-3 -6,3 0,-7 6,3 16,-3 13,8" fill="url(#m68-gold-grad)" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
              <circle cx="0" cy="2" r="2.6" fill="#38bdf8" stroke="#0f172a" stroke-width="1.2" />
            </g>

            <!-- Thân quả bí đỏ 5 múi nổi khối -->
            <ellipse cx="94" cy="142" rx="44" ry="64" fill="#c2410c" stroke="#0f172a" stroke-width="3.4" />
            <ellipse cx="202" cy="142" rx="44" ry="64" fill="#c2410c" stroke="#0f172a" stroke-width="3.4" />
            <ellipse cx="118" cy="142" rx="41" ry="68" fill="#ea580c" stroke="#0f172a" stroke-width="3.4" />
            <ellipse cx="178" cy="142" rx="41" ry="68" fill="#ea580c" stroke="#0f172a" stroke-width="3.4" />
            <ellipse cx="148" cy="142" rx="35" ry="70" fill="#f97316" stroke="#0f172a" stroke-width="3.4" />

            <!-- Vệt highlight sáng cam-vàng trên múi bí -->
            <path d="M104 94 Q92 128 100 166" fill="none" stroke="#fed7aa" stroke-width="4" stroke-linecap="round" opacity="0.72" />
            <path d="M192 94 Q202 124 196 158" fill="none" stroke="#fdba74" stroke-width="3.2" stroke-linecap="round" opacity="0.55" />

            <!-- Đèn lồng cổ tích treo phía trước xe (#m68-lantern) -->
            <g id="m68-lantern" transform="translate(232, 92)">
              <path d="M-8 0 Q2 -6 8 4" fill="none" stroke="#0f172a" stroke-width="3" stroke-linecap="round" />
              <circle cx="8" cy="18" r="22" fill="url(#m68-lantern-glow)" />
              <path d="M1 8 L15 8 L13 24 L3 24 Z" fill="#fef08a" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
              <path d="M-1 8 L8 2 L17 8 Z" fill="#ca8a04" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round" />
              <rect x="4" y="24" width="8" height="4" rx="1.5" fill="#ca8a04" stroke="#0f172a" stroke-width="2" />
            </g>

            <!-- Cửa sổ vòm hoàng gia viền vàng + rèm nhung đỏ buộc tua rua -->
            <path d="M119 156 L119 116 A29 29 0 0 1 177 116 L177 156 Q148 162 119 156 Z" fill="url(#m68-glass-grad)" stroke="#facc15" stroke-width="5" stroke-linejoin="round" />
            <path d="M119 156 L119 116 A29 29 0 0 1 177 116 L177 156 Q148 162 119 156 Z" fill="none" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
            <path d="M132 104 L148 92 M130 120 L158 98" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.65" />
            <path d="M121 112 Q134 128 122 154 L121 154 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
            <path d="M175 112 Q162 128 174 154 L175 154 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
            <circle cx="127" cy="134" r="3" fill="#facc15" stroke="#0f172a" stroke-width="1.4" />
            <circle cx="169" cy="134" r="3" fill="#facc15" stroke="#0f172a" stroke-width="1.4" />

            <!-- Biển số hoàng gia LỌ TÈO VIP -->
            <rect x="108" y="168" width="80" height="22" rx="7" fill="#0f172a" stroke="#facc15" stroke-width="2.4" />
            <text x="148" y="183" text-anchor="middle" fill="#fde047" font-family="'Segoe UI', sans-serif" font-size="10.5" font-weight="900" letter-spacing="0.4">LỌ TÈO VIP</text>

            <!-- Ngôi sao lấp lánh quanh thân xe -->
            <g class="m68-twinkle" fill="#fef08a" stroke="#0f172a" stroke-width="1.2">
              <polygon points="72,88 74,93 79,95 74,97 72,102 70,97 65,95 70,93" />
              <polygon points="212,68 214,72 218,74 214,76 212,80 210,76 206,74 210,72" />
            </g>

            <!-- 2. NAM SINH XÀ ÍCH (#m68-parade-coachman) -->
            <g id="m68-parade-coachman">
              <rect x="234" y="156" width="44" height="14" rx="4" fill="#92400e" stroke="#0f172a" stroke-width="2.8" />
              <rect x="238" y="149" width="36" height="9" rx="3" fill="#dc2626" stroke="#0f172a" stroke-width="2.4" />
              <path d="M242 114 Q256 108 268 114 L270 151 L240 151 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
              <ellipse cx="242" cy="116" rx="6" ry="3.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
              <ellipse cx="268" cy="116" rx="6" ry="3.5" fill="#facc15" stroke="#0f172a" stroke-width="2" />
              <polygon points="249,114 256,126 263,114" fill="#f8fafc" />
              <path d="M253 118 L259 118 L260 135 L256 140 L252 135 Z" fill="#dc2626" stroke="#0f172a" stroke-width="1.6" />
              <path d="M266 120 Q282 126 278 142 L266 142 Q268 132 260 128 Z" fill="#1e3a8a" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
              <circle cx="275" cy="142" r="5.5" fill="#fed7aa" stroke="#0f172a" stroke-width="2.4" />
              <circle cx="256" cy="95" r="16" fill="#fed7aa" stroke="#0f172a" stroke-width="2.8" />
              <path d="M240 92 Q242 80 256 80 Q270 80 272 92 Q264 87 256 88 Q248 87 240 92 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2" />
              <circle cx="251" cy="94" r="3.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />
              <circle cx="252" cy="94" r="1.5" fill="#0f172a" />
              <circle cx="263" cy="94" r="3.6" fill="#ffffff" stroke="#0f172a" stroke-width="1.6" />
              <circle cx="264" cy="94" r="1.5" fill="#0f172a" />
              <path d="M243 88 Q240 93 243 96 Q246 93 243 88 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="1.2" />
              <ellipse cx="257" cy="104" rx="4.5" ry="3.8" fill="#7f1d1d" stroke="#0f172a" stroke-width="1.8" />
              <rect x="234" y="79" width="44" height="6" rx="3" fill="#0f172a" />
              <path d="M242 79 L240 57 L272 57 L270 79 Z" fill="#1e293b" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
              <rect x="241" y="72" width="30" height="6" fill="#facc15" stroke="#0f172a" stroke-width="1.6" />
              <rect x="252" y="71" width="8" height="8" rx="1.5" fill="#fde047" stroke="#0f172a" stroke-width="1.8" />
            </g>
          </g>

          <!-- 2 Bánh xe hoàng gia -->
          <g class="m68-wheel" transform="translate(92, 214)">
            <circle cx="0" cy="0" r="34" fill="none" stroke="#0f172a" stroke-width="11" />
            <circle cx="0" cy="0" r="31" fill="none" stroke="#facc15" stroke-width="5.5" />
            <circle cx="0" cy="0" r="27" fill="none" stroke="#0f172a" stroke-width="2" />
            <g stroke="#eab308" stroke-width="3" stroke-linecap="round">
              <line x1="-26" y1="0" x2="26" y2="0" />
              <line x1="0" y1="-26" x2="0" y2="26" />
              <line x1="-18.5" y1="-18.5" x2="18.5" y2="18.5" />
              <line x1="-18.5" y1="18.5" x2="18.5" y2="-18.5" />
            </g>
            <circle cx="0" cy="0" r="7.5" fill="#ca8a04" stroke="#0f172a" stroke-width="2.6" />
            <circle cx="0" cy="0" r="2.8" fill="#fef08a" />
          </g>

          <g class="m68-wheel" transform="translate(216, 219)">
            <circle cx="0" cy="0" r="29" fill="none" stroke="#0f172a" stroke-width="10" />
            <circle cx="0" cy="0" r="26.5" fill="none" stroke="#facc15" stroke-width="5" />
            <circle cx="0" cy="0" r="23" fill="none" stroke="#0f172a" stroke-width="2" />
            <g stroke="#eab308" stroke-width="2.8" stroke-linecap="round">
              <line x1="-22" y1="0" x2="22" y2="0" />
              <line x1="0" y1="-22" x2="0" y2="22" />
              <line x1="-15.5" y1="-15.5" x2="15.5" y2="15.5" />
              <line x1="-15.5" y1="15.5" x2="15.5" y2="-15.5" />
            </g>
            <circle cx="0" cy="0" r="6.5" fill="#ca8a04" stroke="#0f172a" stroke-width="2.4" />
            <circle cx="0" cy="0" r="2.4" fill="#fef08a" />
          </g>
        </g>

        <!-- 3. TUẤN MÃ EX-CHUỘT CỐNG (#m68-parade-horse) -->
        <g id="m68-parade-horse">
          <path d="M362 162 C332 146, 316 164, 324 184 C328 194, 342 192, 338 182" fill="none" stroke="#0f172a" stroke-width="8" stroke-linecap="round" />
          <path d="M362 162 C332 146, 316 164, 324 184 C328 194, 342 192, 338 182" fill="none" stroke="#fb7185" stroke-width="4.2" stroke-linecap="round" />
          <path d="M384 182 L396 184 L394 218 L398 244 L386 244 L382 216 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
          <rect x="386" y="238" width="12" height="7" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <path d="M432 182 L444 182 L446 216 L444 244 L432 244 L434 216 Z" fill="#e2e8f0" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
          <rect x="432" y="238" width="12" height="7" rx="2" fill="#334155" stroke="#0f172a" stroke-width="2" />
          <path d="M364 176 L382 178 L374 214 L366 244 L354 244 L360 212 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <rect x="354" y="238" width="12" height="7" rx="2" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
          <path d="M446 178 L462 176 L478 202 L468 224 L457 220 L464 202 L448 190 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
          <rect x="456" y="216" width="12" height="7" rx="2" transform="rotate(20 462 219)" fill="#1e293b" stroke="#0f172a" stroke-width="2.2" />
          <ellipse cx="412" cy="166" rx="58" ry="30" fill="#f8fafc" stroke="#0f172a" stroke-width="3.4" />
          <path d="M364 178 Q412 194 460 176 Q412 186 364 178 Z" fill="#e2e8f0" />
          <path d="M382 138 L434 138 L438 182 Q408 190 378 182 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
          <path d="M386 142 L430 142 L433 177 Q408 184 383 177 Z" fill="none" stroke="#facc15" stroke-width="2.5" />
          <rect x="383" y="154" width="52" height="16" rx="4" fill="#fef08a" stroke="#0f172a" stroke-width="2" />
          <text x="409" y="165.5" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="8" font-weight="900">EX-CHUỘT</text>
          <path d="M440 140 C442 114, 452 98, 468 92 L474 102 C460 112, 456 128, 452 146 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
          <path d="M444 156 C454 118, 464 98, 478 92 L502 108 C492 128, 476 150, 464 172 Z" fill="#f8fafc" stroke="#0f172a" stroke-width="3.4" stroke-linejoin="round" />
          <path d="M474 88 C466 70, 482 62, 492 74 C484 78, 482 84, 480 90 Z" fill="#dc2626" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
          <path d="M476 86 C474 74, 484 70, 488 76" fill="none" stroke="#facc15" stroke-width="2.2" stroke-linecap="round" />
          <polygon points="468,94 473,76 483,92" fill="#f8fafc" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
          <ellipse cx="496" cy="116" rx="22" ry="13" transform="rotate(24 496 116)" fill="#f8fafc" stroke="#0f172a" stroke-width="3.2" />
          <ellipse cx="484" cy="107" rx="4.6" ry="3.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.8" />
          <circle cx="485.5" cy="107" r="2" fill="#0f172a" />
          <path d="M479 103 L489 105" stroke="#0f172a" stroke-width="2.2" stroke-linecap="round" />
          <circle cx="512" cy="123" r="3.8" fill="#fb7185" stroke="#0f172a" stroke-width="1.4" />
          <path d="M510 126 L525 123 M510 129 L524 132" stroke="#475569" stroke-width="1.6" stroke-linecap="round" />
          <path d="M498 106 L488 124" stroke="#ca8a04" stroke-width="2.8" stroke-linecap="round" />
        </g>
      </svg>
    `;
    ctx.overlay(paradeEl);

    // ---------------------------------------------------------------------
    // OVERRIDES TRÊN ACTOR (Giày Pha Lê cho Tèo, Mũ Xà Ích cho Nam Sinh)
    // ---------------------------------------------------------------------
    let teoOverlayEl = null;
    let maleOverlayEl = null;
    let principalOverlayEl = null;

    const applyTeoSlippersOverlay = () => {
      const visual = teo.el.querySelector('.tk-actor-visual');
      if (!visual || teoOverlayEl) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 160 210');
      svg.setAttribute('class', 'm68-actor-accessory');
      svg.innerHTML = `
        <!-- Vương miện Lọ Lem nhỏ xinh trên đầu Tèo -->
        <g transform="translate(82, 13)">
          <polygon points="-16,8 -19,-4 -8,3 0,-8 8,3 19,-4 16,8" fill="#fde047" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
          <circle cx="0" cy="2" r="3" fill="#38bdf8" stroke="#0f172a" stroke-width="1.4" />
        </g>

        <!-- Đôi Giày Pha Lê lấp lánh đè lên giày thể thao của Tèo -->
        <g id="m68-glass-slipper-left">
          <path d="M47 186 Q56 196 73 195 L76 187 Q66 185 57 181 Z" fill="#bae6fd" fill-opacity="0.92" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round" />
          <rect x="69" y="191" width="5" height="7" rx="1" fill="#7dd3fc" stroke="#0284c7" stroke-width="2" />
          <path d="M52 188 L64 191" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
        </g>
        <g id="m68-glass-slipper-right">
          <path d="M87 187 L90 195 Q107 196 116 186 L106 181 Q97 185 87 187 Z" fill="#bae6fd" fill-opacity="0.92" stroke="#0284c7" stroke-width="2.6" stroke-linejoin="round" />
          <rect x="89" y="191" width="5" height="7" rx="1" fill="#7dd3fc" stroke="#0284c7" stroke-width="2" />
          <path d="M98 191 L111 188" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" />
        </g>

        <!-- Sao lấp lánh quanh Giày Pha Lê -->
        <g class="m68-slipper-glint" fill="#fef08a" stroke="#0284c7" stroke-width="1.2">
          <polygon points="40,182 43,187 48,188 43,190 40,195 38,190 33,188 38,187" />
          <polygon points="122,180 124,185 129,186 124,188 122,193 120,188 115,186 120,185" />
          <polygon points="82,174 84,178 88,179 84,180 82,184 80,180 76,179 80,178" />
        </g>
      `;
      visual.appendChild(svg);
      teoOverlayEl = svg;
    };

    const applyMaleCoachmanHatOverlay = () => {
      const visual = maleStudent.el.querySelector('.tk-actor-visual');
      if (!visual || maleOverlayEl) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 140 195');
      svg.setAttribute('class', 'm68-actor-accessory');
      svg.innerHTML = `
        <!-- Mũ chóp cao Xà Ích Hoàng Gia -->
        <rect x="40" y="18" width="60" height="7" rx="3" fill="#0f172a" />
        <rect x="50" y="-6" width="40" height="26" rx="4" fill="#1e293b" stroke="#0f172a" stroke-width="2.8" />
        <rect x="50" y="13" width="40" height="5" fill="#facc15" />
      `;
      visual.appendChild(svg);
      maleOverlayEl = svg;
    };

    const applyPrincipalStepmotherOverlay = () => {
      const visual = principal.el.querySelector('.tk-actor-visual');
      if (!visual || principalOverlayEl) return;
      const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      svg.setAttribute('viewBox', '0 0 180 250');
      svg.setAttribute('class', 'm68-actor-accessory');
      svg.innerHTML = `
        <!-- Búi tóc quý tộc Mẹ Kế Độc Ác + lọn tóc 2 bên -->
        <ellipse cx="90" cy="14" rx="22" ry="15" fill="#4c1d95" stroke="#0f172a" stroke-width="3" />
        <path d="M52 44 C50 20, 74 12, 90 22 C106 12, 130 20, 128 44 C115 28, 65 28, 52 44 Z" fill="#5b21b6" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <!-- Vương miện Mẹ Kế lấp lánh -->
        <g transform="translate(90, 6)">
          <polygon points="-14,8 -17,-5 -7,2 0,-9 7,2 17,-5 14,8" fill="#facc15" stroke="#0f172a" stroke-width="2.4" stroke-linejoin="round" />
          <circle cx="0" cy="2" r="3" fill="#dc2626" stroke="#0f172a" stroke-width="1.3" />
        </g>
        <!-- Hoa tai ngọc trai -->
        <circle cx="46" cy="75" r="4.2" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <circle cx="134" cy="75" r="4.2" fill="#f8fafc" stroke="#0f172a" stroke-width="2" />
        <!-- Cổ áo lông quý tộc tím-trắng -->
        <path d="M40 105 Q65 92 90 106 Q115 92 140 105 Q132 122 110 116 Q90 124 70 116 Q48 122 40 105 Z" fill="#f3e8ff" stroke="#0f172a" stroke-width="2.6" stroke-linejoin="round" />
      `;
      visual.appendChild(svg);
      principalOverlayEl = svg;
    };

    function spawnMagicBurstAtEl(targetEl) {
      if (!targetEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const targetRect = targetEl.getBoundingClientRect();
      magicFxEl.style.left = `${Math.round(targetRect.left - stageRect.left + targetRect.width / 2)}px`;
      magicFxEl.style.top = `${Math.round(targetRect.top - stageRect.top + targetRect.height * 0.45)}px`;
      magicFxEl.classList.remove('active');
      void magicFxEl.offsetWidth;
      magicFxEl.classList.add('active');
    }

    const syncOverlays = () => {
      if (currentScene === 'school_back' && manholeOpened) {
        const p = worldToStage(stageEl, 534, 596);
        openManholeEl.style.left = `${Math.round(p.x)}px`;
        openManholeEl.style.top = `${Math.round(p.y)}px`;
        openManholeEl.style.width = `${Math.round(150 * p.scale)}px`;
        openManholeEl.style.height = `${Math.round(64 * p.scale)}px`;
        openManholeEl.style.display = 'block';
      } else {
        openManholeEl.style.display = 'none';
      }

      if (currentScene === 'school_street' && !pumpkinTaken) {
        const p = worldToStage(stageEl, 868, 492);
        pumpkinEl.style.left = `${Math.round(p.x)}px`;
        pumpkinEl.style.top = `${Math.round(p.y)}px`;
        pumpkinEl.style.width = `${Math.round(82 * p.scale)}px`;
        pumpkinEl.style.height = `${Math.round(74 * p.scale)}px`;
        pumpkinEl.style.display = 'block';
      } else {
        pumpkinEl.style.display = 'none';
      }
    };

    observeStageLayout(ctx, syncOverlays);

    ctx.onCleanup(() => {
      teoOverlayEl?.remove();
      teoOverlayEl = null;
      maleOverlayEl?.remove();
      maleOverlayEl = null;
      principalOverlayEl?.remove();
      principalOverlayEl = null;
      paradeEl.classList.remove('show', 'arrived');
      magicFxEl.classList.remove('active');
      teo.el.classList.remove('m68-charred');
      teo.el.style.opacity = '';
      teo.el.style.transition = '';
      principal.el.classList.remove('m68-finale-speech');
      const teoVisual = teo.el.querySelector('.tk-actor-visual');
      if (teoVisual) {
        teoVisual.style.opacity = '';
        teoVisual.style.transition = '';
      }
    });

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH
    // ---------------------------------------------------------------------
    const leftBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-left',
      initialText: L('⬅️ Phố Cổng Trường', '⬅️ School Street'),
      className: 'tk-scene-nav-btn is-left',
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') {
          enterSchoolStreet();
        } else if (currentScene === 'school_back') {
          enterSchoolFront();
        } else if (currentScene === 'sewer_front') {
          enterSchoolBack();
        }
      }
    });

    const rightBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-right',
      initialText: L('➡️ Sang Cổng Sau', '➡️ Back Gate'),
      className: 'tk-scene-nav-btn is-right',
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') {
          enterSchoolBack();
        } else if (currentScene === 'school_street') {
          enterSchoolFront();
        }
      }
    });

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'),
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'school_front') {
          startRoadCrossing('to_opposite');
        } else if (currentScene === 'opposite_street') {
          startRoadCrossing('to_front');
        }
      }
    });

    const syncNavButtons = () => {
      leftBtnCtrl.el.classList.remove('is-sewer-nav');

      if (currentScene === 'school_front') {
        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        rightBtnCtrl.el.style.display = 'inline-flex';
        rightBtnCtrl.setState(L('➡️ Sang Cổng Sau', '➡️ Back Gate'), { right: true });
        crossBtnCtrl.el.style.display = 'inline-flex';
        crossBtnCtrl.setState(L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'));
        return;
      }

      if (currentScene === 'school_street') {
        leftBtnCtrl.el.style.display = 'none';
        rightBtnCtrl.el.style.display = 'inline-flex';
        rightBtnCtrl.setState(L('➡️ Về Cổng Trước', '➡️ Back to Front Gate'), { right: true, streetReturn: true });
        crossBtnCtrl.el.style.display = 'none';
        return;
      }

      if (currentScene === 'school_back') {
        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.setState(L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true });
        rightBtnCtrl.el.style.display = 'none';
        crossBtnCtrl.el.style.display = 'none';
        return;
      }

      if (currentScene === 'sewer_front') {
        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.el.classList.add('is-sewer-nav');
        leftBtnCtrl.setState(L('⬆️ Leo Lên Cổng Sau', '⬆️ Climb to Back Gate'), { left: true });
        rightBtnCtrl.el.style.display = 'none';
        crossBtnCtrl.el.style.display = 'none';
        return;
      }

      if (currentScene === 'opposite_street') {
        leftBtnCtrl.el.style.display = 'none';
        rightBtnCtrl.el.style.display = 'none';
        crossBtnCtrl.el.style.display = 'inline-flex';
        crossBtnCtrl.setState(L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'));
        return;
      }

      // road_crossing
      leftBtnCtrl.el.style.display = 'none';
      rightBtnCtrl.el.style.display = 'none';
      crossBtnCtrl.el.style.display = 'none';
    };

    const syncActorsVisibility = () => {
      if (currentScene === 'school_front') {
        teo.setVisible(true);
        teo.setPos({ left: '10%', bottom: '13%', zIndex: 10 });
        principal.setVisible(true);
        guard.setVisible(true);
        femaleStudent.setVisible(!fairyRecruited);
        streetVendor.setVisible(false);
        maleStudent.setVisible(false);
      } else if (currentScene === 'school_street') {
        teo.setVisible(true);
        teo.setPos({ left: '48%', bottom: '13%', zIndex: 10 });
        principal.setVisible(false);
        guard.setVisible(false);
        femaleStudent.setVisible(false);
        streetVendor.setVisible(true);
        maleStudent.setVisible(false);
      } else if (currentScene === 'school_back') {
        teo.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
        principal.setVisible(false);
        guard.setVisible(false);
        femaleStudent.setVisible(false);
        streetVendor.setVisible(false);
        maleStudent.setVisible(false);
      } else if (currentScene === 'sewer_front') {
        teo.setVisible(true);
        teo.setPos({ left: '22%', bottom: '25%', zIndex: 10 });
        principal.setVisible(false);
        guard.setVisible(false);
        femaleStudent.setVisible(false);
        streetVendor.setVisible(false);
        maleStudent.setVisible(false);
      } else if (currentScene === 'opposite_street') {
        teo.setVisible(true);
        teo.setPos({ left: '11%', bottom: '13%', zIndex: 10 });
        principal.setVisible(false);
        guard.setVisible(false);
        femaleStudent.setVisible(false);
        streetVendor.setVisible(false);
        maleStudent.setVisible(!boyTransformed);
      } else {
        teo.setVisible(false);
        principal.setVisible(false);
        guard.setVisible(false);
        femaleStudent.setVisible(false);
        streetVendor.setVisible(false);
        maleStudent.setVisible(false);
      }
    };

    const hasCarriageSet = () =>
      inventory.has('co_xe_bi_do') &&
      inventory.has('tuan_ma') &&
      inventory.has('nguoi_lai_ngua');

    // ---------------------------------------------------------------------
    // CÁC BẪY THUA & CẢNH THẮNG CỔ TÍCH LỌ TÈO
    // ---------------------------------------------------------------------
    const triggerSimpleTrap = ({
      title,
      desc,
      teoMood = 'cry',
      teoLine,
      shake = 240,
      sound = 'lose',
      moveOpts = null
    }) => {
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      if (sound === 'zap') sfx.zap();
      else if (sound === 'clock') sfx.clock();
      else sfx.blip();
      if (shake) ctx.shakeStage(shake);
      teo.setMood(teoMood, teoLine);
      ctx.run(async () => {
        if (moveOpts) {
          await teo.moveTo(moveOpts);
          await teo.fadeOut(220);
        } else {
          await ctx.wait(950);
        }
        ctx.lose(title, desc);
      });
    };

    const triggerElectricFail = () => {
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(320);
      teo.el.classList.add('m68-charred');
      teo.setMood(
        'cry',
        L('Á Á Á!! Đang tiết 1 mà sờ cổng 220V cháy xém tóc luôn rồi!! ⚡😭', 'AAAHH!! Touching the 220V gate during Period 1 fried my hair!! ⚡😭')
      );
      principal.setMood(
        'rage',
        L('CÒN ĐỨNG ĐÓ SỜ CỔNG HẢ TÈO?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 📏⚡', 'STILL TOUCHING THE GATE, TÈO?! TO THE PRINCIPAL’S OFFICE NOW!! 📏⚡')
      );
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('⚡ GIẬT ĐIỆN 220V!', '⚡ 220V ELECTRIC SHOCK!'),
          L(
            'Không có phép màu Lọ Lem thì đừng liều chạm cổng điện 220V lúc 07:15 tiết 1 chứ Lọ Tèo ơi! ⚡🤡',
            'Don’t touch a live 220V gate at 07:15 Period 1 without your Cinderella magic first, Tèo-derella! ⚡🤡'
          )
        );
      });
    };

    const triggerCinderellaFinale = () => {
      if (ctx.isFinished() || busy || currentScene !== 'school_front') return;
      if (!hasCarriageSet() || !teoHasSlippers) return;

      busy = true;
      ctx.finish();
      inventory.clearSelection();
      leftBtnCtrl.el.style.display = 'none';
      rightBtnCtrl.el.style.display = 'none';
      crossBtnCtrl.el.style.display = 'none';

      // Tiêu thụ 3 đạo cụ triệu hồi để biến thành đoàn xe thực tế trước cổng
      inventory.remove('co_xe_bi_do');
      inventory.remove('tuan_ma');
      inventory.remove('nguoi_lai_ngua');

      sfx.combine();
      spawnMagicBurstAtEl(teo.el);

      // Cho Tiên Đỡ Đầu xuất hiện lại cạnh Tèo ăn mừng
      femaleStudent.setPos({ left: '34%', bottom: '13%', zIndex: 12 });
      femaleStudent.setVisible(true);
      femaleStudent.setMood(
        'troll',
        L(
          'ÚM BA LA XÌ BÙA!! Giày Pha Lê, Cỗ Xe Bí Đỏ, Tuấn Mã & Xà Ích trình diện trước cổng trường!! 🪄✨🎃',
          'BIBBIDI-BOBBIDI-BOO!! Glass Slippers, Pumpkin Carriage, Steed & Coachman, roll up to the gate!! 🪄✨🎃'
        )
      );

      // Đưa đoàn xe diễu hành vào từ rìa trái màn hình
      paradeEl.classList.add('show');
      void paradeEl.offsetWidth;

      ctx.run(async () => {
        await ctx.wait(120);
        paradeEl.classList.add('arrived');
        sfx.pickup();

        await ctx.wait(1100);
        principal.el.classList.add('m68-finale-speech');
        principal.setMood(
          'dizzy',
          L(
            'KHOAN ĐÃ CÁI GÌ ĐANG XẢY RA VẬY?! Xe bí đỏ?! Tuấn mã chuột cống?! Nam sinh làm xà ích?! Còn Tèo mang... GIÀY PHA LÊ?! Thầy lú luôn rồi — THÔI VÀO LỚP LẸ ĐI EM!! 😵‍💫🎃👠',
            'WAIT WHAT IS EVEN HAPPENING?! A pumpkin carriage?! A sewer-rat horse?! A classmate coachman?! And Tèo in... GLASS SLIPPERS?! My brain broke—JUST GO TO CLASS!! 😵‍💫🎃👠'
          )
        );
        guard.setMood(
          'stare',
          L(
            '... (Vô tri) Cổ tích Cô Bé Lọ Tèo bản 07:15 tiết 1 luôn... đỉnh thật sự 🗿✨',
            '... (Blank) 07:15 Period 1 Tèo-derella live action... truly peak 🗿✨'
          )
        );

        await ctx.wait(900);
        ctx.scene.setState('gateOpen', true);
        sfx.win();
        teo.setMood(
          'troll',
          L(
            'Hehe cảm ơn Tiên Đỡ Đầu nha!! Mang Giày Pha Lê đi cỗ xe Bí Đỏ vào lớp tiết 1 thôi!! 🤡👠🎃',
            'Hehe thanks, Fairy Godmother!! Strutting into Period 1 in Glass Slippers and a Pumpkin Carriage!! 🤡👠🎃'
          )
        );

        await ctx.wait(650);
        await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
        await teo.fadeOut(280);
        teo.say('');
        teo.setVisible(false);

        ctx.win(
          L('🎉 QUA MÀN 68!', '🎉 LEVEL 68 CLEARED!'),
          L(
            'Hóa thân Tèo Lọ Lem cùng đủ bộ Bí Đỏ, Chuột Cống và 👠 Giày Pha Lê khiến Hiệu Trưởng đứng hình mở cổng cho vào! 🤡🎃👠',
            'Full Tèo-derella glow-up with Pumpkin, Rat, and 👠 Glass Slippers—short-circuiting the Principal into opening the gate! 🤡🎃👠'
          )
        );
      });
    };

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    femaleStudent.onClick(
      () => {
        if (currentScene !== 'school_front' || busy || fairyRecruited || ctx.isFinished()) return;
        busy = true;
        fairyRecruited = true;
        sfx.pickup();
        spawnMagicBurstAtEl(femaleStudent.el);
        femaleStudent.setMood(
          'troll',
          L(
            'Ok chốt đơn! Tiết 3 tui mới học nên vào túi làm 🪄 Tiên Đỡ Đầu phù phép cho Tèo nhé! ✨',
            'Deal! My class is Period 3 so I’ll hop into your bag as your 🪄 Fairy Godmother! ✨'
          )
        );

        ctx.run(async () => {
          await ctx.wait(850);
          if (ctx.isFinished()) return;
          femaleStudent.setVisible(false);
          busy = false;
          inventory.add(FAIRY_ITEM);
          teo.setMood(
            'troll',
            L(
              'Ngon!! Có 🪄 Tiên Đỡ Đầu trong túi rồi! Giờ đi kiếm Quả Bí Đỏ (Phố), Con Chuột (Cống) và Nam Sinh (Bên Kia Đường) để phù phép thôi! 🎃🐀🏇',
              'Sweet!! Got 🪄 Fairy Godmother! Now let’s find the Pumpkin (Street), Rat (Sewer), and Boy (Opposite Street) to enchant! 🎃🐀🏇'
            )
          );
        });
      },
      { allowWithItem: true }
    );

    const guardLines = [
      L(
        '... (Vô tri) Nắp cống ở Cổng Sau hôm nay hổng có khóa... mà dưới đó có con chuột mập lắm 🗿🐀',
        '... (Blank) The Back Gate manhole isn’t locked today... and there’s a chubby rat down there 🗿🐀'
      ),
      L(
        '... (Vô tri) Cô bán xiên bên Phố Cổng Trường sáng nay ôm quả bí đỏ to đùng á cháu 🗿🎃',
        '... (Blank) The skewer vendor on School Street got a giant pumpkin this morning 🗿🎃'
      ),
      L(
        '... (Vô tri) Bên kia đường ngay trạm xe buýt có thằng Nam Sinh tiết 3 mới học đang đứng chill kìa 🗿🚌',
        '... (Blank) Across the street at the bus stop there’s a Period-3 boy just chilling 🗿🚌'
      )
    ];

    guard.onClick(
      () => {
        if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
        sfx.blip();
        guard.setMood('blank', guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );

    principal.onClick(() => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      if (hasCarriageSet() && teoHasSlippers) {
        triggerCinderellaFinale();
        return;
      }
      sfx.click();
      principal.setMood(
        'strict',
        L(
          'Tiết 1 đang học mà còn đứng mơ mộng cổ tích hả Tèo?! Đứng ngoài đó hết tiết luôn đi!! 📏😤',
          'Period 1 is already running and you’re daydreaming fairy tales?! Stay outside all period!! 📏😤'
        )
      );
    });

    principal.onUse(
      'tien_do_dau',
      () => {
        if (currentScene !== 'school_front' || busy || ctx.isFinished()) return false;
        busy = true;
        ctx.finish();
        sfx.combine();
        spawnMagicBurstAtEl(principal.el);
        applyPrincipalStepmotherOverlay();
        ctx.shakeStage(280);

        principal.setMood(
          'rage',
          L(
            'CÁI GÌ ĐÂY?! DÁM BIẾN HIỆU TRƯỞNG THÀNH MẸ KẾ ĐỘC ÁC HẢ TÈO?! VÀO PHÒNG HỘI ĐỒNG CHÉP PHẠT 1.000 LẦN NGAY!! 👑📏',
            'WHAT IS THIS?! DARE TURN THE PRINCIPAL INTO THE EVIL STEPMOTHER, TÈO?! TO THE OFFICE FOR 1,000 PENALTY LINES NOW!! 👑📏'
          )
        );
        teo.setMood(
          'cry',
          L(
            'Á đù phù phép nhầm phe phản diện rồi!! Chạy không kịp với cây thước của Mẹ Kế!! 😱📏',
            'Oops zapped the villain!! Can’t outrun the Stepmother’s wooden ruler!! 😱📏'
          )
        );

        ctx.run(async () => {
          await ctx.wait(1250);
          ctx.lose(
            L('👑 MẸ KẾ ĐỘC ÁC!!', '👑 EVIL STEPMOTHER!!'),
            L(
              'Dùng 🪄 Tiên Đỡ Đầu phù phép nhầm Thầy Hiệu Trưởng thành Mẹ Kế Độc Ác — thế là bị Thầy xách thước lùa thẳng vào Phòng Hội Đồng chép phạt 1.000 lần luôn!! 🤡👑📏',
              'Used 🪄 Fairy Godmother on the Principal and turned him into the Evil Stepmother—chased straight into detention for 1,000 penalty lines!! 🤡👑📏'
            )
          );
        });
        return false;
      },
      { consume: false }
    );

    principal.onWrongItem(selected => {
      if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
      if (hasCarriageSet() && teoHasSlippers) {
        triggerCinderellaFinale();
        return;
      }
      sfx.click();
      if (selected.id === 'bi_do') {
        principal.setMood('rage', L('Thầy không ăn canh bí đỏ sáng nay! Mang đi chỗ khác ngay!! 🎃📏', 'I’m not eating pumpkin soup this morning! Get that out of here!! 🎃📏'));
      } else if (selected.id === 'tien_do_dau') {
        principal.setMood('strict', L('Nữ sinh tiết 3 mới học thì ra ngoài kia đứng, đừng có giơ đũa phép vô mặt thầy!! 🪄📏', 'Period-3 student or not, stop waving a wand in my face!! 🪄📏'));
      } else if (hasCarriageSet() && !teoHasSlippers) {
        teo.setMood(
          'confused',
          L(
            'Khoan! Có đủ Xe Bí Đỏ, Tuấn Mã, Xà Ích rồi — nhưng điều kiện cuối là chọn 🪄 Tiên Đỡ Đầu bấm vào chính Tèo cho mang 👠 Giày Pha Lê đã!! 🤡🪄',
            'Wait! We have Carriage, Steed & Coachman—but first use 🪄 Fairy Godmother on Tèo himself to put on 👠 Glass Slippers!! 🤡🪄'
          )
        );
      } else {
        principal.setMood('strict', L('Đưa cái gì lộn xộn vậy?! Chưa đủ bộ làm thầy lú đâu nha Tèo!! 📏', 'What nonsense is that?! Not enough to confuse me yet, Tèo!! 📏'));
      }
    });

    // Tiên Đỡ Đầu bấm vào chính Tèo -> Giày Pha Lê (điều kiện cuối, override được!)
    teo.onUse(
      'tien_do_dau',
      () => {
        if (busy || inCrossing || ctx.isFinished()) return false;
        if (!teoHasSlippers) {
          teoHasSlippers = true;
          sfx.combine();
          spawnMagicBurstAtEl(teo.el);
          applyTeoSlippersOverlay();

          if (currentScene === 'school_front' && hasCarriageSet()) {
            triggerCinderellaFinale();
            return false;
          }

          teo.setMood(
            'troll',
            hasCarriageSet()
              ? L(
                'ÚM BA LA!! Tèo mang 👠 Giày Pha Lê + 👑 Vương Miện rồi!! Về Cổng Trước trình diễn trước mặt Thầy Hiệu Trưởng thôi!! ✨🤡',
                'POOF!! Tèo’s wearing 👠 Glass Slippers + 👑 Tiara!! Head back to the Front Gate to blow the Principal’s mind!! ✨🤡'
              )
              : L(
                'Á đù mang 👠 Giày Pha Lê lấp lánh lên chân luôn rồi!! Giờ kiếm đủ 🛷 Cỗ Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích về Cổng Trước là thắng chắc! ✨🤡',
                'Whoa I’ve got sparkling 👠 Glass Slippers on!! Now gather 🛷 Pumpkin Carriage + 🐎 Steed + 🎩 Coachman at the Front Gate to win! ✨🤡'
              )
          );
          return false;
        }

        if (currentScene === 'school_front' && hasCarriageSet()) {
          triggerCinderellaFinale();
        } else if (hasCarriageSet()) {
          sfx.click();
          teo.say(L('Đủ hết bộ Lọ Lem rồi! Về Cổng Trước triệu hồi xe ngựa thôi!! 🎃🐎🎩', 'Got the whole Cinderella set! Head back to the Front Gate!! 🎃🐎🎩'));
        } else {
          sfx.click();
          teo.say(L('Tèo mang 👠 Giày Pha Lê sẵn rồi! Kiếm đủ 🛷 Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích rồi về Cổng Trước nha! ✨', 'Already wearing 👠 Glass Slippers! Grab 🛷 Carriage + 🐎 Steed + 🎩 Coachman and head to the Front Gate! ✨'));
        }
        return false;
      },
      { consume: false }
    );

    teo.onClick(
      () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        if (currentScene === 'school_front' && hasCarriageSet() && teoHasSlippers) {
          triggerCinderellaFinale();
          return;
        }
        sfx.blip();
        if (hasCarriageSet() && !teoHasSlippers) {
          teo.setMood(
            'troll',
            L(
              'Đủ hết 🛷 Cỗ Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích rồi!! Giờ chọn 🪄 Tiên Đỡ Đầu bấm vào chính Tèo cho mang 👠 Giày Pha Lê là xong!! 🤡👠',
              'Got 🛷 Carriage + 🐎 Steed + 🎩 Coachman!! Now select 🪄 Fairy Godmother and click Tèo himself for 👠 Glass Slippers!! 🤡👠'
            )
          );
          return;
        }
        if (!fairyRecruited) {
          teo.say(L('Hỏi Nữ Sinh đứng trước cổng kìa — tiết 3 cậu ấy mới học, rủ làm 🪄 Tiên Đỡ Đầu giúp Tèo đi! 🤭', 'Ask the Girl at the gate—she only has Period 3, recruit her as 🪄 Fairy Godmother! 🤭'));
          return;
        }
        teo.say(
          L(
            'Đã có 🪄 Tiên Đỡ Đầu! Gom đủ 🎃 Bí Đỏ (Phố), 🐀 Chuột (Cống) & 🧑 Nam Sinh (Bên Kia Đường) rồi bấm Tiên Đỡ Đầu lên Tèo mang 👠 Giày Pha Lê nhé! ✨',
            'Got 🪄 Fairy Godmother! Enchant the 🎃 Pumpkin (Street), 🐀 Rat (Sewer) & 🧑 Boy (Opposite Street), then zap Tèo for 👠 Glass Slippers! ✨'
          )
        );
      },
      { allowWithItem: true }
    );

    streetVendor.onClick(
      () => {
        if (currentScene !== 'school_street' || busy || ctx.isFinished()) return;
        sfx.blip();
        streetVendor.say(
          pumpkinTaken
            ? L('Hết bí đỏ rồi cháu ơi, còn xiên bẩn 5k ăn đỡ hông? 🍢', 'Out of pumpkins kiddo, want 5k street skewers instead? 🍢')
            : L('Sáng nay cô nhập nhầm trái 🎃 Bí Đỏ khổng lồ nặng muốn sụn lưng — cháu lấy làm xe ngựa cổ tích thì lấy lẹ giùm cô đi!! 🎃🍢', 'Ordered a giant 🎃 Pumpkin by mistake this morning—take it off my hands if you need a fairy-tale prop!! 🎃🍢')
        );
      },
      { allowWithItem: true }
    );

    const maleLines = [
      L('Tiết 3 tui mới học nên ra trạm xe buýt ngắm xe cộ chill nè! Nhìn Tèo trễ tiết 1 mà cười xỉu 🤡🚌', 'I only have Period 3 so I’m chilling at the bus stop! Watching you late for Period 1 is hilarious 🤡🚌'),
      L('Gì? Rủ tui làm Xà Ích hả? Tui là học sinh chứ có phải xà ích đâu, trừ khi có phép màu... 😤', 'Wait, be a coachman?! I’m a student not a coachman—unless magic forces me... 😤')
    ];

    maleStudent.onClick(() => {
      if (currentScene !== 'opposite_street' || busy || boyTransformed || ctx.isFinished()) return;
      sfx.blip();
      maleStudent.setMood('troll', maleLines[maleIdx]);
      maleIdx = (maleIdx + 1) % maleLines.length;
    });

    maleStudent.onUse(
      'tien_do_dau',
      () => {
        if (currentScene !== 'opposite_street' || busy || boyTransformed || ctx.isFinished()) return false;
        busy = true;
        boyTransformed = true;
        sfx.combine();
        spawnMagicBurstAtEl(maleStudent.el);
        applyMaleCoachmanHatOverlay();

        maleStudent.setMood(
          'shock',
          L(
            'ỦAAA?! Tự dưng mọc đâu ra cái mũ xà ích hoàng gia trên đầu vậy?! Ép buộc lao động bằng phép thuật hả Tiên Đỡ Đầu!! 🎩🏇😱',
            'WHOAAA?! Where did this royal coachman top hat come from?! Is this magical forced labor, Fairy Godmother?! 🎩🏇😱'
          )
        );

        ctx.run(async () => {
          await ctx.wait(1100);
          if (ctx.isFinished()) return;
          maleStudent.setVisible(false);
          busy = false;
          inventory.add(COACHMAN_ITEM);
          teo.setMood(
            'troll',
            L(
              'Chốt đơn 🎩 Xà Ích (Nam Sinh tiết 3)!! Băng qua đường về Cổng Trước thôi! 🤡🏇',
              'Secured 🎩 Royal Coachman (Period-3 Boy)!! Let’s cross back to the Front Gate! 🤡🏇'
            )
          );
        });
        return false;
      },
      { consume: false }
    );

    maleStudent.onWrongItem(() => {
      if (currentScene !== 'opposite_street' || busy || boyTransformed || ctx.isFinished()) return;
      sfx.click();
      maleStudent.setMood(
        'normal',
        L('Đưa gì kỳ vậy? Phải có 🪄 Tiên Đỡ Đầu phù phép mới biến tui thành Xà Ích được nha! 🤡', 'What’s that? You need a 🪄 Fairy Godmother’s spell to turn me into a Coachman! 🤡')
      );
    });

    // ---------------------------------------------------------------------
    // HOTSPOT QUẢ BÍ ĐỎ Ở PHỐ CỔNG TRƯỜNG
    // ---------------------------------------------------------------------
    ctx.on(pumpkinEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_street' || busy || pumpkinTaken || ctx.isFinished()) return;
      const selected = inventory.getSelected();

      if (selected && selected.id === 'tien_do_dau') {
        pumpkinTaken = true;
        syncOverlays();
        sfx.combine();
        spawnMagicBurstAtEl(teo.el);
        inventory.add(CARRIAGE_ITEM);
        teo.setMood(
          'troll',
          L(
            'ÚM BA LA!! Phù phép 🎃 Quả Bí Đỏ thành 🛷 Cỗ Xe Bí Đỏ hoàng gia ngay tại chỗ luôn!! ✨',
            'BIBBIDI-BOBBIDI-BOO!! Zapped the 🎃 Pumpkin straight into a 🛷 Royal Pumpkin Carriage!! ✨'
          )
        );
        return;
      }

      if (selected) {
        inventory.flashMismatch?.();
        sfx.click();
        teo.say(L('Bấm tay không để nhặt 🎃 Bí Đỏ, hoặc chọn 🪄 Tiên Đỡ Đầu để phù phép nó nha!', 'Click bare-handed to pick up 🎃 Pumpkin, or use 🪄 Fairy Godmother on it!'));
        return;
      }

      pumpkinTaken = true;
      syncOverlays();
      inventory.add({
        id: 'bi_do',
        name: L('Quả Bí Đỏ', 'Giant Pumpkin'),
        icon: '🎃',
        desc: L('Bí đỏ siêu to ở Phố Cổng Trường — ghép với 🪄 Tiên Đỡ Đầu thành 🛷 Cỗ Xe Bí Đỏ!', 'Huge pumpkin from School Street—combine with 🪄 Fairy Godmother for a 🛷 Carriage!')
      });
      teo.setMood(
        'troll',
        fairyRecruited
          ? L('Lụm được 🎃 Quả Bí Đỏ rồi! Ghép với 🪄 Tiên Đỡ Đầu trong túi để biến thành 🛷 Cỗ Xe Bí Đỏ thôi! ✨', 'Grabbed 🎃 Giant Pumpkin! Combine with 🪄 Fairy Godmother in your bag for a 🛷 Carriage! ✨')
          : L('Lụm được 🎃 Quả Bí Đỏ siêu to rồi! Về Cổng Trước rủ Nữ Sinh làm 🪄 Tiên Đỡ Đầu phù phép nó thôi! ✨', 'Grabbed 🎃 Giant Pumpkin! Recruit the Girl at the Front Gate as 🪄 Fairy Godmother! ✨')
      );
    });

    // ---------------------------------------------------------------------
    // HOTSPOTS TỪNG CẢNH
    // ---------------------------------------------------------------------
    function bindFrontHotspots() {
      const s = ctx.scene;
      s.setState('gateOpen', false);

      const onGate = () => {
        if (currentScene !== 'school_front' || busy || ctx.isFinished()) return;
        if (hasCarriageSet() && teoHasSlippers) {
          triggerCinderellaFinale();
          return;
        }
        triggerElectricFail();
      };

      const onGateUse = selected => {
        if (currentScene !== 'school_front' || busy || ctx.isFinished()) return false;
        if (hasCarriageSet() && teoHasSlippers) {
          triggerCinderellaFinale();
          return false;
        }
        if (hasCarriageSet() && !teoHasSlippers) {
          sfx.click();
          teo.setMood(
            'confused',
            L(
              'Khoan! Đủ 🛷 Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích rồi — nhưng Tiên Đỡ Đầu phải bấm vào chính Tèo mang 👠 Giày Pha Lê đã mới chịu qua cổng!! 🤡🪄',
              'Hold on! We have Carriage + Steed + Coachman—now use 🪄 Fairy Godmother on Tèo himself for 👠 Glass Slippers first!! 🤡🪄'
            )
          );
          return false;
        }
        if (selected?.id === 'tien_do_dau') {
          sfx.click();
          teo.say(L('Đừng phù phép cái cổng 220V!! Phù phép Bí Đỏ, Chuột, Nam Sinh rồi bấm vô chính Tèo mang Giày Pha Lê nè! 🪄🤡', 'Don’t zap the 220V gate!! Enchant Pumpkin, Rat, Boy, and finally Tèo himself for Glass Slippers! 🪄🤡'));
          return false;
        }
        sfx.click();
        teo.say(L('Chưa đủ bộ Cô Bé Lọ Lem (Bí Đỏ + Tuấn Mã + Xà Ích + Giày Pha Lê) đâu, ra cổng là ăn giật 220V đó! ⚡', 'Not ready yet—gather Carriage + Steed + Coachman + Glass Slippers first! ⚡'));
        return false;
      };

      s.hotspot('#gate-doors').onClick(onGate);
      s.hotspot('#gate-lock').onClick(onGate);
      s.hotspot('#gate-doors').onUse(['tien_do_dau', 'co_xe_bi_do', 'tuan_ma', 'nguoi_lai_ngua', 'bi_do'], onGateUse, { consume: false });
      s.hotspot('#gate-lock').onUse(['tien_do_dau', 'co_xe_bi_do', 'tuan_ma', 'nguoi_lai_ngua', 'bi_do'], onGateUse, { consume: false });

      s.hotspot('#rules-board').onClick(() => {
        sfx.click();
        teo.say(L('Nội quy: "Đi trễ tiết 1 cấm vào trường — ngoại trừ trường hợp đặc biệt quá lú không giải thích nổi!" 📜🤡', 'Rulebook: "Late for Period 1 = barred, unless your entrance is too surreal to process!" 📜🤡'));
      });

      s.hotspot('#iced-tea').onClick(
        () => {
          sfx.click();
          guard.say(L('Trà đá nay hết đá rồi cháu, lo kiếm đồ cổ tích đi 🗿', 'Out of ice today, kid—go find your fairy-tale props 🗿'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#trash-can').onClick(() => {
        sfx.click();
        teo.say(L('Trong thùng rác toàn giấy nháp, không có giày pha lê đâu 🗑️👠', 'Only scrap paper in the trash—no glass slippers here 🗑️👠'));
      });
    }

    function bindStreetHotspots() {
      const s = ctx.scene;
      s.hotspot('#net-glass-door').onClick(() => {
        triggerSimpleTrap({
          title: L('🎮 BỎ HỌC ĐI NET!', '🎮 DITCHED SCHOOL FOR CYBER CAFE!'),
          desc: L(
            'Đang đóng vai Cô Bé Lọ Lem mà thấy bảng 5K/H là mắt sáng rực chui thẳng vào Cybernet Hỏa Long leo rank luôn — thua đúng bài truyền thống 🤡🎮',
            'Supposed to be Cinderella, yet one glance at the 5K/H sign and Tèo bolted straight into Fire Dragon Cyber Cafe—classic running-gag defeat 🤡🎮'
          ),
          teoMood: 'troll',
          teoLine: L(
            'Thôi tiết 1 trễ rồi... vào Cybernet Hỏa Long làm ván MOBA 5v5 5k/h cho đỡ buồn vậy!! 🎮🔥',
            'Period 1 is already lost... might as well grind a 5k/h MOBA 5v5 match at the Cyber Cafe!! 🎮🔥'
          ),
          shake: 0,
          moveOpts: { left: '16%', bottom: '20%', duration: 520 }
        });
      });
      s.hotspot('#photocopier').onClick(() => {
        sfx.click();
        teo.say(L('Không photo giấy tờ được đâu — nay phải chơi hệ cổ tích Lọ Lem mới qua được Thầy! 🖨️🪄', 'Photocopying won’t fool the Principal today—we need full Cinderella magic! 🖨️🪄'));
      });
      s.hotspot('#stationery-shelves').onClick(() => {
        sfx.click();
        teo.say(L('Nhà sách chỉ bán vở với thước kẻ, không có đũa phép đâu 📚🪄', 'Bookstore only sells notebooks and rulers, no magic wands 📚🪄'));
      });
      s.hotspot('#skewer-tray').onClick(() => {
        sfx.click();
        streetVendor.say(L('Xiên bẩn 5k một que, nhưng trái 🎃 Bí Đỏ bên cạnh cô cho miễn phí luôn đó! 🍢', 'Skewers are 5k, though that 🎃 Pumpkin next to me is totally free! 🍢'));
      });
    }

    function bindBackHotspots() {
      const s = ctx.scene;
      s.setState('gateOpen', false);
      s.hotspot('#back-manhole').setVisible(!manholeOpened);

      s.hotspot('#gate-doors').onClick(() => {
        sfx.click();
        teo.say(L('Cổng Sau khóa Inox cứng ngắc rồi — mà Nắp Cống hôm nay lại quên khóa nè! 🕳️', 'Back Gate is locked tight—though the Manhole cover wasn’t bolted today! 🕳️'));
      });

      s.hotspot('#left-wall').onClick(() => {
        triggerSimpleTrap({
          title: L('🐕 CHÓ DỮ SAU TƯỜNG!', '🐕 BEWARE THE GUARD DOG!'),
          desc: L(
            'Biển đã ghi "CÓ CHÓ DỮ... CHẮC VẬY" mà Tèo vẫn ráng trèo tường cổng sau — kết quả rách quần chạy tụt dép không kịp hóa Lọ Lem luôn!! 🐕🤡',
            'The sign literally warned about a guard dog, yet Tèo climbed the Back Gate wall anyway—chased right out of his shoes!! 🐕🤡'
          ),
          teoLine: L(
            'Ối giời ơi chó dữ thật hả trời!! Rách quần rồi cứu con với!! 🐕😭',
            'Yikes the guard dog IS real!! My uniform is ripped!! 🐕😭'
          ),
          sound: 'zap',
          shake: 300
        });
      });

      s.hotspot('#back-manhole').onClick(
        () => {
          if (manholeOpened) {
            sfx.click();
            enterSewerFront();
            return;
          }
          manholeOpened = true;
          s.hotspot('#back-manhole').setVisible(false);
          sfx.combine();
          ctx.shakeStage(200);
          syncOverlays();
          teo.setMood(
            'troll',
            L(
              'Ủa nắp cống nay hổng có khóa luôn?! Lật ra rồi — bấm xuống hố để chui xuống tìm Con Chuột thôi! 🕳️🐀',
              'Wait, the manhole wasn’t even locked today?! Flipped it open—click the hole to climb down for the Rat! 🕳️🐀'
            )
          );
        },
        { allowWithItem: true }
      );
    }

    ctx.on(openManholeEl, 'click', e => {
      e.stopPropagation();
      if (currentScene !== 'school_back' || busy || ctx.isFinished() || !manholeOpened) return;
      sfx.click();
      enterSewerFront();
    });

    function bindSewerFrontHotspots() {
      const s = ctx.scene;
      s.setState('lightOn', sewerFrontState.lightOn);
      s.setState('valveOpen', sewerFrontState.valveOpen);
      s.setState('ratPeeking', sewerFrontState.ratPeeking);
      s.setState('doorOpen', false);

      s.hotspot('#sewer-lamp').onClick(() => {
        sewerFrontState.lightOn = !sewerFrontState.lightOn;
        s.setState('lightOn', sewerFrontState.lightOn);
        sfx.click();
      });

      s.hotspot('#sewer-valve').onClick(() => {
        sewerFrontState.valveOpen = !sewerFrontState.valveOpen;
        s.setState('valveOpen', sewerFrontState.valveOpen);
        sfx.blip();
      });

      s.hotspot('#sewer-rat-hole').onClick(() => {
        if (ratTransformed) {
          sfx.click();
          teo.say(L('Hang chuột trống trơn — con chuột biến thành 🐎 Tuấn Mã trong túi mất tiêu rồi! ✨', 'Empty rat hole—that rat already became a 🐎 Royal Steed in your bag! ✨'));
          return;
        }
        sfx.blip();
        teo.setMood(
          'confused',
          fairyRecruited
            ? L('Chít chít! Con chuột cống ló đầu ra kìa — chọn 🪄 Tiên Đỡ Đầu trong túi bấm vào nó để hóa thành Tuấn Mã liền!! 🐀➡️🐎', 'Squeak! There’s the sewer rat—select 🪄 Fairy Godmother and zap it into a Royal Steed!! 🐀➡️🐎')
            : L('Con chuột cống béo ú ló đầu ra kìa! Phải về Cổng Trước rủ Nữ Sinh làm 🪄 Tiên Đỡ Đầu xuống đây phù phép nó thành Ngựa! 🐀✨', 'A chubby sewer rat! Go recruit the Girl at the Front Gate as 🪄 Fairy Godmother to zap it into a Horse! 🐀✨')
        );
      });

      s.hotspot('#sewer-rat-hole').onUse(
        'tien_do_dau',
        () => {
          if (currentScene !== 'sewer_front' || busy || ratTransformed || ctx.isFinished()) return false;
          ratTransformed = true;
          sewerFrontState.ratPeeking = false;
          s.setState('ratPeeking', false);
          sfx.combine();
          ctx.shakeStage(220);
          spawnMagicBurstAtEl(s.hotspot('#sewer-rat-hole').el);
          inventory.add(STEED_ITEM);
          teo.setMood(
            'troll',
            L(
              'ÚM BA LA!! Con chuột cống hóa thành 🐎 Tuấn Mã oai phong luôn rồi (hơi thoang thoảng mùi cống xíu nhưng kệ 🤡)!! 🐀➡️🐎✨',
              'BIBBIDI-BOBBIDI-BOO!! The sewer rat turned into a majestic 🐎 Royal Steed (smells faintly like sewer, oh well 🤡)!! 🐀➡️🐎✨'
            )
          );
          return false;
        },
        { consume: false }
      );

      s.hotspot('#sewer-ladder').onClick(() => {
        sfx.click();
        enterSchoolBack();
      });

      s.hotspot('#sewer-steel-door').onClick(() => {
        sfx.click();
        teo.say(L('Cửa Nhà Kho hàn chết luôn rồi — mục tiêu dưới cống là Con Chuột trong hang kia kìa! 🐀', 'Warehouse door is welded shut—our target down here is that Rat in the hole! 🐀'));
      });

      s.hotspot('#sewer-door-keypad').onClick(() => {
        sfx.click();
        teo.say(L('Bảng mã tắt nguồn rồi, khỏi bấm! 🔒', 'Keypad is offline! 🔒'));
      });

      s.hotspot('#sewer-floating-log').onClick(() => {
        triggerSimpleTrap({
          title: L('🐊 TÕM XUỐNG KÊNH CỐNG!', '🐊 FELL INTO THE SEWER CANAL!'),
          desc: L(
            'Biển "CẤM BƠI — CÓ CÁ SẤU" treo lù lù trên tường mà Tèo vẫn nhảy lên khúc gỗ trôi, trượt chân rơi tõm xuống nước cống xanh lè luôn!! 🐊💦',
            'Despite the giant "NO SWIMMING — CROCODILES" sign, Tèo hopped onto the floating log and splashed straight into the murky sewer canal!! 🐊💦'
          ),
          teoLine: L(
            'Ủa khúc gỗ xoay vòng tròn rồi — Á Á Á RỚT XUỐNG CỐNG RỒI!! 🐊💦',
            'Wait the log is spinning—WHOAAA SPLASH!! 🐊💦'
          ),
          sound: 'zap',
          shake: 280
        });
      });

      s.hotspot('#sewer-sign').onClick(() => {
        sfx.click();
        teo.say(L('"Cấm bơi — có cá sấu... chắc vậy"... may mà chỉ cần con chuột thôi 🐊', '"No swimming — crocodiles... probably"... glad we only need the rat 🐊'));
      });

      s.hotspot('#sewer-junk-pile').onClick(() => {
        sfx.click();
        teo.say(L('Chiếc sneaker cũ rách bươm này không phải giày pha lê đâu nha! 👟❌', 'This soggy old sneaker is definitely NOT a glass slipper! 👟❌'));
      });
    }

    function bindOppositeHotspots() {
      const s = ctx.scene;
      s.setState('oilSpillVisible', true);
      s.setState('airPumpRunning', false);

      const onBusStop = () => {
        if (currentScene !== 'opposite_street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.say(L('Xe buýt 08 còn 99 phút nữa mới tới — tự chế xe ngựa bí đỏ chạy còn lẹ hơn! 🚌🎃', 'Bus 08 is 99 minutes out—a pumpkin carriage is way faster! 🚌🎃'));
      };
      s.hotspot('#bus-stop-pole').onClick(onBusStop, { allowWithItem: true });
      s.hotspot('#bus-led-board').onClick(onBusStop, { allowWithItem: true });
      s.hotspot('#bus-route-board').onClick(onBusStop, { allowWithItem: true });

      s.hotspot('#bus-bench').onClick(() => {
        triggerSimpleTrap({
          title: L('🖌️ DÍNH SƠN ƯỚT!', '🖌️ WET PAINT DISASTER!'),
          desc: L(
            'Tờ giấy ghi to đùng "SƠN CHƯA KHÔ!" mà vẫn ngồi nghỉ mệt — quần đồng phục dính sơn xanh lè khỏi hóa trang Cô Bé Lọ Lem đi học luôn!! 🖌️🤡',
            'Giant "WET PAINT!" sign right on the bench and Tèo still sat on it—uniform ruined, Cinderella cosplay cancelled!! 🖌️🤡'
          ),
          teoLine: L(
            'Á đù dính sơn ướt đầy mông luôn rồi!! Hỏng hết bộ đồ Lọ Lem!! 🖌️😭',
            'Nooo wet paint all over my pants!! My Cinderella outfit is ruined!! 🖌️😭'
          ),
          shake: 200
        });
      });

      s.hotspot('#oil-spill').onClick(() => {
        triggerSimpleTrap({
          title: L('🛢️ TRƯỢT VŨNG NHỚT!', '🛢️ OIL SPILL WIPEOUT!'),
          desc: L(
            'Chưa kịp mang giày pha lê mà đã giẫm lên vũng nhớt đen của Chú Tư — Tèo trượt patin không phanh bay thẳng vào lùm cây!! 🛢️💥',
            'Stepped right onto Uncle Tư’s black oil spill without glass slippers—Tèo hydroplaned straight into the bushes!! 🛢️💥'
          ),
          teoLine: L(
            'Ối giời ơi trơn quá trượt vũng nhớt sấp mặt rồi!! 🛢️😱',
            'Whoa way too slippery—eating pavement on the oil spill!! 🛢️😱'
          ),
          sound: 'zap',
          shake: 260
        });
      });

      s.hotspot('#tire-stack').onClick(() => {
        sfx.click();
        teo.say(L('Chú Tư đi ăn sáng rồi, lốp xe nặng lắm không làm bánh xe bí đỏ được đâu 🛞', 'Uncle Tư’s out for breakfast, and those tires are way too heavy for a pumpkin coach 🛞'));
      });
    }

    // ---------------------------------------------------------------------
    // CHUYỂN CẢNH TỔNG HỢP
    // ---------------------------------------------------------------------
    function enterSchoolFront() {
      currentScene = 'school_front';
      ctx.setScene('school_front');
      bindFrontHotspots();
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();
      if (hasCarriageSet() && !teoHasSlippers) {
        teo.setMood(
          'troll',
          L(
            'Đủ 🛷 Cỗ Xe Bí Đỏ + 🐎 Tuấn Mã + 🎩 Xà Ích rồi!! Giờ chọn 🪄 Tiên Đỡ Đầu bấm vào chính Tèo để mang 👠 Giày Pha Lê là chốt hạ!! 🤡👠',
            'Got 🛷 Carriage + 🐎 Steed + 🎩 Coachman!! Now select 🪄 Fairy Godmother and click Tèo himself for 👠 Glass Slippers!! 🤡👠'
          )
        );
      } else if (hasCarriageSet() && teoHasSlippers) {
        teo.setMood(
          'troll',
          L(
            'Đủ cả Giày Pha Lê lẫn bộ Xe Ngựa Lọ Lem rồi! Bấm vào Tèo hoặc Cổng Trường để khai màn cổ tích nào!! 🎃👠',
            'Glass Slippers AND full Royal Carriage ready! Click Tèo or the Gate to launch the fairy-tale finale!! 🎃👠'
          )
        );
      }
    }

    function enterSchoolStreet() {
      currentScene = 'school_street';
      ctx.setScene('school_street');
      bindStreetHotspots();
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();
    }

    function enterSchoolBack() {
      currentScene = 'school_back';
      ctx.setScene('school_back');
      bindBackHotspots();
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();
    }

    function enterSewerFront() {
      currentScene = 'sewer_front';
      ctx.setScene('sewer_front');
      bindSewerFrontHotspots();
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();
    }

    function enterOppositeStreet() {
      currentScene = 'opposite_street';
      ctx.setScene('opposite_street');
      bindOppositeHotspots();
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();
    }

    function startRoadCrossing(direction) {
      inCrossing = true;
      currentScene = 'road_crossing';
      syncActorsVisibility();
      syncNavButtons();
      syncOverlays();

      crossingCtrl.start({
        direction,
        onBeforeStart: () => {
          inCrossing = true;
        },
        onBack: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          if (direction === 'to_opposite') {
            enterSchoolFront();
          } else {
            enterOppositeStreet();
          }
        },
        onCrash: isNinjaLead => {
          inCrossing = false;
          ctx.lose(
            isNinjaLead
              ? L('🛵 NINJA LEAD PHÁ ĐÁM CỔ TÍCH!!', '🛵 NINJA LEAD CRASHED THE FAIRY TALE!!')
              : L('🚗 CHƯA TỚI NỬA ĐÊM ĐÃ BAY MÀU!!', '🚗 WIPED OUT BEFORE MIDNIGHT!!'),
            L(
              'Lọ Tèo băng qua đường không chịu nhìn xe nên bị tông văng mất tiêu luôn cả giày dép rồi!! 🤡💥',
              'Tèo-derella forgot to look both ways and got launched right out of his shoes!! 🤡💥'
            )
          );
        },
        onSuccess: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          if (direction === 'to_opposite') {
            enterOppositeStreet();
          } else {
            enterSchoolFront();
          }
        }
      });
    }

    enterSchoolFront();
  }
};
