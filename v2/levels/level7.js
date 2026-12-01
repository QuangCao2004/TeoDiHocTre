export const level7 = {
  id: 'level_7',
  title: 'Màn 7: Số Ảo Tàng Hình',
  hint: 'Thầy canh chắc quá! Tìm cách biến Tèo thành "ảo" để đi xuyên qua?',
  hints: [
    'Dấu trừ (-1) trong thùng rác chỉ làm lật ngược đầu thôi! Hãy nhìn kỹ biển báo tam giác màu vàng bên phải.',
    'Dấu chấm than trên biển báo biến thành chữ "i" in nghiêng (đơn vị số ảo). Số thực × i = Số ảo đi xuyên vật thể!',
    {
      text: 'Nhấn giữ và kéo chữ "i" in nghiêng từ biển báo tam giác bên phải, thả thẳng vào người Tèo để biến thành số ảo đi xuyên qua Thầy!',
      getTargets: ctx => [
        { el: '#imaginary-i', label: '1️⃣ Kéo chữ i này' },
        { el: ctx.actor('teo')?.el, label: '2️⃣ Thả vào Tèo!' }
      ]
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Hôm nay không có bảo vệ, nhưng Thầy canh chắc quá... sao tàng hình qua đây?!'
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: 'Đứng đó đi em! Cổng mở nhưng thầy canh 24/7 nha!'
    }
  },

  setup(ctx) {
    const { scene, hud, inventory, stageEl, backdropEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const initialTeoSpeech = 'Hôm nay không có bảo vệ, nhưng Thầy canh chắc quá... sao tàng hình qua đây?!';

    scene.setState('gateOpen', true);
    hud.setBadge('⏰ 07:35 (TRỄ!)', { variant: 'danger' });

    ctx.onCleanup(() => {
      teo.el.classList.remove('imaginary', 'upside-down');
      principal.el.classList.remove('upside-down');
    });

    // Đổi dấu "!" trên biển báo bên phải thành chữ "i" in nghiêng (đơn vị số ảo)
    const bangEl = backdropEl.querySelector('#warning-bang');
    if (bangEl) {
      bangEl.textContent = 'i';
      bangEl.style.fontStyle = 'italic';
      bangEl.style.fontFamily = "Georgia, 'Times New Roman', serif";
      bangEl.style.opacity = '1';
    }

    // Tạo chữ "i" in nghiêng có thể kéo-thả đè lên vị trí trên biển báo
    const dragIEl = document.createElement('div');
    dragIEl.id = 'imaginary-i';
    dragIEl.textContent = 'i';
    dragIEl.title = 'Kéo chữ i in nghiêng thử xem?';
    ctx.overlay(dragIEl);

    function placeIOnSign() {
      if (!bangEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const bRect = bangEl.getBoundingClientRect();
      const scale = Math.max(stageRect.width / 1280, stageRect.height / 720);

      dragIEl.classList.remove('dragging');
      dragIEl.style.left = `${bRect.left - stageRect.left - 10}px`;
      dragIEl.style.top = `${bRect.top - stageRect.top - 6}px`;
      dragIEl.style.width = `${Math.max(28, bRect.width + 20)}px`;
      dragIEl.style.height = `${Math.max(32, bRect.height + 12)}px`;
      dragIEl.style.fontSize = `${24 * scale}px`;
      bangEl.style.opacity = '1';
    }

    requestAnimationFrame(placeIOnSign);
    ctx.on(window, 'resize', () => {
      if (!ctx.isFinished()) placeIOnSign();
    });

    // Kéo-thả chữ i in nghiêng
    let isDragging = false;
    let offsetX = 0;
    let offsetY = 0;

    ctx.on(dragIEl, 'pointerdown', e => {
      if (ctx.isFinished()) return;
      isDragging = true;
      if (bangEl) bangEl.style.opacity = '0';
      dragIEl.classList.add('dragging');
      dragIEl.setPointerCapture(e.pointerId);

      const rect = dragIEl.getBoundingClientRect();
      offsetX = e.clientX - rect.left;
      offsetY = e.clientY - rect.top;
      teo.say('Ủa chữ i in nghiêng trên biển báo gỡ ra được kìa?!');
    });

    ctx.on(dragIEl, 'pointermove', e => {
      if (!isDragging || ctx.isFinished()) return;
      const stageRect = stageEl.getBoundingClientRect();
      dragIEl.style.left = `${e.clientX - stageRect.left - offsetX}px`;
      dragIEl.style.top = `${e.clientY - stageRect.top - offsetY}px`;
    });

    ctx.on(dragIEl, 'pointerup', () => {
      if (!isDragging || ctx.isFinished()) return;
      isDragging = false;
      dragIEl.classList.remove('dragging');

      const iRect = dragIEl.getBoundingClientRect();
      const iCenterX = iRect.left + iRect.width / 2;
      const iCenterY = iRect.top + iRect.height / 2;

      const teoRect = teo.el.getBoundingClientRect();
      const hitTeo =
        iCenterX >= teoRect.left &&
        iCenterX <= teoRect.right &&
        iCenterY >= teoRect.top &&
        iCenterY <= teoRect.bottom;

      const bossRect = principal.el.getBoundingClientRect();
      const hitBoss =
        iCenterX >= bossRect.left &&
        iCenterX <= bossRect.right &&
        iCenterY >= bossRect.top &&
        iCenterY <= bossRect.bottom;

      if (hitTeo) {
        // ĐÁP ÁN QUA MÀN: Kéo chữ i vào Tèo -> Tèo biến thành số ảo (Tèo·i)!
        ctx.finish();
        dragIEl.style.display = 'none';
        teo.el.classList.add('imaginary');
        teo.setMood('troll', 'Tèo × i = Số ảo! Thầy không chạm vào phần thực được đâu 🤡');

        ctx.run(async () => {
          await ctx.wait(900);
          const movePromise = teo.moveTo({ left: '76%', duration: 2000 });
          await ctx.wait(1000);
          principal.setMood('dizzy', 'Ủa?! Sao tay thầy xuyên qua người nó luôn vậy?! Số ảo à?! 🤯');
          await movePromise;
          await ctx.wait(100);
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(800);
          ctx.win(
            '🎉 QUA MÀN 7!',
            'Kéo chữ i in nghiêng vào Tèo để biến thành số ảo đi xuyên qua Thầy — đỉnh cao toán học 🤡'
          );
        });
      } else if (hitBoss) {
        // Bẫy Troll: Kéo chữ i vào Thầy Hiệu Trưởng -> Thầy Trollface lướt tới tóm Tèo luôn!
        ctx.finish();
        dragIEl.style.display = 'none';
        principal.el.style.opacity = '0.5';
        principal.setMood('troll', 'Thành số ảo rồi hả? Hay quá, thầy lướt tới tóm em luôn nè 🤡');
        teo.setMood('panic', 'Khoan... sao thầy cười gian vậy?!');

        ctx.run(async () => {
          await ctx.wait(550);
          teo.setMood('cry', 'Á thầy ơi sao số ảo mà tóm dính luôn vậy!! 😭');
          await principal.moveTo({ left: '24%', duration: 1200 });
          await ctx.wait(150);
          ctx.lose(
            '🤡 THẦY TROLL NGƯỢC!',
            'Biến Thầy thành số ảo xong Thầy hóa Trollface lướt thẳng tới tóm cổ Tèo luôn 🤡'
          );
        });
      } else {
        placeIOnSign();
        teo.say(initialTeoSpeech, { silent: true });
      }
    });

    // Lục thùng rác xanh -> Nhặt được Dấu Trừ (-1)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) return;
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'dau_tru',
          name: 'Dấu Trừ (-1)',
          icon: '➖',
          desc: 'Nhân với -1 để đảo ngược dấu'
        });
        teo.say('Trong thùng rác có dấu trừ (-1) nè ➖');
      },
      { allowWithItem: true }
    );

    // Bẫy Troll: Dùng Dấu Trừ (-1) lên Tèo -> Tèo bị lật ngược chổng đầu!
    teo.onUse('dau_tru', () => {
      ctx.finish();
      teo.el.classList.add('upside-down');
      teo.setMood('cry', 'Á á thành âm Tèo (-Tèo) rồi!! Chổng ngược đầu luôn!! 🙃😭');
      principal.setMood('troll', 'Âm điểm hạnh kiểm luôn nha em 🤡');

      ctx.run(async () => {
        await ctx.wait(1250);
        ctx.lose(
          '🙃 THÀNH SỐ ÂM RỒI!',
          'Nhân dấu trừ (-1) vào Tèo làm Tèo thành -Tèo, lật ngược chổng đầu xuống đất luôn 🤡'
        );
      });
    });

    // Bẫy Troll: Dùng Dấu Trừ (-1) lên Thầy -> Thầy chổng ngược nhưng vẫn tóm được!
    principal.onUse('dau_tru', () => {
      ctx.finish();
      principal.el.classList.add('upside-down');
      principal.setMood('rage', 'Dù có trồng cây chuối thầy vẫn thấy em nha Tèo!! 🙃');
      teo.setMood('panic', 'Trời ơi chổng đầu mà thầy vẫn canh gắt vậy!!');

      ctx.run(async () => {
        await ctx.wait(1200);
        ctx.lose(
          '🙃 THẦY TRỒNG CÂY CHUỐI!',
          'Lật ngược Thầy Hiệu Trưởng lên trời rồi mà Thầy vẫn bắt được Tèo như thường 🤡'
        );
      });
    });

    // Bẫy: Đi thẳng vào cổng hoặc chạm Thầy khi vẫn là "số thực"
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', 'Á thầy tóm dính luôn rồi!!');
      principal.setMood('rage', 'Người thật việc thật thế này sao mà lọt qua mắt thầy được!!');

      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          '🤬 BỊ TÓM TẠI TRẬN!',
          'Thầy canh chắc lắm, người thật đi qua là bị tóm ngay 🤡'
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);
  }
};
