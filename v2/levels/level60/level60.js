import { createRoadCrossingController } from '../../assets/roadCrossingGame.js';
import { createPassingBusFg, createSceneSwitchBtn } from '../../shared/ui.js';
import { observeStageLayout, worldToStage } from '../../shared/layout.js';

export const level60 = {
  id: 'level_60',
  styles: [new URL('./level60.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 60: Tiệc Kem Căn Tin (Part 3 Finale)',
    en: 'Level 60: Canteen Ice Cream Party (Part 3 Finale)'
  },
  hint: {
    vi: 'Cô Căn Tin tặng 1 ly kem miễn phí trước cổng ngày Tổng Kết Part 3! Đi quanh trường kiếm đúng 1 nguyên liệu bá đạo nhất (nhưng mấy món đồ uống/xiên que dễ kiếm đều là bẫy đấy nhé!) 🍦🍈🤡',
    en: 'Canteen Auntie is making 1 FREE ice cream cone for Part 3 Finale! Hunt around campus for the ONE secret ingredient—beware, all the obvious snacks and drinks are hilarious traps! 🍦🍈🤡'
  },
  hints: [
    {
      vi: 'Tèo khôn lỏi quyết không chịu vào cổng tay không khi trước cổng đang phát KEM FREE! Nhưng đồ từ Trà Đá Bảo Vệ, Bụi Cây/Thùng Rác các cổng, Phố Cổng Trường, "Siro Cầu Vồng", Socola của A Kiệt (đón xe từ Phường Hết Tiền) hay thậm chí bấm Debug 🐞 đều là BẪY HÀI khi đem xay kem!',
      en: 'Tèo refuses to walk past FREE ice cream empty-handed! Yet Guard’s Iced Tea, Trash Cans, Hedges, Street Food, Garage "Rainbow Syrup", A Jie’s Chocolate (from Broke Ward), and even the Debug button 🐞 are all hilarious TRAP ingredients!'
    },
    {
      vi: 'Thử sang Bên Kia Đường hỏi Chú Tư Sửa Xe, hoặc lùng sang khu Cổng Sau trường! Có một loại quả xanh xù xì mùi "đậm đà bản sắc" đang giấu kỹ trong tán Cây Xanh Sau Tường (#back-trees) — vạch lá ra mới thấy!',
      en: 'Cross the street to ask Uncle Tư, or inspect the Back Gate! A knobby green fruit with a legendary "aroma" is tucked inside the Back Wall Tree canopy (#back-trees)—rustle the leaves to drop it!'
    },
    {
      text: {
        vi: '1) Sang Cổng Sau (➡️ Sang Cổng Sau), bấm vào tán Cây Xanh Sau Tường (#back-trees) hoặc chùm lá lấp ló để làm rớt rồi nhặt 🍈 Trái Nhàu.\n2) Về Cổng Trước, chọn 🍈 Trái Nhàu đưa cho Cô Căn Tin (hoặc Quầy Kem) xay thành Kem Trái Nhàu "mời" Thầy Hiệu Trưởng để phá đảo Part 3!',
        en: '1) Go to Back Gate (➡️ Back Gate), click the Tree canopy (#back-trees) / peeking leaves to drop and pick up 🍈 Noni Fruit.\n2) Return to Front Gate, give 🍈 Noni Fruit to Canteen Auntie / Ice Cream Cart to blend Noni Ice Cream and clear Part 3!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.inCrossing) {
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe qua đường!', '⬆️ / ⬇️ Dodge traffic!') }];
        }

        if (!inv.has('trai_nhau')) {
          if (s.currentScene === 'street') {
            return [{ el: '#scene-switch-right', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Return to Front Gate!') }];
          }
          if (s.currentScene === 'opposite') {
            return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Băng qua đường về trường!', '1️⃣ Cross back to school!') }];
          }
          if (s.currentScene === 'front') {
            return [{ el: '#scene-switch-right', label: ctx.L('1️⃣ Sang Cổng Sau tìm Trái Nhàu!', '1️⃣ Go to Back Gate!') }];
          }
          if (!s.noniRevealed) {
            return [{ el: s.noniEl, label: ctx.L('1️⃣ Vạch tán lá lấy Trái Nhàu!', '1️⃣ Rustle leaves for Noni Fruit!') }];
          }
          return [{ el: s.noniEl, label: ctx.L('1️⃣ Nhặt 🍈 Trái Nhàu vừa rớt!', '1️⃣ Pick up 🍈 Noni Fruit!') }];
        }

        if (s.currentScene === 'back') {
          return [{ el: '#scene-switch-left', label: ctx.L('2️⃣ Về Cổng Trước làm kem!', '2️⃣ Return to Front Gate!') }];
        }
        if (s.currentScene === 'street') {
          return [{ el: '#scene-switch-right', label: ctx.L('2️⃣ Về Cổng Trước làm kem!', '2️⃣ Return to Front Gate!') }];
        }
        if (s.currentScene === 'opposite') {
          return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Băng qua đường về trường!', '2️⃣ Cross back to school!') }];
        }
        if (inv.getSelected()?.id !== 'trai_nhau') {
          return [{ selector: '.tk-inv-slot[data-item-id="trai_nhau"]', label: ctx.L('2️⃣ Chọn 🍈 Trái Nhàu!', '2️⃣ Select 🍈 Noni Fruit!') }];
        }
        return [{ el: s.canteenEl, label: ctx.L('2️⃣ Đưa Cô Căn Tin xay kem miễn phí!', '2️⃣ Give to Canteen Auntie!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Nay bế giảng Part 3 cô căn tin phát kem miễn phí kìa... mà đừng chôm ly trà đá của tui làm kem nha 🗿🧊',
        en: 'Canteen Auntie is giving out free ice cream for Part 3 Finale... just don’t blend my iced tea 🗿🧊'
      }
    },
    principal: {
      left: '69%',
      bottom: '13%',
      zIndex: 11,
      mood: 'troll',
      speech: {
        vi: 'Ồ hôm nay Tổng Kết Part 3 đi sớm đấy Tèo! Cổng mở sẵn rồi, vào sân luôn đi... nhớ đừng mang đồ ăn quái dị vô trường nhé! 📏🤡',
        en: 'Early for the Part 3 Finale, Tèo! Gate’s wide open—come on in, just no weird mystery food inside campus! 📏🤡'
      }
    },
    teo: {
      left: '10%',
      bottom: '13%',
      zIndex: 10,
      mood: 'troll',
      speech: {
        vi: '06:45 siêu sớm ngày Tổng Kết Part 3! Ủa Cô Căn Tin mở quầy KEM FREE trước cổng kìa!! Đã miễn phí là phải húp 1 ly trước khi vô lớp!! 🍦🤡',
        en: '06:45 super early for Part 3 Finale! Wait—Canteen Auntie has a FREE ICE CREAM stand?! Never walk past free food!! 🍦🤡'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'street' | 'back' | 'opposite' | 'crossing'
    let inCrossing = false;
    let busy = false;
    let busAnimating = false;
    let gateWarned = false;
    let noniRevealed = false;
    let tookNoni = false;
    let tookLorem = false;
    let guardIdx = 0;
    const collectedTraps = new Set();

    stageEl.classList.add('m60-wrap-inv');
    ctx.scene.setState('gateOpen', true);
    ctx.scene.setState('icedTeaVisible', true);
    hud.setBadge(L('⏰ 06:45 (SỚM!)', '⏰ 06:45 (EARLY!)'), {
      variant: 'success',
      date: L('Thứ 6, 22/05/20XX', 'Fri, 22/05/20XX')
    });

    const TRAP_ITEMS = {
      tra_da: {
        name: L('Ly Trà Đá Bảo Vệ', 'Guard’s Iced Tea'),
        icon: '🧊',
        desc: L('Mát lạnh sảng khoái — mang cho Cô Căn Tin xay thử thành Kem Đá Bào xem sao?', 'Ice-cold tea—maybe Canteen Auntie can blend it into Shaved Ice Cream?')
      },
      tra_dai_truoc: {
        name: L('Trái Dại Bụi Đường', 'Wild Roadside Berries'),
        icon: '🫐',
        desc: L('Mọc trong bụi hoa trước cổng — Tèo nhất quyết tin đây là Việt Quất hữu cơ!', 'Picked from the front hedge—Tèo insists these are organic blueberries!')
      },
      sua_het_dat: {
        name: L('Bịch Sữa Tươi 2022', 'Expired 2022 Milk Pouch'),
        icon: '🥛',
        desc: L('Lụm nguyên bịch trong thùng rác cổng trước — nhìn vẫn còn trắng tinh?!', 'Pulled from the front trash can—still looks kinda white?!')
      },
      tra_tac: {
        name: L('Trà Tắc Siêu Chua', 'Extra-Sour Kumquat Tea'),
        icon: '🍋',
        desc: L('Chua ngọt giải nhiệt — đem xay kem chắc mát rượi luôn hả ta?', 'Sweet & sour refresher—wonder how it tastes blended into ice cream?')
      },
      xien_ban: {
        name: L('Xiên Bẩn Thập Cẩm', 'Mystery Street Skewers'),
        icon: '🍢',
        desc: L('Món khoái khẩu cổng trường — làm "Kem Sinh Tố Xiên Bẩn" chắc độc nhất vô nhị!', 'Campus legend—blended "Street Skewer Ice Cream" would definitely break the internet!')
      },
      tuong_ot: {
        name: L('Chai Tương Ớt Siêu Cay', 'Hellfire Chili Sauce'),
        icon: '🌶️',
        desc: L('Đỏ rực kích thích vị giác — xay kem làm thử thách TikTok?', 'Blazing red—blend into spicy TikTok challenge ice cream?')
      },
      siro_nhot: {
        name: L('"Siro" Nhớt Cầu Vồng', '"Rainbow" Garage Syrup'),
        icon: '🛢️',
        desc: L('Lấp lánh bảy sắc cầu vồng trước tiệm sửa xe — Tèo thề nhìn giống Siro Kỳ Lân cực kỳ?!', 'Shimmering seven colors outside the mechanic shop—Tèo swears it looks like Unicorn Syrup?!')
      },
      socola_dang: {
        name: L('Socola Đắng Nghét', '99.9% Bitter Chocolate'),
        icon: '🍫',
        desc: L('Quà A Kiệt bắt xe buýt từ Phường Hết Tiền qua tặng — 99.9% cacao vì hết tiền mua đường!', 'Gift from A Jie on the Broke Ward bus—99.9% cocoa because he ran out of sugar money!')
      },
      la_dai_sau: {
        name: L('Cỏ Dại "Matcha" Vỉa Hè', 'Sidewalk "Matcha" Weeds'),
        icon: '🌿',
        desc: L('Bụi cỏ xanh rì ở Cổng Sau — Tèo khăng khăng là bột Matcha Nhật Bản nguyên lá!', 'Lush back-alley weeds—Tèo swears it’s artisan Japanese Matcha!')
      },
      chuoi_thiu: {
        name: L('Chuối Đen Ủ Men', 'Fermented Black Banana'),
        icon: '🍌',
        desc: L('Moi từ thùng rác Cổng Sau — vỏ đen sì nhưng Tèo bảo làm kem chuối số 1!', 'Rescued from Back Gate trash—pitch-black peel, claimed to be top-tier banana gelato!')
      },
      trai_lorem: {
        name: L('Trái Lorem Ipsum', 'Lorem Ipsum Fruit'),
        icon: '🔣',
        desc: L('Văng ra từ nút Debug 🐞! Vị "Lorem ipsum dolor sit amet" — dev chưa kịp viết xong code!', 'Glitched out of Debug 🐞! Flavored "Lorem ipsum dolor sit amet"—definitely untested in prod!')
      }
    };

    const collectTrapItem = (id, alreadyLine, pickedLine, afterPickup) => {
      if (collectedTraps.has(id)) {
        sfx.click();
        teo.say(alreadyLine);
        return false;
      }
      const def = TRAP_ITEMS[id];
      if (!def) return false;
      collectedTraps.add(id);
      sfx.pickup();
      inventory.add({ id, ...def });
      teo.setMood('troll', pickedLine);
      afterPickup?.();
      return true;
    };

    // ---------------------------------------------------------------------
    // NHÂN VẬT CÁC CẢNH
    // ---------------------------------------------------------------------
    const canteenAunt = ctx.spawn('canteen_aunt', {
      left: '42%',
      bottom: '13%',
      zIndex: 10,
      width: 'clamp(96px, 9.6vw, 134px)',
      height: 'clamp(136px, 13.6vw, 190px)',
      mood: 'troll',
      speech: L(
        'Mừng bế giảng Part 3!! Cô làm KEM MIỄN PHÍ cho học sinh đi sớm! Con đi kiếm 1 nguyên liệu quanh trường về đây cô xay tặng cho 1 ly!! 🍦🎁',
        'Happy Part 3 Finale!! Free custom ice cream for early students! Bring me 1 ingredient from around campus and I’ll blend it!! 🍦🎁'
      )
    });

    const streetVendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      mood: 'normal',
      speech: ''
    });
    streetVendor.setVisible(false);

    const repairman = ctx.spawn('repairman', {
      left: '68%',
      bottom: '14%',
      zIndex: 10,
      width: 'clamp(98px, 9.8vw, 136px)',
      height: 'clamp(136px, 13.6vw, 190px)',
      mood: 'normal',
      speech: ''
    });
    repairman.setVisible(false);

    const aKiet = ctx.spawn('cn_vlogger', {
      left: '25%',
      bottom: '13%',
      zIndex: 11,
      width: 'clamp(98px, 9.8vw, 136px)',
      height: 'clamp(136px, 13.6vw, 190px)',
      mood: 'normal',
      speech: ''
    });
    aKiet.setVisible(false);

    // ---------------------------------------------------------------------
    // OVERLAYS: Quầy Kem Free, Trái Nhàu giấu ở Cổng Sau, Khói thum thủm
    // ---------------------------------------------------------------------
    const standEl = document.createElement('div');
    standEl.id = 'm60-icecream-stand';
    standEl.setAttribute('role', 'button');
    standEl.setAttribute('aria-label', L('Quầy Kem Miễn Phí Cô Căn Tin', 'Canteen Free Ice Cream Cart'));
    standEl.innerHTML = `
      <svg viewBox="0 0 124 112" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="62" cy="105" rx="46" ry="5.5" fill="rgba(15,23,42,0.22)" />
        <!-- Thân xe kem sọc hồng-trắng -->
        <rect x="20" y="52" width="84" height="44" rx="8" fill="#fdf2f8" stroke="#0f172a" stroke-width="3.2" />
        <path d="M22 66 H102" stroke="#ec4899" stroke-width="5" />
        <rect x="28" y="72" width="68" height="17" rx="4" fill="#facc15" stroke="#0f172a" stroke-width="2" />
        <text x="62" y="84" text-anchor="middle" fill="#991b1b" font-family="'Segoe UI', sans-serif" font-size="9.2" font-weight="900">KEM FREE 0Đ</text>
        <!-- Máy xay kem & ly ốc quế trên mặt quầy -->
        <rect x="16" y="45" width="92" height="10" rx="4" fill="#f472b6" stroke="#0f172a" stroke-width="2.8" />
        <rect x="30" y="25" width="24" height="20" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="2.4" />
        <polygon points="34,25 50,25 48,10 36,10" fill="#e0f2fe" stroke="#0f172a" stroke-width="2.2" />
        <rect x="34" y="6" width="16" height="5" rx="2" fill="#ec4899" stroke="#0f172a" stroke-width="2" />
        <polygon points="75,45 87,45 81,28" fill="#f59e0b" stroke="#0f172a" stroke-width="2" />
        <circle cx="81" cy="24" r="7" fill="#fbcfe8" stroke="#0f172a" stroke-width="2" />
        <circle cx="81" cy="17" r="3" fill="#dc2626" />
        <!-- Bánh xe -->
        <circle cx="36" cy="99" r="7" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="88" cy="99" r="7" fill="#334155" stroke="#0f172a" stroke-width="2.5" />
      </svg>
    `;
    ctx.overlay(standEl);

    const noniEl = document.createElement('div');
    noniEl.id = 'm60-noni-spot';
    noniEl.setAttribute('role', 'button');
    noniEl.setAttribute('aria-label', L('Tán lá ẩn giấu Trái Nhàu', 'Leaves hiding Noni Fruit'));
    ctx.overlay(noniEl);

    const renderNoniSvg = () => {
      if (tookNoni || currentScene !== 'back') {
        noniEl.style.display = 'none';
        return;
      }
      noniEl.style.display = 'block';
      if (!noniRevealed) {
        // Giấu lấp ló nửa quả xanh sần sùi sau chùm lá trên tán cây sau tường
        noniEl.innerHTML = `
          <svg viewBox="0 0 72 64" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <!-- Nửa Trái Nhàu lấp ló phía sau lá -->
            <g transform="translate(26,18) rotate(-14)">
              <ellipse cx="14" cy="14" rx="11" ry="14" fill="#84cc16" stroke="#0f172a" stroke-width="2.4" />
              <circle cx="10" cy="10" r="1.7" fill="#3f6212" />
              <circle cx="17" cy="14" r="1.7" fill="#3f6212" />
              <circle cx="12" cy="19" r="1.7" fill="#3f6212" />
            </g>
            <!-- Chùm lá che gần hết -->
            <ellipse cx="22" cy="30" rx="16" ry="10" transform="rotate(-24 22 30)" fill="#16a34a" stroke="#0f172a" stroke-width="2.4" />
            <ellipse cx="44" cy="34" rx="14" ry="9" transform="rotate(20 44 34)" fill="#22c55e" stroke="#0f172a" stroke-width="2.4" />
            <ellipse cx="32" cy="42" rx="15" ry="9" fill="#15803d" stroke="#0f172a" stroke-width="2.4" />
          </svg>
        `;
      } else {
        // Đã rớt xuống chân tường -> lộ nguyên quả Trái Nhàu sần sùi + vệt mùi xanh!
        noniEl.innerHTML = `
          <svg viewBox="0 0 64 58" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <ellipse cx="32" cy="49" rx="19" ry="5" fill="rgba(15,23,42,0.28)" />
            <path d="M18 14 Q14 7 19 2 M32 10 Q28 4 33 0 M45 14 Q42 7 47 2" fill="none" stroke="#84cc16" stroke-width="2.4" stroke-linecap="round" opacity="0.88" />
            <g transform="translate(17,15) rotate(16 15 16)">
              <path d="M15 2 C25 2, 29 14, 26 24 C24 32, 16 36, 10 34 C3 32, 2 20, 5 11 C7 5, 10 2, 15 2 Z" fill="#a3e635" stroke="#0f172a" stroke-width="2.8" />
              <circle cx="12" cy="10" r="2" fill="#4d7c0f" />
              <circle cx="20" cy="12" r="2" fill="#4d7c0f" />
              <circle cx="15" cy="19" r="2.2" fill="#4d7c0f" />
              <circle cx="10" cy="24" r="1.8" fill="#4d7c0f" />
              <circle cx="21" cy="24" r="2" fill="#4d7c0f" />
              <circle cx="14" cy="29" r="1.8" fill="#4d7c0f" />
              <path d="M15 2 L16 -4" stroke="#78350f" stroke-width="3" stroke-linecap="round" />
            </g>
          </svg>
        `;
      }
    };

    const stinkFxEl = document.createElement('div');
    stinkFxEl.id = 'm60-stink-fx';
    stinkFxEl.innerHTML = `
      <svg viewBox="0 0 180 120" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#84cc16" stroke-width="4" stroke-linecap="round" opacity="0.88">
          <path d="M26 95 Q12 68 32 45 Q52 22 40 6" />
          <path d="M72 104 Q56 72 80 48 Q104 24 88 4" />
          <path d="M122 96 Q106 70 130 50 Q154 30 142 10" />
        </g>
        <circle cx="54" cy="30" r="10" fill="#bef264" opacity="0.55" />
        <circle cx="106" cy="40" r="13" fill="#a3e635" opacity="0.5" />
        <circle cx="146" cy="24" r="9" fill="#bef264" opacity="0.55" />
      </svg>
    `;
    ctx.overlay(stinkFxEl);

    const bsodEl = document.createElement('div');
    bsodEl.id = 'm60-bsod';
    bsodEl.innerHTML = `
      <div class="m60-bsod-sad">:(</div>
      <div class="m60-bsod-msg">
        ${L(
          'TEO_DI_HOC_TRE.EXE đã gặp sự cố nghiêm trọng sau khi Tèo ăn kem vị "Lorem ipsum dolor sit amet" chưa viết code xong.',
          'Your TEO_DI_HOC_TRE.EXE ran into a fatal problem after eating unlocalized "Lorem ipsum dolor sit amet" ice cream.'
        )}
      </div>
      <div class="m60-bsod-pct" id="m60-bsod-pct">0% ${L('hoàn tất thu thập Kem Lỗi', 'complete')}</div>
      <div class="m60-bsod-meta">
        <div class="m60-bsod-qr"></div>
        <div>
          <div>${L('Để biết thêm thông tin về lỗi này, đừng bấm nút Debug nữa:', 'For more information about this issue, stop spamming Debug:')}</div>
          <div><b>Stop code: TEO_LOREM_IPSUM_FREEZE_0xDEADBEEF</b></div>
        </div>
      </div>
    `;
    ctx.overlay(bsodEl);
    const bsodPctEl = bsodEl.querySelector('#m60-bsod-pct');

    const busFg = createPassingBusFg(ctx, {
      id: 'm42-bus-fg',
      groupId: 'm42-passing-bus',
      routeLabel: L('36 • P. HẾT TIỀN', '36 • BROKE WARD')
    });
    busFg.groupEl?.querySelector('path[fill="#0284c7"]')?.setAttribute('fill', '#16a34a');
    busFg.groupEl?.querySelector('rect[x="210"][y="530"]')?.setAttribute('width', '156');
    busFg.groupEl?.querySelector('text')?.setAttribute('x', '288');

    const syncOverlays = () => {
      const pStand = worldToStage(stageEl, 386, 488);
      standEl.style.left = `${Math.round(pStand.x)}px`;
      standEl.style.top = `${Math.round(pStand.y)}px`;
      standEl.style.width = `${Math.round(116 * pStand.scale)}px`;
      standEl.style.height = `${Math.round(104 * pStand.scale)}px`;
      standEl.style.display = currentScene === 'front' ? 'block' : 'none';

      const pNoni = noniRevealed
        ? worldToStage(stageEl, 146, 514)
        : worldToStage(stageEl, 128, 322);
      noniEl.style.left = `${Math.round(pNoni.x)}px`;
      noniEl.style.top = `${Math.round(pNoni.y)}px`;
      noniEl.style.width = `${Math.round((noniRevealed ? 54 : 64) * pNoni.scale)}px`;
      noniEl.style.height = `${Math.round((noniRevealed ? 50 : 56) * pNoni.scale)}px`;
      renderNoniSvg();

      const pStink = worldToStage(stageEl, 520, 392);
      stinkFxEl.style.left = `${Math.round(pStink.x)}px`;
      stinkFxEl.style.top = `${Math.round(pStink.y)}px`;
      stinkFxEl.style.width = `${Math.round(170 * pStink.scale)}px`;
      stinkFxEl.style.height = `${Math.round(110 * pStink.scale)}px`;

      busFg.sync(currentScene === 'opposite');
    };
    observeStageLayout(ctx, syncOverlays);

    ctx.onCleanup(() => {
      stageEl.classList.remove('m60-wrap-inv');
      standEl.classList.remove('is-blending');
      noniEl.classList.remove('is-dropping');
      stinkFxEl.classList.remove('is-active');
      bsodEl.classList.remove('is-active');
    });

    // Easter egg Debug 🐞 -> văng ra Trái Lorem Ipsum!
    const bannerEl = stageEl.querySelector('.tk-banner');
    if (bannerEl) {
      ctx.on(bannerEl, 'click', e => {
        if (!e.target.closest('.tk-btn-debug')) return;
        if (busy || inCrossing || ctx.isFinished()) return;
        if (tookLorem) {
          sfx.click();
          teo.say(L('Nút Debug hết spawn hàng lỗi rồi — còn cục 🔣 Trái Lorem Ipsum trong túi kìa!', 'Debug is all tapped out—you already got the 🔣 Lorem Ipsum Fruit!'));
          return;
        }
        tookLorem = true;
        ctx.shakeStage(200);
        collectTrapItem(
          'trai_lorem',
          '',
          L('Ủa bấm nút Debug 🐞 chi tự nhiên lòi ra trái 🔣 Lorem Ipsum lỗi font thế này?! Mang đi xay kem thử coi... 💻🤡', 'Wait why did clicking Debug 🐞 drop a glitched 🔣 Lorem Ipsum Fruit?! Let’s blend it... 💻🤡')
        );
      });
    }

    // ---------------------------------------------------------------------
    // ĐIỀU HƯỚNG 4 CẢNH (Cổng Trước <-> Phố / Cổng Sau / Đối Diện Đường)
    // ---------------------------------------------------------------------
    const leftBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-left',
      className: 'tk-scene-nav-btn',
      initialText: L('⬅️ Phố Cổng Trường', '⬅️ School Street'),
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'front') switchToScene('street');
        else if (currentScene === 'back') switchToScene('front');
      }
    });
    leftBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });

    const rightBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-right',
      className: 'tk-scene-nav-btn',
      initialText: L('➡️ Sang Cổng Sau', '➡️ Back Gate'),
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'front') switchToScene('back');
        else if (currentScene === 'street') switchToScene('front');
      }
    });
    rightBtnCtrl.setState(L('➡️ Sang Cổng Sau', '➡️ Back Gate'), { right: true });

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'),
      onClick: () => {
        if (busy || inCrossing || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'front') startRoadCrossing('to_opposite');
        else if (currentScene === 'opposite') startRoadCrossing('to_front');
      }
    });
    const crossBtn = crossBtnCtrl.el;

    const hideAllNav = () => {
      leftBtnCtrl.el.style.display = 'none';
      rightBtnCtrl.el.style.display = 'none';
      crossBtn.style.display = 'none';
    };

    const crossingCtrl = createRoadCrossingController(ctx);

    function startRoadCrossing(direction) {
      crossingCtrl.start({
        direction,
        onBeforeStart: () => {
          currentScene = 'crossing';
          inCrossing = true;
          leftBtnCtrl.el.blur?.();
          rightBtnCtrl.el.blur?.();
          crossBtn.blur?.();
          hideAllNav();
          inventory.setVisible(false);
          standEl.style.display = 'none';
          noniEl.style.display = 'none';
          busFg.reset();

          teo.setVisible(false);
          guard.setVisible(false);
          principal.setVisible(false);
          canteenAunt.setVisible(false);
          streetVendor.setVisible(false);
          repairman.setVisible(false);
          aKiet.setVisible(false);
          busAnimating = false;
        },
        onBack: dir => {
          inCrossing = false;
          crossingCtrl.hideUI();
          if (dir === 'to_opposite') {
            switchToScene('front');
            teo.setMood('confused', L('Quay lại Cổng Trước kiểm tra đã! 🏃', 'Back at the Front Gate! 🏃'));
          } else {
            switchToScene('opposite');
            teo.setMood('confused', L('Quay lại Vỉa Hè Bên Đường xem còn gì không! 👀', 'Back on the Opposite Sidewalk! 👀'));
          }
        },
        onSuccess: dir => {
          inCrossing = false;
          crossingCtrl.hideUI();
          if (dir === 'to_opposite') {
            switchToScene('opposite');
            teo.setMood(
              'confused',
              L('Sang tới Vỉa Hè Bên Đường rồi! Có Tiệm Sửa Xe Chú Tư kìa — thử hỏi chú hoặc ngó quanh xem có gì làm kem không! 🔧🍦', 'Made it across! Uncle Tư’s Repair Shop is here—check around or talk to him! 🔧🍦')
            );
          } else {
            switchToScene('front');
            teo.setMood(
              inventory.has('trai_nhau') ? 'troll' : 'confused',
              inventory.has('trai_nhau')
                ? L('Đem được 🍈 Trái Nhàu về tới Cổng Trước rồi!! Đưa Cô Căn Tin xay kem thôi!! 😈🍦', 'Brought 🍈 Noni Fruit to the Front Gate!! Give it to Canteen Auntie!! 😈🍦')
                : L('Về tới Cổng Trước rồi! Nếu chưa có món nào chuẩn thì thử ghé Cổng Sau xem sao! 🤔', 'Back at the Front Gate! Still need the secret ingredient? Check the Back Gate! 🤔')
            );
          }
        },
        onCrash: () => {
          inCrossing = false;
          ctx.lose(
            L('💥 ĐỤNG XE GIỮA ĐƯỜNG!', '💥 HIT BY TRAFFIC!'),
            L(
              '06:45 đi siêu sớm thừa cả tiếng mà vẫn lao ra đường tìm nguyên liệu làm kem không nhìn xe — bị húc bay thẳng lên nóc tủ luôn rồi Tèo ơi 🤡🚗',
              'Arrived at 06:45 with an hour to spare yet still sprinted blind into traffic hunting ice cream toppings—launched straight into orbit 🤡🚗'
            )
          );
        }
      });
    }

    ctx.state.getHintState = () => ({
      currentScene,
      inCrossing,
      noniRevealed,
      tookNoni,
      noniEl,
      canteenEl: canteenAunt.el
    });

    // ---------------------------------------------------------------------
    // CÔ CĂN TIN LÀM KEM TẶNG (5 BẪY HÀI + 1 ĐÁP ÁN DUY NHẤT: TRÁI NHÀU)
    // ---------------------------------------------------------------------
    const blendIngredient = itemId => {
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;

      busy = true;
      hideAllNav();
      sfx.combine();
      standEl.classList.add('is-blending');

      if (itemId === 'trai_nhau') {
        // ĐÁP ÁN ĐÚNG DUY NHẤT — PART 3 FINALE!!
        inventory.remove('trai_nhau');
        canteenAunt.setMood(
          'troll',
          L('Ối giời mùi gì đậm đà dữ thần vậy con?! Mà cô giữ lời hứa — ĐÚNG 1 LY KEM TRÁI NHÀU SỮA ĐẶC MIỄN PHÍ 100%!! 🍦🍈', 'Whoa that aroma hits like a truck!! A promise is a promise—1 FREE CONDENSED-MILK NONI ICE CREAM!! 🍦🍈')
        );

        ctx.run(async () => {
          await ctx.wait(1100);
          standEl.classList.remove('is-blending');
          stinkFxEl.classList.add('is-active');
          sfx.zap();
          principal.setMood(
            'dizzy',
            L('Á ĐÙ!! Mùi gì nồng nặc bốc khói xanh lè từ quầy kem thế này?! Tèo em định đầu độc cả trường hả?! 🤢🌀', 'GAH!! What is that neon-green fumes coming out of the ice cream cart?! Are you trying to gas the campus, Tèo?! 🤢🌀')
          );
          await ctx.wait(1800);

          teo.setMood(
            'troll',
            L('Ấy sao Thầy nói thế!! Trái Nhàu cực bổ cho xương khớp người cao tuổi ạ — em kính mời Thầy ăn trước một muỗng khai mạc Bế Giảng Part 3 nè!! 🥰🥄', 'Now don’t say that, Principal! Noni Fruit is super healthy for seniors—please take the FIRST ceremonial spoonful for Part 3 Finale!! 🥰🥄')
          );
          await teo.moveTo({ left: '49%', duration: 950 });
          await ctx.wait(1500);

          sfx.clock();
          principal.setMood(
            'dizzy',
            L('THÔI THÔI THẦY LẠY EM!! Đừng dí muỗng lại gần đây!! Em cứ cầm nguyên ly kem đi thẳng vô lớp ngồi ăn một mình đi!! 🤢🏃💨', 'MERCY!! Keep that spoon away from me!! Take the whole cup straight into class and eat it far, far away!! 🤢🏃💨')
          );
          await principal.moveTo({ left: '84%', duration: 750 });
          await ctx.wait(1400);

          teo.setMood(
            'troll',
            L('Ơ... trộn sữa đặc vô béo ngậy thơm phức ngon xỉu luôn nè!! Vừa húp trọn ly kem free, vừa tiễn Thầy né đường, vừa phá đảo luôn Part 3!! 🍦🍈🤡🏆', 'Wait... blended with condensed milk it’s actually creamy and delicious!! Free dessert secured AND Part 3 cleared!! 🍦🍈🤡🏆')
          );
          ctx.finish();
          await ctx.wait(900);
          stinkFxEl.classList.remove('is-active');
          await teo.moveTo({ left: '77%', duration: 1550 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(650);

          ctx.win(
            L('🏆 PHÁ ĐẢO PART 3 (60/60)!', '🏆 PART 3 CLEARED (60/60)!'),
            L(
              'Khôn lỏi săn bằng được ly Kem Trái Nhàu miễn phí của Cô Căn Tin, vừa ngon bổ vừa tiễn Thầy Hiệu Trưởng dạt thẳng sang một bên! Chúc mừng bạn đã phá đảo trọn vẹn Part 3! 🍦🍈🤡🎉',
              'Outsmarted everyone by turning a hidden Noni Fruit into free canteen ice cream—scaring the Principal out of your path while enjoying dessert! Congrats on clearing all of Part 3! 🍦🍈🤡🎉'
            )
          );
        });
        return;
      }

      // 11 BẪY HÀI KHÔN LỎI (bao gồm cả Kem Lorem Ipsum gây BSOD!)
      inventory.remove(itemId);
      if (itemId === 'trai_lorem') {
        canteenAunt.setMood(
          'troll',
          L('Ủa vị "Lorem ipsum dolor sit amet, undefined NaN" là vị gì lạ dữ vậy con?! Xay luôn!! 💻🍦', 'Whoa what flavor is "Lorem ipsum dolor sit amet, undefined NaN"?! Blending anyway!! 💻🍦')
        );
        ctx.finish();
        ctx.run(async () => {
          await ctx.wait(1100);
          standEl.classList.remove('is-blending');
          sfx.zap();
          ctx.shakeStage(320);
          teo.setMood('panic', L('Ơ... vị kem sao giống chữ placeholder chưa kịp... Á Á CRASH GAME RỒI!! 💀💻', 'Wait... why does this taste like unfinished placeholder... GAH CRASHING!! 💀💻'));
          await ctx.wait(950);

          bsodEl.classList.add('is-active');
          sfx.zap();
          if (bsodPctEl) bsodPctEl.textContent = `24% ${L('hoàn tất thu thập Kem Lỗi', 'complete')}`;
          await ctx.wait(550);
          if (bsodPctEl) bsodPctEl.textContent = `78% ${L('hoàn tất thu thập Kem Lỗi', 'complete')}`;
          await ctx.wait(550);
          if (bsodPctEl) bsodPctEl.textContent = `100% ${L('hoàn tất thu thập Kem Lỗi', 'complete')}`;
          await ctx.wait(450);

          ctx.lose(
            L('💻 BSOD: KEM LOREM IPSUM!', '💻 BSOD: LOREM IPSUM ICE CREAM!'),
            L('Bấm nút Debug 🐞 hốt Trái Lorem Ipsum về xay kem — ăn đúng một muỗng treo xanh toàn bộ hệ điều hành Tèo Đi Học Trễ!! 🤡💙', 'Looted a glitched Lorem Ipsum Fruit from Debug 🐞 and blended it—one bite triggered a full Blue Screen of Death!! 🤡💙')
          );
        });
        return;
      }

      const trapScripts = {
        tra_da: {
          canteenLine: L('Xay nguyên ly Trà Đá Bảo Vệ cho con thành Kem Đá Bào 0 Đồng luôn nè! 🧊🍦', 'Blending the Guard’s Iced Tea into Zero-Dong Shaved Ice Cream for ya! 🧊🍦'),
          teoLine: L('Á á á buốt óc tê răng đông cứng luôn nguyên hàm rồi 🧊🥶!! (Với Bác Bảo Vệ nhìn kìa...)', 'Aaaagh brain freeze solidifying my entire jaw 🧊🥶!! (Plus the Guard is staring...)'),
          loseTitle: L('🧊 KEM TRÀ ĐÁ ĐÔNG CỨNG NÃO!', '🧊 BRAIN-FREEZE ICED TEA CONE!'),
          loseDesc: L('Chôm ly trà đá của Bác Bảo Vệ đi xay kem miễn phí — ăn một muỗng buốt tận óc hóa tượng băng ngay trước cổng trường! 🤡🧊', 'Stole the Guard’s iced tea for free ice cream—one bite gave instant terminal brain freeze right at the gate! 🤡🧊')
        },
        tra_dai_truoc: {
          canteenLine: L('Ủa "Việt Quất" mọc ngay bụi hoa cổng trường hả con? Xay lẹ cho nóng!! 🫐🍦', 'Ooh "Blueberries" from the front school hedge? Blending right up!! 🫐🍦'),
          teoLine: L('Ư... ngứa cổ họng quá!! Môi sưng vù như mỏ vịt rồi cô ơiiii!! 👄🐝', 'Urk... itchy throat!! My lips just inflated to duck-bill size!! 👄🐝'),
          loseTitle: L('👄 KEM TRÁI DẠI SƯNG MỎ VỊT!', '👄 SWOLLEN-LIP HEDGE BERRY CONE!'),
          loseDesc: L('Thấy trái lạ mọc bụi cây trước cổng tưởng Việt Quất hữu cơ — ăn xong Tèo sưng môi thành vịt Donald khỏi phát biểu lễ bế giảng! 🤡🫐', 'Mistook toxic ornamental hedge berries for organic blueberries—instant Donald Duck lips at Finale assembly! 🤡🫐')
        },
        sua_het_dat: {
          canteenLine: L('Bịch sữa lụm thùng rác mà con khen ngon hả?! Thôi chiều khách nhí luôn!! 🥛🌀', 'Milk pouch straight out of the trash?! Customer’s always right—blending!! 🥛🌀'),
          teoLine: L('ỌE!! Vị chua loét mốc meo từ năm 2022... xe cấp cứu hú còi tới cổng rồi!! 🚑🥛', 'BLEH!! Fermented 2022 sour sludge... ambulance sirens incoming!! 🚑🥛'),
          loseTitle: L('🥛 KEM SỮA TƯƠI HẾT ĐÁT 2022!', '🥛 EXPIRED 2022 TRASH-MILK GELATO!'),
          loseDesc: L('Khôn lỏi móc bịch sữa hết hạn từ thùng rác Cổng Trước làm kem free — Tèo lên thẳng cáng cứu thương rời lễ Tổng Kết! 🤡🥛', 'Fished expired 2022 milk out of the front trash for free dessert—straight onto a stretcher! 🤡🥛')
        },
        tra_tac: {
          canteenLine: L('Kem Trà Tắc cô rắc thêm chút muối ớt tôm cho đậm vị Gen Z nha con! 🍋🧂', 'Kumquat Tea Ice Cream—let me sprinkle chili shrimp salt on top for extra kick! 🍋🧂'),
          teoLine: L('Ặc!! Chua xé họng mặn chát teo luôn cả mặt mũi rồi cô ơiiii!! 😖🍋', 'Gah!! So sour and salty my face imploded into a black hole!! 😖🍋'),
          loseTitle: L('🍋 KEM TRÀ TẮC XOẮN LƯỠI!', '🍋 NUCLEAR KUMQUAT ICE CREAM!'),
          loseDesc: L('Mang Trà Tắc về xay kem miễn phí, chua đến mức Tèo xoắn lưỡi không nói nên lời ngay trước lễ Tổng Kết! 🤡🍋', 'Blended extra-sour kumquat tea into ice cream—curling Tèo’s tongue into a pretzel right before Finale assembly! 🤡🍋')
        },
        xien_ban: {
          canteenLine: L('Ơ... kem vị Xiên Bẩn hả con? Giới trẻ nay sáng tạo ghê — xay cả que luôn nha! 🍢🌀', 'Whoa... Street Skewer flavor? Trendy! Blending the bamboo sticks in too! 🍢🌀'),
          teoLine: L('Ọe... vừa vị cá viên chiên vừa vụn que tre lại thêm sình bụng... cho em chạy WC gấp!! 🤢🚽', 'Ugh... fried fishball slush with bamboo splinters... EMERGENCY RESTROOM SPRINT!! 🤢🚽'),
          loseTitle: L('🍢 KEM XIÊN BẨN VẠN DẶM WC!', '🍢 STREET-SKEWER SLUSHY DISASTER!'),
          loseDesc: L('Đỉnh cao khôn lỏi mang Xiên Bẩn đi xay kem sinh tố — ăn nửa muỗng Tèo chạy thẳng vào WC bỏ luôn lễ Tổng Kết Part 3! 🤡🚽', 'Blended mystery street skewers into an ice cream smoothie—instant restroom evacuation! 🤡🚽')
        },
        tuong_ot: {
          canteenLine: L('Kem Tương Ớt Siêu Cay — thử thách TikTok hả con? Nhận ngay 1 ly đỏ rực!! 🌶️🔥', 'Hellfire Chili Sauce Ice Cream—doing a TikTok challenge? One crimson scoop coming up!! 🌶️🔥'),
          teoLine: L('KHÀÀÀ!! CAY XÉ HỌNG PHUN LỬA NHƯ RỒNG CHÁY XÉM LÔNG MÀY THẦY RỒI!! 🔥😱', 'FWOOSH!! BREATHING DRAGON FIRE AND SINGEING THE PRINCIPAL’S EYEBROWS!! 🔥😱'),
          loseTitle: L('🌶️ KEM TƯƠNG ỚT PHUN LỬA!', '🌶️ DRAGON-BREATH CHILI ICE CREAM!'),
          loseDesc: L('Tưởng ăn kem Tương Ớt miễn phí cho ngầu — ai dè cay bốc khói phun lửa làm cháy luôn tấm băng rôn Tổng Kết! 🤡🔥', 'Thought free Chili Sauce Ice Cream was a flex—ended up breathing fire over the ceremony! 🤡🔥')
        },
        siro_nhot: {
          canteenLine: L('Ủa chai "Siro Cầu Vồng" đâu màu đẹp dữ vậy con?! Để cô đánh bông lên thành kem Kỳ Lân!! 🌈🛢️', 'Whoa where’d you get "Rainbow Syrup" so shiny?! Whipping up Unicorn Ice Cream right now!! 🌈🛢️'),
          teoLine: L('Khụ khụ... sao mùi xăng pha nhớt 4 thì thế này... trơn tuột ruột gan luôn rồi!! 🛢️😵', 'Cough... why does Unicorn Ice Cream taste like 4-stroke motor oil?! My stomach needs an oil change!! 🛢️😵'),
          loseTitle: L('🛢️ KEM SIRO NHỚT CẦU VỒNG!', '🛢️ RAINBOW MOTOR-OIL GELATO!'),
          loseDesc: L('Khôn lỏi múc vũng nhớt lấp lánh ở tiệm sửa xe làm Siro kem — ăn xong Tèo phải đẩy thẳng qua Chú Tư thay bugi! 🤡🔧', 'Scooped shimmering garage oil thinking it was Unicorn Syrup—straight back to Uncle Tư for a stomach tune-up! 🤡🔧')
        },
        socola_dang: {
          canteenLine: L('Chà Socola đen của A Kiệt từ Phường Hết Tiền mang qua hả? Xay thành Gelato Socola cao cấp liền!! 🍫🍦', 'Ooh dark chocolate from A Jie off the Broke Ward bus? Fancy Chocolate Gelato coming up!! 🍫🍦'),
          teoLine: L('KHỤ!! 99.9% CACAO KHÔNG MỘT HẠT ĐƯỜNG!! ĐẮNG RỤNG CẢ VỊ GIÁC, TÚI TIỀN CŨNG ÂM LUÔN RỒI!! 🍫💀', 'GACK!! 99.9% COCOA WITH ZERO SUGAR!! SO BITTER MY TASTE BUDS—AND WALLET—EVAPORATED!! 🍫💀'),
          loseTitle: L('🍫 KEM SOCOLA ĐẮNG PHƯỜNG HẾT TIỀN!', '🍫 BROKE-WARD 99.9% BITTER CHOCOLATE!'),
          loseDesc: L('Tin lời A Kiệt dùng Socola không đường từ Phường Hết Tiền làm kem — Tèo đắng nghét rụng hàm nằm vật ra vỉa hè nhớ vị ngọt cuộc đời! 🤡🍫', 'Trusted A Jie’s sugar-free Broke Ward chocolate—too bitter to survive, Tèo collapsed mourning sweetness itself! 🤡🍫')
        },
        la_dai_sau: {
          canteenLine: L('Bột "Matcha" tự hái sau trường xanh mướt luôn ta ơi! Cô xay ngay 1 ly Trà Xanh!! 🌿🍦', 'Homemade back-alley "Matcha" leaves?! Fresh Green Tea Gelato coming right up!! 🌿🍦'),
          teoLine: L('Ò... Ò... sao toàn mùi cỏ voi chát nghét thế này... tự nhiên thèm gặm cỏ luôn!! 🐄🌿', 'MOOO... why does this taste like raw crabgrass... suddenly craving lawn clippings!! 🐄🌿'),
          loseTitle: L('🌿 KEM "MATCHA" CỎ DẠI VỈA HÈ!', '🌿 BACK-ALLEY CRABGRASS "MATCHA"!'),
          loseDesc: L('Hái cỏ dại bụi cây Cổng Sau tưởng trà xanh Matcha Nhật Bản — ăn xong Tèo hóa bò gặm cỏ ngay giữa sân trường! 🤡🐄', 'Picked wild weeds behind Back Gate thinking it was Japanese Matcha—Tèo started mooing at assembly! 🤡🐄')
        },
        chuoi_thiu: {
          canteenLine: L('Trái chuối vỏ đen thui mà con bảo ngọt lắm hả? Cô bỏ máy xay luôn cho thành Kem Chuối Ủ Men!! 🍌🍦', 'Pitch-black trash banana?! Blending it straight into Fermented Banana Surprise!! 🍌🍦'),
          teoLine: L('Ực... mùi rượu chuối lên men bốc thẳng lên não... say xỉn quay mòng mòng luôn rồi thầy ơiiii!! 🍌🥴', 'Hic... fermented banana moonshine straight to the dome... spinning like a ceiling fan!! 🍌🥴'),
          loseTitle: L('🍌 KEM CHUỐI THIU LÊN MEN!', '🍌 FERMENTED TRASH-BANANA GELATO!'),
          loseDesc: L('Moi chuối thiu thùng rác Cổng Sau đem làm kem — lên men nặng đô khiến Tèo say quắc cần câu trước mặt Thầy Hiệu Trưởng! 🤡🍌', 'Blended fermented trash bananas—instant dizzy food-coma right in front of the Principal! 🤡🍌')
        }
      };

      const script = trapScripts[itemId];
      if (!script) {
        standEl.classList.remove('is-blending');
        busy = false;
        return;
      }

      canteenAunt.setMood('troll', script.canteenLine);
      ctx.finish();

      ctx.run(async () => {
        await ctx.wait(1100);
        standEl.classList.remove('is-blending');
        sfx.zap();
        ctx.shakeStage(360);
        teo.setMood('cry', script.teoLine);
        principal.setMood('rage', L('TRỜI ĐẤT ƠI!! Sao lại đi ăn cái thứ đó ngay trước cổng trường hả Tèo?! 📏💢', 'GOODNESS GRACIOUS!! Why did you eat THAT right in front of the school gate, Tèo?! 📏💢'));
        await ctx.wait(1550);
        ctx.lose(script.loseTitle, script.loseDesc);
      });
    };

    const onCanteenOrStandClick = () => {
      if (currentScene !== 'front' || busy || inCrossing || ctx.isFinished()) return;
      const selected = inventory.getSelected?.()?.id;

      if (selected) {
        blendIngredient(selected);
        return;
      }

      // Nếu túi chỉ có đúng Trái Nhàu -> tự dùng luôn cho mượt!
      const items = inventory.getItems?.() || [];
      if (inventory.has('trai_nhau') && items.length === 1) {
        blendIngredient('trai_nhau');
        return;
      }

      sfx.click();
      if (items.length > 0) {
        canteenAunt.setMood(
          'troll',
          L('Con chọn 1 nguyên liệu ở Túi Đồ bên dưới rồi bấm vô cô hoặc Quầy Kem để cô xay tặng nha! 🍦👇', 'Select an ingredient in your Inventory below, then click me or the Cart to blend! 🍦👇')
        );
      } else {
        canteenAunt.setMood(
          'troll',
          L('Muốn ăn kem miễn phí thì tự đi lụm 1 nguyên liệu quanh trường mang về đây cô xay cho nè con! 🍦🎁', 'Bring me 1 ingredient from around campus and I’ll blend you a FREE cone! 🍦🎁')
        );
      }
    };

    canteenAunt.onClick(onCanteenOrStandClick, { allowWithItem: true });
    ctx.on(standEl, 'click', e => {
      e.stopPropagation();
      onCanteenOrStandClick();
    });

    // ---------------------------------------------------------------------
    // HOTSPOTS TỪNG CẢNH
    // ---------------------------------------------------------------------
    function wireFrontScene() {
      ctx.scene.hotspot('#iced-tea').onClick(
        () => {
          if (currentScene !== 'front' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'tra_da',
            L('Lấy ly Trà Đá của Bác Bảo Vệ rồi!', 'Already grabbed the Guard’s Iced Tea!'),
            L('Chôm được ly 🧊 Trà Đá mát lạnh trên bệ bảo vệ!! Mang thử cho Cô Căn Tin xem sao! 🤡', 'Snagged 🧊 Iced Tea off the guardhouse ledge!! Wonder if Canteen Auntie can blend it! 🤡'),
            () => {
              ctx.scene.setState('icedTeaVisible', false);
              guard.setMood('stare', L('Ê khoan... trả ly trà đá lại cho tui nha 🗿🧊', 'Hey wait... give my iced tea back 🗿🧊'));
            }
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'sua_het_dat',
            L('Móc hết bịch sữa trong thùng rác Cổng Trước rồi!', 'Already grabbed the milk pouch from Front Gate trash!'),
            L('Khoan... móc được nguyên bịch 🥛 Sữa Tươi 2022 trong thùng rác nè!! Nhìn còn trắng tinh chắc làm kem sữa được á!! 🤡', 'Wait... pulled a whole 🥛 2022 Milk Pouch from the trash!! Still white—looks blendable!! 🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#foreground-bushes').onClick(
        () => {
          if (currentScene !== 'front' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'tra_dai_truoc',
            L('Hái hết trái dại trong bụi hoa cổng trước rồi!', 'Already picked the wild berries from the front hedge!'),
            L('Ồ!! Hái được chùm 🫐 Trái Dại mọc trên bụi cây trước cổng — nhìn y như Việt Quất hữu cơ ấy nhỉ?! 🤡', 'Ooh!! Found 🫐 Wild Hedge Berries—look just like organic blueberries to me!! 🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood(
          'confused',
          L('Bảng Nội Quy Part 3: "Học sinh được ăn 1 ly Kem Miễn Phí trước cổng nếu tự tìm đúng ĐẶC SẢN THIÊN NHIÊN quanh trường!" 📜🍈', 'Part 3 Notice: "1 Free Ice Cream Cone at the gate—only wholesome NATURAL campus produce makes the cut!" 📜🍈')
        );
      });

      ctx.scene.hotspot('#guardhouse').onClick(() => {
        if (currentScene !== 'front' || busy || ctx.isFinished()) return;
        sfx.click();
        const lines = [
          L('Bác bảo vệ cũng đang hóng Tèo mang đặc sản gì về làm kem đây... 🗿🍦', 'Even the guard is curious what ingredient you’ll bring back... 🗿🍦'),
          L('Hồi sáng tui nghe Chú Tư bên kia đường nói ngoài Cổng Sau có mọc cây gì thơm lắm... hay hôi lắm gì đó 🗿🍈', 'Heard Uncle Tư across the street mention some wild fruit tree by the Back Gate 🗿🍈')
        ];
        guard.setMood('blank', lines[guardIdx % lines.length]);
        guardIdx += 1;
      });

      ctx.scene.hotspot('#gate-doors').onClick(
        () => {
          if (currentScene !== 'front' || busy || ctx.isFinished()) return;
          sfx.click();
          if (!gateWarned) {
            gateWarned = true;
            teo.setMood(
              'troll',
              L('Khoan đã!! Cổng mở toang thật đấy... nhưng bỏ qua quầy KEM MIỄN PHÍ 100% trước cổng là có tội với bản thân lắm!! Phải kiếm món về làm kem ăn đã!! 🍦🤡', 'Hold up!! Gate’s wide open, sure—but walking past 100% FREE ICE CREAM would be a crime!! Gotta grab an ingredient first!! 🍦🤡')
            );
          } else {
            teo.setMood(
              'troll',
              L('Thề luôn — chưa húp được ly kem miễn phí của Cô Căn Tin là Tèo chưa chịu bước qua cổng đâu!! Kiếm nguyên liệu quanh trường lẹ nào! 🏃🍦', 'Nope—not crossing this gate until I score my FREE ice cream cone from Canteen Auntie! 🏃🍦')
            );
          }
        },
        { allowWithItem: true }
      );

      principal.onClick(
        () => {
          if (currentScene !== 'front' || busy || ctx.isFinished()) return;
          const selected = inventory.getSelected?.()?.id;
          if (selected === 'trai_nhau') {
            sfx.click();
            principal.setMood('dizzy', L('Ối giời ơi cất ngay cái thứ xanh xanh hôi rình kia đi!! Đem cho Cô Căn Tin chứ đừng dí vô mặt Thầy!! 🤢', 'Ack put that stinky green thing away!! Take it to the Canteen Auntie, not near me!! 🤢'));
            return;
          }
          sfx.click();
          principal.setMood(
            'troll',
            L('Cổng mở sẵn rồi đó Tèo! Muốn xin kem Cô Căn Tin thì kiếm món gì đàng hoàng nhé — đừng mang đồ bậy bạ trước mặt Thầy! 📏', 'Gate’s open, Tèo! If you want Canteen Auntie’s free ice cream, pick a proper ingredient! 📏')
          );
        },
        { allowWithItem: true }
      );
    }

    function wireStreetScene() {
      ctx.scene.hotspot('#kumquat-tea').onClick(
        () => {
          if (currentScene !== 'street' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'tra_tac',
            L('Lấy Trà Tắc Siêu Chua rồi!', 'Already took the Kumquat Tea!'),
            L('Chôm được ly 🍋 Trà Tắc!! Về nhờ Cô Căn Tin xay thành kem Trà Tắc ngay!! 🤡', 'Grabbed 🍋 Kumquat Tea!! Let’s blend Kumquat Ice Cream back at the gate!! 🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#skewer-tray').onClick(
        () => {
          if (currentScene !== 'street' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'xien_ban',
            L('Lấy Xiên Bẩn Thập Cẩm rồi!', 'Already took Street Skewers!'),
            L('Hốt nguyên xâu 🍢 Xiên Bẩn!! Làm kem vị xiên bẩn mới xứng tầm khôn lỏi!! 🤡', 'Scored 🍢 Street Skewers!! Skewer Ice Cream is peak chaos!! 🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#chili-bottle').onClick(
        () => {
          if (currentScene !== 'street' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'tuong_ot',
            L('Lấy Chai Tương Ớt Siêu Cay rồi!', 'Already grabbed the Hellfire Chili Sauce!'),
            L('Xách luôn chai 🌶️ Tương Ớt!! Làm kem cay cho Thầy lác mắt chơi!! 🤡', 'Snagged 🌶️ Chili Sauce!! Spicy ice cream coming right up!! 🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#paper-stack').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Nay thi xong bế giảng Part 3 rồi, không cần giấy A4 đâu — lo tìm nguyên liệu làm kem thôi! 📄', 'Finals are over, no need for A4 paper—focus on ice cream ingredients! 📄'));
      });

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Gôm tẩy với bút thước ăn vô gãy răng à?! Tìm trái cây tự nhiên xem! ✏️', 'Erasers and rulers aren’t edible! Look for real natural fruit! ✏️'));
      });

      ctx.scene.hotspot('#net-glass-door').onClick(() => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('troll', L('Từ từ hẵng vô Net cày rank — ăn xong ly kem FREE của Cô Căn Tin đã!! 🎮🍦', 'Cyber Cafe can wait until after we claim FREE ice cream!! 🎮🍦'));
      });
    }

    streetVendor.onClick(
      () => {
        if (currentScene !== 'street' || busy || ctx.isFinished()) return;
        sfx.click();
        streetVendor.setMood(
          'troll',
          L('Cô chỉ bán Trà Tắc, Xiên Bẩn với Tương Ớt thôi! Muốn tìm trái dại miễn phí làm kem độc lạ thì sang Đối Diện Đường hỏi Chú Tư hoặc ra Cổng Sau kiếm thử coi! 🌳🤡', 'I only sell Kumquat Tea, Skewers & Chili Sauce! For wild free fruit, ask Uncle Tư across the street or check behind the Back Gate! 🌳🤡')
        );
      },
      { allowWithItem: true }
    );

    function wireOppositeScene() {
      ctx.scene.setState('busArriving', false);
      const bgBus = ctx.backdropEl.querySelector('#passing-bus');
      if (bgBus) bgBus.style.display = 'none';

      const busLedText = ctx.backdropEl.querySelector('#bus-led-text');
      if (busLedText) {
        busLedText.textContent = L('TUYẾN 36: P. MỘNG MƠ → P. HẾT TIỀN • ĐÓN XE!', 'ROUTE 36: DREAMY → BROKE WARD • BOARD!');
        busLedText.setAttribute('fill', '#facc15');
      }

      const summonAKietFromBrokeWard = () => {
        if (currentScene !== 'opposite' || busy || busAnimating || ctx.isFinished()) return;
        if (collectedTraps.has('socola_dang')) {
          sfx.click();
          teo.say(L('A Kiệt đi Tuyến 36 từ Phường Hết Tiền qua đưa Socola Đắng Nghét rồi!', 'A Jie already hopped off Green Bus 36 and gave us the Bitter Chocolate!'));
          return;
        }
        busAnimating = true;
        sfx.clock();
        busFg.sync(true);
        busFg.enter();
        if (busLedText) {
          busLedText.textContent = L('TUYẾN 36: ĐANG DỪNG TẠI TRẠM!', 'ROUTE 36: NOW BOARDING!');
          busLedText.setAttribute('fill', '#4ade80');
        }
        teo.setMood('confused', L('Ồ có xe buýt xanh Tuyến 36 từ PHƯỜNG HẾT TIỀN vừa tấp vô trạm kìa!! Ai xuống xe vậy ta?! 🚌👀', 'Whoa Green Bus 36 from BROKE WARD just pulled in!! Who’s hopping off?! 🚌👀'));

        ctx.run(async () => {
          await ctx.wait(1100);
          if (currentScene !== 'opposite' || ctx.isFinished()) {
            busAnimating = false;
            return;
          }
          aKiet.setVisible(true);
          aKiet.setPos({ left: '21%', bottom: '19.5%', zIndex: 11 });
          busFg.leave();
          await ctx.wait(720);
          busFg.reset();
          if (currentScene !== 'opposite' || ctx.isFinished()) {
            busAnimating = false;
            return;
          }
          if (busLedText) {
            busLedText.textContent = L('TUYẾN 36: P. MỘNG MƠ → P. HẾT TIỀN • ĐÃ ĐÓN!', 'ROUTE 36: DREAMY → BROKE WARD • ARRIVED!');
            busLedText.setAttribute('fill', '#4ade80');
          }
          aKiet.setMood(
            'troll',
            '哈喽小弟！我刚从没钱区坐36路公交过来！没钱买糖啦，送你这块99.9%超苦黑巧克力做免费冰淇淋吧！🎥🍫🤡'
          );
          collectTrapItem(
            'socola_dang',
            '',
            L('Ủa ổng bắn tiếng Trung gì nghe chữ 36 với 99.9% xong dúi cho thanh 🍫 Socola Đắng Nghét luôn!! Mang về làm Kem Socola Cao Cấp!! 🤡🍫', 'He rapid-fired Mandarin about Route 36 & 99.9% cocoa and handed over 🍫 Extra-Bitter Chocolate!! Fancy Chocolate Gelato time!! 🤡🍫')
          );
          busAnimating = false;
        });
      };

      ctx.scene.hotspot('#bus-stop-pole').onClick(summonAKietFromBrokeWard, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(summonAKietFromBrokeWard, { allowWithItem: true });
      ctx.scene.hotspot('#bus-route-board').onClick(summonAKietFromBrokeWard, { allowWithItem: true });

      ctx.scene.hotspot('#oil-spill').onClick(
        () => {
          if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'siro_nhot',
            L('Múc "Siro Cầu Vồng" ở vũng nhớt rồi!', 'Already scooped the "Rainbow Syrup"!'),
            L('Ồ!! Vũng 🛢️ "Siro Cầu Vồng" lấp lánh xịn xò quá!! Múc về làm Kem Kỳ Lân ngay!! 🌈🤡', 'Ooh!! Shimmering 🛢️ "Rainbow Syrup"!! Bringing this back for Unicorn Ice Cream!! 🌈🤡')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#water-basin').onClick(() => {
        if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Chậu nước đen ngòm để thử lốp xe lủng... múc về là Cô Căn Tin lấy vá múc canh gõ đầu luôn đó! 💦', 'Blackened tire-leak water... Canteen Auntie would bonk me with her ladle! 💦'));
      });

      ctx.scene.hotspot('#tire-stack').onClick(() => {
        if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Lốp xe cao su không làm topping kem được đâu!! Hỏi Chú Tư xem quanh trường có cây trái gì không! 🛞', 'Rubber tires aren’t ice cream toppings!! Ask Uncle Tư where wild fruit grows! 🛞'));
      });

      ctx.scene.hotspot('#bus-bench').onClick(() => {
        if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Ghế trạm xe buýt còn biển sơn ướt kìa — đừng ngồi kẻo dính mông! 🪑🎨', 'Fresh wet paint on the bus bench—stay clear! 🪑🎨'));
      });
    }

    aKiet.onClick(
      () => {
        if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
        sfx.click();
        aKiet.setMood(
          'troll',
          '没钱区只有99.9%无糖黑巧克力哈哈！快拿去给食堂阿姨榨汁做冰淇淋，家人们直播间蹲一个后续！🎥🤡🍫'
        );
      },
      { allowWithItem: true }
    );

    repairman.onClick(
      () => {
        if (currentScene !== 'opposite' || busy || ctx.isFinished()) return;
        sfx.click();
        repairman.setMood(
          'troll',
          L('Ở tiệm chú toàn dầu nhớt chứ lấy đâu ra kem! Hồi sáng chú đi ngang CỔNG SAU thấy trong tán cây xanh mọc lấp ló quả 🍈 Trái Nhàu chín thơm... à nhầm hôi rình!! Mà đem đánh kem sữa đặc nghe đồn bá cháy lắm — qua Cổng Sau vạch lá hái thử đi!! 🌳🍈🤡', 'Only motor oil here, kiddo! Though this morning I spotted a wild 🍈 Noni Fruit tucked inside the trees behind the BACK GATE—smells crazy strong, supposedly amazing with condensed milk!! Go rustle the leaves there!! 🌳🍈🤡')
        );
      },
      { allowWithItem: true }
    );

    const handleNoniAreaClick = () => {
      if (currentScene !== 'back' || busy || ctx.isFinished()) return;
      if (tookNoni) {
        sfx.click();
        teo.say(L('Hốt được 🍈 Trái Nhàu ở đây rồi! Về Cổng Trước đưa Cô Căn Tin làm kem thôi!!', 'Already picked up 🍈 Noni Fruit! Back to Canteen Auntie!!'));
        return;
      }
      if (!noniRevealed) {
        noniRevealed = true;
        sfx.pickup();
        syncOverlays();
        noniEl.classList.remove('is-dropping');
        void noniEl.offsetWidth;
        noniEl.classList.add('is-dropping');
        teo.setMood(
          'troll',
          L('BỘP!! Vạch tán lá sau tường rớt ra nguyên quả 🍈 Trái Nhàu chín xanh sần sùi hôi rình nè!! Đúng thứ giấu kỹ rồi — bấm nhặt ngay!! 👀🍈', 'PLOP!! Rustled the canopy and out dropped a knobby, ultra-stinky 🍈 Noni Fruit!! Pick it up!! 👀🍈')
        );
        return;
      }

      tookNoni = true;
      sfx.pickup();
      syncOverlays();
      inventory.add({
        id: 'trai_nhau',
        name: L('Trái Nhàu (Cực Phẩm)', 'Hidden Noni Fruit'),
        icon: '🍈',
        desc: L('Đặc sản mọc hoang giấu kỹ sau Cổng Sau! Mùi nồng nặc khó đỡ nhưng trộn kem sữa đặc nghe đồn cực kỳ... khôn lỏi!', 'Secret wild Noni Fruit from behind the Back Gate! Potent aroma—and legendary when blended into free ice cream!')
      });
      teo.setMood(
        'troll',
        L('Hốt được 🍈 Trái Nhàu rồi!! Về Cổng Trước đưa cho Cô Căn Tin xay kem miễn phí mời Thầy Hiệu Trưởng ngay thôi!! 😈🍦', 'Got the 🍈 Noni Fruit!! Rush back to Canteen Auntie and blend the ultimate free cone!! 😈🍦')
      );
    };

    ctx.on(noniEl, 'click', e => {
      e.stopPropagation();
      handleNoniAreaClick();
    });

    function wireBackScene() {
      ctx.scene.hotspot('#back-trees').onClick(handleNoniAreaClick, { allowWithItem: true });

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'back' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'chuoi_thiu',
            L('Moi được quả Chuối Đen Ủ Men trong thùng rác Cổng Sau rồi! (Mà nhìn lên tán Cây Xanh trên tường kìa...)', 'Already grabbed the Fermented Black Banana! (Also check the lush trees above the wall...)'),
            L('Hốt được trái 🍌 Chuối Đen Ủ Men trong thùng rác Cổng Sau!! Mà khoan... trên tán Cây Xanh sau tường hình như còn giấu quả gì thum thủm nữa kìa!! 👀🌳', 'Snagged a 🍌 Fermented Black Banana! Wait... something even funkier is hidden up in those Back Wall Trees!! 👀🌳')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (currentScene !== 'back' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Nắp cống đóng chặt rồi — đừng bảo định lấy bùn cống làm kem socola nha trời!! 🕳️', 'Manhole is shut tight—and please don’t make chocolate ice cream out of sewer mud!! 🕳️'));
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(
        () => {
          if (currentScene !== 'back' || busy || ctx.isFinished()) return;
          collectTrapItem(
            'la_dai_sau',
            L('Bứt hết "Matcha" cỏ dại bụi dưới này rồi! (Thử ngước lên tán Cây Xanh trên tường xem...)', 'Already picked the sidewalk "Matcha" weeds! (Try checking the Trees above the wall...)'),
            L('Bứt nắm 🌿 Cỏ Dại Xanh Rì về làm Kem Matcha Nhật Bản!! (Ủa mà trên tán Cây Xanh trên tường kia mới thơm nồng dữ kìa...) 👀🌳', 'Picked lush 🌿 "Matcha" Weeds!! (Though wait—something really pungent is hiding up in the Wall Trees...) 👀🌳')
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#gate-doors').onClick(() => {
        if (currentScene !== 'back' || busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', L('Cổng sau khóa rùi — cổng trước mở toang + đang phát KEM FREE cơ mà, kiếm xong Trái Nhàu thì quay về Cổng Trước!! 🍦', 'Back gate is locked—Front Gate is wide open with FREE ice cream waiting!! 🍦'));
      });
    }

    // ---------------------------------------------------------------------
    // HÀM CHUYỂN CẢNH TỔNG HỢP
    // ---------------------------------------------------------------------
    function switchToScene(next) {
      currentScene = next;
      const sceneMap = {
        front: 'school_front',
        street: 'school_street',
        back: 'school_back',
        opposite: 'opposite_street'
      };
      ctx.setScene(sceneMap[next]);
      if (next === 'front') {
        ctx.scene.setState('gateOpen', true);
        ctx.scene.setState('icedTeaVisible', !collectedTraps.has('tra_da'));
      } else if (next === 'back') {
        ctx.scene.setState('gateOpen', false);
      }

      inventory.setVisible(true);
      teo.setVisible(true);
      if (next === 'opposite') {
        teo.setPos({ left: '47%', bottom: '19%', zIndex: 10 });
        repairman.setPos({ left: '68%', bottom: '19%', zIndex: 10 });
        aKiet.setPos({ left: '21%', bottom: '19.5%', zIndex: 11 });
      } else {
        teo.setPos({ left: '10%', bottom: '13%', zIndex: 10 });
      }
      guard.setVisible(next === 'front');
      principal.setVisible(next === 'front');
      canteenAunt.setVisible(next === 'front');
      streetVendor.setVisible(next === 'street');
      repairman.setVisible(next === 'opposite');
      aKiet.setVisible(next === 'opposite' && collectedTraps.has('socola_dang'));

      hideAllNav();
      if (next === 'front') {
        leftBtnCtrl.setState(L('⬅️ Phố Cổng Trường', '⬅️ School Street'), { left: true });
        leftBtnCtrl.el.style.display = 'inline-flex';
        rightBtnCtrl.setState(L('➡️ Sang Cổng Sau', '➡️ Back Gate'), { right: true });
        rightBtnCtrl.el.style.display = 'inline-flex';
        crossBtnCtrl.setState(L('⬇️ Sang Đối Diện Đường', '⬇️ Cross the Street'));
        crossBtn.style.display = 'inline-flex';
        wireFrontScene();
      } else if (next === 'street') {
        rightBtnCtrl.setState(L('➡️ Về Cổng Trường', '➡️ Back to Gate'), { right: true, streetReturn: true });
        rightBtnCtrl.el.style.display = 'inline-flex';
        wireStreetScene();
      } else if (next === 'back') {
        leftBtnCtrl.setState(L('⬅️ Về Cổng Trường', '⬅️ Back to Gate'), { left: true, backReturn: true });
        leftBtnCtrl.el.style.display = 'inline-flex';
        wireBackScene();
      } else if (next === 'opposite') {
        crossBtnCtrl.setState(L('⬆️ Về Lại Trường', '⬆️ Back to School'));
        crossBtn.style.display = 'inline-flex';
        wireOppositeScene();
      }

      syncOverlays();
    }

    switchToScene('front');
  }
};
