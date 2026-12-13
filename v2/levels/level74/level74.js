import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createSceneSwitchBtn } from '../../shared/ui.js';
import { buildLevel74Hints } from './level74Hints.js';

export const level74 = {
  id: 'level_74',
  styles: [new URL('./level74.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 74: Kẹt Xe Kinh Hoàng',
    en: 'Level 74: Morning Gridlock'
  },
  hint: {
    vi: '07:15! Tèo lại ngủ quên bên Phố Đối Diện, còn ngoài đường thì xe buýt kẹt cứng ngắc không chừa một khe hở nào!! 🚌🤡',
    en: '07:15! Tèo overslept on Opposite Street again, and the crosswalk outside is completely gridlocked!! 🚌🤡'
  },
  hints: buildLevel74Hints(),
  scene: 'opposite_street',
  showInventory: true,
  actors: {
    teo: {
      left: '14%',
      bottom: '14%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Trễ học nữa rồi!! Phải băng qua đường vào trường trước 07:20... mà nghe tiếng còi ngoài kia sao thấy điềm quá 🚌😰',
        en: 'Late again!! Gotta cross the street before 07:20... though all that honking outside sounds ominous 🚌😰'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: ''
    },
    guard: {
      mood: 'blank',
      speech: ''
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    principal.setVisible(false);
    guard.setVisible(false);

    const repairman = ctx.spawn('repairman', {
      left: '68%',
      bottom: '19%',
      zIndex: 10,
      mood: 'normal',
      speech: {
        vi: 'Vá vỏ, bơm hơi, thay nhớt đây! Nay biển hiệu tiệm chú có chữ gì lạ lắm mà chú lười sửa 🤡🔧',
        en: 'Tires patched, air pumped! My shop sign has some weird crooked letter today, too lazy to fix it 🤡🔧'
      }
    });

    let currentScene = 'opposite_street';
    let pickedI = false;
    let isImaginary = false;
    let busy = false;
    let bonkBusy = false;
    let jamToken = 0;
    let complaintIdx = 0;

    const ITEM_IMAGINARY_I = {
      id: 'chu_i',
      name: L('Chữ i Ảo', 'Imaginary i'),
      icon: '<i style="font-family:Georgia,\'Times New Roman\',serif;font-weight:900;color:#38bdf8;">i</i>',
      desc: L(
        'Đơn vị số ảo (i) bóc từ biển Tiệm Sửa Xe — nhân vào Tèo để đi xuyên qua mọi vật thể thực!',
        'The imaginary unit (i) peeled from the Repair Shop sign—multiply by Tèo to phase through solid objects!'
      )
    };

    ctx.state.getHintState = () => ({
      currentScene,
      pickedI,
      isImaginary
    });

    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 10/09/20XX', 'Tue, 09/10/20XX')
    });

    ctx.onCleanup(() => {
      teo.el.classList.remove('imaginary');
      paintSplatEl.remove();
    });

    // Vệt sơn dính lên quần Tèo khi sập bẫy ngồi ghế
    const paintSplatEl = document.createElement('div');
    paintSplatEl.id = 'm74-paint-splat';
    paintSplatEl.innerHTML = `
      <svg viewBox="0 0 80 54" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 16 Q22 6 38 12 Q52 4 64 16 Q74 26 60 34 Q46 42 36 32 Q24 44 12 30 Q4 22 12 16 Z" fill="#facc15" stroke="#0f172a" stroke-width="2.5"/>
        <circle cx="24" cy="40" r="4.5" fill="#facc15" stroke="#0f172a" stroke-width="2"/>
        <circle cx="54" cy="42" r="3.8" fill="#fb923c" stroke="#0f172a" stroke-width="2"/>
        <path d="M28 18 Q40 12 52 20 Q46 28 34 26 Z" fill="#fb923c"/>
      </svg>
    `;
    teo.el.appendChild(paintSplatEl);

    // Hotspot phủ lên chữ "i" in nghiêng ở biển hiệu Tiệm Sửa Xe Chú Tư
    const italicIHotspotEl = document.createElement('div');
    italicIHotspotEl.id = 'm74-italic-i-hotspot';
    italicIHotspotEl.setAttribute('role', 'button');
    italicIHotspotEl.title = L('Chữ gì in nghiêng lạ vậy?!', 'Why is that letter italicized?!');
    ctx.overlay(italicIHotspotEl);

    // Tèo góc nhìn từ trên xuống ở cảnh kẹt xe (road_traffic_jam)
    const jamTeoSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    jamTeoSvg.id = 'm74-jam-teo-svg';
    jamTeoSvg.setAttribute('viewBox', '0 0 1280 720');
    jamTeoSvg.setAttribute('width', '100%');
    jamTeoSvg.setAttribute('height', '100%');
    jamTeoSvg.setAttribute('preserveAspectRatio', 'xMidYMax slice');
    jamTeoSvg.style.display = 'none';
    jamTeoSvg.innerHTML = `
      <g id="m74-jam-teo-group" transform="translate(640, 655)">
        <g transform="rotate(180)">
          <ellipse cx="0" cy="4" rx="21" ry="18" fill="rgba(15,23,42,0.32)" />
          <rect x="-15" y="-24" width="30" height="13" rx="5" fill="#ea580c" stroke="#0f172a" stroke-width="3" />
          <ellipse cx="0" cy="-4" rx="21" ry="13" fill="#ffffff" stroke="#0f172a" stroke-width="3" />
          <polygon points="-7,2 7,2 0,13" fill="#dc2626" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round" />
          <circle cx="-15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="15" cy="0" r="4.5" fill="#fdba74" stroke="#0f172a" stroke-width="2.5" />
          <circle cx="0" cy="3" r="14" fill="#fed7aa" stroke="#0f172a" stroke-width="3" />
          <path d="M-14.2 1 A14.5 14.5 0 1 1 14.2 1 Q6 5 0 2 Q-6 5 -14.2 1 Z" fill="#1e293b" stroke="#0f172a" stroke-width="3" />
        </g>
        <text id="m74-bonk-fx" x="0" y="-34" text-anchor="middle" fill="#fde047" stroke="#0f172a" stroke-width="4" paint-order="stroke" font-family="'Segoe UI', sans-serif" font-size="22" font-weight="900" style="display: none;">💥 ${L('KẸT CỨNG!!', 'BONK!!')}</text>
      </g>
    `;
    ctx.overlay(jamTeoSvg);
    const jamTeoGroup = jamTeoSvg.querySelector('#m74-jam-teo-group');
    const bonkFxEl = jamTeoSvg.querySelector('#m74-bonk-fx');

    const jamSpeechEl = document.createElement('div');
    jamSpeechEl.id = 'm74-jam-speech';
    ctx.overlay(jamSpeechEl);

    const jamHudEl = document.createElement('div');
    jamHudEl.id = 'm41-crossing-hud';
    jamHudEl.innerHTML = `
      <button type="button" class="m41-back-btn" id="m74-jam-back-btn">${L('↩️ Phố Đối Diện', '↩️ Opposite St.')}</button>
      <div class="m41-cross-info">
        <div class="m41-cross-title">${L('🚧 Băng qua Vỉa Hè Trường (⬆️)', '🚧 Cross to School Sidewalk (⬆️)')}</div>
        <div class="m41-cross-sub" id="m74-jam-sub">${L('Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để băng qua đường!', 'Use ⬆️ / ⬇️ keys (or buttons) to cross the street!')}</div>
      </div>
      <div class="m41-cross-pad">
        <button type="button" class="m41-pad-btn" id="m74-jam-up" aria-label="${L('Đi lên', 'Move up')}">⬆️</button>
        <button type="button" class="m41-pad-btn" id="m74-jam-down" aria-label="${L('Đi xuống', 'Move down')}">⬇️</button>
      </div>
    `;
    ctx.overlay(jamHudEl);

    const jamSubEl = jamHudEl.querySelector('#m74-jam-sub');
    const jamBackBtn = jamHudEl.querySelector('#m74-jam-back-btn');
    const jamUpBtn = jamHudEl.querySelector('#m74-jam-up');
    const jamDownBtn = jamHudEl.querySelector('#m74-jam-down');

    // Nút chuyển sang cảnh kẹt xe từ Phố Đối Diện (vị trí góc dưới phải chuẩn #m41-cross-btn)
    const crossStreetBtn = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'),
      onClick: () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        enterScene('road_traffic_jam');
      }
    });

    function stylizeRepairShopItalicI() {
      const texts = ctx.backdropEl?.querySelectorAll('#repair-shop text');
      if (!texts) return;
      for (const t of texts) {
        if (t.textContent?.includes('BƠM HƠI') || t.querySelector('#m74-svg-italic-i')) {
          t.innerHTML = `VÁ VỎ • BƠM HƠ<tspan id="m74-svg-italic-i" font-family="Georgia, 'Times New Roman', serif" font-style="italic" font-size="17" font-weight="900" fill="#38bdf8">i</tspan> • THAY NHỚT`;
          break;
        }
      }
      const svgI = ctx.backdropEl?.querySelector('#m74-svg-italic-i');
      if (svgI) {
        svgI.style.opacity = pickedI ? '0' : '1';
      }
    }

    function syncOverlays() {
      italicIHotspotEl.style.display = currentScene === 'opposite_street' && !pickedI ? 'flex' : 'none';
      if (currentScene === 'opposite_street') {
        // Vị trí chữ "i" trong "VÁ VỎ • BƠM HƠi • THAY NHỚT" quanh x=935, y=310
        const pos = worldToStage(stageEl, 932, 308);
        const boxSize = Math.max(32, 38 * pos.scale);
        italicIHotspotEl.style.left = `${pos.x - boxSize / 2}px`;
        italicIHotspotEl.style.top = `${pos.y - boxSize / 2}px`;
        italicIHotspotEl.style.width = `${boxSize}px`;
        italicIHotspotEl.style.height = `${boxSize}px`;
      }

      const inJam = currentScene === 'road_traffic_jam';
      jamTeoSvg.style.display = inJam ? 'block' : 'none';
      jamHudEl.classList.toggle('show', inJam && !busy);
      crossStreetBtn.el.style.display = currentScene === 'opposite_street' && !busy ? 'inline-flex' : 'none';

      if (inJam) {
        jamTeoGroup.classList.toggle('imaginary', isImaginary);
        jamSubEl.textContent = isImaginary
          ? L('✨ Đang là Số Ảo! Bấm ⬆️ để lướt xuyên qua kẹt xe!', '✨ Imaginary Mode! Press ⬆️ to phase through!')
          : L('Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để băng qua đường!', 'Use ⬆️ / ⬇️ keys (or buttons) to cross the street!');
      }
    }

    observeStageLayout(ctx, syncOverlays);

    function peelItalicI() {
      if (busy || ctx.isFinished() || pickedI) return;
      pickedI = true;
      sfx.pickup();
      italicIHotspotEl.classList.add('is-picked');
      const svgI = ctx.backdropEl?.querySelector('#m74-svg-italic-i');
      if (svgI) svgI.style.opacity = '0';
      inventory.add(ITEM_IMAGINARY_I);
      syncOverlays();
      teo.setMood('troll', L(
        'Ủa chữ "i" in nghiêng trên biển Tiệm Sửa Xe bóc ra được y như hồi màn Số Ảo luôn kìa?! 🤡✨',
        'Wait—I can peel this italic "i" right off the Repair Shop sign just like the old Imaginary Number level?! 🤡✨'
      ));
    }

    function turnTeoImaginary() {
      if (busy || ctx.isFinished() || isImaginary) return;
      isImaginary = true;
      inventory.remove('chu_i');
      sfx.combine();
      teo.el.classList.add('imaginary');
      syncOverlays();
      teo.setMood('troll', L(
        'Tèo × i = Số Ảo!! Giờ thì kẹt xe cỡ nào cũng đi xuyên tuốt luôn 🤡✨',
        'Tèo × i = Imaginary!! Now no traffic jam can stop me from phasing straight through 🤡✨'
      ));
    }

    const trollComplaints = [
      L(
        'Kẹt cứng ngắc luôn cả 4 tuyến 08, 36, 77, 99 đứng hình rồi sao qua?! 🚌🤡',
        'All 4 bus routes (08, 36, 77, 99) are completely deadlocked—how am I supposed to cross?! 🚌🤡'
      ),
      L(
        'Người thật bằng xương bằng thịt sao lọt nổi khe xe buýt đây!! 🤡🚌',
        'Solid flesh and bones cannot squeeze between these buses!! 🤡🚌'
      ),
      L(
        'Tuyến 08 với Tuyến 36 chặn kín vạch người đi bộ, không lọt nổi con kiến 😭',
        'Bus 08 and Bus 36 blocked the entire crosswalk—not even an ant can squeeze through 😭'
      )
    ];

    function showJamSpeech(text) {
      jamSpeechEl.textContent = text;
      jamSpeechEl.style.display = 'block';
      const token = ++jamToken;
      ctx.run(async () => {
        await ctx.wait(3000);
        if (ctx.isFinished() || jamToken !== token || currentScene !== 'road_traffic_jam') return;
        jamSpeechEl.style.display = 'none';
      });
    }

    function handleJamDown() {
      if (busy || ctx.isFinished() || currentScene !== 'road_traffic_jam') return;
      sfx.blip();
      showJamSpeech(
        L(
          'Đang đứng ở vỉa hè Phố Đối Diện sẵn rồi còn lùi đi đâu nữa?! Bấm ↩️ để quay lại! 🗿',
          'Already on the Opposite Street sidewalk—nowhere left to back up! Click ↩️ to return! 🗿'
        )
      );
    }

    function handleJamCross() {
      if (busy || bonkBusy || ctx.isFinished() || currentScene !== 'road_traffic_jam') return;

      if (!isImaginary) {
        bonkBusy = true;
        sfx.blip();
        ctx.run(async () => {
          jamTeoGroup.style.transition = 'transform 0.14s cubic-bezier(0.34, 1.56, 0.64, 1)';
          jamTeoGroup.setAttribute('transform', 'translate(640, 602)');
          await ctx.wait(120);
          if (ctx.isFinished() || currentScene !== 'road_traffic_jam') {
            bonkBusy = false;
            return;
          }
          sfx.click();
          bonkFxEl.style.display = 'block';
          ctx.shakeStage(340);

          const honksEl = ctx.stageEl.querySelector('#jam-honks');
          if (honksEl) {
            honksEl.classList.remove('m74-honks-jiggle');
            void honksEl.offsetWidth;
            honksEl.classList.add('m74-honks-jiggle');
          }

          const msg = trollComplaints[complaintIdx];
          complaintIdx = (complaintIdx + 1) % trollComplaints.length;
          showJamSpeech(msg);
          jamSubEl.textContent = L('⚠️ Đường kẹt cứng ngắc — không thể qua đường!', '⚠️ Road is deadlocked — cannot cross!');

          await ctx.wait(190);
          if (ctx.isFinished()) {
            bonkBusy = false;
            return;
          }
          jamTeoGroup.setAttribute('transform', 'translate(640, 655)');
          await ctx.wait(220);
          bonkFxEl.style.display = 'none';
          bonkBusy = false;
        });
        return;
      }

      // Thắng màn: Tèo Số Ảo lướt xuyên qua cả bãi kẹt xe rồi xuyên thẳng qua Thầy + Cổng 220V vào trường!
      busy = true;
      ctx.finish();
      syncOverlays();
      jamSpeechEl.style.display = 'none';
      sfx.combine();
      jamTeoGroup.style.transition = 'transform 1.55s cubic-bezier(0.35, 0, 0.25, 1)';
      jamTeoGroup.setAttribute('transform', 'translate(640, 68)');

      ctx.run(async () => {
        await ctx.wait(1650);
        enterScene('school_front');
        ctx.scene.setState('gateOpen', false);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
        teo.el.classList.add('imaginary');
        teo.setMood('troll', L(
          'Xuyên qua bãi kẹt xe ngon ơ!! Chào Thầy Hiệu Trưởng, em là Số Ảo đi xuyên cổng 220V luôn đây 🤡✨',
          'Phased right through the gridlock!! Morning Principal, Imaginary Tèo phasing through the 220V gate too 🤡✨'
        ));

        await ctx.wait(850);
        const movePromise = teo.moveTo({ left: '74%', bottom: '24%', duration: 1350 });
        await ctx.wait(650);
        principal.setMood('dizzy', L(
          'Hả?! Lại chiêu Số Ảo nữa hả Tèo?! Sao em xuyên qua cả thầy lẫn cổng điện 220V luôn vậy?! 🤯⚡',
          'What?! The Imaginary Number trick AGAIN, Tèo?! How did you phase through both me and the 220V gate?! 🤯⚡'
        ));
        guard.setMood('stare', L('... (Vô tri) Phần ảo không có đóng tiền học phí đâu nha 🗿', '... (Blank) Imaginary numbers still owe tuition, kid 🗿'));

        await movePromise;
        await teo.fadeOut(320);
        teo.setVisible(false);
        sfx.win();
        ctx.win(
          L('🎉 QUA MÀN 74: SỐ ẢO VƯỢT KẸT XE!', '🎉 LEVEL 74 CLEARED: IMAGINARY GRIDLOCK!'),
          L(
            'Bóc chữ "i" in nghiêng từ biển hiệu Tiệm Sửa Xe Chú Tư, Tèo biến thành Số Ảo lướt xuyên qua 4 làn kẹt xe lẫn Thầy Hiệu Trưởng vào thẳng sân trường! 🤡✨🚌',
            'Peeled the italic "i" off Uncle Tư’s Repair Shop sign, turned Imaginary, and phased straight through 4 lanes of gridlock and the Principal into school! 🤡✨🚌'
          )
        );
      });
    }

    function triggerBenchPaintTrap() {
      if (busy || ctx.isFinished() || currentScene !== 'opposite_street') return;
      busy = true;
      ctx.finish();
      syncOverlays();
      sfx.click();

      teo.setMood('confused', L(
        'Đứng chờ xe mỏi chân quá, ngồi ghế băng này nghỉ xíu đã... 😌',
        'My legs are tired waiting here—gonna sit on this bench for a sec... 😌'
      ));

      ctx.run(async () => {
        await teo.moveTo({ left: '27%', bottom: '20%', duration: 380 });
        await ctx.wait(480);

        sfx.zap();
        paintSplatEl.style.display = 'block';
        ctx.shakeStage(300);
        teo.setMood('cry', L(
          'Á Á Á!! GHẾ MỚI SƠN CHƯA KHÔ!! Ai lột mất tờ giấy cảnh báo rồi?! Quần dính sơn tèm lem luôn huhu!! 😭🖌️',
          'AAAAAH!! WET PAINT!! Who peeled off the warning sign?! My uniform trousers are ruined!! 😭🖌️'
        ));
        repairman.setMood('shock', L(
          'À quên... hồi nãy gió thổi bay mất tờ giấy "Sơn chưa khô" trên ghế rồi cháu ơi 🤡🖌️',
          'Oh right... the wind blew that "Wet Paint" paper off the bench earlier, kiddo 🤡🖌️'
        ));

        await ctx.wait(1250);
        sfx.lose();
        ctx.lose(
          L('🖌️ GHẾ MỚI SƠN!!', '🖌️ WET PAINT BENCH!!'),
          L(
            'Tờ giấy "SƠN CHƯA KHÔ!" bị lột mất tiêu nên Tèo vô tư ngồi phịch lên ghế — quần đồng phục dính sơn vàng khè hết đi học luôn!! 🤡🖌️',
            'Someone peeled off the "WET PAINT!" sign, so Tèo sat right down and got bright yellow paint all over his uniform!! 🤡🖌️'
          )
        );
      });
    }

    function bindOppositeHotspots() {
      const s = ctx.scene;
      s.setState('wetPaintSign', false);
      stylizeRepairShopItalicI();

      s.hotspot('#repair-shop').onClick(() => {
        if (!pickedI) {
          sfx.click();
          teo.setMood('confused', L(
            'Tiệm Sửa Xe Chú Tư! Khoan... nhìn kỹ dòng chữ "VÁ VỎ • BƠM HƠi • THAY NHỚT" trên biển hiệu kìa, chữ "i" sao in nghiêng lạ vậy?! 🤔',
            'Uncle Tư’s Repair Shop! Wait... look closely at the sign—why is that "i" italicized like a math symbol?! 🤔'
          ));
        } else {
          sfx.click();
          teo.setMood('confused', L('Tiệm Chú Tư sửa xe thôi, chữ "i" mình bóc mất tiêu rồi 🤡', 'Just Uncle Tư’s garage—already peeled the italic "i" off 🤡'));
        }
      }, { allowWithItem: true });

      s.hotspot('#repair-a-sign').onClick(() => {
        sfx.click();
        teo.setMood('confused', L('Biển "VÁ ÉP 5K • BƠM HƠI MIỄN PHÍ (*NẾU VUI)"... Chú Tư dạo này hài phết 🗿', '"PATCH 5K • FREE AIR (*IF HAPPY)"... Uncle Tư is in a mood today 🗿'));
      }, { allowWithItem: true });

      s.hotspot('#bus-stop-pole').onClick(() => {
        sfx.click();
        teo.setMood('panic', L('Xe buýt kẹt cứng ngoài đường kia rồi, đứng chờ ở đây tới trưa cũng chưa có xe đâu!! 🚌', 'Buses are gridlocked out on the street—waiting here won’t get me to school!! 🚌'));
      }, { allowWithItem: true });

      s.hotspot('#bus-route-board').onClick(() => {
        sfx.click();
        teo.setMood('confused', L('Tuyến 08: P. Ngủ Nướng ↔ P. Trễ Học... tuyến nào giờ cũng kẹt cứng hết rồi 📋', 'Route 08: Oversleep Ward ↔ Late Ward... every single route is stuck right now 📋'));
      }, { allowWithItem: true });

      s.hotspot('#bus-bench').onClick(triggerBenchPaintTrap, { allowWithItem: true });

      s.hotspot('#tutor-poster').onClick(() => {
        sfx.click();
        teo.setMood('troll', L('Lò luyện thi Thầy Bảy: Toán - Lý - Hóa... tự dưng nhớ bài Số Ảo `i` hồi trước ghê 🤓✨', 'Uncle Bảy’s Cram School: Math - Physics... suddenly remembering that Imaginary `i` lesson 🤓✨'));
      }, { allowWithItem: true });
    }

    function enterScene(sceneId) {
      currentScene = sceneId;
      ctx.setScene(sceneId);

      if (sceneId === 'opposite_street') {
        jamSpeechEl.style.display = 'none';
        bonkBusy = false;
        jamToken++;
        teo.setVisible(true);
        teo.setPos({ left: '14%', bottom: '14%', zIndex: 10 });
        repairman.setVisible(true);
        principal.setVisible(false);
        guard.setVisible(false);
        bindOppositeHotspots();
      } else if (sceneId === 'road_traffic_jam') {
        ctx.scene.setState('honking', true);
        ctx.scene.setState('brakeLightsOn', true);
        ctx.scene.setState('crosswalkVisible', true);
        bonkBusy = false;
        jamTeoGroup.style.transition = 'none';
        jamTeoGroup.setAttribute('transform', 'translate(640, 655)');
        bonkFxEl.style.display = 'none';
        teo.setVisible(false);
        repairman.setVisible(false);
        principal.setVisible(false);
        guard.setVisible(false);
        if (isImaginary) {
          showJamSpeech(L('✨ Tèo đang là Số Ảo rồi! Bấm ⬆️ lướt xuyên qua đám xe kẹt thôi!!', '✨ Tèo is Imaginary! Press ⬆️ to phase straight through the jam!!'));
        } else {
          showJamSpeech(L('Cả 4 tuyến xe buýt kẹt cứng ngắc rồi sao qua đường đây?! 🚌🤡', 'All 4 bus routes are completely gridlocked—how do I cross?! 🚌🤡'));
        }
      } else if (sceneId === 'school_front') {
        jamSpeechEl.style.display = 'none';
        teo.setVisible(true);
        repairman.setVisible(false);
        principal.setVisible(true);
        guard.setVisible(true);
      }

      syncOverlays();
    }

    // Event bindings
    ctx.on(italicIHotspotEl, 'click', e => {
      e.stopPropagation();
      peelItalicI();
    });

    teo.onUse('chu_i', () => {
      turnTeoImaginary();
    });

    repairman.onClick(() => {
      if (busy || ctx.isFinished()) return;
      sfx.blip();
      if (isImaginary) {
        repairman.setMood('shock', L(
          'Úi giời ơi!! Sao người cháu trong suốt lấp lánh như ma vậy Tèo?! Băng qua đám xe kẹt lẹ đi kẻo chú hết hồn!! 😱🔧',
          'Whoa there!! Why are you glowing see-through like a ghost, Tèo?! Phase across that jam before I faint!! 😱🔧'
        ));
      } else if (pickedI) {
        repairman.setMood('troll', L(
          'Bóc mất chữ "i" trên biển tiệm chú rồi hả? Thôi lấy xài đỡ đi, nhớ dùng lên người cháu á 🤡🔧',
          'Peeled the "i" off my sign, huh? Go ahead and use it—on yourself, kid 🤡🔧'
        ));
      } else {
        repairman.setMood('normal', L(
          'Nay chú hết bình xịt sơn rồi cháu ơi, chỉ còn cái biển hiệu bị lỗi font chữ "i" thôi 🗿🔧',
          'Out of spray paint today, kiddo—all I got is that weird italic "i" typo on my sign 🗿🔧'
        ));
      }
    });

    repairman.onUse('chu_i', () => {
      sfx.click();
      repairman.setMood('troll', L(
        'Chú sửa xe chứ không sửa số phức cháu ơi! Dùng chữ "i" lên người cháu kìa 🤡🔧',
        'I fix bikes, not complex numbers, kid! Use that "i" on yourself 🤡🔧'
      ));
      return false;
    });

    teo.onClick(() => {
      if (busy || ctx.isFinished()) return;
      sfx.blip();
      if (isImaginary) {
        teo.setMood('troll', L('Đang ở dạng Số Ảo rồi! Băng qua đường xuyên kẹt xe thôi!! ✨', 'Already in Imaginary form! Let’s phase across that traffic jam!! ✨'));
      } else {
        teo.setMood('confused', L('Người thật bằng xương bằng thịt, đụng xe là bay màu liền đó 😰', 'Still solid flesh and bones—one tap from a bus and I’m toast 😰'));
      }
    });

    ctx.on(jamTeoGroup, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      if (inventory.getSelected()?.id === 'chu_i') {
        turnTeoImaginary();
        syncOverlays();
        return;
      }
      sfx.blip();
      handleJamCross();
    });

    ctx.on(jamBackBtn, 'click', e => {
      e.stopPropagation();
      if (busy || ctx.isFinished()) return;
      sfx.click();
      enterScene('opposite_street');
    });

    ctx.on(jamUpBtn, 'click', e => {
      e.stopPropagation();
      handleJamCross();
    });

    ctx.on(jamDownBtn, 'click', e => {
      e.stopPropagation();
      handleJamDown();
    });

    ctx.on(window, 'keydown', e => {
      if (busy || ctx.isFinished() || currentScene !== 'road_traffic_jam') return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!e.repeat) handleJamCross();
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (!e.repeat) handleJamDown();
      }
    });

    enterScene('opposite_street');
  }
};
