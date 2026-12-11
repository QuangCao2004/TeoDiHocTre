import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { buildBuffaloSvg } from './level73Assets.js';
import { buildLevel73Hints } from './level73Hints.js';

const CANONICAL_BUFFALO_WORDS = [
  'Buffalo',
  'buffalo',
  'Buffalo',
  'buffalo',
  'buffalo',
  'buffalo',
  'Buffalo',
  'buffalo'
];

const HERD_OFFSETS = [
  { x: 0, y: 0 },
  { x: -72, y: 12 },
  { x: 74, y: 10 },
  { x: -126, y: -14 },
  { x: 130, y: -12 },
  { x: -44, y: -28 },
  { x: 46, y: -26 },
  { x: -168, y: 18 },
  { x: 172, y: 18 },
  { x: 0, y: -42 }
];

const MAX_DISPLAY_WORDS = 12;

export const level73 = {
  id: 'level_73',
  styles: [new URL('./level73.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 73: Ngữ Pháp Siêu Cấp 🐃',
    en: 'Level 73: Buffalo Grammar 🐃'
  },
  hint: {
    vi: '07:15! Thầy Hiệu Trưởng bắt Tèo ghép một câu tiếng Anh đúng ngữ pháp thì mới chịu mở cổng trường... 🤡🐃',
    en: '07:15! The Principal demands a grammatically valid English sentence before he opens the school gate... 🤡🐃'
  },
  hints: buildLevel73Hints(),
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Sáng sớm dắt trâu đi học hả cháu... 🗿🐃',
        en: '... (Blank) Bringing a buffalo to school this early, kid... 🗿🐃'
      }
    },
    teo: {
      left: '10%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa tự dưng có con trâu đứng lù lù trước cổng trường... mà Thầy còn bắt đặt câu tiếng Anh nữa chứ 🐃🤔',
        en: 'Wait—why is there a lone buffalo standing outside the gate... and why does the Principal want an English sentence?! 🐃🤔'
      }
    },
    principal: {
      left: '68%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:15 rồi! Muốn vào trường thì ghép thành một câu tiếng Anh đúng ngữ pháp đi Tèo! Sai là chép phạt 1000 lần!! 📏',
        en: '07:15 already! Form a grammatically correct English sentence to enter, Tèo! One mistake and it’s 1,000 lines of detention!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let busy = false;
    let buffaloCount = 1;
    let words = [{ text: 'Buffalo', isTrap: false }];

    ctx.state.getHintState = () => ({
      buffaloCount,
      hasTrap: words.some(w => w.isTrap),
      wordCount: words.length
    });

    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 05/09/20XX', 'Mon, 09/05/20XX')
    });

    ctx.scene.setState('gateOpen', false);
    ctx.scene.setState('icedTeaVisible', true);

    // Bảng ghép câu tiếng Anh ở phía trên
    const boardEl = document.createElement('div');
    boardEl.id = 'm73-board';
    boardEl.setAttribute('aria-live', 'polite');
    boardEl.innerHTML = `
      <div class="m73-board-head">
        <div class="m73-board-title">${L('📝 KIỂM TRA NGỮ PHÁP TIẾNG ANH', '📝 ENGLISH GRAMMAR CHECK')}</div>
        <div class="m73-board-actions">
          <button type="button" id="m73-reset-btn" class="m73-btn">${L('↺ Xóa Lại', '↺ Reset')}</button>
          <button type="button" id="m73-submit-btn" class="m73-btn">${L('Kiểm Tra! 📏', 'Check! 📏')}</button>
        </div>
      </div>
      <div id="m73-sentence-box" class="m73-sentence-box"></div>
      <div id="m73-meaning" class="m73-meaning"></div>
    `;
    ctx.overlay(boardEl);

    const sentenceBoxEl = boardEl.querySelector('#m73-sentence-box');
    const meaningEl = boardEl.querySelector('#m73-meaning');
    const resetBtn = boardEl.querySelector('#m73-reset-btn');
    const submitBtn = boardEl.querySelector('#m73-submit-btn');

    // Khu vực đàn trâu ở giữa sân
    const buffaloStageEl = document.createElement('div');
    buffaloStageEl.id = 'm73-buffalo-stage';
    buffaloStageEl.setAttribute('role', 'button');
    buffaloStageEl.setAttribute('tabindex', '0');
    buffaloStageEl.title = L('Bấm để nhân bản con trâu!', 'Click to clone the buffalo!');
    ctx.overlay(buffaloStageEl);

    function syncStagePos() {
      const pos = worldToStage(stageEl, 500, 620);
      buffaloStageEl.style.left = `${pos.x - 63}px`;
      buffaloStageEl.style.top = `${pos.y - 94}px`;
      buffaloStageEl.style.width = '126px';
      buffaloStageEl.style.height = '100px';
      buffaloStageEl.style.transform = `scale(${pos.scale})`;
      buffaloStageEl.style.transformOrigin = 'center bottom';
    }

    syncStagePos();
    observeStageLayout(ctx, syncStagePos);

    function renderBuffaloes(angry = false) {
      buffaloStageEl.innerHTML = '';
      const countToShow = Math.min(buffaloCount, HERD_OFFSETS.length);
      for (let i = 0; i < countToShow; i++) {
        const offset = HERD_OFFSETS[i];
        const bufEl = document.createElement('div');
        bufEl.className = 'm73-buffalo';
        bufEl.style.left = `${offset.x}px`;
        bufEl.style.top = `${offset.y}px`;
        bufEl.style.zIndex = String(20 + Math.round(offset.y));
        bufEl.innerHTML = buildBuffaloSvg({ angry, index: i });
        buffaloStageEl.appendChild(bufEl);
      }
    }

    function renderSentence(status = '') {
      sentenceBoxEl.classList.remove('is-win', 'is-error');
      if (status) sentenceBoxEl.classList.add(status);
      sentenceBoxEl.innerHTML = '';

      if (words.length === 0) {
        const ph = document.createElement('span');
        ph.className = 'm73-placeholder';
        ph.textContent = L('Chưa có từ nào...', 'No words yet...');
        sentenceBoxEl.appendChild(ph);
        return;
      }

      words.forEach(w => {
        const chip = document.createElement('span');
        chip.className = `m73-word-chip${w.isTrap ? ' is-trap' : ''}`;
        chip.textContent = w.text;
        sentenceBoxEl.appendChild(chip);
      });
    }

    function resetPuzzle() {
      if (busy || ctx.isFinished()) return;
      sfx.click();
      buffaloCount = 1;
      words = [{ text: 'Buffalo', isTrap: false }];
      meaningEl.classList.remove('is-visible');
      meaningEl.textContent = '';
      renderBuffaloes(false);
      renderSentence();
      teo.setMood('confused', L('Reset rồi! Giờ chỉ còn 1 con trâu `Buffalo` ở giữa sân thôi... 🐃', 'Reset! Back to 1 lone `Buffalo` in the middle... 🐃'));
    }

    function addTrapWord(word, reactionVi, reactionEn, sound = 'click') {
      if (busy || ctx.isFinished()) return;
      if (words.length >= MAX_DISPLAY_WORDS) {
        sfx.zap();
        renderSentence('is-error');
        teo.setMood('panic', L('Câu dài ngoằng tràn bảng rồi! Bấm "Xóa Lại" đi trời ơi!! 😵', 'Sentence overflowed the board! Hit "Reset"!! 😵'));
        return;
      }
      sfx[sound]?.();
      words.push({ text: word, isTrap: true });
      renderSentence();
      teo.setMood('confused', L(reactionVi, reactionEn));
    }

    function cloneBuffalo() {
      if (busy || ctx.isFinished()) return;
      if (words.length >= MAX_DISPLAY_WORDS) {
        sfx.zap();
        teo.setMood('panic', L('Trâu đông quá tràn màn hình rồi! Bấm "Kiểm Tra!" hoặc "Xóa Lại" đi 🐃💥', 'Too many buffaloes! Hit "Check!" or "Reset" 🐃💥'));
        return;
      }
      buffaloCount += 1;
      const hasTrap = words.some(w => w.isTrap);
      const nextWord = !hasTrap && buffaloCount <= CANONICAL_BUFFALO_WORDS.length
        ? CANONICAL_BUFFALO_WORDS[buffaloCount - 1]
        : 'buffalo';
      words.push({ text: nextWord, isTrap: false });

      sfx.pickup();
      renderBuffaloes(false);
      renderSentence();

      if (buffaloCount > 8) {
        teo.setMood('panic', L(`Ủa ${buffaloCount} con rồi... tụi nó nhìn mình hơi gắt nha 🐃😰`, `Uh oh, ${buffaloCount} buffaloes now... they’re staring aggressively 🐃😰`));
      } else {
        teo.setMood('troll', L(`Nhân bản! (${buffaloCount} con trâu) — câu dài thêm một chữ \`${nextWord}\` rồi nè 🐃`, `Cloned! (${buffaloCount} buffaloes) — added \`${nextWord}\` 🐃`));
      }
    }

    function handleCheck() {
      if (busy || ctx.isFinished()) return;
      const sentenceText = `${words.map(w => w.text).join(' ')}.`;
      const hasTrap = words.some(w => w.isTrap);

      if (!hasTrap && buffaloCount === 8 && words.length === 8) {
        runWinCutscene(sentenceText);
        return;
      }

      // Các trường hợp thua
      busy = true;
      ctx.finish();
      renderSentence('is-error');
      sfx.lose();

      if (!hasTrap && buffaloCount === 1) {
        principal.setMood('rage', L(
          'Một chữ "Buffalo." đứng trơ trọi vậy mà đòi thành một câu hoàn chỉnh à?! Thiếu chủ vị trầm trọng!! 📏',
          'A lone "Buffalo." standing there is supposed to be a full sentence?! Zero grammar!! 📏'
        ));
        teo.setMood('cry', L('Ủa mới một con trâu thôi mà thầy gắt thế... 😭🐃', 'Wait it was just one buffalo, why so strict... 😭🐃'));
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            L('📏 CÂU CỤT LỦN!!', '📏 ONE-WORD NON-SENTENCE!!'),
            L(
              'Một chữ "Buffalo." đứng trơ trọi thì chưa thể thành một câu tiếng Anh hoàn chỉnh được!! 🤡📏',
              'A single lone "Buffalo." is nowhere near a complete English sentence!! 🤡📏'
            )
          );
        });
        return;
      }

      if (!hasTrap && buffaloCount >= 2 && buffaloCount <= 7) {
        const isShortValid = buffaloCount === 3 || buffaloCount === 5;
        renderBuffaloes(true);
        buffaloStageEl.classList.add('is-ramming-teo');
        principal.setMood('rage', L(
          isShortValid
            ? `Ừ thì "${sentenceText}" cũng tạm gọi là có nghĩa... NHƯNG NGẮN QUÁ THẦY KHÔNG DUYỆT!! Mấy con trâu cũng chê kìa!! 📏🐃`
            : `Câu "${sentenceText}" nghe lủng củng chưa tới nơi tới chốn!! Mấy con trâu nghe xong cũng nổi quạu húc bạn kìa!! 📏🐃`,
          isShortValid
            ? `Fine, "${sentenceText}" is technically a sentence... STILL TOO SHORT, DENIED!! Even the buffaloes are disappointed!! 📏🐃`
            : `"${sentenceText}" sounds half-baked and broken!! Even the buffaloes are mad at you!! 📏🐃`
        ));
        teo.setMood('cry', L('Ơ khoan!! Câu cũng có trâu mà sao tụi nó quay lại húc luôn em vậy?! 😭🐃', 'Wait what!! Why is the herd charging at ME instead?! 😭🐃'));
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            L('🐃 ĐÀN TRÂU CHÊ!!', '🐃 HERD DISAPPROVED!!'),
            L(
              isShortValid
                ? `"${sentenceText}" tuy đúng ngữ pháp sơ sơ nhưng chưa đủ đô để hù Thầy Hiệu Trưởng — đàn trâu quay xe húc ngược lại Tèo luôn!! 🤡🐃`
                : `"${sentenceText}" nghe chưa đủ uy lực! Đàn trâu chê câu còi nên quay đầu rượt ngược lại Tèo!! 🤡🐃`,
              isShortValid
                ? `"${sentenceText}" is technically valid, yet way too weak to scare the Principal—the herd turned around and rammed Tèo!! 🤡🐃`
                : `"${sentenceText}" lacked punch! The buffaloes hated it and chased Tèo instead!! 🤡🐃`
            )
          );
        });
        return;
      }

      if (!hasTrap && buffaloCount > 8) {
        renderBuffaloes(true);
        buffaloStageEl.classList.add('is-ramming-teo');
        principal.setMood('rage', L(
          `Dư từ rồi!! "${sentenceText}" sai ngữ pháp trầm trọng! Đàn trâu nghe xong cũng nổi điên húc bạn kìa!! 📏🐃`,
          `Too many words!! "${sentenceText}" is grammatically broken! Even the herd is mad at you!! 📏🐃`
        ));
        teo.setMood('cry', L('Á á á!! Bấm lố tay rồi mấy anh trâu ơi tha em!! 😭🐃', 'Aaaah!! I clicked too many times, spare meee!! 😭🐃'));
        ctx.run(async () => {
          await ctx.wait(1050);
          ctx.lose(
            L('🐃 ĐÔNG QUÁ HÓA LOẠN!!', '🐃 HERD OVERLOAD!!'),
            L(
              'Nhân bản trâu quá tay khiến cả đàn nổi quạu húc bay Tèo luôn!! Câu cú cũng sai bét ngữ pháp rồi!! 🤡🐃',
              'Cloned way too many buffaloes—the herd got annoyed and rammed Tèo straight into detention!! 🤡🐃'
            )
          );
        });
        return;
      }

      principal.setMood('rage', L(
        `Câu cú gì mà "${sentenceText}"?! Sai bét ngữ pháp! Zero điểm, đứng ngoài cổng chép phạt 1000 lần!! 📏`,
        `What kind of sentence is "${sentenceText}"?! Total grammar disaster! Zero points, stay outside!! 📏`
      ));
      teo.setMood('cry', L('Huhu tiếng Anh khó quá đi mất, sai ngữ pháp nữa rồi 😭', 'Waaah English is too hard, wrong grammar again 😭'));
      ctx.run(async () => {
        await ctx.wait(1100);
        ctx.lose(
          L('📏 SAI BÉT NGỮ PHÁP!!', '📏 TOTAL GRAMMAR DISASTER!!'),
          L(
            `Câu "${sentenceText}" sai ngữ pháp hoàn toàn! Thầy Hiệu Trưởng thẳng tay cho 0 điểm và bắt đứng ngoài cổng!! 🤡📏`,
            `"${sentenceText}" is completely ungrammatical! The Principal gave you a big fat zero and locked you outside!! 🤡📏`
          )
        );
      });
    }

    function runWinCutscene(sentenceText) {
      busy = true;
      ctx.finish();
      sfx.win();
      renderSentence('is-win');
      meaningEl.textContent = L(
        '✅ CHUẨN NGỮ PHÁP 100%: "Những con trâu ở TP. Buffalo mà lũ trâu ở TP. Buffalo khác bắt nạt, thì cũng đi bắt nạt lũ trâu ở TP. Buffalo."',
        '✅ 100% GRAMMATICALLY VALID: "Bison from Buffalo, NY, whom bison from Buffalo, NY bully, also bully bison from Buffalo, NY."'
      );
      meaningEl.classList.add('is-visible');

      renderBuffaloes(true);
      principal.setMood('dizzy', L(
        `Hả?! "${sentenceText}"... 8 chữ Buffalo liên tiếp mà đúng ngữ pháp thật hả?! Khoan—sao tụi nó nhìn thầy dữ vậy?! 😱`,
        `What?! "${sentenceText}"... 8 Buffaloes in a row is actually valid?! Wait—why are they glaring at me?! 😱`
      ));

      ctx.run(async () => {
        await ctx.wait(1200);
        sfx.zap();
        ctx.scene.setState('gateOpen', true);
        buffaloStageEl.classList.add('is-charging');
        principal.setMood('rage', L('Á Á Á!! TRÂU ĐUỔI!! MỞ CỔNG CHẠY LẸEEEEEE!! 🏃‍♂️💨', 'AAAAAH!! STAMPEDE!! OPEN THE GATE AND RUUUUUN!! 🏃‍♂️💨'));
        principal.moveTo({ left: '122%', duration: 950 });
        guard.setMood('stare', L('... (Vô tri) Đàn trâu rượt thầy chạy mất tiêu luôn rồi 🗿🐃', '... (Blank) The herd chased the Principal right off the map 🗿🐃'));

        await ctx.wait(950);
        principal.setVisible(false);
        teo.setMood('troll', L('Hehe, ngữ pháp đỉnh cao là phải thế! Vào lớp thôi anh em ơiiii 🤡🎉', 'Hehe, peak English grammar right there! Off to class we gooo 🤡🎉'));
        await teo.moveTo({ left: '74%', bottom: '28%', duration: 900 });
        await teo.fadeOut(220);
        teo.setVisible(false);

        await ctx.wait(150);
        ctx.win(
          L('🎉 QUA MÀN 73: NGỮ PHÁP SIÊU CẤP!', '🎉 LEVEL 73 CLEARED: BUFFALO GRAMMAR!'),
          L(
            'Nhân bản đúng 8 con trâu để ghép câu "Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo." — Tèo chứng minh trình độ tiếng Anh thượng thừa và tiễn Thầy Hiệu Trưởng chạy mất dép! 🤡🐃🎉',
            'Cloned exactly 8 buffaloes to form "Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo."—Tèo proved supreme English grammar skills and sent the Principal running! 🤡🐃🎉'
          )
        );
      });
    }

    // Event bindings trên UI & con trâu
    ctx.on(resetBtn, 'click', e => {
      e.stopPropagation();
      resetPuzzle();
    });
    ctx.on(submitBtn, 'click', e => {
      e.stopPropagation();
      handleCheck();
    });
    ctx.on(buffaloStageEl, 'click', e => {
      e.stopPropagation();
      cloneBuffalo();
    });

    // Rải bẫy từ vựng lên toàn bộ hotspot & actor ở school_front
    const s = ctx.scene;
    s.hotspot('#gate-doors').onClick(() =>
      addTrapWord('gate', 'Chạm vào cổng 220V! Câu bị dính thêm chữ `gate` sai bét rồi ⚡', 'Touched the gate! Added `gate` to the sentence ⚡'),
      { allowWithItem: true }
    );
    s.hotspot('#gate-lock').onClick(() =>
      addTrapWord('locked', 'Ổ khóa to đùng! Tự dưng thêm chữ `locked` vào câu rồi 🔒', 'Big padlock! Added `locked` to the sentence 🔒'),
      { allowWithItem: true }
    );
    s.hotspot('#rules-board').onClick(() =>
      addTrapWord('rules', 'Bảng nội quy cũng thành bẫy! Dính thêm chữ `rules` rồi 📜', 'Even the rules board is a trap! Added `rules` 📜'),
      { allowWithItem: true }
    );
    s.hotspot('#school-clock').onClick(() =>
      addTrapWord('late', '07:15 rồi! Bấm đồng hồ nó điền thẳng chữ `late` vô bài luôn ⏰', '07:15! Clicking the clock slapped `late` into your sentence ⏰'),
      { allowWithItem: true }
    );
    s.hotspot('#iced-tea').onClick(() =>
      addTrapWord('tea', 'Trà đá Bác Bảo Vệ! Thêm ngay chữ `tea` vô câu rồi 🧊', 'Guard’s iced tea! Added `tea` to the sentence 🧊'),
      { allowWithItem: true }
    );
    s.hotspot('#warning-sign').onClick(() =>
      addTrapWord('electric', 'Biển cảnh báo 220V! Dính thêm chữ `electric` rồi ⚡', '220V warning sign! Added `electric` ⚡'),
      { allowWithItem: true }
    );
    s.hotspot('#trash-can').onClick(() =>
      addTrapWord('trash', 'Lục thùng rác không có đáp án đâu, chỉ thêm chữ `trash` thôi 🗑️', 'Nothing useful in the bin—just added `trash` 🗑️'),
      { allowWithItem: true }
    );
    s.hotspot('#foreground-bushes').onClick(() =>
      addTrapWord('bush', 'Sột soạt... bụi cây thả thêm chữ `bush` vô câu kìa 🌿', 'Rustle... the bush dropped `bush` into your sentence 🌿'),
      { allowWithItem: true }
    );

    guard.onClick(() =>
      addTrapWord('blank', 'Bác Bảo Vệ vô tri tặng bạn thêm chữ `blank`... sai ngữ pháp nha cháu 🗿', 'The deadpan Guard gifts you `blank`... still ungrammatical 🗿', 'blip'),
      { allowWithItem: true }
    );
    principal.onClick(() =>
      addTrapWord('ruler', 'Bấm vào Thầy thì chỉ nhận thêm chữ `ruler` (cây thước) thôi! 📏', 'Clicking the Principal only adds `ruler`! 📏', 'blip'),
      { allowWithItem: true }
    );
    teo.onClick(() =>
      addTrapWord('me', 'Tự bấm vào mình làm gì, dính thêm chữ `me` vô câu rồi nè 🤦', 'Why click yourself? Added `me` to the sentence 🤦', 'blip'),
      { allowWithItem: true }
    );

    renderBuffaloes(false);
    renderSentence();
  }
};
