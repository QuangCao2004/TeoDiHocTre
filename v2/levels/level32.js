export const level32 = {
  id: 'level_32',
  title: 'Màn 32: Tắt Cam Cổng Sau',
  hint: 'Cổng trước có Thầy Hiệu Trưởng canh cứng, Cổng sau mở toang nhưng dính Camera AI... làm hỏng Camera để lẻn vào! 📹💦',
  hints: [
    'Cổng trước có Thầy Hiệu Trưởng canh gắt lắm (Bác Bảo Vệ thì ngồi vô tri cho có thôi). Bấm "➡️ Sang Cổng Sau" sẽ thấy Cổng Sau đang mở, nhưng bị Camera AI soi 4K!',
    'Camera treo cao không với tới đâu — hãy tìm cách làm nó chập mạch từ xa! Ở Cổng Trước có 🔫 Súng Phun Nước (trong Thùng Rác) và 🧊 Ly Trà Đá (trên bệ Chốt Bảo Vệ), ghép chúng lại với nhau.',
    {
      text: '1) Ở Cổng Trước: nhặt 🔫 Súng Phun Nước (#trash-can) và 🧊 Ly Trà Đá (#iced-tea).\n2) Ghép 2 món trong Túi đồ thành 💦 Súng Nước Trà Đá.\n3) Sang Cổng Sau, bắn 💦 Súng Nước Trà Đá vào Camera (#back-camera) cho chập mạch rồi đi thẳng qua Cổng Sau!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.camBroken) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: '4️⃣ Sang Cổng Sau vào trường!' }];
          }
          return [{ el: '#gate-doors', label: '4️⃣ Lẻn qua Cổng Sau!' }];
        }

        if (!inv.has('sung_tra_da')) {
          if (!inv.has('sung_nuoc')) {
            if (s.currentScene !== 'front') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước' }];
            }
            return [{ el: '#trash-can', label: '1️⃣ Lục thùng rác lấy Súng Nước' }];
          }

          if (!inv.has('tra_da')) {
            if (s.currentScene !== 'front') {
              return [{ el: '#scene-switch-btn', label: '1️⃣ Về Cổng Trước' }];
            }
            return [{ el: '#iced-tea', label: '1️⃣ Lấy Ly Trà Đá' }];
          }

          if (inv.getSelected()?.id === 'sung_nuoc') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_da"]', label: '2️⃣ Ghép với Ly Trà Đá!' }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="sung_nuoc"]', label: '2️⃣ Chọn Súng Nước để ghép' }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: '3️⃣ Sang Cổng Sau' }];
        }
        if (inv.getSelected()?.id !== 'sung_tra_da') {
          return [{ selector: '.tk-inv-slot[data-item-id="sung_tra_da"]', label: '3️⃣ Chọn Súng Nước Trà Đá' }];
        }
        return [{ el: '#back-camera', label: '3️⃣ Bắn chập mạch Camera!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Tui ngồi cho đủ biên chế thôi, không có canh cổng đâu 🗿)'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Cổng trước có Thầy canh cứng ngắc, còn Bác Bảo Vệ thì vô tri hết thuốc chữa... qua Cổng Sau ngó thử coi! 🤔'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: 'Cổng trước có thầy đứng đây thì em đừng hòng lọt vào! 📏'
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'front' | 'back'
    let tookWaterGun = false;
    let tookTea = false;
    let tookStone = false;
    let camBroken = false;
    let busy = false;

    ctx.state.getHintState = () => ({
      currentScene,
      camBroken
    });

    // Công thức ghép: Súng Phun Nước + Ly Trà Đá -> Súng Nước Trà Đá
    inventory.registerRecipe(
      'sung_nuoc',
      'tra_da',
      {
        id: 'sung_tra_da',
        name: 'Súng Nước Trà Đá',
        icon: '💦',
        desc: 'Nước trà đá dẫn điện bơm áp suất cao — bắn vào đồ điện tử là chập mạch 100%!'
      },
      () => {
        teo.setMood(
          'troll',
          'Bơm đầy trà đá vô súng rồi! Sang Cổng Sau bắn chập mạch cái Camera là xong 💦🤡'
        );
      }
    );

    // Overlay HUD Camera + Tia quét đỏ + Khói chập mạch + Tia nước bắn lên Camera
    const camHudEl = document.createElement('div');
    camHudEl.id = 'm32-cam-hud';
    camHudEl.innerHTML = '🔴 CAM CỔNG SAU: ĐANG QUAY 4K';
    ctx.overlay(camHudEl);

    const camConeEl = document.createElement('div');
    camConeEl.id = 'm32-cam-cone';
    ctx.overlay(camConeEl);

    const camSmokeEl = document.createElement('div');
    camSmokeEl.id = 'm32-cam-smoke';
    camSmokeEl.innerHTML = '<span class="m32-smoke-puff">💨</span><span class="m32-smoke-puff">⚡</span>';
    ctx.overlay(camSmokeEl);

    const waterJetEl = document.createElement('div');
    waterJetEl.id = 'm32-water-jet';
    ctx.overlay(waterJetEl);

    const switchBtn = document.createElement('button');
    switchBtn.id = 'scene-switch-btn';
    switchBtn.type = 'button';
    switchBtn.textContent = '➡️ Sang Cổng Sau';
    ctx.overlay(switchBtn);

    const syncCameraOverlay = () => {
      if (currentScene !== 'back') {
        camHudEl.classList.remove('show');
        camConeEl.style.display = 'none';
        camSmokeEl.style.display = 'none';
        return;
      }

      camHudEl.classList.add('show');
      camHudEl.classList.toggle('offline', camBroken);
      camHudEl.textContent = camBroken
        ? '⚫ CAM CỔNG SAU: MẤT TÍN HIỆU (HỎNG!)'
        : '🔴 CAM CỔNG SAU: ĐANG QUAY 4K';

      const camEl = ctx.backdropEl.querySelector('#back-camera');
      if (!camEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const camRect = camEl.getBoundingClientRect();
      const originX = camRect.left - stageRect.left + camRect.width * 0.25;
      const originY = camRect.top - stageRect.top + camRect.height * 0.65;

      if (!camBroken) {
        camConeEl.style.display = 'block';
        camConeEl.style.left = `${originX - 24}px`;
        camConeEl.style.top = `${originY}px`;
        camSmokeEl.style.display = 'none';
      } else {
        camConeEl.style.display = 'none';
        camSmokeEl.style.display = 'block';
        camSmokeEl.style.left = `${originX - 18}px`;
        camSmokeEl.style.top = `${originY - 26}px`;
      }
    };
    ctx.on(window, 'resize', syncCameraOverlay);

    ctx.onCleanup(() => {
      camHudEl.classList.remove('show', 'offline');
      camConeEl.style.display = 'none';
      camSmokeEl.style.display = 'none';
      waterJetEl.style.display = 'none';
    });

    // Bác Bảo Vệ: vô tri tuyệt đối, không canh gì hết
    const guardLines = [
      '... (Tui không canh cổng đâu, tui ngồi hít thở cho đỡ tốn oxy thôi 🗿)',
      'Trà đá trên bệ cửa sổ đó hả? Lấy đi cháu, bác pha nhầm muối với chanh mặn chát à...',
      'Nghe đồn Cổng Sau mở toang nhưng có Camera AI soi từng sợi tóc á 📹'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    guard.onUse(
      ['sung_nuoc', 'sung_tra_da'],
      item => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
        if (item.id === 'sung_nuoc') {
          guard.say('Súng hết nước rồi xịt không khí làm gì cháu... 🗿');
        } else {
          sfx.blip();
          guard.say('Ùi mát quá cháu ơi... bắn thêm phát nữa đi, tui vô tri không đuổi đâu 🗿💧');
        }
        return false;
      },
      { consume: false }
    );

    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say('Đưa tui chi, tui có canh đâu mà hối lộ 🗿');
    });

    // Thầy Hiệu Trưởng ở Cổng Trước
    const loseAtFront = (teoLine, principalLine, title, desc) => {
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      switchBtn.style.display = 'none';
      teo.setMood('cry', teoLine);
      principal.setMood('rage', principalLine);
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(title, desc);
      });
    };

    principal.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      loseAtFront(
        'Thầy ơi cho em vô cổng trước đi mà 😭',
        'Không là không! Có thầy canh ở đây thì đừng mơ lọt qua!! 📏',
        '📏 CỔNG TRƯỚC BÍT CỬA!',
        'Cổng trước có Thầy Hiệu Trưởng canh rồi — tìm đường sang Cổng Sau xem sao 🤡'
      );
    });

    principal.onUse('sung_tra_da', () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      sfx.zap();
      loseAtFront(
        'Á lỡ tay xịt nước trà đá vô mặt Thầy!! 😱💦',
        'TÈO!! DÁM XỊT NƯỚC VÔ MẶT THẦY HẢ?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 🤬',
        '💦 BẮN NHẦM MỤC TIÊU!',
        'Súng nước dùng để bắn chập mạch Camera ở Cổng Sau chứ ai lại xịt thẳng mặt Thầy Hiệu Trưởng 🤡'
      );
      return false;
    });

    principal.onUse(['sung_nuoc', 'tra_da', 'vien_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      loseAtFront(
        `Á bị Thầy tịch thu ${item.name} luôn rồi 😭`,
        `Mang ${item.name} ra trước mặt thầy làm gì?! ĐỨNG NGOÀI!! 🤬`,
        '📏 BỊ THẦY TÓM!',
        'Đừng trêu Thầy ở Cổng Trước — mục tiêu thật sự là cái Camera ở Cổng Sau kia kìa 🤡'
      );
      return false;
    });

    // Chuyển cảnh Cổng Trước <-> Cổng Sau
    function wireFrontScene() {
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);
      ctx.scene.setState('icedTeaVisible', !tookTea);
      syncCameraOverlay();

      const triggerElectricGate = () => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', 'Á á cổng trước có điện 220V!! ⚡');
        principal.setMood('rage', 'Còn định phá cổng trước mặt thầy hả?!');
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng trước vừa có điện vừa có Thầy canh — sang Cổng Sau đi em 🤡');
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say('Nội quy ghi trễ là cấm vào cổng trước... hên là Bác Bảo Vệ ngồi cho vui chứ không canh Cổng Sau 🤡');
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say('Thầy đứng ngay đây canh, trèo tường trước mặt Thầy là lên đường liền!');
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say('Bụi cây chỉ có lá khô thôi, thử lục Thùng Rác hoặc nhìn Chốt Bảo Vệ xem!');
      });

      ctx.scene.hotspot('#iced-tea').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || tookTea) return;
          tookTea = true;
          ctx.scene.hotspot('#iced-tea').setVisible(false);
          inventory.add({
            id: 'tra_da',
            name: 'Ly Trà Đá',
            icon: '🧊',
            desc: 'Trà đá pha muối của Bác Bảo Vệ — dẫn điện cực tốt nếu bơm vào súng!'
          });
          guard.say('... Lấy luôn ly trà đá của tui hả... thôi kệ, bác vô tri mà 🗿');
          teo.say(
            inventory.has('sung_nuoc')
              ? 'Có Ly Trà Đá rồi! Ghép với 🔫 Súng Phun Nước trong túi đi!'
              : 'Lấy được Ly Trà Đá ngay trước mặt Bác Bảo Vệ luôn! Kiếm thêm cái gì để bắn tầm xa nữa 🤔'
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          if (tookWaterGun) {
            teo.say('Thùng rác trống trơn rồi!');
            return;
          }
          tookWaterGun = true;
          inventory.add({
            id: 'sung_nuoc',
            name: 'Súng Phun Nước',
            icon: '🔫',
            desc: 'Súng phun nước bị cạn khô — cần nạp nước dẫn điện mới bắn hỏng Camera được!'
          });
          teo.say(
            inventory.has('tra_da')
              ? 'Nhặt được Súng Phun Nước! Ghép với 🧊 Ly Trà Đá trong túi ngay!'
              : 'Nhặt được Súng Phun Nước trong thùng rác nhưng hết nước rồi! Kiếm gì đổ vô đây ta? 🔫'
          );
        },
        { allowWithItem: true }
      );
    }

    function wireBackScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      // Cổng sau mở sẵn nhưng bị Camera AI soi!
      ctx.scene.setState('gateOpen', true);
      syncCameraOverlay();

      const camSpot = ctx.scene.hotspot('#back-camera');

      const caughtByCamera = (reasonTeo, title, desc) => {
        if (ctx.isFinished() || busy) return;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.clock();
        teo.setMood('panic', reasonTeo);
        ctx.run(async () => {
          await ctx.wait(500);
          principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
          principal.setVisible(true);
          principal.setMood('rage', 'CAMERA BÁO ĐỘNG RỒI!! TÈO ƠI LÀ TÈO, ĐỨNG LẠI!! 🚨📏');
          await ctx.wait(900);
          ctx.lose(title, desc);
        });
      };

      // Bấm thẳng vào Cổng Sau hoặc Tèo leo tường khi Camera chưa hỏng -> Báo động!
      ctx.scene.hotspot('#gate-doors').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camBroken) {
          caughtByCamera(
            'Á BÍP BÍP BÍP!! Camera AI quét trúng mặt mình rồi!! 🚨😱',
            '📹 CAMERA QUÉT TRÚNG RỒI!',
            'Cổng sau mở toang nhưng Camera AI vẫn đang quay 4K! Phải làm cho Camera hỏng trước đã 🤡'
          );
          return;
        }

        // Camera đã hỏng -> Vào Cổng Sau thành công!
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.click();
        teo.setMood('troll', 'Camera chập mạch tịt ngóm rồi — Cổng Sau là của mình!! 🤡✨');
        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '72%', duration: 1100 });
          await teo.fadeOut(450);
          ctx.win(
            '📹 HỎNG CAM VÀO CỔNG SAU!',
            'Bác Bảo Vệ thì vô tri, Thầy Hiệu Trưởng thì kẹt ở Cổng Trước — bắn chập mạch Camera xong Tèo ung dung đi thẳng qua Cổng Sau 🤡'
          );
        });
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camBroken) {
          caughtByCamera(
            'Á vừa bám tường là Camera soi trúng luôn!! 🚨😭',
            '📹 BỊ SOI KHI TRÈO TƯỜNG!',
            'Camera Cổng Sau quét cả bức tường luôn rồi! Làm hỏng Camera trước đi đã 🤡'
          );
          return;
        }
        teo.say('Camera hỏng rồi, cần gì trèo tường nữa — cổng mở toang ngay trước mặt kia kìa! 🤡');
      });

      // Camera Cổng Sau
      camSpot.onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (camBroken) {
          teo.say('Camera bốc khói tịt ngóm rồi! Bấm vào Cổng Sau để lẻn vào trường thôi! 🏃');
        } else {
          teo.say('Camera treo cao quá với không tới! Phải bắn món gì có nước dẫn điện lên làm nó chập mạch mới được 📹💦');
        }
      });

      camSpot.onUse(
        'sung_nuoc',
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
          sfx.click();
          teo.say('Xịt... xịt... Súng hết nước rồi! Về Cổng Trước lấy Ly Trà Đá của Bác Bảo Vệ nạp vô đi 🧊');
          return false;
        },
        { consume: false }
      );

      camSpot.onUse('vien_da', () => {
        if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood('panic', 'ÚI TRƯỢT RỒI!! Viên đá bay thẳng vô cửa kính phòng Hiệu Trưởng — CHOANG!! 😱💥');
        ctx.run(async () => {
          await ctx.shakeStage(360);
          await ctx.wait(500);
          principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
          principal.setVisible(true);
          principal.setMood('rage', 'AI NÉM ĐÁ VỠ KÍNH PHÒNG THẦY HẢ?! TÈO!! 🤬📏');
          await ctx.wait(850);
          ctx.lose(
            '🪟 NÉM TRƯỢT VỠ KÍNH!',
            'Ném đá tay không vừa trượt Camera vừa vỡ kính — kiếm Súng Nước Trà Đá bắn chuẩn xác vào Camera đi 🤡'
          );
        });
      });

      camSpot.onUse('tra_da', () => {
        if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
        teo.say('Hắt tay không sao tới tận Camera trên cao kia được! Kiếm cái Súng Phun Nước nạp vô đi 🔫');
        return false;
      });

      // ĐÁP ÁN: Bắn Súng Nước Trà Đá làm hỏng Camera!
      camSpot.onUse('sung_tra_da', () => {
        if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
        busy = true;
        sfx.combine();

        const camEl = ctx.backdropEl.querySelector('#back-camera');
        const stageRect = stageEl.getBoundingClientRect();
        const teoRect = teo.el.getBoundingClientRect();
        const camRect = camEl.getBoundingClientRect();
        const startX = teoRect.left - stageRect.left + teoRect.width * 0.65;
        const startY = teoRect.top - stageRect.top + teoRect.height * 0.48;
        const endX = camRect.left - stageRect.left + camRect.width * 0.25;
        const endY = camRect.top - stageRect.top + camRect.height * 0.65;
        const dx = endX - startX;
        const dy = endY - startY;
        const dist = Math.hypot(dx, dy);
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;

        waterJetEl.style.left = `${startX}px`;
        waterJetEl.style.top = `${startY}px`;
        waterJetEl.style.width = `${dist}px`;
        waterJetEl.style.transform = `rotate(${angle}deg)`;
        waterJetEl.style.display = 'block';

        teo.setMood('troll', 'Ngắm chuẩn... PHUN TRÀ ĐÁ DẪN ĐIỆN!! 💦🎯');

        ctx.run(async () => {
          await ctx.wait(420);
          sfx.zap();
          await ctx.shakeStage(320);
          waterJetEl.style.display = 'none';
          camBroken = true;
          busy = false;
          syncCameraOverlay();
          teo.say('BÙM!! Camera chập mạch bốc khói mất tín hiệu luôn rồi!! Giờ bấm vào Cổng Sau lẻn vô thôi 🤡');
        });
      });

      // Bãi rác & Nắp cống ở Cổng Sau
      ctx.scene.hotspot('#back-trash-area').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy) return;
          teo.say('Trong đống rác này chỉ có giấy gói bánh mì của Bác Bảo Vệ thôi... Thử lục Thùng Rác ở Cổng Trước xem!');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-manhole').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy) return;
          if (tookStone) {
            teo.say('Nắp cống hàn cứng ngắc rồi, không chui xuống được đâu!');
            return;
          }
          tookStone = true;
          inventory.add({
            id: 'vien_da',
            name: 'Viên Đá Cuội',
            icon: '🪨',
            desc: 'Viên đá nhặt cạnh nắp cống... đừng ném bừa kẻo vỡ kính phòng Thầy!'
          });
          teo.say('Nhặt được Viên Đá Cuội! Khoan... ném đá lên Camera cao thế kia có khi trượt vỡ kính thì toang á 🪨😬');
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        teo.say('Bụi cây hẻm sau toàn muỗi thôi, không trốn được Camera đâu!');
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || busy) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'back';
        ctx.setScene('school_back');
        switchBtn.className = 'is-left';
        switchBtn.textContent = '⬅️ Về Cổng Trước';
        wireBackScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = '';
        switchBtn.textContent = '➡️ Sang Cổng Sau';
        wireFrontScene();
      }
    });

    hud.setBadge('⏰ 07:35 (TRỄ!)', { variant: 'danger', date: 'Thứ 7, 21/03/20XX' });
    wireFrontScene();
  }
};
