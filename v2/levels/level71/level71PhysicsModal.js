import { createModal } from '../../shared/ui.js';

/**
 * Interactive Troll Physics magnet-assembly modal for Level 71.
 * Players align two magnet poles (N/S) and launch the engine-less car.
 */
export function createPhysicsModal(ctx, { onLaunch }) {
  const { sfx, L } = ctx;
  let carPole = 'N';
  let boomPole = 'N';

  const modal = createModal(ctx, {
    id: 'm71-physics-modal',
    cardClass: 'v2-card--wide',
    title: L('🧲 ĐỘNG CƠ VĨNH CỬU (TROLL PHYSICS)', '🧲 INFINITE ENERGY ENGINE (TROLL PHYSICS)'),
    closeOnBackdrop: true,
    bodyHtml: `
      <div class="m71-phys-sub">
        ${L(
          'Xoay cực của 2 cục nam châm gắn trên xe! Nhớ vật lý cơ bản: <b>khác cực thì hút nhau</b> kéo xe lao về phía trước, <b>cùng cực thì đẩy nhau</b> bay ngược ra sau đó nha 🤡',
          'Flip the poles of both magnets on the car! Basic physics: <b>opposite poles attract</b> to pull the car forward forever, <b>like poles repel</b> backward 🤡'
        )}
      </div>

      <div class="m71-diagram">
        <div class="m71-pole-card">
          <div class="m71-pole-title">${L('🚗 Nam Châm Mũi Xe', '🚗 Bumper Magnet')}</div>
          <div class="m71-magnet-chip is-car">
            <span class="m71-mag-red">🧲</span>
            <span id="m71-car-pole-badge" class="m71-pole-badge is-n">N</span>
          </div>
          <button type="button" id="m71-flip-car" class="tk-btn m71-flip-btn">
            ${L('🔄 Đổi cực mũi xe', '🔄 Flip Bumper Pole')}
          </button>
        </div>

        <div class="m71-force-box">
          <div id="m71-force-arrows" class="m71-force-arrows">← ⚡ →</div>
          <div id="m71-force-label" class="m71-force-label"></div>
        </div>

        <div class="m71-pole-card">
          <div class="m71-pole-title">${L('🎣 Nam Châm Cần Câu', '🎣 Boom Magnet')}</div>
          <div class="m71-magnet-chip is-boom">
            <span id="m71-boom-pole-badge" class="m71-pole-badge is-n">N</span>
            <span class="m71-mag-blue">🧲</span>
          </div>
          <button type="button" id="m71-flip-boom" class="tk-btn m71-flip-btn">
            ${L('🔄 Đổi cực cần câu', '🔄 Flip Boom Pole')}
          </button>
        </div>
      </div>

      <div class="m71-phys-footer">
        <span class="m71-phys-note">
          ${L('💡 Đừng hỏi tại sao nó chạy được — hỏi là mất phép màu liền!', '💡 Don’t question the conservation of energy—just hit launch!')}
        </span>
        <button type="button" id="m71-launch-btn" class="tk-btn m71-launch-btn">
          ${L('🚀 KÍCH HOẠT ĐỘNG CƠ!', '🚀 IGNITE INFINITE ENGINE!')}
        </button>
      </div>
    `
  });

  const carBadge = modal.bodyEl.querySelector('#m71-car-pole-badge');
  const boomBadge = modal.bodyEl.querySelector('#m71-boom-pole-badge');
  const arrowsEl = modal.bodyEl.querySelector('#m71-force-arrows');
  const labelEl = modal.bodyEl.querySelector('#m71-force-label');
  const launchBtn = modal.bodyEl.querySelector('#m71-launch-btn');

  const syncUI = () => {
    const attracting = carPole !== boomPole;
    carBadge.textContent = carPole;
    carBadge.className = `m71-pole-badge ${carPole === 'N' ? 'is-n' : 'is-s'}`;
    boomBadge.textContent = boomPole;
    boomBadge.className = `m71-pole-badge ${boomPole === 'N' ? 'is-n' : 'is-s'}`;

    arrowsEl.textContent = attracting ? '→ 🧲 ←' : '← ⚡ →';
    arrowsEl.classList.toggle('is-attract', attracting);
    arrowsEl.classList.toggle('is-repel', !attracting);

    labelEl.textContent = attracting
      ? L('HÚT NHAU VÔ TẬN! (Tiến thẳng)', 'INFINITE PULL! (Forward Boost)')
      : L('ĐẨY NHAU CÙNG CỰC! (Giật lùi)', 'LIKE-POLE REPEL! (Reverse!)');
    labelEl.classList.toggle('is-attract', attracting);
    labelEl.classList.toggle('is-repel', !attracting);

    launchBtn.classList.toggle('is-attract', attracting);
  };

  ctx.on(modal.bodyEl.querySelector('#m71-flip-car'), 'click', e => {
    e.stopPropagation();
    sfx.click();
    carPole = carPole === 'N' ? 'S' : 'N';
    syncUI();
  });

  ctx.on(modal.bodyEl.querySelector('#m71-flip-boom'), 'click', e => {
    e.stopPropagation();
    sfx.click();
    boomPole = boomPole === 'N' ? 'S' : 'N';
    syncUI();
  });

  ctx.on(launchBtn, 'click', e => {
    e.stopPropagation();
    if (ctx.isFinished()) return;
    modal.close();
    onLaunch({
      isAttracting: carPole !== boomPole,
      carPole,
      boomPole
    });
  });

  return {
    open: () => {
      syncUI();
      modal.open();
    },
    close: () => modal.close(),
    isOpen: () => modal.isOpen(),
    getPoles: () => ({ carPole, boomPole })
  };
}

/**
 * Plays either the reverse-repulsion fail cutscene or the gate-ramming infinite energy win cutscene.
 */
export function playLaunchCutscene(ctx, { isAttracting, carLayerEl, principal, guard }) {
  const { sfx, L } = ctx;
  const carGroup = carLayerEl.querySelector('#m71-car-group');

  if (!isAttracting) {
    sfx.zap();
    ctx.shakeStage(300);
    void carLayerEl.offsetWidth;
    carGroup?.classList.add('launch-reverse');
    principal.setMood(
      'troll',
      L('CÙNG CỰC ĐẨY NHAU RỒI EM ƠI!! ĐỊNH LUẬT VẬT LÝ CHÀO THÂN ÁI TÈO!! 📏🤡', 'LIKE POLES REPEL!! PHYSICS SENDS ITS REGARDS, TÈO!! 📏🤡'),
      { autoHide: false }
    );
    ctx.run(async () => {
      await ctx.wait(1050);
      ctx.lose(
        L('🧲 GẮN NGƯỢC CỰC NAM CHÂM!', '🧲 WRONG MAGNET POLARITY!'),
        L(
          'Hai cực cùng dấu đẩy nhau khiến chiếc xe văng ngược ra sau tông bay vào cột điện! Nhớ xoay 2 cực KHÁC NHAU (N ↔ S) nhé 🤡🧲',
          'Like poles repelled and launched Tèo backward straight into a lamppost! Flip them to OPPOSITE poles (N ↔ S) next time 🤡🧲'
        )
      );
    });
    return;
  }

  sfx.combine();
  ctx.shakeStage(240);
  ctx.run(async () => {
    // Thầy Hiệu Trưởng hoảng hốt né sang một bên khi xe lao tới cổng
    principal.setMood(
      'dizzy',
      L(
        'KHOAN ĐÃ!! XE KHÔNG ĐỘNG CƠ MÀ LAO TỚI CỔNG À?! NÉ RA MAU!! 😱📏',
        'WAIT!! AN ENGINE-LESS CAR CHARGING THE GATE?! OUT OF THE WAY!! 😱📏'
      ),
      { autoHide: false }
    );
    principal.moveTo({ left: '49%', bottom: '16%', duration: 360 });

    await ctx.wait(160);
    void carLayerEl.offsetWidth;
    carGroup?.classList.add('launch-win');

    await ctx.wait(420);
    sfx.win();
    ctx.scene.setState('gateOpen', true);
    ctx.shakeStage(380);
    guard.setMood(
      'stare',
      L('Vật lý học chính thức nghỉ hưu hôm nay luôn rồi... 🗿🧲', 'Physics officially retired today... 🗿🧲'),
      { autoHide: false }
    );

    await ctx.wait(760);
    carLayerEl.style.display = 'none';
    principal.setMood(
      'dizzy',
      L(
        'ĐỊNH LUẬT BẢO TOÀN NĂNG LƯỢNG ĐÂU RỒI?! TÈO EM HACK VẬT LÝ À?! 😱📏💥',
        'WHERE IS CONSERVATION OF ENERGY?! DID TÈO JUST HACK PHYSICS?! 😱📏💥'
      ),
      { autoHide: false }
    );

    await ctx.wait(550);
    ctx.win(
      L('🎉 QUA MÀN 71: INFINITE ENERGY!', '🎉 LEVEL 71 CLEARED: INFINITE ENERGY!'),
      L(
        'Gắn 2 cục nam châm hút nhau trước mũi xe rỗng, Tèo bẻ cong định luật vật lý lao thẳng xuyên cổng trường 220V ngon ơ! 🤡🧲🚗💨',
        'Mounted 2 attracting magnets onto an empty chassis, broke the laws of physics, and blasted right through the 220V gate! 🤡🧲🚗💨'
      )
    );
  });
}
