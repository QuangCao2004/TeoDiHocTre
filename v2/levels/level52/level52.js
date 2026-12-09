import { createRoadCrossingController } from '../../assets/roadCrossingGame.js';
import { createPassingBusFg, createSceneSwitchBtn } from '../../shared/ui.js';

export const level52 = {
  id: 'level_52',
  styles: [new URL('./level52.css', import.meta.url).href],
  category: 'craft',
  title: {
    vi: 'Màn 52: Làn Đường "Vắng Tanh"',
    en: 'Level 52: The "Empty" Lane'
  },
  hint: {
    vi: '06:55 rồi! Sắp vào học mà Tèo vẫn đứng bên kia đường — băng qua nhanh thôi!! 🚦😰',
    en: '06:55 AM! Class starts any minute and you\'re stuck across the street—hurry over!! 🚦😰'
  },
  hints: [
    {
      vi: 'Thử băng qua đường ngay thì vừa bước xuống làn 4 sẽ bị Ninja Lead bật xi-nhan trái lao ngược chiều tông bay! Hãy nói chuyện với Chú Công An (#police) để nhờ mai phục bắt quả tang.',
      en: 'Cross right away and an invisible Ninja Lead with a left blinker on will wipe you out on lane 4! Talk to the Police Officer (#police) to set up an ambush.'
    },
    {
      vi: 'Sau khi bấm vào Chú Công An để chú ra nấp sẵn ở mép đường, bạn có 2 cách: (1) Ghép Lốp Xe Cũ (#tire-stack) + Biển Chữ A (#repair-a-sign) thành 🎎 Bù Nhìn Nhử Lead rồi bấm "🎎 Đặt Bù Nhìn" khi qua đường, HOẶC (2) Bước xuống làn 4 rồi bấm ⬇️ nhảy lùi thật nhanh!',
      en: 'After asking the Police Officer to hide by the curb, you have 2 options: (1) Combine Old Tires (#tire-stack) + A-Frame Sign (#repair-a-sign) into 🎎 Lead-Bait Decoy and click "🎎 Drop Decoy" at the crosswalk, OR (2) Step onto lane 4 and quickly press ⬇️ to dodge back!'
    },
    {
      text: {
        vi: '1) Nhặt 🛞 Lốp Xe Cũ (#tire-stack) và 🪧 Biển Chữ A (#repair-a-sign) ở Sửa Xe Chú Tư, ghép trong túi thành 🎎 Bù Nhìn Nhử Lead.\n2) Bấm vào Chú Công An để chú ra nấp sẵn bên mép đường.\n3) Bấm "⬆️ Băng Qua Đường Về Trường", rồi bấm nút "🎎 Đặt Bù Nhìn" (hoặc bước lên ⬆️ rồi lùi ⬇️ thật nhanh) để nhử Ninja Lead vào tay Chú Công An.\n4) Né xe 3 làn trên để qua tới Cổng Trường trước 07:00!',
        en: '1) Pick up 🛞 Old Tires (#tire-stack) and 🪧 A-Frame Sign (#repair-a-sign) at Uncle Tư\'s Shop, then combine them into 🎎 Lead-Bait Decoy.\n2) Click the Police Officer so he hides by the curb.\n3) Click "⬆️ Cross Back to School", then click "🎎 Drop Decoy" (or step ⬆️ and quickly dodge ⬇️) to bait Ninja Lead into the Police ambush.\n4) Dodge the upper 3 lanes to reach the School Gate before 07:00!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.inCrossing) {
          if (!s.ninjaBusted && inv.has('bu_nhin')) {
            return [{ el: '#m41-btn-decoy', label: ctx.L('3️⃣ Thả Bù Nhìn nhử Lead!', '3️⃣ Drop Decoy to bait Lead!') }];
          }
          return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️ / ⬇️ Né xe về Cổng Trường!', '⬆️ / ⬇️ Dodge traffic to Gate!') }];
        }

        if (!inv.has('bu_nhin') && !s.ninjaBusted) {
          if (!inv.has('lop_xe')) {
            return [{ el: '#tire-stack', label: ctx.L('1️⃣ Nhặt Lốp Xe Cũ', '1️⃣ Grab Old Tires') }];
          }
          if (!inv.has('bien_a')) {
            return [{ el: '#repair-a-sign', label: ctx.L('1️⃣ Lấy Biển Chữ A', '1️⃣ Grab A-Frame Sign') }];
          }
          if (inv.getSelected()?.id === 'lop_xe') {
            return [{ selector: '.tk-inv-slot[data-item-id="bien_a"]', label: ctx.L('1️⃣ Ghép với Biển Chữ A!', '1️⃣ Combine with A-Sign!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="lop_xe"]', label: ctx.L('1️⃣ Chọn Lốp Xe để ghép', '1️⃣ Select Tires to craft') }];
        }

        if (!s.policeAmbush) {
          return [{ el: s.policeEl, label: ctx.L('2️⃣ Nhờ Chú Công An mai phục!', '2️⃣ Ask Police to ambush!') }];
        }
        return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Băng qua đường về trường!', '3️⃣ Cross back to school!') }];
      }
    }
  ],
  scene: 'opposite_street',
  showInventory: true,
  actors: {
    teo: {
      left: '14%',
      bottom: '13%',
      zIndex: 10,
      mood: 'panic',
      speech: {
        vi: '06:55 rồi còn 5 phút nữa đóng cổng trường!! Phải băng qua đường về trường gấp thôi!! 😱🎒',
        en: 'It\'s 06:55! 5 minutes till the gate shuts—gotta cross the street to school ASAP!! 😱🎒'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict'
    },
    guard: {
      mood: 'blank'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    principal.setVisible(false);
    guard.setVisible(false);

    const police = ctx.spawn('police', {
      left: '34%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    const repairman = ctx.spawn('repairman', {
      left: '74%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });

    let policeAmbush = false;
    let ninjaBusted = false;
    let inCrossing = false;
    let tookTires = false;
    let tookSign = false;
    let pumpBusy = false;

    ctx.state.getHintState = () => ({
      policeAmbush,
      ninjaBusted,
      inCrossing,
      policeEl: police.el
    });

    ctx.scene.setState('oilSpillVisible', true);
    ctx.scene.setState('airPumpRunning', false);
    hud.setBadge(L('⏰ 06:55 (SỚM!)', '⏰ 06:55 (EARLY!)'), {
      variant: 'success',
      date: L('Thứ 3, 21/04/20XX', 'Tue, 21/04/20XX')
    });

    // Công thức Craft: Lốp Xe Cũ + Biển Chữ A -> Bù Nhìn Nhử Lead
    inventory.registerRecipe('lop_xe', 'bien_a', {
      id: 'bu_nhin',
      name: L('Bù Nhìn Nhử Lead', 'Lead-Bait Decoy'),
      icon: '🎎',
      desc: L(
        'Ghép từ Lốp Xe & Biển Chữ A — đặt xuống vạch đường nhử Ninja Lead cực an toàn!',
        'Crafted from Tires & A-Sign—drop onto the crosswalk to safely bait Ninja Lead!'
      )
    });

    const busFg = createPassingBusFg(ctx, { id: 'm41-bus-fg', groupId: 'm41-passing-bus' });
    busFg.sync(true);

    const crossingCtrl = createRoadCrossingController(ctx);

    const crossBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'm41-cross-btn',
      initialText: L('⬆️ Băng Qua Đường Về Trường', '⬆️ Cross Back to School'),
      onClick: () => {
        if (inCrossing || ctx.isFinished()) return;
        sfx.click();
        startRoadCrossing();
      }
    });
    const crossBtn = crossBtnCtrl.el;

    const activatePoliceAmbush = () => {
      if (policeAmbush) {
        police.setMood(
          'troll',
          L(
            'Chú nấp sẵn ngoài mép đường rồi! Giờ cháu ra làn 4 nhử mồi (hoặc đặt Bù Nhìn) là chú tóm liền 👮🚨',
            'I\'m already hiding by the curb! Now bait lane 4 (or drop a Decoy) and I\'ll bust her 👮🚨'
          )
        );
        return;
      }
      policeAmbush = true;
      sfx.blip();
      police.setPos({ left: '54%', bottom: '13%', zIndex: 10 });
      police.setMood(
        'troll',
        L(
          'Ok chú ra mép đường nấp sẵn rồi! Nhưng bà đó chỉ lao ra khi thấy có "người" bước xuống làn 4 — cháu nhử bả nhé! 👮🚨',
          'Gotcha, I\'m hiding by the curb! She only charges when someone steps into lane 4—lure her out for me! 👮🚨'
        )
      );
      teo.setMood(
        'troll',
        L(
          'Tuyệt! Hoặc là bước xuống rồi lùi ⬇️ thật nhanh, hoặc ghép Bù Nhìn đặt ra nhử cho chắc ăn! 🤡',
          'Nice! Either step down and dodge ⬇️ fast, or craft a Decoy to bait her safely! 🤡'
        )
      );
    };

    police.onClick(activatePoliceAmbush, { allowWithItem: true });
    police.onUse(
      'bu_nhin',
      () => {
        activatePoliceAmbush();
        return false;
      },
      { consume: false }
    );

    const repairmanLines = [
      L(
        'Làn trong vắng vậy thôi chứ có bà Ninja Lead xi-nhan trái chạy ngược chiều tốc độ bàn thờ á cháu!! 🛵💨',
        'That inner lane looks empty, but an invisible Ninja Lead blasts down it in reverse with her left blinker on!! 🛵💨'
      ),
      L(
        'Muốn trị bả thì rủ Chú Công An ra mai phục, rồi lấy Lốp Xe với Biển Chữ A của chú ghép Bù Nhìn nhử bả ra! 🔧',
        'To catch her, ask the Police Officer to ambush, then craft a Decoy from my Tires and A-Sign to lure her out! 🔧'
      )
    ];
    let repairmanIdx = 0;
    repairman.onClick(
      () => {
        if (inCrossing || ctx.isFinished()) return;
        sfx.blip();
        repairman.say(repairmanLines[repairmanIdx]);
        repairmanIdx = (repairmanIdx + 1) % repairmanLines.length;
      },
      { allowWithItem: true }
    );

    function wireOppositeHotspots() {
      const tireSpot = ctx.scene.hotspot('#tire-stack');
      const signSpot = ctx.scene.hotspot('#repair-a-sign');

      if (tireSpot.el) tireSpot.el.style.opacity = tookTires ? '0.28' : '1';
      if (signSpot.el) signSpot.el.style.opacity = tookSign ? '0.28' : '1';

      tireSpot.onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          if (tookTires) {
            teo.say(L('Lấy lốp xe rồi, ghép thử với món khác coi sao! 🛞', 'Already grabbed a tire—try combining it! 🛞'));
            return;
          }
          tookTires = true;
          if (tireSpot.el) tireSpot.el.style.opacity = '0.28';
          inventory.add({
            id: 'lop_xe',
            name: L('Lốp Xe Cũ', 'Old Tires'),
            icon: '🛞',
            desc: L('Lốp xe cao su đen sì — làm đế cho bù nhìn cực vững!', 'Heavy rubber tire—makes a sturdy decoy base!')
          });
          teo.say(L('Mượn tạm cái Lốp Xe Cũ của Chú Tư! 🛞', 'Borrowed an Old Tire from Uncle Tư! 🛞'));
        },
        { allowWithItem: true }
      );

      signSpot.onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          if (tookSign) {
            teo.say(L('Cầm Biển Chữ A rồi nè! 🪧', 'Already got the A-Frame Sign! 🪧'));
            return;
          }
          tookSign = true;
          if (signSpot.el) signSpot.el.style.opacity = '0.28';
          inventory.add({
            id: 'bien_a',
            name: L('Biển Chữ A', 'A-Frame Sign'),
            icon: '🪧',
            desc: L('Biển "VÁ ÉP 5K" — ghép với Lốp Xe thành Bù Nhìn được nè!', '"5K TIRE PATCH" sign—combine with Old Tires into a Decoy!')
          });
          teo.say(L('Mượn Biển Chữ A dựng thành hình người được đó! 🪧', 'Borrowed the A-Frame Sign—looks almost human-sized! 🪧'));
        },
        { allowWithItem: true }
      );

      const onBusStopClick = () => {
        if (inCrossing || ctx.isFinished()) return;
        sfx.blip();
        teo.say(
          L(
            'Bảng LED ghi "99 PHÚT NỮA TỚI"!! Ngồi đợi xe buýt 08 chắc vô tiết 3 luôn quá 🚌💀',
            'LED board says "ARRIVING IN 99 MINS"!! Waiting for Bus 08 means missing half the day 🚌💀'
          )
        );
      };
      ctx.scene.hotspot('#bus-stop-pole').onClick(onBusStopClick, { allowWithItem: true });
      ctx.scene.hotspot('#bus-led-board').onClick(onBusStopClick, { allowWithItem: true });

      ctx.scene.hotspot('#bus-bench').onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Ghế mới sơn còn ướt kìa, 06:55 rồi ngồi là dính quần luôn! 🪑', 'Wet paint on that bench—no time to ruin my uniform! 🪑'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#tutor-poster').onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Gia sư bao đậu... mà còn chưa qua được đường tới trường nè! 📄', 'Guaranteed A+ tutoring... yet I can\'t even cross the street to class! 📄'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#oil-spill').onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Vũng nhớt trơn tuột — đừng giẫm lên kẻo té sấp mặt trễ học luôn 🛢️', 'Slippery oil spill—stay clear or you\'ll eat pavement! 🛢️'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#water-basin').onClick(
        () => {
          if (inCrossing || ctx.isFinished()) return;
          sfx.blip();
          teo.say(L('Tạt miếng nước cho tỉnh táo rồi nghĩ cách trị bà Ninja Lead thôi 💦', 'Splash of water to wake up—now how do I handle that Ninja Lead? 💦'));
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#air-compressor').onClick(
        () => {
          if (inCrossing || ctx.isFinished() || pumpBusy) return;
          pumpBusy = true;
          sfx.click();
          ctx.scene.setState('airPumpRunning', true);
          teo.say(L('Xì hơi mát quá nhưng không thổi bay Tèo qua đường nổi đâu! 💨', 'Cool air blast, though it won\'t blow me across the street! 💨'));
          ctx.run(async () => {
            await ctx.wait(700);
            if (!ctx.isFinished() && !inCrossing) {
              ctx.scene.setState('airPumpRunning', false);
            }
            pumpBusy = false;
          });
        },
        { allowWithItem: true }
      );
    }

    function startRoadCrossing() {
      crossingCtrl.start({
        direction: 'to_front',
        scriptedNinjaLead: {
          mode: 'inner_empty',
          reverseDir: true,
          speed: 1180,
          policeAmbush: () => policeAmbush,
          alreadyCleared: () => ninjaBusted,
          hasDecoy: () => inventory.has('bu_nhin'),
          decoyLabel: L('🎎 Đặt Bù Nhìn', '🎎 Drop Decoy'),
          onPlaceDecoy: () => inventory.remove('bu_nhin'),
          onPoliceBust: () => {
            ninjaBusted = true;
          }
        },
        onBeforeStart: () => {
          inCrossing = true;
          teo.setVisible(false);
          police.setVisible(false);
          repairman.setVisible(false);
          crossBtn.style.display = 'none';
          busFg.sync(false);
        },
        onBack: () => {
          inCrossing = false;
          crossingCtrl.hideUI();
          ctx.setScene('opposite_street');
          ctx.scene.setState('oilSpillVisible', true);
          ctx.scene.setState('airPumpRunning', false);
          teo.setVisible(true);
          police.setVisible(true);
          repairman.setVisible(true);
          crossBtn.style.display = 'block';
          busFg.sync(true);
          wireOppositeHotspots();
          if (policeAmbush && !ninjaBusted) {
            police.setPos({ left: '54%', bottom: '13%', zIndex: 10 });
          }
          teo.say(
            ninjaBusted
              ? L('Bà Ninja Lead bị tóm rồi, chuẩn bị chạy qua đường vào lớp thôi! 🏃', 'Ninja Lead is busted—time to dash across to class! 🏃')
              : L('Quay lại vỉa hè tính kế trị bà Ninja Lead trước đã! 😰', 'Back on the sidewalk—gotta plan how to deal with that Ninja Lead! 😰')
          );
        },
        onCrash: isNinjaLead => {
          if (isNinjaLead) {
            ctx.lose(
              L('🛵 NINJA LEAD TÀNG HÌNH!', '🛵 INVISIBLE NINJA LEAD!'),
              L(
                'Đường rõ ràng vắng tanh, vậy mà vừa bước xuống đã ăn trọn cú Ninja Lead chạy NGƯỢC CHIỀU bật xi-nhan trái tốc độ bàn thờ!! 🛵🤡',
                'The lane looked completely empty, yet one step down you got wiped out by a wrong-way Ninja Lead with her left blinker on at warp speed!! 🛵🤡'
              )
            );
            return;
          }
          ctx.lose(
            L('💥 GỤC NGAY TRƯỚC CỔNG THIÊN ĐƯỜNG!', '💥 WIPED OUT AT THE FINISH LINE!'),
            L(
              'Đã né được Ninja Lead mà lại đụng xe thường ở làn trên — đúng 06:59 nhìn cổng trường từ trên nóc tủ luôn Tèo ơi 🤡🚗',
              'Survived the Ninja Lead only to walk into normal traffic on the upper lanes—watching the 06:59 school gate from orbit 🤡🚗'
            )
          );
        },
        onSuccess: () => {
          inCrossing = false;
          ctx.finish();
          crossingCtrl.hideUI();
          ctx.setScene('school_front');
          ctx.scene.setState('gateOpen', true);
          hud.setBadge(L('⏰ 06:59 (SỚM!)', '⏰ 06:59 (EARLY!)'), {
            variant: 'success',
            date: L('Thứ 3, 21/04/20XX', 'Tue, 21/04/20XX')
          });

          police.setVisible(false);
          repairman.setVisible(false);
          guard.setVisible(true);
          guard.setMood('blank', L('Lần đầu thấy nó đi học trước 7 giờ... 🗿👏', 'First time ever seeing him arrive before 7:00... 🗿👏'));

          principal.setVisible(true);
          principal.setPos({ left: '67%', bottom: '13%', zIndex: 11 });
          principal.setMood(
            'dizzy',
            L(
              'Ơ... 06:59?! Hôm nay Tèo đi học ĐÚNG GIỜ thật hả trời?! Chạy vô lớp lẹ đi em!! 😱📏',
              'Wait... 06:59?! Tèo is ACTUALLY ON TIME today?! Hurry inside to class!! 😱📏'
            )
          );

          teo.setVisible(true);
          teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
          // Tách 2 bong bóng thoại: Hiệu Trưởng lệch trái & cao hơn, Tèo lệch phải (không chồng lên nhau ở cả vi/en)
          const prSpeech = principal.el.querySelector('.tk-speech');
          if (prSpeech) {
            prSpeech.style.transform = 'translateX(-82%) scale(var(--tk-speech-scale, 1))';
            prSpeech.style.bottom = 'calc(100% + 30px)';
          }
          const teoSpeech = teo.el.querySelector('.tk-speech');
          if (teoSpeech) {
            teoSpeech.style.transform = 'translateX(-12%) scale(var(--tk-speech-scale, 1))';
          }
          teo.setMood(
            'troll',
            L(
              '06:59 vừa kịp giờ vàng!! Cảm ơn Chú Công An & Bù Nhìn nha 🤡🏫',
              '06:59 right before the bell!! Shoutout to Officer & the Decoy 🤡🏫'
            )
          );

          ctx.run(async () => {
            await ctx.wait(750);
            await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
            ctx.win(
              L('🎉 QUA MÀN 52!', '🎉 LEVEL 52 CLEARED!'),
              L(
                'Tèo nhử gọn Ninja Lead tốc độ bàn thờ vào ổ mai phục của Chú Công An rồi băng qua 3 làn xe vào lớp lúc 06:59 — đi học đúng giờ lần đầu tiên trong lịch sử 🤡🛵🚨',
                'Tèo baited the warp-speed Ninja Lead straight into a Police ambush, dodged the upper lanes, and made it to class at 06:59—on time for once in history 🤡🛵🚨'
              )
            );
          });
        }
      });
    }

    wireOppositeHotspots();
  }
};
