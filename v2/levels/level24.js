export const level24 = {
  id: 'level_24',
  category: 'academic',
  title: {
    vi: 'Màn 24: Ngữ Pháp Tiếng Pháp',
    en: 'Level 24: French Grammar Magic'
  },
  hint: {
    vi: 'Thử bấm nút Tiếng Pháp ở trên rồi đổi giới tính (♂️ / ♀️) đồ vật xem sao!',
    en: 'Try clicking the French button at the top and swapping the grammatical gender (♂️ / ♀️) of objects!'
  },
  hints: [
    {
      vi: 'Bấm nút "🇫🇷 Biến thành Tiếng Pháp" phía trên! Trong tiếng Pháp, mỗi đồ vật có giống đực (♂️ le) hoặc giống cái (♀️ la) — đổi giống là đổi thành thứ khác đó.',
      en: 'Click "🇫🇷 Switch to French" at the top! In French, nouns have masculine (♂️ le) or feminine (♀️ la) gender—swapping gender turns an object into something else.'
    },
    {
      vi: 'Đừng đổi Cổng (la porte -> le port), Chốt bảo vệ (le poste -> la poste), Bảng nội quy (le livre -> la livre) hay Trà đá (le vase -> la vase)! Hãy nhìn lên Đồng hồ trên mái trường...',
      en: 'Don\'t swap the Gate (la porte -> le port), Guardhouse (le poste -> la poste), Rulebook (le livre -> la livre), or Iced Tea (le vase -> la vase)! Look up at the School Clock...'
    },
    {
      text: {
        vi: '1) Bấm "🇫🇷 Biến thành Tiếng Pháp".\n2) Bấm thẻ Đồng hồ ("♀️ la pendule") để đổi thành giống đực ("♂️ le pendule" — Con lắc thôi miên!).\n3) Bấm "🇻🇳 Convert lại Tiếng Việt" để thôi miên Thầy Hiệu Trưởng mở cổng!',
        en: '1) Click "🇫🇷 Switch to French".\n2) Click the Clock card ("♀️ la pendule") to flip it to masculine ("♂️ le pendule" — a Hypnotic Pendulum!).\n3) Click "🇬🇧 Convert back" to hypnotize The Principal into opening the gate!'
      },
      getTargets: ctx => {
        const isFrench = ctx.stageEl.classList.contains('french-mode');
        const clockCard = ctx.stageEl.querySelector('#fr-clock');
        const isClockSwapped = clockCard?.dataset.gender === 'male';
        if (isFrench && isClockSwapped) {
          return [{ el: '#french-toggle-btn', label: ctx.L('3️⃣ Convert lại Tiếng Việt!', '3️⃣ Convert back!') }];
        }
        if (isFrench) {
          return [{ el: '#fr-clock', label: ctx.L('2️⃣ Đổi Đồng hồ sang ♂️!', '2️⃣ Flip Clock to ♂️!') }];
        }
        return [{ el: '#french-toggle-btn', label: ctx.L('1️⃣ Bấm biến Tiếng Pháp', '1️⃣ Switch to French') }];
      }
    }
  ],
  scene: 'school_front',
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Le poste là chốt bảo vệ... đổi qua giống cái là thành cái gì á? 🤔',
        en: '"Le poste" means guardhouse... what does it turn into if you swap it to feminine? 🤔'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Chỉ có mỗi Cổng Trước, Thầy đứng canh cứng ngắc... ủa có nút Tiếng Pháp kìa?! 🇫🇷',
        en: 'Only the Front Gate, and The Principal is watching like a hawk... wait, why is there a French button?! 🇫🇷'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Màn này chỉ có Cổng Trước thôi em! Khỏi chạy đi đâu hết!!',
        en: 'Only the Front Gate exists this level! Nowhere left to run!!'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, stageEl, backdropEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let isFrench = false;

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    guard
      .setState('outsideMode', false)
      .setState('hasBread', false)
      .setState('faceVisible', true);
    hud.setBadge(L('⏰ 07:45 (TRỄ!)', '⏰ 07:45 (LATE!)'), { variant: 'danger', date: L('Thứ 5, 06/02/20XX', 'Thu, 06/02/20XX') });

    const clockEl = backdropEl.querySelector('#school-clock');
    const gateEl = backdropEl.querySelector('#gate-doors');
    const guardhouseEl = backdropEl.querySelector('#guardhouse');
    const rulesEl = backdropEl.querySelector('#rules-board');
    const teaEl = backdropEl.querySelector('#iced-tea');

    ctx.onCleanup(() => {
      stageEl.classList.remove('french-mode');
    });

    // Bác Bảo Vệ ngồi chốt
    const guardLines = [
      L('Trong tiếng Pháp, giống đực là ♂️ (le), giống cái là ♀️ (la) á...', 'In French, masculine is ♂️ (le) and feminine is ♀️ (la)...'),
      L('Nghe đồn "la pendule" là đồng hồ, còn "le pendule" là con lắc thôi miên 🌀', 'Rumor has it "la pendule" is a clock, while "le pendule" is a hypnosis pendulum 🌀'),
      L('Đừng đổi tui thành "la poste" nha, tui lười đi giao bưu phẩm lắm...', 'Please don\'t turn me into "la poste", I\'m way too lazy to deliver mail...')
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (isFrench || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    // Nút chuyển Tiếng Việt <-> Tiếng Pháp
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'french-toggle-btn';
    toggleBtn.type = 'button';
    toggleBtn.textContent = L('🇫🇷 Biến thành Tiếng Pháp', '🇫🇷 Switch to French');
    ctx.overlay(toggleBtn);

    // Cấu hình 6 danh từ có cặp đồng âm khác giới tính (♂️ / ♀️) trong tiếng Pháp!
    const cardSpecs = [
      {
        id: 'fr-clock',
        target: () => clockEl,
        baseGender: 'female',
        maleWord: 'le pendule',
        femaleWord: 'la pendule',
        baseSub: L('Đồng hồ trường', 'School clock'),
        swappedSub: '??? (♂️ le pendule)',
        minTop: 146
      },
      {
        id: 'fr-guardhouse',
        target: () => guardhouseEl,
        baseGender: 'male',
        maleWord: 'le poste',
        femaleWord: 'la poste',
        baseSub: L('Chốt bảo vệ', 'Guardhouse'),
        swappedSub: '??? (♀️ la poste)',
        minTop: 146
      },
      {
        id: 'fr-rules',
        target: () => rulesEl,
        baseGender: 'male',
        maleWord: 'le livre',
        femaleWord: 'la livre',
        baseSub: L('Sách nội quy', 'Rulebook'),
        swappedSub: '??? (♀️ la livre)',
        minTop: 146
      },
      {
        id: 'fr-tea',
        target: () => teaEl,
        baseGender: 'male',
        maleWord: 'le vase',
        femaleWord: 'la vase',
        baseSub: L('Ly trà đá', 'Iced tea glass'),
        swappedSub: '??? (♀️ la vase)',
        minTop: 146
      },
      {
        id: 'fr-gate',
        target: () => gateEl,
        baseGender: 'female',
        maleWord: 'le port',
        femaleWord: 'la porte',
        baseSub: L('Cổng trường', 'School gate'),
        swappedSub: '??? (♂️ le port)',
        minTop: 146
      },
      {
        id: 'fr-teo',
        target: () => teo.el,
        baseGender: 'male',
        maleWord: 'le garçon',
        femaleWord: 'la fille',
        baseSub: L('Cậu bé Tèo', 'Tèo the boy'),
        swappedSub: '??? (♀️ la fille)',
        minTop: 146
      }
    ];

    const frenchLayer = document.createElement('div');
    frenchLayer.id = 'french-layer';
    frenchLayer.innerHTML = `
      <div id="french-legend">${L('Quy ước: ♂️ Giống đực (le) &nbsp;|&nbsp; ♀️ Giống cái (la) — Bấm để đổi giới tính rồi Convert lại!', 'Rule: ♂️ Masculine (le) &nbsp;|&nbsp; ♀️ Feminine (la) — Click to swap gender, then Convert back!')}</div>
    `;

    const cards = cardSpecs.map(spec => {
      const card = document.createElement('button');
      card.type = 'button';
      card.id = spec.id;
      card.className = 'french-card';
      card.dataset.gender = spec.baseGender;
      frenchLayer.appendChild(card);

      const renderCard = () => {
        const g = card.dataset.gender;
        const isMale = g === 'male';
        const swapped = g !== spec.baseGender;
        card.classList.toggle('swapped', swapped);
        card.innerHTML = `
          <span class="french-card-word">
            <span class="french-gender-badge ${isMale ? 'male' : 'female'}">${isMale ? '♂️' : '♀️'}</span>
            <span>${isMale ? spec.maleWord : spec.femaleWord}</span>
          </span>
          <span class="french-card-sub">${swapped ? spec.swappedSub : spec.baseSub}</span>
        `;
      };
      renderCard();

      ctx.on(card, 'click', e => {
        e.stopPropagation();
        if (!isFrench || ctx.isFinished()) return;
        sfx.click();
        const nextGender = card.dataset.gender === 'male' ? 'female' : 'male';
        card.dataset.gender = nextGender;
        if (nextGender !== spec.baseGender) {
          cards.forEach(other => {
            if (other.card !== card && other.card.dataset.gender !== other.spec.baseGender) {
              other.card.dataset.gender = other.spec.baseGender;
              other.renderCard();
            }
          });
        }
        renderCard();
      });

      return { spec, card, renderCard };
    });

    ctx.overlay(frenchLayer);

    function placeCardOver(card, targetEl, minTop = 114, offsetX = 0, offsetY = 0) {
      if (!card || !targetEl) return;
      const stageRect = stageEl.getBoundingClientRect();
      const tRect = targetEl.getBoundingClientRect();
      if (tRect.width === 0 && tRect.height === 0) return;

      const cardW = card.offsetWidth || 112;
      const cardH = card.offsetHeight || 46;
      const left = Math.max(
        12,
        Math.min(
          stageRect.width - cardW - 12,
          tRect.left - stageRect.left + (tRect.width - cardW) / 2 + offsetX
        )
      );
      const top = Math.max(
        minTop,
        Math.min(
          stageRect.height - cardH - 54,
          tRect.top - stageRect.top + (tRect.height - cardH) / 2 + offsetY
        )
      );

      card.style.left = `${left}px`;
      card.style.top = `${top}px`;
    }

    function syncFrenchPositions() {
      const offsets = {
        'fr-clock': { x: 0, y: 18 },
        'fr-guardhouse': { x: -12, y: -82 },
        'fr-tea': { x: 16, y: 42 },
        'fr-rules': { x: 0, y: 22 },
        'fr-gate': { x: 26, y: -38 },
        'fr-teo': { x: 0, y: 34 }
      };
      cards.forEach(({ spec, card }) => {
        const off = offsets[spec.id] || { x: 0, y: 0 };
        placeCardOver(card, spec.target(), 114, off.x, off.y);
      });
    }

    ctx.on(window, 'resize', () => {
      if (isFrench && !ctx.isFinished()) syncFrenchPositions();
    });

    function isSwapped(id) {
      const found = cards.find(c => c.spec.id === id);
      return found ? found.card.dataset.gender !== found.spec.baseGender : false;
    }

    // Xử lý Convert lại Tiếng Việt!
    ctx.on(toggleBtn, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;

      sfx.click();
      isFrench = !isFrench;
      stageEl.classList.toggle('french-mode', isFrench);
      toggleBtn.classList.toggle('is-french', isFrench);
      toggleBtn.textContent = isFrench
        ? L('🇻🇳 Convert lại Tiếng Việt', '🇬🇧 Convert back to English')
        : L('🇫🇷 Biến thành Tiếng Pháp', '🇫🇷 Switch to French');

      if (isFrench) {
        requestAnimationFrame(syncFrenchPositions);
        return;
      }

      // Convert lại Tiếng Việt: kiểm tra đồ vật bị đổi giới tính!
      const swappedPorte = isSwapped('fr-gate');
      const swappedPoste = isSwapped('fr-guardhouse');
      const swappedLivre = isSwapped('fr-rules');
      const swappedVase = isSwapped('fr-tea');
      const swappedTeo = isSwapped('fr-teo');
      const swappedClock = isSwapped('fr-clock');

      if (!swappedPorte && !swappedPoste && !swappedLivre && !swappedVase && !swappedTeo && !swappedClock) {
        return;
      }

      ctx.finish();
      toggleBtn.disabled = true;

      // 1. Bẫy: la porte (Cổng) -> le port (Bến cảng ngập nước + điện!)
      if (swappedPorte) {
        const stageRect = stageEl.getBoundingClientRect();
        const gRect = gateEl.getBoundingClientRect();
        const portFx = document.createElement('div');
        portFx.style.position = 'absolute';
        portFx.style.left = `${gRect.left - stageRect.left - 24}px`;
        portFx.style.top = `${gRect.top - stageRect.top + gRect.height * 0.45}px`;
        portFx.style.width = `${gRect.width + 48}px`;
        portFx.style.height = `${gRect.height * 0.6}px`;
        portFx.style.background = 'linear-gradient(180deg, rgba(14,165,233,0.75), rgba(3,105,161,0.92))';
        portFx.style.border = '3px solid #0f172a';
        portFx.style.borderRadius = '14px';
        portFx.style.display = 'flex';
        portFx.style.alignItems = 'center';
        portFx.style.justifyContent = 'center';
        portFx.style.fontSize = '2rem';
        portFx.style.zIndex = '3';
        portFx.textContent = '⚓ 🌊 ⚡';
        ctx.overlay(portFx);

        sfx.zap();
        ctx.shakeStage();
        teo.setMood('cry', L('Á á la porte -> le port!! Cổng biến thành BẾN CẢNG ngập nước dính điện 220V rồi!! ⚡⚓', 'Ow! la porte -> le port!! The gate turned into a flooded SEAPORT wired with 220V!! ⚡⚓'));
        principal.setMood('rage', L('Biến cổng trường thành bến cảng hả?! Giật tung tóc cả đám luôn!!', 'Turning the school gate into a seaport?! You fried all of us!!'));
        ctx.run(async () => {
          await ctx.wait(1350);
          ctx.lose(
            L('⚓ BIẾN CỔNG THÀNH BẾN CẢNG!', '⚓ GATE BECAME A SEAPORT!'),
            L('la porte (♀️ Cổng) → le port (♂️ Cảng biển) — Nước biển tràn vào cổng 220V giật tê tái luôn 🤡', 'la porte (♀️ Gate) → le port (♂️ Seaport) — Seawater flooded the 220V gate and zapped everyone 🤡')
          );
        });
        return;
      }

      // 2. Bẫy: le poste (Chốt bảo vệ) -> la poste (Bưu điện!)
      if (swappedPoste) {
        const stageRect = stageEl.getBoundingClientRect();
        const ghRect = guardhouseEl.getBoundingClientRect();
        const postSign = document.createElement('div');
        postSign.style.position = 'absolute';
        postSign.style.left = `${ghRect.left - stageRect.left + ghRect.width / 2}px`;
        postSign.style.top = `${ghRect.top - stageRect.top + ghRect.height * 0.095}px`;
        postSign.style.transform = 'translateX(-50%)';
        postSign.style.minWidth = `${Math.round(ghRect.width * 0.56)}px`;
        postSign.style.textAlign = 'center';
        postSign.style.padding = '2px 10px';
        postSign.style.background = '#facc15';
        postSign.style.color = '#dc2626';
        postSign.style.border = '2.5px solid #0f172a';
        postSign.style.borderRadius = '6px';
        postSign.style.fontWeight = '900';
        postSign.style.fontSize = '0.78rem';
        postSign.style.zIndex = '3';
        postSign.textContent = L('📮 BƯU ĐIỆN', '📮 POST OFFICE');
        ctx.overlay(postSign);

        guard.setMood('stare', L('Chốt thành Bưu Điện rồi! Tiện tay gửi hỏa tốc Giấy Mời Phụ Huynh về nhà Tèo luôn 📮🤡', 'My booth is a Post Office now! Might as well express-mail a Parent Summons straight to Tèo\'s house 📮🤡'));
        principal.setMood('troll', L('Tuyệt vời! Ship ngay giấy mời phụ huynh cho thầy!', 'Splendid! Express-ship that parent summons for me!'));
        teo.setMood('cry', L('Á tự biến chốt bảo vệ thành bưu điện gửi giấy mời cho mình luôn!! 😭📮', 'Oh no, I turned the guardhouse into a post office just to mail myself a detention letter!! 😭📮'));
        ctx.run(async () => {
          await ctx.wait(1450);
          ctx.lose(
            L('📮 CHUYỂN PHÁT NHANH GIẤY MỜI!', '📮 EXPRESS-MAILED PARENT SUMMONS!'),
            L('le poste (♂️ Chốt gác) → la poste (♀️ Bưu điện) — Bác Bảo Vệ tiện tay ship hỏa tốc Giấy Mời Phụ Huynh về nhà Tèo luôn 🤡', 'le poste (♂️ Guardhouse) → la poste (♀️ Post office) — The Guard happily express-shipped a Parent Summons home to Tèo 🤡')
          );
        });
        return;
      }

      // 3. Bẫy: le livre (Sách nội quy) -> la livre (Tiền Bảng Anh!)
      if (swappedLivre) {
        const stageRect = stageEl.getBoundingClientRect();
        const rRect = rulesEl.getBoundingClientRect();
        const moneyFx = document.createElement('div');
        moneyFx.style.position = 'absolute';
        moneyFx.style.left = `${rRect.left - stageRect.left - 8}px`;
        moneyFx.style.top = `${rRect.top - stageRect.top - 6}px`;
        moneyFx.style.width = `${rRect.width + 16}px`;
        moneyFx.style.height = `${rRect.height + 12}px`;
        moneyFx.style.zIndex = '3';
        moneyFx.style.pointerEvents = 'none';
        moneyFx.innerHTML = `
          <svg viewBox="0 0 130 84" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <rect x="6" y="14" width="104" height="58" rx="7" transform="rotate(-7 58 43)" fill="#bbf7d0" stroke="#0f172a" stroke-width="3" />
            <rect x="14" y="10" width="104" height="58" rx="7" transform="rotate(4 66 39)" fill="#86efac" stroke="#0f172a" stroke-width="3" />
            <rect x="11" y="13" width="106" height="58" rx="7" fill="#dcfce7" stroke="#0f172a" stroke-width="3.2" />
            <rect x="18" y="20" width="92" height="44" rx="4" fill="none" stroke="#15803d" stroke-width="2" />
            <circle cx="64" cy="42" r="15" fill="#4ade80" stroke="#15803d" stroke-width="2" />
            <text x="64" y="48" text-anchor="middle" fill="#0f172a" font-family="'Segoe UI', sans-serif" font-size="18" font-weight="900">£</text>
            <text x="31" y="34" text-anchor="middle" fill="#15803d" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">50</text>
            <text x="97" y="56" text-anchor="middle" fill="#15803d" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">50</text>
          </svg>
        `;
        ctx.overlay(moneyFx);

        principal.setMood('rage', L('Biến Bảng Nội Quy thành tiền Bảng Anh để hối lộ thầy hả?! Vào sổ đầu bài!! 💷', 'Turning the Rulebook into British Pounds to bribe me?! Straight into the detention log!! 💷'));
        teo.setMood('cry', L('Á thầy không nhận ngoại tệ huhu 😭', 'Ack, he doesn\'t accept foreign currency 😭'));
        ctx.run(async () => {
          await ctx.wait(1350);
          ctx.lose(
            L('💷 HỐI LỘ NGOẠI TỆ!', '💷 FOREIGN CURRENCY BRIBERY!'),
            L('le livre (♂️ Sách) → la livre (♀️ Đồng Bảng Anh) — Đổi bảng nội quy thành tiền hối lộ bị Thầy bắt tại trận 🤡', 'le livre (♂️ Book) → la livre (♀️ Pound sterling) — Caught red-handed turning the rulebook into bribe money 🤡')
          );
        });
        return;
      }

      // 4. Bẫy: le vase (Ly trà đá) -> la vase (Bùn lầy!)
      if (swappedVase) {
        const mudFx = document.createElement('div');
        mudFx.style.position = 'absolute';
        mudFx.style.left = '58%';
        mudFx.style.bottom = '13%';
        mudFx.style.width = '180px';
        mudFx.style.height = '44px';
        mudFx.style.background = '#78350f';
        mudFx.style.border = '3px solid #0f172a';
        mudFx.style.borderRadius = '50%';
        mudFx.style.zIndex = '3';
        mudFx.style.display = 'flex';
        mudFx.style.alignItems = 'center';
        mudFx.style.justifyContent = 'center';
        mudFx.style.color = '#fef3c7';
        mudFx.style.fontWeight = '900';
        mudFx.textContent = L('💩 BÙN LẦY', '💩 MUD PUDDLE');
        ctx.overlay(mudFx);

        sfx.zap();
        ctx.shakeStage();
        principal.setMood('rage', L('Đống bùn lầy bắn dơ hết bộ vest Hiệu Trưởng của thầy rồi!! ĐỨNG LẠI!!', 'That mud puddle ruined my Principal suit!! FREEZE RIGHT THERE!!'));
        teo.setMood('cry', L('Ôi biến ly trà đá thành bùn lầy bắn trúng thầy luôn 😭', 'Oops, turned the iced tea glass into mud and splashed him 😭'));
        ctx.run(async () => {
          await ctx.wait(1350);
          ctx.lose(
            L('🟤 BÙN LẦY BẮN TUNG TÓE!', '🟤 MUD SPLATTER DISASTER!'),
            L('le vase (♂️ Cái ly/bình) → la vase (♀️ Bùn lầy) — Làm dơ hết áo vest Thầy Hiệu Trưởng là ăn đòn chắc luôn 🤡', 'le vase (♂️ Glass/vase) → la vase (♀️ Mud/silt) — Splashing mud all over The Principal\'s suit is an instant defeat 🤡')
          );
        });
        return;
      }

      // 5. Bẫy: le garçon (Tèo) -> la fille (Bé Tèo thắt nơ hồng!)
      if (swappedTeo) {
        const bowEl = document.createElement('div');
        bowEl.style.position = 'absolute';
        bowEl.style.left = '50%';
        bowEl.style.top = '-6px';
        bowEl.style.transform = 'translateX(-50%)';
        bowEl.style.fontSize = '2.1rem';
        bowEl.style.pointerEvents = 'none';
        bowEl.textContent = '🎀';
        teo.el.appendChild(bowEl);

        teo.setMood('troll', L('Đeo nơ thành nữ sinh rồi nè! Chắc thầy không nhận ra đâu 🎀🤡', 'Put on a bow and turned into a schoolgirl! No way he recognizes me now 🎀🤡'));
        principal.setMood('troll', L('Gắn cái nơ hồng mà tưởng thầy không nhận ra cái mặt Tèo hả em?! Đứng ngoài đó!! 🤡', 'Slapping on a pink bow doesn\'t hide your face, Tèo!! Stay outside!! 🤡'));
        ctx.run(async () => {
          await ctx.wait(1400);
          ctx.lose(
            L('🎀 ĐỔI GIỚI TÍNH VẪN LỘ!', '🎀 BOW DISGUISE BLOWN!'),
            L('le garçon → la fille — Thắt nơ hồng rồi mà cái mặt đi học trễ vẫn y nguyên nha Tèo 🤡', 'le garçon → la fille — Pink bow or not, that\'s still the same tardy face, Tèo 🤡')
          );
        });
        return;
      }

      // 6. ĐÁP ÁN QUA MÀN: la pendule (♀️ Đồng hồ) -> le pendule (♂️ Con lắc thôi miên!)
      if (swappedClock) {
        const stageRect = stageEl.getBoundingClientRect();
        const cRect = clockEl.getBoundingClientRect();

        const pendulum = document.createElement('div');
        pendulum.id = 'hypnosis-pendulum';
        pendulum.style.left = `${cRect.left - stageRect.left + cRect.width / 2 - 32}px`;
        pendulum.style.top = `${cRect.bottom - stageRect.top - 4}px`;
        pendulum.innerHTML = `
          <svg viewBox="0 0 64 175" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
            <line x1="32" y1="0" x2="32" y2="128" stroke="#0f172a" stroke-width="4" />
            <circle cx="32" cy="142" r="22" fill="#facc15" stroke="#0f172a" stroke-width="3.5" />
            <circle cx="32" cy="142" r="14" fill="none" stroke="#b45309" stroke-width="2.5" stroke-dasharray="5 3" />
            <circle cx="32" cy="142" r="5" fill="#dc2626" stroke="#0f172a" stroke-width="2" />
          </svg>
        `;
        ctx.overlay(pendulum);

        sfx.clock();
        teo.setMood('troll', L('la pendule (Đồng hồ) -> le pendule (Con lắc thôi miên)!! Nhìn kỹ lên đồng hồ kìa Thầy 🌀🇫🇷🤡', 'la pendule (Clock) -> le pendule (Hypnosis pendulum)!! Look closely at the clock, sir 🌀🇫🇷🤡'));
        ctx.run(async () => {
          await ctx.wait(700);
          principal.setMood('dizzy', L('Ủa... con lắc đung đưa... buồn ngủ quá... Tèo đi học đúng giờ... mở cổng... 🌀', 'Huh... swinging pendulum... so sleepy... Tèo is on time... open gate... 🌀'));
          scene.setState('gateOpen', true);
          await ctx.wait(1100);

          await teo.moveTo({ left: '76%', duration: 1650 });
          teo.setPos({ zIndex: 0 });
          await teo.fadeOut(650);

          ctx.win(
            L('🎉 QUA MÀN 24!', '🎉 LEVEL 24 CLEARED!'),
            L('la pendule (♀️ Đồng hồ) → le pendule (♂️ Con lắc thôi miên) — Đúng chuẩn ngữ pháp Tiếng Pháp: chỉ cần đổi giới tính là biến thành thứ khác để thôi miên Thầy Hiệu Trưởng mở cổng luôn 🇫🇷🌀🤡', 'la pendule (♀️ Clock) → le pendule (♂️ Hypnosis pendulum) — Pure French grammar magic: swap one grammatical gender and hypnotize The Principal into opening the gate 🇫🇷🌀🤡')
          );
        });
      }
    });

    // Bẫy thông thường ở chế độ Tiếng Việt
    const triggerGateTrap = () => {
      if (isFrench || ctx.isFinished()) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', L('Á á cổng trường vẫn có điện 220V!! ⚡', 'Ow! The school gate is still 220V!! ⚡'));
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('⚡ VẪN BỊ GIẬT ĐIỆN!', '⚡ ZAPPED AGAIN!'),
          L('Cổng vẫn 220V — thử bấm nút Tiếng Pháp ở trên xem 🤡', 'Gate is still 220V—try clicking the French button at the top 🤡')
        );
      });
    };

    scene.hotspot('#gate-doors').onClick(triggerGateTrap);
    scene.hotspot('#gate-lock').onClick(triggerGateTrap);

    principal.onClick(() => {
      if (isFrench || ctx.isFinished()) return;
      ctx.finish();
      principal.setMood('rage', L('Màn này chỉ có Cổng Trước thôi, hết đường chạy rồi em!!', 'Only the Front Gate this level—nowhere to run!!'));
      teo.setMood('panic');
      ctx.run(async () => {
        await ctx.wait(650);
        ctx.lose(
          L('🤬 HẾT ĐƯỜNG TRỐN!', '🤬 NOWHERE TO HIDE!'),
          L('Màn 24 không có Phố Cổng Trường đâu — phải tận dụng nút Tiếng Pháp ở trên kìa 🤡', 'No School Street in Level 24—use the French button at the top instead 🤡')
        );
      });
    });
  }
};
