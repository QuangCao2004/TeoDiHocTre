export const level7 = {
  id: 'level_7',
  styles: [new URL('./level7.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 7: Tồn Tại Hay Không Tồn Tại?',
    en: 'Level 7: Real or Imaginary?'
  },
  hint: {
    vi: 'Thầy canh chắc quá! Tìm cách biến Tèo thành "ảo" để đi xuyên qua?',
    en: 'The Principal is guarding tight! Find a way to turn Tèo "imaginary" so he can phase right through?'
  },
  hints: [
    {
      vi: 'Dấu trừ (-1) trong thùng rác chỉ làm lật ngược đầu thôi! Hãy nhìn kỹ biển báo tam giác màu vàng bên phải.',
      en: 'The minus sign (-1) in the trash only flips things upside down! Take a close look at the yellow triangle sign on the right.'
    },
    {
      vi: 'Dấu chấm than trên biển báo biến thành chữ "i" in nghiêng (đơn vị số ảo). Bấm vào biển báo để bỏ chữ "i" vào túi! Số thực × i = Số ảo đi xuyên vật thể!',
      en: 'The exclamation mark on the sign turned into an italic "i" (the imaginary unit). Click the sign to pocket "i"! Real × i = Imaginary phase-through!'
    },
    {
      text: {
        vi: '1) Bấm vào biển báo tam giác bên phải (#warning-sign) để lấy chữ "i" in nghiêng vào túi.\n2) Chọn chữ "i" trong túi rồi bấm vào Tèo để biến thành số ảo đi xuyên qua Thầy!',
        en: '1) Click the yellow triangle sign on the right (#warning-sign) to grab the italic "i".\n2) Select "i" in your inventory, then click Tèo to become imaginary and phase right through The Principal!'
      },
      getTargets: ctx => {
        if (!ctx.state.pickedI && !ctx.inventory.has('chu_i')) {
          return [{ el: '#warning-sign', label: ctx.L('1️⃣ Bấm lấy chữ i', '1️⃣ Grab letter i') }];
        }
        if (ctx.inventory.getSelected()?.id === 'chu_i') {
          return [{ el: ctx.actor('teo')?.el, label: ctx.L('2️⃣ Dùng lên Tèo!', '2️⃣ Use on Tèo!') }];
        }
        return [{ selector: '.tk-inv-slot[data-item-id="chu_i"]', label: ctx.L('2️⃣ Chọn chữ i', '2️⃣ Select letter i') }];
      }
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
      speech: {
        vi: 'Hôm nay không có bảo vệ, nhưng Thầy canh chắc quá... sao tàng hình qua đây?!',
        en: "No guard today, but The Principal's locking it down... how do I turn invisible to get past?!"
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      mood: 'strict',
      speech: {
        vi: 'Đứng đó đi em! Cổng mở nhưng thầy canh 24/7 nha!',
        en: "Stay right there! Gate's open, but I'm on watch 24/7!"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, backdropEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');

    ctx.state.pickedI = false;
    ctx.state.searchedTrash = false;

    scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:35 (TRỄ!)', '⏰ 07:35 (LATE!)'), { variant: 'danger', date: L('Thứ 2, 12/09/20XX', 'Mon, 12/09/20XX') });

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

    // Bấm vào biển báo tam giác bên phải -> Nhặt chữ "i" in nghiêng vào túi!
    scene.hotspot('#warning-sign').onClick(
      () => {
        if (ctx.state.pickedI || inventory.has('chu_i') || ctx.isFinished()) return;
        ctx.state.pickedI = true;
        if (bangEl) bangEl.style.opacity = '0';
        inventory.add({
          id: 'chu_i',
          name: L('Chữ i Ảo', 'Imaginary i'),
          icon: '<i style="font-family:Georgia,\'Times New Roman\',serif;font-weight:900;color:#38bdf8;">i</i>',
          desc: L(
            'Đơn vị số ảo (i), nhân vào để biến thành số ảo đi xuyên vật thể!',
            'The imaginary unit (i)—multiply by it to become imaginary and phase through solid matter!'
          )
        });
        teo.say(L('Ủa chữ i in nghiêng trên biển báo gỡ bỏ túi được kìa?! 🤔', 'Wait, I can peel this italic "i" right off the sign?! 🤔'));
      },
      { allowWithItem: true }
    );

    // ĐÁP ÁN QUA MÀN: Dùng chữ i lên Tèo -> Tèo biến thành số ảo (Tèo·i)!
    teo.onUse('chu_i', () => {
      ctx.finish();
      sfx.combine();
      teo.el.classList.add('imaginary');
      teo.setMood('troll', L('Tèo × i = Số ảo! Thầy không chạm vào phần thực được đâu 🤡', 'Tèo × i = Imaginary! You cannot touch what is not real 🤡'));

      ctx.run(async () => {
        await ctx.wait(900);
        const movePromise = teo.moveTo({ left: '76%', duration: 2000 });
        await ctx.wait(1000);
        principal.setMood('dizzy', L('Ủa?! Sao tay thầy xuyên qua người nó luôn vậy?! Số ảo à?! 🤯', 'What?! My hand went straight through him?! Is he an imaginary number?! 🤯'));
        await movePromise;
        await ctx.wait(100);
        teo.setPos({ zIndex: 0 });
        teo.el.style.setProperty('opacity', '0', 'important');
        await teo.fadeOut(800);
        teo.el.style.display = 'none';
        ctx.win(
          L('🎉 QUA MÀN 7!', '🎉 LEVEL 7 CLEARED!'),
          L(
            'Dùng chữ i in nghiêng lên Tèo để biến thành số ảo đi xuyên qua Thầy — đỉnh cao toán học 🤡',
            'Multiplied Tèo by the imaginary unit "i" to phase straight through The Principal — peak complex math 🤡'
          )
        );
      });
    });

    // Bẫy Troll: Dùng chữ i lên Thầy Hiệu Trưởng -> Thầy Trollface lướt tới tóm Tèo luôn!
    principal.onUse('chu_i', () => {
      ctx.finish();
      principal.el.style.opacity = '0.5';
      principal.setMood('troll', L('Thành số ảo rồi hả? Hay quá, thầy lướt tới tóm em luôn nè 🤡', 'Turned me imaginary? Sweet, now I can glide straight over and grab you 🤡'));
      teo.setMood('panic', L('Khoan... sao thầy cười gian vậy?!', 'Wait... why is he grinning like that?!'));

      ctx.run(async () => {
        await ctx.wait(550);
        teo.setMood('cry', L('Á thầy ơi sao số ảo mà tóm dính luôn vậy!! 😭', 'Aaaah how does an imaginary number still have physical grip!! 😭'));
        await principal.moveTo({ left: '24%', duration: 1200 });
        await ctx.wait(150);
        ctx.lose(
          L('🤡 THẦY TROLL NGƯỢC!', '🤡 IMAGINARY REVERSE TROLL!'),
          L(
            'Biến Thầy thành số ảo xong Thầy hóa Trollface lướt thẳng tới tóm cổ Tèo luôn 🤡',
            'Turning The Principal imaginary just gave him ghost-glide speed to nab Tèo faster 🤡'
          )
        );
      });
    });

    // Lục thùng rác xanh -> Nhặt được Dấu Trừ (-1)
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.state.searchedTrash) return;
        ctx.state.searchedTrash = true;
        inventory.add({
          id: 'dau_tru',
          name: L('Dấu Trừ (-1)', 'Minus Sign (-1)'),
          icon: '➖',
          desc: L('Nhân với -1 để đảo ngược dấu', 'Multiply by -1 to invert the sign')
        });
        teo.say(L('Trong thùng rác có dấu trừ (-1) nè ➖', 'Found a minus sign (-1) in the trash ➖'));
      },
      { allowWithItem: true }
    );

    // Bẫy Troll: Dùng Dấu Trừ (-1) lên Tèo -> Tèo bị lật ngược chổng đầu!
    teo.onUse('dau_tru', () => {
      ctx.finish();
      teo.el.classList.add('upside-down');
      teo.setMood('cry', L('Á á thành âm Tèo (-Tèo) rồi!! Chổng ngược đầu luôn!! 🙃😭', "Ack, I'm negative Tèo (-Tèo) now!! Flipped completely upside down!! 🙃😭"));
      principal.setMood('troll', L('Âm điểm hạnh kiểm luôn nha em 🤡', 'Negative conduct points for you too, kiddo 🤡'));

      ctx.run(async () => {
        await ctx.wait(1250);
        ctx.lose(
          L('🙃 THÀNH SỐ ÂM RỒI!', '🙃 NEGATIVE VALUE!'),
          L(
            'Nhân dấu trừ (-1) vào Tèo làm Tèo thành -Tèo, lật ngược chổng đầu xuống đất luôn 🤡',
            'Multiplying Tèo by (-1) turned him into -Tèo, flipping him head-first onto the pavement 🤡'
          )
        );
      });
    });

    // Bẫy Troll: Dùng Dấu Trừ (-1) lên Thầy -> Thầy chổng ngược nhưng vẫn tóm được!
    principal.onUse('dau_tru', () => {
      ctx.finish();
      principal.el.classList.add('upside-down');
      principal.setMood('rage', L('Dù có trồng cây chuối thầy vẫn thấy em nha Tèo!! 🙃', 'Even doing a handstand, I can still see you, Tèo!! 🙃'));
      teo.setMood('panic', L('Trời ơi chổng đầu mà thầy vẫn canh gắt vậy!!', "Oh man, he's upside down and still watching like a hawk!!"));

      ctx.run(async () => {
        await ctx.wait(1200);
        ctx.lose(
          L('🙃 THẦY TRỒNG CÂY CHUỐI!', '🙃 HANDSTAND SURVEILLANCE!'),
          L(
            'Lật ngược Thầy Hiệu Trưởng lên trời rồi mà Thầy vẫn bắt được Tèo như thường 🤡',
            'Flipped The Principal upside down and he STILL busted Tèo anyway 🤡'
          )
        );
      });
    });

    // Bẫy: Đi thẳng vào cổng hoặc chạm Thầy khi vẫn là "số thực"
    const triggerCaught = () => {
      ctx.finish();
      teo.setMood('panic', L('Á thầy tóm dính luôn rồi!!', 'Ack, caught solid!!'));
      principal.setMood('rage', L('Người thật việc thật thế này sao mà lọt qua mắt thầy được!!', 'A solid real number like you is never slipping past me!!'));

      ctx.run(async () => {
        await ctx.wait(700);
        ctx.lose(
          L('🤬 BỊ TÓM TẠI TRẬN!', '🤬 CAUGHT RED-HANDED!'),
          L(
            'Thầy canh chắc lắm, người thật đi qua là bị tóm ngay 🤡',
            'The Principal guards tight—walk past in real form and you are toast 🤡'
          )
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerCaught, { allowWithItem: true });
    principal.onClick(triggerCaught);
  }
};
