import { makeDraggable } from '../../shared/drag.js';

const ASSET_URLS = {
  bg: new URL('./bg_school_front.webp', import.meta.url).href,
  teo: {
    starlight: new URL('./teo_confused.webp', import.meta.url).href,
    crying: new URL('./teo_cry.webp', import.meta.url).href,
    smug: new URL('./teo_troll.webp', import.meta.url).href
  },
  principal: {
    sparkle: new URL('./principal_strict.webp', import.meta.url).href,
    smug: new URL('./principal_troll.webp', import.meta.url).href,
    dizzy: new URL('./principal_dizzy.webp', import.meta.url).href
  },
  guard: {
    blank: new URL('./guard_blank.webp', import.meta.url).href
  },
  fox: {
    panic: new URL('./author_fox_caught.webp', import.meta.url).href,
    script: new URL('./author_fox_script.webp', import.meta.url).href
  }
};

const visitedChoices = new Set();

export const level65 = {
  id: 'level_65',
  styles: [new URL('./level65.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 65: Nhịp Đập 715',
    en: 'Level 65: Heartbeat 715'
  },
  hint: {
    vi: 'Ủa sao tự dưng game biến thành Visual Novel hẹn hò sến rện thế này?! Chọn khéo kẻo ăn thước nhé 🌸💖',
    en: 'Wait why did the game suddenly turn into a cheesy dating sim?! Choose wisely or taste the wooden ruler 🌸💖'
  },
  hints: [
    {
      vi: 'Cả 6 lựa chọn trên bảng đều là bẫy Bad End hết đó (cứ thử đủ 6 nhánh tấu hài cho vui cũng được, bấm "🔄 Chọn lại đi cưng" là thử tiếp liền)!',
      en: 'All 6 options on the choice panel are Bad End traps (try all 6 for maximum comedy—just hit "🔄 Pick again, sweetie")!'
    },
    {
      vi: 'Nếu cả 6 đáp án đều sai... vậy đáp án thật trốn ở đâu? Hãy nắm vào phần khung / tiêu đề của bảng lựa chọn và KÉO nó sang một bên!',
      en: 'If all 6 choices are traps... where could the real answer be hiding? Grab the frame/header of the choice panel and DRAG it aside!'
    },
    {
      text: {
        vi: '1) Đi hết đoạn thoại mở đầu sến súa để mở bảng 6 lựa chọn.\n2) Nắm thanh tiêu đề/viền bảng lựa chọn kéo sang một bên để lộ ra Đáp án #7 màu vàng-xanh.\n3) Bấm Đáp án #7 để lật kèo và triệu hồi Cáo Dev!',
        en: '1) Click through the cheesy intro lines to open the 6-choice panel.\n2) Drag the choice panel aside by its header/frame to uncover the hidden Choice #7.\n3) Click Choice #7 to crash the Principal and summon Author Fox!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.mode === 'tamper_apology') {
          return [{ el: '#m65-apology-btn', label: ctx.L('Xin lỗi Cáo để chơi lại!', 'Apologize to Fox to replay!') }];
        }
        if (s.mode === 'choices') {
          if (s.dragDist < 55) {
            return [{ el: '#m65-choice-panel', label: ctx.L('Kéo bảng này sang một bên!', 'Drag this panel aside!') }];
          }
          return [{ el: '#m65-choice5-btn', label: ctx.L('Bấm Đáp án #5 ẩn dưới nè!', 'Click the hidden Choice #5!') }];
        }
        if (s.mode === 'bad_end') {
          return [{ el: '#m65-btn-retry', label: ctx.L('Bấm chọn lại đi cưng!', 'Click to pick again!') }];
        }
        if (s.mode === 'vn_dialog') {
          return [{ el: '#m65-vn-dialog', label: ctx.L('Bấm hộp thoại để tiếp tục!', 'Click dialogue to continue!') }];
        }
        return [];
      }
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: { mood: 'blank', speech: '' },
    teo: { left: '16%', bottom: '13%', zIndex: 10, mood: 'troll', speech: '' },
    principal: { left: '67%', bottom: '13%', zIndex: 11, mood: 'dizzy', speech: '' }
  },

  setup(ctx) {
    const { hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const authorFox = ctx.spawn('author_fox', {
      left: '41%',
      bottom: '12%',
      zIndex: 16,
      mood: 'caught',
      speech: ''
    });

    // Ẩn toàn bộ diễn viên SVG gốc cho tới cao trào Hồi 4 Beat 3
    teo.setVisible(false);
    principal.setVisible(false);
    guard.setVisible(false);
    authorFox.setVisible(false);

    // Tắt Global DOM Tamper Guard khi đang ở bản Visual Novel; bật lại khi trả về SVG
    ctx.setDomTamperEnabled?.(false);

    ctx.scene.setState('gateOpen', true);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 2, 11/05/20XX', 'Mon, 11/05/20XX')
    });

    // ---------------------------------------------------------------------
    // NHẠC NỀN PIANO SẾN SÚA BẰNG WEB AUDIO (TẮT RỤP Ở HỒI 4)
    // ---------------------------------------------------------------------
    let bgmPlaying = true;
    const pianoNotes = [
      523.25, 659.25, 783.99, 987.77,
      392.0, 493.88, 587.33, 783.99,
      440.0, 523.25, 659.25, 880.0,
      349.23, 440.0, 523.25, 659.25
    ];
    ctx.run(async () => {
      let step = 0;
      while (bgmPlaying && !ctx.isFinished()) {
        const freq = pianoNotes[step % pianoNotes.length];
        sfx._tone({
          type: 'triangle',
          freq,
          duration: 0.46,
          gain: 0.1
        });
        // Nốt bass nhẹ ở đầu mỗi ô nhịp
        if (step % 4 === 0) {
          sfx._tone({
            type: 'sine',
            freq: freq / 2,
            duration: 0.85,
            gain: 0.08
          });
        }
        step++;
        await ctx.wait(410);
      }
    });

    // ---------------------------------------------------------------------
    // DOM VISUAL NOVEL STAGE
    // ---------------------------------------------------------------------
    const vnStageEl = document.createElement('div');
    vnStageEl.id = 'm65-vn-stage';
    vnStageEl.innerHTML = `
      <img id="m65-vn-bg" src="${ASSET_URLS.bg}" alt="Anime School Gate" />
      <div id="m65-sakura-layer"></div>
      <div id="m65-speedlines"></div>
      <img id="m65-sprite-left" class="m65-sprite" alt="Tèo-kun" />
      <img id="m65-sprite-right" class="m65-sprite" alt="Hiệu Trưởng-sensei" />
      <img id="m65-sprite-center" class="m65-sprite" alt="Bảo Vệ-san" />
      <img id="m65-sprite-fox" class="m65-sprite" alt="Author Fox" />
      <div id="m65-watermark-ping">
        <div class="m65-wm-ring"></div>
        <span class="m65-wm-tag">${L('🔍 TEM SAO AI!!', '🔍 AI STAR WATERMARK!!')}</span>
      </div>
      <div id="m65-cutin"></div>

      <div id="m65-vn-dialog" role="button" tabindex="0">
        <div id="m65-speaker-pill"></div>
        <div id="m65-dialog-text"></div>
        <div id="m65-dialog-next">${L('▼ Bấm để tiếp tục', '▼ Click to continue')}</div>
      </div>

      <div id="m65-choices-wrap">
        <div class="m65-choices-anchor">
          <button type="button" id="m65-choice5-btn">
            ${L('🤡 [Bóc phốt UI] "Thầy ơi, em tới từ 06:55 nhưng bị kẹt màn hình loading anime ạ!"', '🤡 [UI Exploit] "Sir, I arrived at 06:55 but got stuck on the anime loading screen!"')}
          </button>
          <div id="m65-choice-panel">
            <div class="m65-choice-head">
              <span id="m65-choice-head-title">${L('✨ 6 Lựa Chọn Định Mệnh ✨', '✨ 6 Choices of Destiny ✨')}</span>
              <span class="m65-choice-drag-hint" style="opacity:0.65;">⋮⋮</span>
            </div>
            <button type="button" class="m65-choice-btn" data-choice="1">
              ${L('💖 [Lãng mạn] "Thầy ơi, em đi trễ vì mải ngắm nụ cười của thầy..."', '💖 [Romance] "Sir, I\'m late because I got lost in your radiant smile..."')}
            </button>
            <button type="button" class="m65-choice-btn" data-choice="2">
              ${L('🍢 [Hối lộ] "Em mời thầy xiên bẩn siêu cay cổng trường giải hòa ạ!"', '🍢 [Bribe] "Sir, let me treat you to extra-spicy gate skewers as a peace offering!"')}
            </button>
            <button type="button" class="m65-choice-btn" data-choice="3">
              ${L('📖 [Văn mẫu] "Thưa thầy, trên đường đi em gặp cụ già qua đường..."', '📖 [Textbook Excuse] "Sir, on my way here I helped an elderly grandma cross the street..."')}
            </button>
            <button type="button" class="m65-choice-btn" data-choice="4">
              ${L('🆘 [Cầu cứu] "Bác Bảo Vệ ơi cứu con với!!"', '🆘 [Call for Help] "Uncle Guard, please save me!!"')}
            </button>
            <button type="button" class="m65-choice-btn" data-choice="5">
              ${L('🌀 [Chuyển sinh] "Thầy ơi, thật ra em là Kiếm Sĩ Dị Giới bị phong ấn..."', '🌀 [Isekai] "Sir, I\'m actually a Sealed Otherworld Swordsman..."')}
            </button>
            <button type="button" class="m65-choice-btn" data-choice="6">
              ${L('🔥 [Shounen] "Vì tình bạn 5v5, em sẽ vượt qua cánh cổng 220V này!!"', '🔥 [Shounen] "By the power of 5v5 friendship, I\'ll break through this 220V gate!!"')}
            </button>
            <button type="button" id="m65-apology-btn">
              ${L('🙏 Xin lỗi Cáo 🤡', '🙏 Sorry, Fox 🤡')}
            </button>
          </div>
        </div>
      </div>

      <div id="m65-bad-end">
        <div class="m65-bad-card">
          <div class="m65-bad-tag" id="m65-bad-tag"></div>
          <h3 class="m65-bad-title" id="m65-bad-title"></h3>
          <p class="m65-bad-desc" id="m65-bad-desc"></p>
          <button type="button" id="m65-btn-retry" class="tk-btn tk-btn-primary">
            ${L('🔄 Chọn lại đi cưng', '🔄 Pick again, sweetie')}
          </button>
        </div>
      </div>
    `;
    ctx.overlay(vnStageEl);

    const flashEl = document.createElement('div');
    flashEl.id = 'm65-flash';
    ctx.overlay(flashEl);

    const sakuraLayerEl = vnStageEl.querySelector('#m65-sakura-layer');
    for (let i = 0; i < 16; i++) {
      const petal = document.createElement('span');
      petal.className = 'm65-petal';
      petal.textContent = '🌸';
      petal.style.left = `${(i * 6.4 + Math.random() * 3).toFixed(1)}%`;
      petal.style.animationDuration = `${(3.2 + Math.random() * 2.8).toFixed(2)}s`;
      petal.style.animationDelay = `${(-Math.random() * 5).toFixed(2)}s`;
      sakuraLayerEl.appendChild(petal);
    }

    const bgEl = vnStageEl.querySelector('#m65-vn-bg');
    const speedlinesEl = vnStageEl.querySelector('#m65-speedlines');
    const watermarkPingEl = vnStageEl.querySelector('#m65-watermark-ping');
    const cutinEl = vnStageEl.querySelector('#m65-cutin');
    const leftImg = vnStageEl.querySelector('#m65-sprite-left');
    const rightImg = vnStageEl.querySelector('#m65-sprite-right');
    const centerImg = vnStageEl.querySelector('#m65-sprite-center');
    const foxImg = vnStageEl.querySelector('#m65-sprite-fox');

    const dialogBoxEl = vnStageEl.querySelector('#m65-vn-dialog');
    const speakerPillEl = vnStageEl.querySelector('#m65-speaker-pill');
    const dialogTextEl = vnStageEl.querySelector('#m65-dialog-text');

    const choicesWrapEl = vnStageEl.querySelector('#m65-choices-wrap');
    const choicePanelEl = vnStageEl.querySelector('#m65-choice-panel');
    const choiceHeadTitleEl = vnStageEl.querySelector('#m65-choice-head-title');
    const choice5Btn = vnStageEl.querySelector('#m65-choice5-btn');
    const apologyBtn = vnStageEl.querySelector('#m65-apology-btn');

    const badEndEl = vnStageEl.querySelector('#m65-bad-end');
    const badTagEl = vnStageEl.querySelector('#m65-bad-tag');
    const badTitleEl = vnStageEl.querySelector('#m65-bad-title');
    const badDescEl = vnStageEl.querySelector('#m65-bad-desc');
    const retryBtn = vnStageEl.querySelector('#m65-btn-retry');

    let mode = 'vn_dialog'; // 'vn_dialog' | 'choices' | 'bad_end' | 'tamper_apology' | 'svg_finale'
    let dragDist = 0;
    let activeBeats = [];
    let beatIdx = 0;
    let onBeatsDone = null;
    let advancingLock = false;
    let tamperRoasting = false;

    const dragCtrl = makeDraggable(ctx, choicePanelEl, {
      bounds: { minX: -360, maxX: 360, minY: -220, maxY: 220 },
      canDrag: e => mode === 'choices' && !e.target.closest('.m65-choice-btn'),
      onMove: ({ distance }) => {
        dragDist = distance;
      },
      onEnd: ({ distance }) => {
        dragDist = distance;
      }
    });

    ctx.state.getHintState = () => ({
      mode,
      dragDist
    });

    const TEO_NAME = L('Tèo-kun', 'Tèo-kun');
    const PRI_NAME = L('Hiệu Trưởng-sensei', 'Principal-sensei');
    const GUA_NAME = L('Bảo Vệ-san', 'Guard-san');
    const FOX_NAME = L('Cáo Tác Giả (Author Fox)', 'Author Fox');
    const NAR_NAME = L('🌸 Giọng Dẫn Truyện Sến Súa', '🌸 Cheesy Narrator');

    // ---------------------------------------------------------------------
    // TOÀN BỘ DỮ LIỆU KỊCH BẢN (HỒI 1 -> HỒI 4)
    // ---------------------------------------------------------------------
    const INTRO_BEATS = [
      {
        speaker: NAR_NAME,
        text: L(
          'Mùa thu năm ấy, những cánh hoa anh đào rơi nhẹ trên con đường đến trường... Tiếng tim đập thình thịch đúng 07:15 sáng như một bản tình ca định mệnh... 🌸✨',
          'That autumn, sakura petals drifted softly along the road to school... A heart pounding at 07:15 AM like a fateful love ballad... 🌸✨'
        ),
        left: null,
        right: null,
        center: null
      },
      {
        speaker: TEO_NAME,
        text: L(
          'Ủa khoan... cày MOBA 5v5 tới 3 giờ sáng nên mắt mình hoa lên rồi hả?! Sao cổng trường THCS Việt Nam hôm nay lại mọc cây anh đào sến rện như game hẹn hò Nhật Bản thế này?! 🤡🌸',
          'Hold on... did grinding MOBA 5v5 till 3 AM fry my eyeballs?! Why are cherry blossoms blooming at a Vietnamese middle school like a cheesy dating sim?! 🤡🌸'
        ),
        left: { mood: 'starlight', state: 'lit' },
        right: null,
        center: null
      },
      {
        speaker: PRI_NAME,
        text: L(
          'Chào buổi sáng, trò Tèo-kun~ ✨ Ánh nắng ban mai thật rực rỡ, làn gió thật dịu dàng... nhưng đồng hồ đã điểm 07:15:00 rồi! Cổng điện 220V đã khóa, mời trò bước thẳng lên Phòng Hội Đồng cho tôi!!',
          'Good morning, Tèo-kun~ ✨ The morning sunlight is dazzling, the breeze is gentle... yet the clock has struck 07:15:00! The 220V gate is locked—march straight to the Disciplinary Board!!'
        ),
        left: { mood: 'starlight', state: 'dim' },
        right: { mood: 'sparkle', state: 'lit' },
        center: null
      },
      {
        speaker: TEO_NAME,
        text: L(
          'Cái giao diện lấp lánh hào quang tổng tài này là sao mà câu thoại vẫn sặc mùi kỷ luật thế thầy?! Em đi học trễ chứ có đi tỏ tình dưới gốc anh đào đâu!! 😱',
          'Why is the UI sparkling with shoujo aura when your lines still smell like detention, Sir?! I\'m late for school, not confessing under cherry blossoms!! 😱'
        ),
        left: { mood: 'starlight', state: 'lit' },
        right: { mood: 'sparkle', state: 'dim' },
        center: null
      },
      {
        speaker: PRI_NAME,
        text: L(
          'Định mệnh đã gắn kết chúng ta trước cánh cổng sắt này, Tèo-kun... Ở thế giới này, mọi lời biện minh đều phải thông qua... 6 Lựa Chọn Định Mệnh! Chọn sai là ăn thước ngay lập tức! 📏⚡',
          'Destiny brought us before this iron gate, Tèo-kun... In this world, every defense goes through... the 6 Choices of Destiny! Pick wrong and taste the wooden ruler! 📏⚡'
        ),
        left: { mood: 'starlight', state: 'dim' },
        right: { mood: 'sparkle', state: 'lit' },
        center: null,
        zoomBg: true
      }
    ];

    const BAD_ROUTES = {
      1: {
        tag: L('💔 BAD END #1', '💔 BAD END #1'),
        title: L('Cringe Quá Liều (Overdose of Cringe)', 'Overdose of Cringe'),
        desc: L(
          'Văn mẫu sến súa không cứu nổi 15 phút đi trễ — Hiệu Trưởng-sensei vung thước không thương tiếc!',
          'Cheesy romance lines couldn’t survive 15 minutes of tardiness—Principal-sensei swung the ruler without mercy!'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Thầy ơi... thật ra 06:55 em đã tới cổng rồi, nhưng vì ánh nắng ban mai phản chiếu lên cặp kính của thầy lấp lánh quá, làm tim em đập lỡ mất 15 phút luôn ạ~ 💖✨',
              'Sir... I actually arrived at 06:55, but the morning sunlight reflecting off your glasses was so dazzling that my heart skipped 15 whole minutes~ 💖✨'
            ),
            left: { mood: 'starlight', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' }
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Heh... trò tưởng tôi chưa từng chơi qua mấy con game hẹn hò rẻ tiền này sao?! Văn mẫu sến súa cỡ đó mà đòi qua mặt Hiệu Trưởng à?! 😏📏',
              'Heh... did you think I\'ve never played these cheap dating sims before?! Trying to fool the Principal with cheesy textbook lines?! 😏📏'
            ),
            left: { mood: 'starlight', state: 'dim' },
            right: { mood: 'smug', state: 'lit', shake: true },
            shakeStage: true
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Huhu cứu em với!! Sao chọn đúng option màu hồng lãng mạn mà vẫn ăn thước như thường vậy trời?! 😭💥',
              'Waaah save me!! Why did picking the pink romance option still get me the wooden ruler?! 😭💥'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' }
          }
        ]
      },
      2: {
        tag: L('💔 BAD END #2', '💔 BAD END #2'),
        title: L('Dạ Dày Bọc Titan (Titanium-Lined Stomach)', 'Titanium-Lined Stomach'),
        desc: L(
          'Thầy đã miễn nhiễm xiên bẩn từ 40 màn trước, còn Bảo Vệ-san thì húp sạch tương ớt địa ngục mà mặt không đổi sắc 🗿.',
          'The Principal grew immune to street skewers 40 levels ago, and Guard-san swallowed hellfire chili without blinking 🗿.'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Thầy ơi, sáng sớm đứng canh cổng chắc thầy đói bụng rồi~ Em mới mua xiên que tẩm tương ớt địa ngục của Cô Xiên Bẩn nè, thầy ăn một miếng rồi cho em qua cổng nha! ✨🍢',
              'Sir, guarding the gate this early must make you hungry~ I just bought hellfire chili skewers from Street Skewer Auntie—have a bite and let me through! ✨🍢'
            ),
            left: { mood: 'starlight', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' }
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Heh... trò nghĩ cái bẫy đau bụng ở Phần 1 còn xài lại được tới Màn 65 sao?! Tôi miễn nhiễm với đồ ăn vặt của trò từ 40 màn trước rồi! Bỏ đi! 😏📏',
              'Heh... do you seriously think that Part 1 stomachache trap still works in Level 65?! I became immune to your street snacks 40 levels ago! Toss it! 😏📏'
            ),
            left: { mood: 'starlight', state: 'dim' },
            right: { mood: 'smug', state: 'lit' }
          },
          {
            speaker: GUA_NAME,
            text: L(
              '... (Đứng ngoài cho mát, vẫn vô tri). Thầy không ăn thì cho chú xin cây xiên đó, bỏ uổng. 🗿🍢',
              '... (Standing outside for the breeze, still deadpan). If Sir isn\'t eating it, let me have that skewer—hate to see it go to waste. 🗿🍢'
            ),
            left: { mood: 'starlight', state: 'dim' },
            right: { mood: 'smug', state: 'dim' },
            center: { mood: 'blank', state: 'lit' }
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Ủa chú ơi cái đó tẩm tương ớt địa ngục mà sao mặt chú không đổi sắc vậy?! Mất toi 5k tiền xiên mà vẫn bị ghi tên vô sổ đầu bài!! 😭💸',
              'Wait, Uncle, that\'s coated in hellfire chili sauce—why didn\'t your face flinch at all?! I lost 5k on skewers and still got written up!! 😭💸'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' },
            center: { mood: 'blank', state: 'dim' }
          }
        ]
      },
      3: {
        tag: L('💔 BAD END #3', '💔 BAD END #3'),
        title: L('Bắt Bài Cày Rank (Caught in 4K)', 'Caught in 4K'),
        desc: L(
          'Quầng thâm mắt của dân cày MOBA 3 giờ sáng đã bán đứng Tèo-kun ngay từ đầu ngõ!',
          '3 AM MOBA dark eye circles sold Tèo-kun out before he even reached the gate!'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Thưa thầy... 06:45 em đã tới đầu ngõ rồi, nhưng thấy một cụ già loay hoay mãi không qua được ngã tư nên em nán lại dắt cụ sang đường ạ! Vì việc nghĩa nên em đành chịu trễ... ✨👵',
              'Sir... I reached the alley at 06:45, but I saw an elderly grandma struggling to cross the intersection so I stayed to walk her across! I gladly took the tardy for a good deed... ✨👵'
            ),
            left: { mood: 'starlight', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' }
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Heh... "cụ già qua đường" hay là "cụ trụ nhà chính bên địch" trong trận rank MOBA lúc 3 giờ sáng?! Quầng thâm mắt của trò bán đứng trò từ đầu ngõ rồi Tèo-kun! 😏📏',
              'Heh... "walking a grandma across" or "pushing the enemy nexus" in a 3 AM ranked MOBA match?! Your dark eye circles sold you out from down the street, Tèo-kun! 😏📏'
            ),
            left: { mood: 'starlight', state: 'dim' },
            right: { mood: 'smug', state: 'lit', shake: true }
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Ủa sao thầy biết em leo rank tới 3 giờ sáng luôn vậy?! Thầy cài camera trong phòng ngủ em hả trời?! 😭🎮',
              'Wait, how did you know I was grinding rank till 3 AM?! Did you install a camera in my bedroom, Sir?! 😭🎮'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' }
          }
        ]
      },
      4: {
        tag: L('💔 BAD END #4', '💔 BAD END #4'),
        title: L('Vô Tri Tập N (Head-Empty Episode N)', 'Head-Empty Episode N'),
        desc: L(
          'Ngay cả khi chuyển sinh sang bản anime 4K, Bảo Vệ-san vẫn giữ vững phong độ vô tri tuyệt đối 🗿.',
          'Even after reincarnating into a 4K anime adaptation, Guard-san stays 100% peak head-empty 🗿.'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Bác Bảo Vệ ơi!! Tình nghĩa anh em cổng trường bao nhiêu năm nay, bác bấm nút mở cổng cho con lách vô lẹ đi bác!! ✨🙏',
              'Uncle Guard!! For the sake of our years-long school-gate brotherhood, press the button and let me slip inside real quick!! ✨🙏'
            ),
            left: { mood: 'starlight', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' }
          },
          {
            speaker: GUA_NAME,
            text: L(
              '... (Đứng ngoài cho mát, vẫn vô tri). Nút mở cổng nằm bên tay Hiệu Trưởng. Mà có nằm bên chú thì chú cũng không bấm. Trễ 15 phút rồi cháu. 🗿',
              '... (Standing outside for the breeze, still deadpan). The gate button is with the Principal. Even if it were with me, I wouldn\'t press it. You\'re 15 minutes late, kid. 🗿'
            ),
            left: { mood: 'starlight', state: 'dim' },
            right: { mood: 'sparkle', state: 'dim' },
            center: { mood: 'blank', state: 'lit' }
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Nghe rõ chưa Tèo-kun?! Ngay cả đồng minh của trò cũng đứng về phía kỷ luật! 😏📏',
              'Did you hear that, Tèo-kun?! Even your own ally stands on the side of discipline! 😏📏'
            ),
            left: { mood: 'crying', state: 'dim' },
            right: { mood: 'smug', state: 'lit' },
            center: { mood: 'blank', state: 'dim' }
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Bác không đứng về phía kỷ luật, bác đứng cho mát thôi!! Sao tới bản anime rồi mà bác vẫn vô tri tập N vậy trời?! 😭🗿',
              'He\'s not standing with discipline, he\'s just standing in the breeze!! How are you still peak head-empty even in the anime adaptation?! 😭🗿'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' },
            center: { mood: 'blank', state: 'dim' }
          }
        ]
      },
      5: {
        tag: L('💔 BAD END #5', '💔 BAD END #5'),
        title: L('Hội Chứng Tuổi Teen (Chuunibyou)', 'Eighth-Grader Syndrome'),
        desc: L(
          'Máu kiếm sĩ dị giới không chống nổi 100 trang bản kiểm điểm của Hiệu Trưởng-sensei!',
          'Otherworld swordsman blood couldn’t withstand 100 pages of disciplinary reflection papers!'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Thầy không hiểu đâu... Thực ra tôi là Kiếm Sĩ Chuyển Sinh từ thế giới song song! Sáng nay tôi phải phong ấn Ma Vương trong hẻm mất 15 phút nên mới tới trễ đó!! 🌀⚔️',
              'You wouldn’t understand... I’m actually a Reincarnated Swordsman from a parallel world! I spent 15 minutes sealing a Demon Lord in the alley!! 🌀⚔️'
            ),
            left: { mood: 'smug', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' }
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Ồ... "Kiếm Sĩ Chuyển Sinh" cơ đấy? Thế cây thước gỗ 220V trên tay tôi chắc là Thánh Kiếm Excalibur rồi nhỉ?! Mời Kiếm Sĩ vào Phòng Hội Đồng giải ấn 100 bản kiểm điểm!! 😏📏',
              'Oh... a "Reincarnated Swordsman"? Then this wooden ruler must be Holy Sword Excalibur!! Step into my office to unseal 100 detention essays!! 😏📏'
            ),
            left: { mood: 'smug', state: 'dim' },
            right: { mood: 'smug', state: 'lit', shake: true }
          },
          {
            speaker: GUA_NAME,
            text: L(
              '... (Vô tri) Cháu uống nhầm trà đá pha tương ớt hồi sáng hả? 🗿',
              '... (Blank) Did you drink chili-spiked iced tea this morning, kid? 🗿'
            ),
            left: { mood: 'crying', state: 'dim' },
            right: { mood: 'smug', state: 'dim' },
            center: { mood: 'blank', state: 'lit' }
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Huhu đến Bảo Vệ-san còn tưởng em bị khùng luôn rồi!! 😭🌀',
              'Waaah even Guard-san thinks I’ve lost my mind!! 😭🌀'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' },
            center: { mood: 'blank', state: 'dim' }
          }
        ]
      },
      6: {
        tag: L('💔 BAD END #6', '💔 BAD END #6'),
        title: L('Tình Bạn Không Cách Điện (220V Friendship)', '220V Isn’t Power-of-Friendship Proof'),
        desc: L(
          'Hào quang nhân vật chính anime không bảo vệ nổi Tèo khỏi dòng điện xoay chiều 220V!',
          'Shoujo/Shounen protagonist plot armor couldn’t insulate Tèo from 220V AC!'
        ),
        beats: [
          {
            speaker: TEO_NAME,
            text: L(
              'Nghe đây thầy!! Nhờ sức mạnh tình bạn 5v5 bất diệt và nhịp đập con tim 715, em sẽ vượt qua cánh cổng 220V này bằng ý chí thuần túy!! 🔥⚡',
              'Listen up, Sir!! Through immortal 5v5 friendship and my 715 heartbeat, I will break through this 220V gate by sheer willpower!! 🔥⚡'
            ),
            left: { mood: 'smug', state: 'lit' },
            right: { mood: 'sparkle', state: 'dim' },
            speedlines: 'gold'
          },
          {
            speaker: PRI_NAME,
            text: L(
              'Heh... định luật Ohm không quan tâm tới tình bạn đâu Tèo-kun! Cứ thử chạm tay vô cổng sắt đi rồi biết!! 😏⚡',
              'Heh... Ohm’s Law doesn’t care about friendship, Tèo-kun! Go ahead and touch the iron gate!! 😏⚡'
            ),
            left: { mood: 'smug', state: 'dim' },
            right: { mood: 'smug', state: 'lit' }
          },
          {
            speaker: TEO_NAME,
            text: L(
              'Á Á Á!! SAO TRONG ANIME NGƯỜI TA HÉT LÊN LÀ QUA CỬA MÀ EM HÉT LÊN LẠI BỊ GIẬT TUNG TÓC THẾ NÀY?! ⚡😭💥',
              'AAAHHH!! IN ANIME SCREAMING LETS YOU WIN—WHY DID SCREAMING JUST ELECTROCUTE MY HAIR?! ⚡😭💥'
            ),
            left: { mood: 'crying', state: 'lit', shake: true },
            right: { mood: 'smug', state: 'dim' },
            shakeStage: true
          }
        ]
      }
    };

    const CHOICE5_BEATS = [
      {
        speaker: TEO_NAME,
        text: L(
          'Hehe, kế hoạch hoàn hảo! 🤡 Thầy nhìn kỹ lại đồng hồ hệ thống đi: 06:55 em đã đứng trước cổng rồi, nhưng tại con game tự động chuyển sang đồ họa anime 4K nặng tận 50GB nên máy em bị lag mất 20 phút load texture thôi!!',
          'Hehe, perfect plan! 🤡 Check the system log again, Sir: I was at the gate at 06:55, but the game auto-switched to 50GB 4K anime graphics and lagged 20 minutes loading textures!!'
        ),
        left: { mood: 'smug', state: 'lit' },
        right: { mood: 'sparkle', state: 'dim' },
        speedlines: 'gold',
        cutin: { text: L('⚡ PHẢN CÔNG!! UI EXPLOIT! 🤡', '⚡ OBJECTION!! UI EXPLOIT! 🤡'), alert: false }
      },
      {
        speaker: TEO_NAME,
        text: L(
          'Chưa hết đâu nha~ Cả đống hoa anh đào bay sến rện kia làm game tụt FPS còn đúng 2 khung hình/giây, bước một bước mất 5 phút thì sao em vào cổng kịp được!! 🌸💻',
          'And that’s not all~ Those cheesy falling sakura petals tanked my FPS down to 2 frames per second—taking one step took 5 whole minutes!! 🌸💻'
        ),
        left: { mood: 'smug', state: 'lit' },
        right: { mood: 'sparkle', state: 'dim' },
        speedlines: 'gold'
      },
      {
        speaker: PRI_NAME,
        text: L(
          'Cái gì... "lag load texture"?! Trong Nội Quy Trường THCS Troll làm gì có điều khoản nào xử phạt lỗi render đồ họa... 🌀😵‍💫',
          'W-What... "lagging while loading textures"?! There\'s no clause in the Troll Middle School Rulebook for graphics rendering errors... 🌀😵‍💫'
        ),
        left: { mood: 'smug', state: 'dim' },
        right: { mood: 'dizzy', state: 'lit', shake: true },
        shakeStage: true,
        speedlines: 'gold'
      },
      {
        speaker: TEO_NAME,
        text: L(
          'Vậy là tính em đi học đúng giờ nha thầy~ Cảm ơn con game anime sến súa này đã cứu một bàn thua trông thấy! Bye thầy, em vô lớp đây!! 😎✌️',
          'That officially counts as being on time, Sir~ Thanks to this cheesy anime game for saving the day! Bye Sir, heading to class!! 😎✌️'
        ),
        left: { mood: 'smug', state: 'lit' },
        right: { mood: 'dizzy', state: 'dim' },
        center: { mood: 'blank', state: 'dim' },
        speedlines: 'gold'
      }
    ];

    const ACT4_FOX_BEATS = [
      {
        speaker: FOX_NAME,
        text: L(
          'KHOAN ĐÃ!! CẮT! CẮT HẾT CHO TUI!! Ủa rồi sao tui lại thấy dấu vết của AI khắp nơi vậy 🤣🤡',
          'HOLD IT!! CUT! CUT EVERYTHING!! Wait a second—why am I seeing AI fingerprints all over the place?! 🤣🤡'
        ),
        fox: { mood: 'script', shake: true },
        alarm: true,
        speedlines: 'alert',
        cutin: { text: L('🚨 CẮT!! BÓC PHỐT TIME!! 🦊', '🚨 CUT!! EXPOSE TIME!! 🦊'), alert: true }
      },
      {
        speaker: FOX_NAME,
        text: L(
          'Nhìn góc phải dưới từng nhân vật kìa, dính nguyên tem ngôi sao lấp lánh chưa thèm xóa! Đã vậy cái đuôi xù của tui cũng bị AI cắt lẹm mất một góc vì thiếu chiều ngang khung hình luôn chứ!! Rồi cái nền toàn cảnh từ xa mà dán đè sprite nửa thân to đùng lên trên nữa... y chang mấy con game VN slop mì ăn liền ngoài kia vậy?! 🦊💥',
          'Look at the bottom-right corner of every sprite—the sparkly star watermark is still right there! Even my fluffy tail got sliced off at the edge because the AI ran out of canvas width!! And slapping giant waist-up sprites onto a far-away wide background... this looks just like those mass-produced VN slop games!! 🦊💥'
        ),
        fox: { mood: 'panic', shake: true },
        speedlines: 'alert',
        watermarkPing: true
      }
    ];

    const TAMPER_FOX_BEATS = [
      {
        speaker: FOX_NAME,
        text: L(
          'Ủa alo?! Chưa diễn xong kịch bản mà ông thò tay vô Console / DevTools bậy bạ gì vậy?! 🦊📄',
          'Hello?! The script isn\'t even finished yet and you\'re poking around in Console / DevTools?! 🦊📄'
        ),
        fox: { mood: 'script', shake: true },
        alarm: true,
        speedlines: 'alert',
        cutin: { text: L('🚨 CẮT!! BẮT QUẢ TANG DEVTOOLS!! 🦊', '🚨 CUT!! CONSOLE CHEAT CAUGHT!! 🦊'), alert: true }
      },
      {
        speaker: FOX_NAME,
        text: L(
          'Nhìn tờ kịch bản trên tay tui nè: Hồi 4 tui còn chưa kịp tới lượt ra sân khấu khịa AI slop mà ông định skip luôn vai diễn của tui hả?! Mất hứng cực kỳ!! 😤🤡',
          'Look at the script in my hand: I haven\'t even had my Act 4 cue to roast AI slop yet and you tried to skip my entire scene?! Mood ruined!! 😤🤡'
        ),
        fox: { mood: 'script', shake: false },
        speedlines: 'alert'
      },
      {
        speaker: FOX_NAME,
        text: L(
          'Không có cửa qua màn bằng đường tắt đâu! Giờ thì bấm xin lỗi đàng hoàng rồi chơi lại từ đầu Hồi 1 cho tui!! 🫵💥',
          'No shortcut wins in my game! Now apologize properly and replay from Act 1!! 🫵💥'
        ),
        fox: { mood: 'panic', shake: true },
        shakeStage: true,
        speedlines: 'alert'
      }
    ];

    // ---------------------------------------------------------------------
    // RENDER & DIALOGUE CONTROLLER
    // ---------------------------------------------------------------------
    const showCutin = (text, isAlert) => {
      cutinEl.textContent = text;
      cutinEl.classList.remove('show', 'is-alert');
      if (isAlert) cutinEl.classList.add('is-alert');
      void cutinEl.offsetWidth;
      cutinEl.classList.add('show');
    };

    const setImgSlot = (imgEl, src, spec) => {
      const wasHidden =
        imgEl === centerImg
          ? !imgEl.classList.contains('is-shown')
          : imgEl.style.display === 'none' || !imgEl.style.display;

      if (!spec || !src) {
        if (imgEl === centerImg) {
          imgEl.classList.remove('is-lit', 'is-dim', 'is-shake', 'is-shown');
        } else {
          imgEl.style.display = 'none';
          imgEl.dataset.src = '';
          imgEl.classList.remove('is-lit', 'is-dim', 'is-shake', 'is-enter-left', 'is-enter-right', 'is-enter-fox', 'is-mood-pop');
        }
        return;
      }

      const changedSrc = imgEl.dataset.src !== src;
      if (changedSrc) {
        imgEl.src = src;
        imgEl.dataset.src = src;
      }
      if (imgEl !== centerImg) {
        imgEl.style.display = 'block';
      }

      imgEl.classList.remove('is-lit', 'is-dim', 'is-shake', 'is-enter-left', 'is-enter-right', 'is-enter-fox', 'is-mood-pop');
      imgEl.classList.add(spec.state === 'dim' ? 'is-dim' : 'is-lit');

      if (imgEl === centerImg) {
        void imgEl.offsetWidth;
        imgEl.classList.add('is-shown');
      } else if (wasHidden) {
        void imgEl.offsetWidth;
        if (imgEl === leftImg) imgEl.classList.add('is-enter-left');
        else if (imgEl === rightImg) imgEl.classList.add('is-enter-right');
        else if (imgEl === foxImg) imgEl.classList.add('is-enter-fox');
      } else if (changedSrc) {
        void imgEl.offsetWidth;
        imgEl.classList.add('is-mood-pop');
      }

      if (spec.shake) {
        void imgEl.offsetWidth;
        imgEl.classList.add('is-shake');
      }
    };

    const renderBeat = beat => {
      sfx._ensureContext?.();

      if (beat.alarm) {
        bgmPlaying = false;
        sfx.zap();
        ctx.shakeStage(380);
      } else if (beat.shakeStage) {
        sfx.zap();
        ctx.shakeStage(260);
      } else {
        sfx.blip();
      }

      bgEl.classList.toggle('vn-bg-zoom', Boolean(beat.zoomBg));

      speedlinesEl.classList.remove('show', 'is-alert');
      if (beat.speedlines) {
        speedlinesEl.classList.add('show');
        if (beat.speedlines === 'alert') speedlinesEl.classList.add('is-alert');
      }

      watermarkPingEl.classList.toggle('show', Boolean(beat.watermarkPing));
      if (beat.cutin) {
        showCutin(beat.cutin.text, beat.cutin.alert);
      }

      if (beat.fox) {
        setImgSlot(leftImg, null, null);
        setImgSlot(rightImg, null, null);
        setImgSlot(centerImg, null, null);
        setImgSlot(foxImg, ASSET_URLS.fox[beat.fox.mood], { state: 'lit', shake: beat.fox.shake });
      } else {
        setImgSlot(foxImg, null, null);
        setImgSlot(leftImg, beat.left ? ASSET_URLS.teo[beat.left.mood] : null, beat.left);
        setImgSlot(rightImg, beat.right ? ASSET_URLS.principal[beat.right.mood] : null, beat.right);
        setImgSlot(centerImg, beat.center ? ASSET_URLS.guard[beat.center.mood] : null, beat.center);
      }

      speakerPillEl.textContent = beat.speaker;
      dialogTextEl.textContent = beat.text;
    };

    const startBeatSequence = (beats, onDone) => {
      mode = 'vn_dialog';
      activeBeats = beats;
      beatIdx = 0;
      onBeatsDone = onDone;
      choicesWrapEl.classList.remove('show');
      badEndEl.classList.remove('show');
      dialogBoxEl.style.display = 'block';
      renderBeat(activeBeats[0]);
    };

    const showChoicesPanel = () => {
      mode = 'choices';
      dialogBoxEl.style.display = 'none';
      badEndEl.classList.remove('show');
      choicePanelEl.classList.remove('is-tamper');
      choiceHeadTitleEl.textContent = L('✨ 6 Lựa Chọn Định Mệnh ✨', '✨ 6 Choices of Destiny ✨');
      choice5Btn.style.display = '';
      choicesWrapEl.classList.add('show');
      setImgSlot(centerImg, null, null);
      setImgSlot(leftImg, ASSET_URLS.teo.starlight, { state: 'lit' });
      setImgSlot(rightImg, ASSET_URLS.principal.sparkle, { state: 'lit' });
    };

    const showTamperApologyPanel = () => {
      mode = 'tamper_apology';
      dialogBoxEl.style.display = 'none';
      badEndEl.classList.remove('show');
      dragCtrl.reset();
      dragDist = 0;
      choice5Btn.style.display = 'none';
      choicePanelEl.classList.add('is-tamper');
      choiceHeadTitleEl.textContent = L('🦊 Phán Quyết Của Cáo Tác Giả 🤡', '🦊 Author Fox\'s Verdict 🤡');
      choicesWrapEl.classList.add('show');
      speedlinesEl.classList.add('show', 'is-alert');
      setImgSlot(leftImg, null, null);
      setImgSlot(rightImg, null, null);
      setImgSlot(centerImg, null, null);
      setImgSlot(foxImg, ASSET_URLS.fox.panic, { state: 'lit' });
    };

    const showBadEnd = routeId => {
      const cfg = BAD_ROUTES[routeId];
      mode = 'bad_end';
      dialogBoxEl.style.display = 'none';
      sfx.lose();
      badTagEl.textContent = cfg.tag;
      badTitleEl.textContent = cfg.title;
      badDescEl.textContent = cfg.desc;
      badEndEl.classList.add('show');
    };

    // Hồi 4 Beat 3: Đá bay giao diện anime -> Trả về đồ họa SVG gốc + Win!
    const runAct4SvgRestore = () => {
      mode = 'svg_finale';
      ctx.onTamper?.(null);
      ctx.setDomTamperEnabled?.(true);
      dialogBoxEl.style.display = 'none';
      ctx.finish();
      sfx.combine();

      ctx.run(async () => {
        flashEl.classList.add('is-on');
        await ctx.wait(360);

        vnStageEl.style.display = 'none';
        teo.setVisible(true);
        principal.setVisible(true);
        guard.setVisible(true);
        authorFox.setVisible(true);

        teo.setMood('troll', '');
        principal.setMood('dizzy', '');
        guard.setMood('blank', '');
        authorFox.setMood(
          'caught',
          L(
            'Dẹp! Trả lại đồ họa SVG gốc của game cho tui! ...Mà khoan, thật ra nguyên đống SVG gốc này cũng là do AI gen code ra hết chứ tui có biết vẽ đâu—nhưng ít ra nhìn nó đồng bộ và không dính watermark!! Thôi nể tình ông lật kèo thông minh nên tui vẫn tính qua màn cho đó! 🤡🎮',
            'Enough! Bring back the original SVG graphics! ...Wait, to be fair, all those original SVGs were AI-generated code too since I can\'t draw—but at least they match the art style and don\'t have watermarks!! Anyway, nice UI exploit, I\'ll still give you the win! 🤡🎮'
          ),
          { autoHide: false }
        );

        flashEl.classList.remove('is-on');
        await ctx.wait(4200);
        sfx.win();
        await teo.moveTo({ left: '55%', bottom: '18%', duration: 780 });
        await teo.fadeOut(380);
        ctx.win(
          L('🎉 QUA MÀN 65!', '🎉 LEVEL 65 CLEARED!'),
          L(
            'Bóc phốt đồ họa anime "mì ăn liền" khiến Hiệu Trưởng sập nguồn, buộc Cáo Tác Giả tự ra thu hồi asset! 🤡🎨',
            'Exposed the instant-noodle anime graphics, crashing the Principal and forcing Author Fox to recall the assets! 🤡🎨'
          )
        );
      });
    };

    const advanceDialog = () => {
      if (mode !== 'vn_dialog' || advancingLock || ctx.isFinished()) return;
      advancingLock = true;
      beatIdx++;
      if (beatIdx < activeBeats.length) {
        renderBeat(activeBeats[beatIdx]);
      } else {
        onBeatsDone?.();
      }
      ctx.run(async () => {
        await ctx.wait(120);
        advancingLock = false;
      });
    };

    ctx.on(dialogBoxEl, 'click', e => {
      e.stopPropagation();
      advanceDialog();
    });

    ctx.on(window, 'keydown', e => {
      if (mode !== 'vn_dialog' || ctx.isFinished()) return;
      if (e.key === ' ' || e.key === 'Enter') {
        e.preventDefault();
        advanceDialog();
      }
    });

    // 4 Lựa chọn bẫy
    choicePanelEl.querySelectorAll('.m65-choice-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (mode !== 'choices' || ctx.isFinished()) return;
        sfx.click();
        const routeId = Number(btn.dataset.choice);
        visitedChoices.add(routeId);
        if (visitedChoices.size >= 6) {
          ctx.unlockAchievement('visual_novel_simper');
        }
        startBeatSequence(BAD_ROUTES[routeId].beats, () => showBadEnd(routeId));
      });
    });

    ctx.on(retryBtn, 'click', e => {
      e.stopPropagation();
      if (mode !== 'bad_end' || ctx.isFinished()) return;
      sfx.click();
      showChoicesPanel();
    });

    // Đáp án #5 ẩn bên dưới bảng chọn
    ctx.on(choice5Btn, 'click', e => {
      e.stopPropagation();
      if (mode !== 'choices' || ctx.isFinished()) return;
      sfx.combine();
      dragCtrl.reset();
      startBeatSequence(CHOICE5_BEATS, () => {
        startBeatSequence(ACT4_FOX_BEATS, runAct4SvgRestore);
      });
    });

    // Nút duy nhất khi bị Author Fox VN bắt quả tang Console / Instant Hint cheat
    ctx.on(apologyBtn, 'click', e => {
      e.stopPropagation();
      if (mode !== 'tamper_apology' || ctx.isFinished()) return;
      sfx.click();
      if (ctx.restart) {
        ctx.restart();
        return;
      }
      tamperRoasting = false;
      bgmPlaying = true;
      dragCtrl.reset();
      dragDist = 0;
      choicePanelEl.classList.remove('is-tamper');
      choice5Btn.style.display = '';
      startBeatSequence(INTRO_BEATS, showChoicesPanel);
    });

    // Local Tamper Guard (VN mode): bắt hack Instant Hint / Console JS bằng Author Fox bản VN
    ctx.onTamper?.(info => {
      if (mode === 'svg_finale' || ctx.isFinished()) return false;
      if (tamperRoasting) return true;
      if (info?.kind !== 'hint_cheat') return false;
      tamperRoasting = true;
      advancingLock = false;
      bgmPlaying = false;
      dragCtrl.reset();
      dragDist = 0;
      choice5Btn.style.display = 'none';
      startBeatSequence(TAMPER_FOX_BEATS, showTamperApologyPanel);
      return true;
    });

    // Bắt đầu Hồi 1!
    startBeatSequence(INTRO_BEATS, showChoicesPanel);
  }
};
