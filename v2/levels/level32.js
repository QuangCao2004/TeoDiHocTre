export const level32 = {
  id: 'level_32',
  category: 'craft',
  title: { vi: 'Màn 32: Tắt Cam Cổng Sau', en: 'Level 32: Short-Circuit the Back Cam' },
  hint: {
    vi: 'Cổng trước có Thầy Hiệu Trưởng canh cứng, Cổng sau mở toang nhưng dính Camera AI... làm hỏng Camera để lẻn vào! 📹💦',
    en: 'The Principal is guarding the front gate, and the back gate is wide open—but watched by an AI Camera... fry the camera to sneak in! 📹💦'
  },
  hints: [
    {
      vi: 'Cổng trước có Thầy Hiệu Trưởng canh gắt lắm (Bác Bảo Vệ thì ngồi vô tri cho có thôi). Bấm "➡️ Sang Cổng Sau" sẽ thấy Cổng Sau đang mở, nhưng bị Camera AI soi 4K!',
      en: 'The Principal is guarding the front gate tight (the Security Guard is just sitting there cluelessly). Hit "➡️ Go to Back Gate" to find it wide open—under a 4K AI Camera!'
    },
    {
      vi: 'Camera treo cao không với tới đâu — hãy tìm cách làm nó chập mạch từ xa! Ở Cổng Trước có 🔫 Súng Phun Nước (trong Thùng Rác) và 🧊 Ly Trà Đá (trên bệ Chốt Bảo Vệ), ghép chúng lại với nhau.',
      en: 'The camera is mounted too high to reach—find a way to short-circuit it from afar! At the Front Gate, grab the 🔫 Water Gun (in the Trash Can) and 🧊 Iced Tea (on the Guard Booth ledge), then combine them.'
    },
    {
      text: {
        vi: '1) Ở Cổng Trước: nhặt 🔫 Súng Phun Nước (#trash-can) và 🧊 Ly Trà Đá (#iced-tea).\n2) Ghép 2 món trong Túi đồ thành 💦 Súng Nước Trà Đá.\n3) Sang Cổng Sau, bắn 💦 Súng Nước Trà Đá vào Camera (#back-camera) cho chập mạch rồi đi thẳng qua Cổng Sau!',
        en: '1) At the Front Gate: pick up 🔫 Water Gun (#trash-can) and 🧊 Iced Tea (#iced-tea).\n2) Combine them in your Inventory into 💦 Iced Tea Water Gun.\n3) Go to the Back Gate, shoot 💦 Iced Tea Water Gun at the Camera (#back-camera) to short-circuit it, then walk right in!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.camBroken) {
          if (s.currentScene !== 'back') {
            return [{ el: '#scene-switch-btn', label: ctx.L('4️⃣ Sang Cổng Sau vào trường!', '4️⃣ Go to Back Gate & enter!') }];
          }
          return [{ el: '#gate-doors', label: ctx.L('4️⃣ Lẻn qua Cổng Sau!', '4️⃣ Sneak through Back Gate!') }];
        }

        if (!inv.has('sung_tra_da')) {
          if (!inv.has('sung_nuoc')) {
            if (s.currentScene !== 'front') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước', '1️⃣ Back to Front Gate') }];
            }
            return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục thùng rác lấy Súng Nước', '1️⃣ Search trash for Water Gun') }];
          }

          if (!inv.has('tra_da')) {
            if (s.currentScene !== 'front') {
              return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Về Cổng Trước', '1️⃣ Back to Front Gate') }];
            }
            return [{ el: '#iced-tea', label: ctx.L('1️⃣ Lấy Ly Trà Đá', '1️⃣ Grab Iced Tea') }];
          }

          if (inv.getSelected()?.id === 'sung_nuoc') {
            return [{ selector: '.tk-inv-slot[data-item-id="tra_da"]', label: ctx.L('2️⃣ Ghép với Ly Trà Đá!', '2️⃣ Combine with Iced Tea!') }];
          }
          return [{ selector: '.tk-inv-slot[data-item-id="sung_nuoc"]', label: ctx.L('2️⃣ Chọn Súng Nước để ghép', '2️⃣ Select Water Gun to craft') }];
        }

        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Sang Cổng Sau', '3️⃣ Go to Back Gate') }];
        }
        if (inv.getSelected()?.id !== 'sung_tra_da') {
          return [{ selector: '.tk-inv-slot[data-item-id="sung_tra_da"]', label: ctx.L('3️⃣ Chọn Súng Nước Trà Đá', '3️⃣ Select Iced Tea Water Gun') }];
        }
        return [{ el: '#back-camera', label: ctx.L('3️⃣ Bắn chập mạch Camera!', '3️⃣ Short-circuit the Camera!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Tui ngồi cho đủ biên chế thôi, không có canh cổng đâu 🗿)',
        en: "... (I'm just here to fill the headcount, I ain't guarding nothing 🗿)"
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Cổng trước có Thầy canh cứng ngắc, còn Bác Bảo Vệ thì vô tri hết thuốc chữa... qua Cổng Sau ngó thử coi! 🤔',
        en: "The Principal's locking down the front gate and the Guard is completely checked out... let's peek at the Back Gate! 🤔"
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Cổng trước có thầy đứng đây thì em đừng hòng lọt vào! 📏',
        en: "With me standing at the front gate, you don't stand a chance of slipping in! 📏"
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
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
        name: L('Súng Nước Trà Đá', 'Iced Tea Water Gun'),
        icon: '💦',
        desc: L(
          'Nước trà đá dẫn điện bơm áp suất cao — bắn vào đồ điện tử là chập mạch 100%!',
          'High-pressure conductive salted iced tea — guaranteed to short-circuit electronics!'
        )
      },
      () => {
        teo.setMood(
          'troll',
          L(
            'Bơm đầy trà đá vô súng rồi! Sang Cổng Sau bắn chập mạch cái Camera là xong 💦🤡',
            "Loaded the gun with salted iced tea! Let's head to the Back Gate and fry that Camera 💦🤡"
          )
        );
      }
    );

    // Overlay HUD Camera + Tia quét đỏ + Khói chập mạch + Tia nước bắn lên Camera
    const camHudEl = document.createElement('div');
    camHudEl.id = 'm32-cam-hud';
    camHudEl.innerHTML = L('🔴 CAM CỔNG SAU: ĐANG QUAY 4K', '🔴 BACK GATE CAM: RECORDING 4K');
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
    switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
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
        ? L('⚫ CAM CỔNG SAU: MẤT TÍN HIỆU (HỎNG!)', '⚫ BACK GATE CAM: NO SIGNAL (BROKEN!)')
        : L('🔴 CAM CỔNG SAU: ĐANG QUAY 4K', '🔴 BACK GATE CAM: RECORDING 4K');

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
      L(
        '... (Tui không canh cổng đâu, tui ngồi hít thở cho đỡ tốn oxy thôi 🗿)',
        "... (I'm not guarding anything, just sitting here breathing to save oxygen 🗿)"
      ),
      L(
        'Trà đá trên bệ cửa sổ đó hả? Lấy đi cháu, bác pha nhầm muối với chanh mặn chát à...',
        'That iced tea on the sill? Take it kiddo, I accidentally mixed salt instead of sugar into it...'
      ),
      L(
        'Nghe đồn Cổng Sau mở toang nhưng có Camera AI soi từng sợi tóc á 📹',
        'Heard the Back Gate is wide open, though an AI Camera scans every single hair on your head 📹'
      )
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
          guard.say(L('Súng hết nước rồi xịt không khí làm gì cháu... 🗿', "It's out of water, why are you spraying air at me... 🗿"));
        } else {
          sfx.blip();
          guard.say(
            L(
              'Ùi mát quá cháu ơi... bắn thêm phát nữa đi, tui vô tri không đuổi đâu 🗿💧',
              "Ooh, so refreshing kiddo... shoot me again, I'm too clueless to chase you anyway 🗿💧"
            )
          );
        }
        return false;
      },
      { consume: false }
    );

    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return;
      guard.say(L('Đưa tui chi, tui có canh đâu mà hối lộ 🗿', "Why bribe me? I'm not even guarding the gate 🗿"));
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
        L('Thầy ơi cho em vô cổng trước đi mà 😭', 'Sir, please let me through the front gate 😭'),
        L('Không là không! Có thầy canh ở đây thì đừng mơ lọt qua!! 📏', "No means no! As long as I'm standing here, forget getting through!! 📏"),
        L('📏 CỔNG TRƯỚC BÍT CỬA!', '📏 FRONT GATE LOCKDOWN!'),
        L(
          'Cổng trước có Thầy Hiệu Trưởng canh rồi — tìm đường sang Cổng Sau xem sao 🤡',
          'The Principal is guarding the front gate — try checking out the Back Gate instead 🤡'
        )
      );
    });

    principal.onUse('sung_tra_da', () => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      sfx.zap();
      loseAtFront(
        L('Á lỡ tay xịt nước trà đá vô mặt Thầy!! 😱💦', 'Oops, I accidentally sprayed iced tea in his face!! 😱💦'),
        L(
          'TÈO!! DÁM XỊT NƯỚC VÔ MẶT THẦY HẢ?! VÀO PHÒNG HỘI ĐỒNG NGAY!! 🤬',
          'TÈO!! YOU DARE SPRAY ME IN THE FACE?! STRAIGHT TO THE FACULTY ROOM!! 🤬'
        ),
        L('💦 BẮN NHẦM MỤC TIÊU!', '💦 WRONG TARGET!'),
        L(
          'Súng nước dùng để bắn chập mạch Camera ở Cổng Sau chứ ai lại xịt thẳng mặt Thầy Hiệu Trưởng 🤡',
          'The water gun is for short-circuiting the Back Gate Camera, not blasting the Principal in the face 🤡'
        )
      );
      return false;
    });

    principal.onUse(['sung_nuoc', 'tra_da', 'vien_da'], item => {
      if (currentScene !== 'front' || ctx.isFinished() || busy) return false;
      loseAtFront(
        L(`Á bị Thầy tịch thu ${item.name} luôn rồi 😭`, `Ack, the Principal confiscated my ${item.name} 😭`),
        L(`Mang ${item.name} ra trước mặt thầy làm gì?! ĐỨNG NGOÀI!! 🤬`, `Why wave ${item.name} in my face?! STAY OUTSIDE!! 🤬`),
        L('📏 BỊ THẦY TÓM!', '📏 BUSTED BY THE PRINCIPAL!'),
        L(
          'Đừng trêu Thầy ở Cổng Trước — mục tiêu thật sự là cái Camera ở Cổng Sau kia kìa 🤡',
          "Don't mess with the Principal here — your real target is the Camera at the Back Gate 🤡"
        )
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
        teo.setMood('cry', L('Á á cổng trước có điện 220V!! ⚡', 'Ow ow, the front gate has 220V!! ⚡'));
        principal.setMood('rage', L('Còn định phá cổng trước mặt thầy hả?!', 'Trying to break the gate right in front of me?!'));
        ctx.run(async () => {
          await ctx.wait(750);
          ctx.lose(
            L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
            L('Cổng trước vừa có điện vừa có Thầy canh — sang Cổng Sau đi em 🤡', 'The front gate has both 220V and the Principal — go check the Back Gate 🤡')
          );
        });
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerElectricGate);
      ctx.scene.hotspot('#gate-lock').onClick(triggerElectricGate);

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Nội quy ghi trễ là cấm vào cổng trước... hên là Bác Bảo Vệ ngồi cho vui chứ không canh Cổng Sau 🤡',
            'Rules say late students cannot use the front gate... lucky the Guard just sits there for decoration instead of watching the Back Gate 🤡'
          )
        );
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Thầy đứng ngay đây canh, trèo tường trước mặt Thầy là lên đường liền!',
            "The Principal is standing right here—climbing the wall in front of him is instant game over!"
          )
        );
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Bụi cây chỉ có lá khô thôi, thử lục Thùng Rác hoặc nhìn Chốt Bảo Vệ xem!',
            'Nothing but dry leaves here—try checking the Trash Can or the Guard Booth!'
          )
        );
      });

      ctx.scene.hotspot('#iced-tea').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy || tookTea) return;
          tookTea = true;
          ctx.scene.hotspot('#iced-tea').setVisible(false);
          inventory.add({
            id: 'tra_da',
            name: L('Ly Trà Đá', 'Iced Tea'),
            icon: '🧊',
            desc: L(
              'Trà đá pha muối của Bác Bảo Vệ — dẫn điện cực tốt nếu bơm vào súng!',
              "The Guard's salty iced tea — super conductive when loaded into a water gun!"
            )
          });
          guard.say(
            L(
              '... Lấy luôn ly trà đá của tui hả... thôi kệ, bác vô tri mà 🗿',
              "...Taking my iced tea too? Whatever, I'm clueless anyway 🗿"
            )
          );
          teo.say(
            inventory.has('sung_nuoc')
              ? L('Có Ly Trà Đá rồi! Ghép với 🔫 Súng Phun Nước trong túi đi!', 'Got the Iced Tea! Combine it with the 🔫 Water Gun in your bag!')
              : L(
                  'Lấy được Ly Trà Đá ngay trước mặt Bác Bảo Vệ luôn! Kiếm thêm cái gì để bắn tầm xa nữa 🤔',
                  'Snatched the Iced Tea right under the Guard\'s nose! Now I just need something to shoot it from afar 🤔'
                )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#trash-can').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || busy) return;
          if (tookWaterGun) {
            teo.say(L('Thùng rác trống trơn rồi!', 'The trash can is empty now!'));
            return;
          }
          tookWaterGun = true;
          inventory.add({
            id: 'sung_nuoc',
            name: L('Súng Phun Nước', 'Water Gun'),
            icon: '🔫',
            desc: L(
              'Súng phun nước bị cạn khô — cần nạp nước dẫn điện mới bắn hỏng Camera được!',
              'An empty water gun — needs conductive liquid to fry the Camera!'
            )
          });
          teo.say(
            inventory.has('tra_da')
              ? L('Nhặt được Súng Phun Nước! Ghép với 🧊 Ly Trà Đá trong túi ngay!', 'Found a Water Gun! Combine it with 🧊 Iced Tea in your bag!')
              : L(
                  'Nhặt được Súng Phun Nước trong thùng rác nhưng hết nước rồi! Kiếm gì đổ vô đây ta? 🔫',
                  'Found a Water Gun in the trash, but it\'s bone dry! What liquid can I load into it? 🔫'
                )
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
          principal.setMood('rage', L('CAMERA BÁO ĐỘNG RỒI!! TÈO ƠI LÀ TÈO, ĐỨNG LẠI!! 🚨📏', 'CAMERA ALARM TRIGGERED!! TÈO, FREEZE RIGHT THERE!! 🚨📏'));
          await ctx.wait(900);
          ctx.lose(title, desc);
        });
      };

      // Bấm thẳng vào Cổng Sau hoặc Tèo leo tường khi Camera chưa hỏng -> Báo động!
      ctx.scene.hotspot('#gate-doors').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camBroken) {
          caughtByCamera(
            L('Á BÍP BÍP BÍP!! Camera AI quét trúng mặt mình rồi!! 🚨😱', 'ACK, BEEP BEEP BEEP!! The AI Camera scanned my face!! 🚨😱'),
            L('📹 CAMERA QUÉT TRÚNG RỒI!', '📹 CAUGHT ON CAMERA!'),
            L(
              'Cổng sau mở toang nhưng Camera AI vẫn đang quay 4K! Phải làm cho Camera hỏng trước đã 🤡',
              'The back gate is open, but the AI Camera is still recording in 4K! Break the camera first 🤡'
            )
          );
          return;
        }

        // Camera đã hỏng -> Vào Cổng Sau thành công!
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.click();
        teo.setMood('troll', L('Camera chập mạch tịt ngóm rồi — Cổng Sau là của mình!! 🤡✨', 'Camera fried and dead — the Back Gate is all mine!! 🤡✨'));
        ctx.run(async () => {
          await ctx.wait(450);
          await teo.moveTo({ left: '72%', duration: 1100 });
          await teo.fadeOut(450);
          ctx.win(
            L('📹 HỎNG CAM VÀO CỔNG SAU!', '📹 CAM FRIED, BACK GATE BREACHED!'),
            L(
              'Bác Bảo Vệ thì vô tri, Thầy Hiệu Trưởng thì kẹt ở Cổng Trước — bắn chập mạch Camera xong Tèo ung dung đi thẳng qua Cổng Sau 🤡',
              'With a clueless Guard and the Principal stuck at the Front Gate, Tèo short-circuited the Camera and strolled right through the Back Gate 🤡'
            )
          );
        });
      });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (!camBroken) {
          caughtByCamera(
            L('Á vừa bám tường là Camera soi trúng luôn!! 🚨😭', 'Ack, the moment I touched the wall the Camera spotted me!! 🚨😭'),
            L('📹 BỊ SOI KHI TRÈO TƯỜNG!', '📹 SPOTTED CLIMBING THE WALL!'),
            L(
              'Camera Cổng Sau quét cả bức tường luôn rồi! Làm hỏng Camera trước đi đã 🤡',
              'The Back Gate Camera covers the wall too! Take out the Camera first 🤡'
            )
          );
          return;
        }
        teo.say(
          L(
            'Camera hỏng rồi, cần gì trèo tường nữa — cổng mở toang ngay trước mặt kia kìa! 🤡',
            "The camera's dead, why climb the wall when the gate is wide open right there! 🤡"
          )
        );
      });

      // Camera Cổng Sau
      camSpot.onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        if (camBroken) {
          teo.say(L('Camera bốc khói tịt ngóm rồi! Bấm vào Cổng Sau để lẻn vào trường thôi! 🏃', 'The Camera is smoking and dead! Click the Back Gate to sneak inside! 🏃'));
        } else {
          teo.say(
            L(
              'Camera treo cao quá với không tới! Phải bắn món gì có nước dẫn điện lên làm nó chập mạch mới được 📹💦',
              "The Camera is way out of reach! I need to shoot conductive liquid up there to short-circuit it 📹💦"
            )
          );
        }
      });

      camSpot.onUse(
        'sung_nuoc',
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
          sfx.click();
          teo.say(
            L(
              'Xịt... xịt... Súng hết nước rồi! Về Cổng Trước lấy Ly Trà Đá của Bác Bảo Vệ nạp vô đi 🧊',
              "Pffft... pffft... It's empty! Go grab the Guard's Iced Tea at the Front Gate to reload 🧊"
            )
          );
          return false;
        },
        { consume: false }
      );

      camSpot.onUse('vien_da', () => {
        if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
        ctx.finish();
        switchBtn.style.display = 'none';
        sfx.zap();
        teo.setMood(
          'panic',
          L(
            'ÚI TRƯỢT RỒI!! Viên đá bay thẳng vô cửa kính phòng Hiệu Trưởng — CHOANG!! 😱💥',
            'OOPS, MISSED!! The pebble flew straight through the Principal\'s office window — CRASH!! 😱💥'
          )
        );
        ctx.run(async () => {
          await ctx.shakeStage(360);
          await ctx.wait(500);
          principal.setPos({ left: '72%', bottom: '13%', zIndex: 11 });
          principal.setVisible(true);
          principal.setMood('rage', L('AI NÉM ĐÁ VỠ KÍNH PHÒNG THẦY HẢ?! TÈO!! 🤬📏', 'WHO THREW A ROCK THROUGH MY WINDOW?! TÈO!! 🤬📏'));
          await ctx.wait(850);
          ctx.lose(
            L('🪟 NÉM TRƯỢT VỠ KÍNH!', '🪟 MISSED & SMASHED A WINDOW!'),
            L(
              'Ném đá tay không vừa trượt Camera vừa vỡ kính — kiếm Súng Nước Trà Đá bắn chuẩn xác vào Camera đi 🤡',
              'Throwing rocks misses the Camera and wrecks a window — use the Iced Tea Water Gun for a clean shot 🤡'
            )
          );
        });
      });

      camSpot.onUse('tra_da', () => {
        if (currentScene !== 'back' || ctx.isFinished() || busy || camBroken) return false;
        teo.say(
          L(
            'Hắt tay không sao tới tận Camera trên cao kia được! Kiếm cái Súng Phun Nước nạp vô đi 🔫',
            "I can't splash tea all the way up there by hand! Find a Water Gun to load it into 🔫"
          )
        );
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

        teo.setMood('troll', L('Ngắm chuẩn... PHUN TRÀ ĐÁ DẪN ĐIỆN!! 💦🎯', 'Steady aim... BLAST CONDUCTIVE ICED TEA!! 💦🎯'));

        ctx.run(async () => {
          await ctx.wait(420);
          sfx.zap();
          await ctx.shakeStage(320);
          waterJetEl.style.display = 'none';
          camBroken = true;
          busy = false;
          syncCameraOverlay();
          teo.say(
            L(
              'BÙM!! Camera chập mạch bốc khói mất tín hiệu luôn rồi!! Giờ bấm vào Cổng Sau lẻn vô thôi 🤡',
              'BOOM!! The Camera shorted out and lost signal!! Now click the Back Gate to sneak in 🤡'
            )
          );
        });
      });

      // Bãi rác & Nắp cống ở Cổng Sau
      ctx.scene.hotspot('#back-trash-area').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy) return;
          teo.say(
            L(
              'Trong đống rác này chỉ có giấy gói bánh mì của Bác Bảo Vệ thôi... Thử lục Thùng Rác ở Cổng Trước xem!',
              "Nothing here but the Guard's sandwich wrappers... Check the Trash Can at the Front Gate instead!"
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#back-manhole').onClick(
        () => {
          if (currentScene !== 'back' || ctx.isFinished() || busy) return;
          if (tookStone) {
            teo.say(L('Nắp cống hàn cứng ngắc rồi, không chui xuống được đâu!', 'The manhole cover is welded shut—no sneaking through there!'));
            return;
          }
          tookStone = true;
          inventory.add({
            id: 'vien_da',
            name: L('Viên Đá Cuội', 'Pebble'),
            icon: '🪨',
            desc: L(
              'Viên đá nhặt cạnh nắp cống... đừng ném bừa kẻo vỡ kính phòng Thầy!',
              "A rock found by the manhole... don't throw it recklessly or you'll break the Principal's window!"
            )
          });
          teo.say(
            L(
              'Nhặt được Viên Đá Cuội! Khoan... ném đá lên Camera cao thế kia có khi trượt vỡ kính thì toang á 🪨😬',
              "Picked up a Pebble! Wait... throwing a rock that high could miss and smash a window 🪨😬"
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished() || busy) return;
        teo.say(
          L(
            'Bụi cây hẻm sau toàn muỗi thôi, không trốn được Camera đâu!',
            "These back-alley bushes are full of mosquitoes, and they won't hide me from the Camera!"
          )
        );
      });
    }

    ctx.on(switchBtn, 'click', () => {
      if (ctx.isFinished() || busy) return;
      sfx.click();
      if (currentScene === 'front') {
        currentScene = 'back';
        ctx.setScene('school_back');
        switchBtn.className = 'is-left';
        switchBtn.textContent = L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate');
        wireBackScene();
      } else {
        currentScene = 'front';
        ctx.setScene('school_front');
        switchBtn.className = '';
        switchBtn.textContent = L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate');
        wireFrontScene();
      }
    });

    hud.setBadge(L('⏰ 07:35 (TRỄ!)', '⏰ 07:35 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 7, 21/03/20XX', 'Sat, 21/03/20XX')
    });
    wireFrontScene();
  }
};
