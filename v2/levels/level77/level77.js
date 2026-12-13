import { authorFoxActor } from '../../assets/actors/author-fox.js';
import { template as aiGeminyTemplate } from '../../assets/npcs/ai-geminy.js';
import { createModal } from '../../shared/ui.js';
import {
  LANE_META,
  buildArrowSvg,
  buildBoomboxSvg,
  buildHealthIconSvg,
  buildPlugSvg,
  buildPrincipalMicSvg,
  buildTeoFnfGearSvg
} from './level77Assets.js';
import { createFnfAudio } from './level77Audio.js';
import { buildLevel77Hints } from './level77Hints.js';
import { createFnfRhythmController } from './level77Rhythm.js';

const SING_CLASSES = ['m77-sing-left', 'm77-sing-down', 'm77-sing-up', 'm77-sing-right'];

export const level77 = {
  id: 'level_77',
  styles: [new URL('./level77.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 77: Thứ Sáu Đi Học Trễ (FNF)',
    en: "Level 77: Friday Morning Funkin'"
  },
  hint: {
    vi: '07:15 Thứ Sáu! Thầy Hiệu Trưởng mượn Loa Kéo của Bác Bảo Vệ thách Tèo RAP BATTLE mới chịu mở cổng trường!! 🎤🔊🤡',
    en: "07:15 Friday! The Principal borrowed the Guard's Boombox and challenged Tèo to a RAP BATTLE to open the school gate!! 🎤🔊🤡"
  },
  hints: buildLevel77Hints(),
  scene: 'school_front',
  showInventory: false,
  actors: {
    principal: {
      left: '14%',
      bottom: '13%',
      zIndex: 14,
      mood: 'strict',
      speech: {
        vi: 'Đi trễ 7h15 mà còn cãi?! Muốn vào lớp thì RAP BATTLE với tôi! Thắng bài này tôi mở cổng! 🎤📏',
        en: 'Late at 7:15 and talking back?! Beat me in a RAP BATTLE and I’ll open the gate! 🎤📏'
      }
    },
    teo: {
      left: '74%',
      bottom: '13%',
      zIndex: 14,
      mood: 'troll',
      speech: {
        vi: 'Bíp bóp báp!! Tưởng gì chứ Friday Morning Funkin’ em cân tất... ủa hay là thôi ta? 🧢🎤',
        en: "Beep boop bap!! Friday Morning Funkin' is my jam... wait, is he gonna play fair? 🧢🎤"
      }
    },
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Loa này hẹn bản full từ mấy năm trước tới giờ... gọi vốn cả đống rồi vẫn nghe demo 😐)',
        en: '... (They promised the full speaker release years ago... raised millions and we’re still on the demo 😐)'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const audio = createFnfAudio(sfx);

    let battleStarted = false;
    let unplugged = false;
    let botplayLocked = false;
    let busy = false;
    let slipTimer = null;
    let foxTimer = null;

    scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 6, 13/09/20XX', 'Fri, 09/13/20XX')
    });

    ctx.state.getHintState = () => ({
      battleStarted,
      unplugged
    });

    // Spotlight & stage disco atmosphere
    const stageFxEl = document.createElement('div');
    stageFxEl.id = 'm77-stage-fx';
    ctx.overlay(stageFxEl);

    // Attach backwards cap & mic to Tèo, mic to Principal's left hand
    const teoGearEl = document.createElement('div');
    teoGearEl.id = 'm77-teo-gear';
    teoGearEl.innerHTML = buildTeoFnfGearSvg();
    teo.el.appendChild(teoGearEl);

    const principalMicEl = document.createElement('div');
    principalMicEl.id = 'm77-principal-mic';
    principalMicEl.innerHTML = buildPrincipalMicSvg();
    principal.el.appendChild(principalMicEl);

    // Giant Boombox (Loa Kéo Bảo Vệ) in front of the Guardhouse + Plug into the booth
    const boomboxWrapEl = document.createElement('div');
    boomboxWrapEl.id = 'm77-boombox-wrap';
    boomboxWrapEl.innerHTML = `
      <div id="m77-boombox">${buildBoomboxSvg(L('LOA BẢO VỆ', 'GUARD PA'))}</div>
      <button type="button" id="m77-plug-btn" aria-label="${L('Phích cắm loa nối vô Bốt Bảo Vệ', 'Speaker plug connected to the Guardhouse')}">
        <span class="m77-plug-svg">${buildPlugSvg()}</span>
      </button>
    `;
    ctx.overlay(boomboxWrapEl);

    const boomboxEl = boomboxWrapEl.querySelector('#m77-boombox');
    const plugBtn = boomboxWrapEl.querySelector('#m77-plug-btn');
    const powerLedEl = boomboxWrapEl.querySelector('#m77-power-led');

    // Start Rap Battle CTA button (Phase 0)
    const startBtn = document.createElement('button');
    startBtn.id = 'm77-start-btn';
    startBtn.type = 'button';
    startBtn.innerHTML = L('🎤 BẮT ĐẦU RAP BATTLE!', '🎤 START RAP BATTLE!');
    ctx.overlay(startBtn);

    // Keybind / Downscroll troll button pinned right under the Hint button
    const keybindBtn = document.createElement('button');
    keybindBtn.id = 'm77-keybind-btn';
    keybindBtn.type = 'button';
    keybindBtn.title = L('Đổi Keybind hoặc bật Downscroll?', 'Change Keybinds or enable Downscroll?');
    keybindBtn.textContent = L('⚙️ Keybind', '⚙️ Keybind');
    ctx.overlay(keybindBtn);

    // FNF Battle HUD Overlay
    const fnfHudEl = document.createElement('div');
    fnfHudEl.id = 'm77-fnf-hud';
    fnfHudEl.innerHTML = `
      <div class="m77-top-bar">
        <div class="m77-song-pill" id="m77-song-pill">🎵 ${L('Bài: 7h15 Đi Trễ (Dễ)', 'Song: 7:15 Late (Easy)')}</div>
        <div class="m77-top-actions">
          <button type="button" id="m77-botplay-btn" title="${L('Bật tự động bấm kiểu Psych Engine?', 'Enable Psych Engine Botplay?')}">🤖 BOTPLAY</button>
        </div>
      </div>

      <div class="m77-lanes-row">
        <div class="m77-strum-side is-boss" id="m77-boss-side">
          <div class="m77-receptors" id="m77-boss-receptors">
            ${LANE_META.map((m, i) => `<div class="m77-receptor m77-lane-${i}">${buildArrowSvg(i, 'receptor')}</div>`).join('')}
          </div>
          <div class="m77-note-track" id="m77-boss-track"></div>
        </div>

        <div class="m77-strum-side is-player" id="m77-player-side">
          <div class="m77-receptors" id="m77-player-receptors">
            ${LANE_META.map(
              (m, i) => `
              <button type="button" class="m77-receptor m77-lane-${i}" data-lane="${i}" title="${m.keyLabel}">
                ${buildArrowSvg(i, 'receptor')}
                <span class="m77-key-hint">${['←', '↓', '↑', '→'][i]}</span>
              </button>
            `
            ).join('')}
          </div>
          <div class="m77-note-track" id="m77-player-track"></div>
          <div id="m77-detention-slip" class="m77-detention-slip">
            <div class="m77-slip-head">
              <span>📋 ${L('BẢN KIỂM ĐIỂM', 'DETENTION SLIP')}</span>
              <button type="button" id="m77-slip-close">✖</button>
            </div>
            <div class="m77-slip-body">${L('Họ tên: TÈO<br>Tội: Đi trễ 7h15 còn dám Rap Battle với Hiệu Trưởng!! 📏', 'Name: TÈO<br>Offense: Late at 7:15 & challenging the Principal!! 📏')}</div>
          </div>
        </div>
      </div>

      <div id="m77-countdown"></div>
      <div id="m77-judge-pop"></div>

      <div class="m77-bottom-hud">
        <div class="m77-health-wrap" id="m77-health-wrap" title="${L('Thanh máu FNF (đừng kéo bằng chuột nha...)', 'FNF Health Bar (do not drag with mouse...)')}">
          <div class="m77-health-bar">
            <div class="m77-health-boss"></div>
            <div class="m77-health-teo" id="m77-health-teo"></div>
          </div>
          <div class="m77-health-icons" id="m77-health-icons">
            <span class="m77-icon-boss">${buildHealthIconSvg('principal')}</span>
            <span class="m77-icon-teo">${buildHealthIconSvg('teo')}</span>
          </div>
        </div>
        <div class="m77-stats-line" id="m77-stats-line">
          ${L('Điểm: 0 | Trượt: 0 | Đánh giá: Sẵn Sàng', 'Score: 0 | Misses: 0 | Rating: Ready')}
        </div>
        <div class="m77-controls-tip">
          ${L('Phím: ⬅️ ⬇️ ⬆️ ➡️ (chỉ mũi tên truyền thống! Hoặc bấm trực tiếp lên nốt)', 'Keys: ⬅️ ⬇️ ⬆️ ➡️ (traditional arrows only! Or click arrows directly)')}
        </div>
      </div>
    `;
    ctx.overlay(fnfHudEl);

    // Author Fox cameo toast (when clicking BOTPLAY!)
    const foxCameoEl = document.createElement('div');
    foxCameoEl.id = 'm77-fox-cameo';
    foxCameoEl.innerHTML = `
      <span class="m77-fox-emoji">🦊</span>
      <span class="m77-fox-text">${L('Cáo Tác Giả: Chức năng Botplay chưa có set đâu bro! Ngày xưa làm gì có nút đó 🤡', 'Author Fox: Botplay isn’t even implemented yet, bro! Classic FNF didn’t have that 🤡')}</span>
    `;
    ctx.overlay(foxCameoEl);

    // Electric spark flash on unplug
    const sparkEl = document.createElement('div');
    sparkEl.id = 'm77-spark-flash';
    ctx.overlay(sparkEl);

    const songPillEl = fnfHudEl.querySelector('#m77-song-pill');
    const botplayBtn = fnfHudEl.querySelector('#m77-botplay-btn');
    const bossTrackEl = fnfHudEl.querySelector('#m77-boss-track');
    const playerTrackEl = fnfHudEl.querySelector('#m77-player-track');
    const bossReceptors = Array.from(fnfHudEl.querySelectorAll('#m77-boss-receptors .m77-receptor'));
    const playerReceptors = Array.from(fnfHudEl.querySelectorAll('#m77-player-receptors .m77-receptor'));
    const detentionSlipEl = fnfHudEl.querySelector('#m77-detention-slip');
    const slipCloseBtn = fnfHudEl.querySelector('#m77-slip-close');
    const countdownEl = fnfHudEl.querySelector('#m77-countdown');
    const judgePopEl = fnfHudEl.querySelector('#m77-judge-pop');
    const healthWrapEl = fnfHudEl.querySelector('#m77-health-wrap');
    const healthTeoEl = fnfHudEl.querySelector('#m77-health-teo');
    const healthIconsEl = fnfHudEl.querySelector('#m77-health-icons');
    const statsLineEl = fnfHudEl.querySelector('#m77-stats-line');

    function clearTimers() {
      if (slipTimer) {
        clearTimeout(slipTimer);
        slipTimer = null;
      }
      if (foxTimer) {
        clearTimeout(foxTimer);
        foxTimer = null;
      }
    }

    function pulseBeat(phase) {
      boomboxEl.classList.remove('is-bump');
      guard.el.classList.remove('m77-bop');
      void boomboxEl.offsetWidth;
      boomboxEl.classList.add('is-bump');
      guard.el.classList.add('m77-bop');
      if (phase === 2) {
        stageFxEl.classList.toggle('is-flash');
      }
    }

    function animateSing(who, lane, isSlap = false) {
      const target = who === 'teo' ? teo.el : principal.el;
      target.classList.remove(...SING_CLASSES);
      void target.offsetWidth;
      target.classList.add(SING_CLASSES[lane % 4]);
      setTimeout(() => target.classList.remove(...SING_CLASSES), 170);
      if (isSlap) {
        ctx.shakeStage(240);
      }
    }

    function showJudge(kind) {
      const map = {
        sick: { text: L('ĐỈNH!! (SICK!!)', 'SICK!!'), cls: 'is-sick' },
        good: { text: L('ỔN! (GOOD)', 'GOOD!'), cls: 'is-good' },
        bad: { text: L('HƠI LỆCH (BAD)', 'BAD'), cls: 'is-bad' },
        miss: { text: L('TRỄ!! (MISS)', 'LATE!! (MISS)'), cls: 'is-miss' },
        ruler: { text: L('📏 DÍNH THƯỚC!! -22%', '📏 RULER SLAP!! -22%'), cls: 'is-ruler' }
      };
      const item = map[kind] || map.good;
      judgePopEl.textContent = item.text;
      judgePopEl.className = `show ${item.cls}`;
      void judgePopEl.offsetWidth;
    }

    function formatSec(sec) {
      const s = Math.max(0, Math.floor(sec || 0));
      const m = Math.floor(s / 60);
      const r = s % 60;
      return `${m}:${String(r).padStart(2, '0')}`;
    }

    function updateStats({ health, score, misses, phase, elapsed = 0, duration = 60 }) {
      healthTeoEl.style.width = `${health}%`;
      healthIconsEl.style.left = `${100 - health}%`;

      const timeTag = `${formatSec(elapsed)} / ${formatSec(duration)}`;
      songPillEl.textContent =
        phase === 2
          ? L(`🔥 BALLISTIC THƯỚC GỖ • ${timeTag}`, `🔥 BALLISTIC RULER • ${timeTag}`)
          : L(`🎵 7h15 Đi Trễ • ${timeTag}`, `🎵 7:15 Late • ${timeTag}`);

      let rating;
      if (phase === 2 && misses >= 12 && health < 35) {
        rating = L('Học Sinh Cá Biệt (F)', 'Detention Bound (F)');
      } else if (misses === 0 && score > 0) {
        rating = L('Quá Cháy! (SFC)', 'Funkin’ God (SFC)');
      } else if (misses <= 5) {
        rating = L('Khá Ổn (A)', 'Pretty Good (A)');
      } else {
        rating = L('Đang Chới Với (C)', 'Hanging On (C)');
      }

      statsLineEl.textContent = L(
        `Điểm: ${score} | Trượt: ${misses} | Đánh giá: ${rating}`,
        `Score: ${score} | Misses: ${misses} | Rating: ${rating}`
      );
    }

    async function walkTeoIntoGate() {
      await ctx.wait(750);
      await teo.moveTo({ left: '72%', bottom: '20%', duration: 900 });
      await teo.fadeOut(420);
    }

    const rhythm = createFnfRhythmController({
      bossTrackEl,
      playerTrackEl,
      bossReceptors,
      playerReceptors,
      audio,
      onBeat: pulseBeat,
      onSing: animateSing,
      onJudge: showJudge,
      onStats: updateStats,
      onPhase2: () => {
        stageFxEl.classList.add('is-spam');
        fnfHudEl.classList.add('is-spam');
        songPillEl.textContent = L(
          '🔥 Bài: BALLISTIC THƯỚC GỖ (999 BPM!!)',
          '🔥 Song: BALLISTIC RULER (999 BPM!!)'
        );
        principal.setMood(
          'rage',
          L(
            'HỖN LÁO!! Cho em nếm mùi... CHART MOD FNF 999 NỐT/GIÂY!! 📏🔥',
            'HOW DARE YOU!! Taste my... 999-NOTES/SEC FNF SPAM MOD!! 📏🔥'
          )
        );
        teo.setMood(
          'panic',
          L(
            'ỐI DỒI ÔI!! Thầy chơi bẩn bật Mod Spam kìa!! Cứu em với!! 😱',
            'WHOA!! The Principal turned on an impossible Spam Mod!! Help!! 😱'
          )
        );
        ctx.shakeStage(480);

        slipTimer = setTimeout(() => {
          if (rhythm.getState().running && !unplugged) {
            detentionSlipEl.classList.add('show');
          }
        }, 1200);
      },
      onGameOver: ({ phase: lostPhase } = {}) => {
        if (ctx.isFinished() || unplugged) return;
        clearTimers();
        keybindModal.close();
        rhythm.stop({ shatter: true });
        sfx.lose();

        fnfHudEl.classList.remove('show', 'is-spam');
        stageFxEl.classList.remove('show', 'is-spam', 'is-flash');
        detentionSlipEl.classList.remove('show');
        foxCameoEl.classList.remove('show');
        scene.setState('gateOpen', false);

        const diedInWarmup = lostPhase === 1;
        if (diedInWarmup) {
          teo.setMood(
            'cry',
            L(
              'Ủa sao mới đoạn dạo đầu dễ òm mà em bấm hụt tự huỷ luôn rồi trời ơi... 😭🎤',
              'Wait—how did I self-destruct during the easy warmup?! 😭🎤'
            )
          );
          principal.setMood(
            'troll',
            L(
              'Chưa kịp bật Mod Spam nữa mà em tự thua rồi hả Tèo?! Thôi đứng ngoài cổng mà tập bấm mũi tên đi em 🤡📏',
              'I didn’t even turn on the Spam Mod yet and you already lost, Tèo?! Practice your arrows outside, kid 🤡📏'
            )
          );
        } else {
          teo.setMood(
            'cry',
            L(
              'Huhu 999 nốt/giây ai mà bấm kịp nổi chứ!! Đứng ngoài cổng luôn rồi 😭🎤',
              'Boohoo, how is anyone supposed to hit 999 notes/sec?! Locked outside forever 😭🎤'
            )
          );
          principal.setMood(
            'troll',
            L(
              'Thua rồi nhé Tèo! Cổng trường đóng luôn, đứng ngoài mà tập rap đi em 🤡📏',
              'You lost, Tèo! Gate stays locked—go practice your rap outside, kid 🤡📏'
            )
          );
        }

        ctx.run(async () => {
          await ctx.wait(1100);
          ctx.lose(
            diedInWarmup
              ? L('🎤 Tự Huỷ Ngay Phase 1!', '🎤 Phase 1 Self-KO!')
              : L('🎤 Thua Trận Rap Battle!', '🎤 Rap Battle Defeat!'),
            diedInWarmup
              ? L(
                  'Chưa tới khúc Thầy bật Mod Spam mà Tèo đã bấm hụt tự thua ngay đoạn dạo đầu! Thầy Hiệu Trưởng cười xỉu rồi khóa cổng luôn... Lần sau đừng spam bừa phím nữa nhé! 🤡',
                  'Tèo somehow self-destructed on the easy warmup before the Spam Mod even started! The Principal is laughing too hard to open the gate... Stop mashing random keys! 🤡'
                )
              : L(
                  'Bấm tay không lại Mod Spam 999 nốt/giây của Thầy Hiệu Trưởng đâu! Tèo bị troll cho đứng ngoài cổng khóc ròng... Thử để ý cái Loa Kéo của Bác Bảo Vệ xem sao! 🔌🤡',
                  "You can't out-tap the Principal's 999-notes/sec Spam Mod! Tèo is left crying outside the locked gate... Maybe check out the Guard's Boombox next time! 🔌🤡"
                )
          );
        });
      },
      onSongClear: ({ score, misses }) => {
        if (ctx.isFinished() || unplugged) return;
        unplugged = true;
        clearTimers();
        keybindModal.close();
        detentionSlipEl.classList.remove('show');
        foxCameoEl.classList.remove('show');
        fnfHudEl.classList.remove('show', 'is-spam');
        stageFxEl.classList.remove('show', 'is-spam', 'is-flash');

        ctx.run(async () => {
          sfx.win();
          ctx.unlockAchievement('fnf_rhythm_god');

          principal.setMood(
            'dizzy',
            L(
              'K-KHOAN ĐÃ?! Em bấm tay bằng Mũi Tên cổ đại mà qua sạch cả bài 1 phút Mod Spam thật luôn hả?! 🎤😱',
              'W-WAIT A SECOND?! You actually cleared the entire 1-minute Spam Mod using vintage Arrow Keys?! 🎤😱'
            )
          );
          await ctx.wait(1600);

          guard.setMood(
            'stare',
            L(
              'Cháu này không phải người thường đâu thầy ơi... mở cổng cho nó vào lẹ đi kẻo nó rap tiếp 😐🚪',
              'This kid isn’t human, Principal... open the gate before he drops another verse 😐🚪'
            )
          );
          await ctx.wait(1300);

          scene.setState('gateOpen', true);
          teo.setMood(
            'troll',
            L(
              'Ezzz!! Không cần rút loa Bảo Vệ luôn — trình FNF cổng trường không có đối thủ!! 🎤🔥🤡',
              'Ezzz!! Didn’t even need to unplug the speaker—undisputed school-gate FNF champ!! 🎤🔥🤡'
            )
          );
          await walkTeoIntoGate();

          ctx.win(
            L('🏆 Chiến Thần FNF Cổng Trường!', '🏆 Arrow-Key Rhythm God!'),
            L(
              `Không thèm rút loa Bảo Vệ, Tèo gánh trọn 1 phút Mod Spam Ballistic Thước Gỗ với ${score} điểm (${misses} trượt)! Thầy Hiệu Trưởng sang chấn tâm lý đành mở toang cổng mời vào lớp! 🎤🔥🤡`,
              `Without unplugging the Guard's speaker, Tèo cleared the full 1-minute Ballistic Ruler Spam Mod with ${score} pts (${misses} misses)! Too shook to argue, the Principal opened the gate! 🎤🔥🤡`
            )
          );
        });
      }
    });

    // Keybind & Downscroll Troll Modal: Author Fox & Geminy are inside "under construction"!
    const keybindModal = createModal(ctx, {
      id: 'm77-keybind-modal',
      cardClass: 'm77-kb-card',
      title: L('⚙️ Cài Đặt FNF: Keybind & Downscroll', '⚙️ FNF Settings: Keybinds & Downscroll'),
      closeLabel: L('✖ Thôi ra bấm Mũi Tên', '✖ Back to Arrow Keys'),
      closeOnBackdrop: true,
      bodyHtml: `
        <div class="m77-kb-banner">🚧 ${L('KHU VỰC ĐANG THI CÔNG (ĐỪNG NHÌN TRỘM!)', 'UNDER CONSTRUCTION (NO PEEKING!)')}</div>
        <div class="m77-kb-rows">
          <button type="button" class="m77-kb-fake-opt" data-opt="keybind">
            <span>⌨️ ${L('Phím bấm (Keybind)', 'Keybinds')}</span>
            <span class="m77-kb-badge">⬅️ ⬇️ ⬆️ ➡️ (${L('Cố định', 'Locked')})</span>
          </button>
          <button type="button" class="m77-kb-fake-opt" data-opt="downscroll">
            <span>⬇️ ${L('Chế độ Downscroll', 'Downscroll Mode')}</span>
            <span class="m77-kb-badge is-off">OFF (${L('Chưa có!', 'N/A!')})</span>
          </button>
        </div>
        <div class="m77-kb-crew">
          <div class="m77-kb-char">
            <div class="m77-kb-avatar">${authorFoxActor.svg}</div>
            <div class="m77-kb-bubble" id="m77-fox-kb-say">${L(
              '🦊 <b>Cáo Tác Giả:</b> Ủa vô đây tìm DFJK với Downscroll hả?! FNF ngày xưa làm gì có chức năng này, dùng tạm 4 phím <b>Mũi Tên ⬅️⬇️⬆️➡️</b> truyền thống đi bro!! 🤡',
              '🦊 <b>Author Fox:</b> Looking for DFJK and Downscroll?! Classic FNF never had those back in the day—stick to the traditional <b>Arrow Keys ⬅️⬇️⬆️➡️</b>, bro!! 🤡'
            )}</div>
          </div>
          <div class="m77-kb-char">
            <div class="m77-kb-avatar">${aiGeminyTemplate.svg}</div>
            <div class="m77-kb-bubble is-geminy" id="m77-geminy-kb-say">${L(
              '✨ <b>Geminy:</b> Tui vừa quét hết tài liệu FNF cổ đại rồi — ngày xưa chỉ có Mũi Tên + Upscroll thôi! Tui với Cáo đang ngồi setup dở ở đây nè, đừng hối!! 🔧✨',
              '✨ <b>Geminy:</b> I scanned the ancient FNF archives—only Arrow Keys + Upscroll existed back then! Fox and I are still setting this menu up, stop rushing us!! 🔧✨'
            )}</div>
          </div>
        </div>
      `,
      onClose: () => {
        if (battleStarted && !unplugged && !ctx.isFinished()) {
          rhythm.resume();
        }
      }
    });

    const foxKbSayEl = keybindModal.bodyEl.querySelector('#m77-fox-kb-say');
    const geminyKbSayEl = keybindModal.bodyEl.querySelector('#m77-geminy-kb-say');

    function openKeybindTrollModal() {
      if (ctx.isFinished() || unplugged || busy) return;
      sfx.click();
      if (battleStarted) {
        rhythm.pause();
      }
      keybindModal.open();
    }

    keybindModal.bodyEl.querySelectorAll('.m77-kb-fake-opt').forEach(optBtn => {
      ctx.on(optBtn, 'click', e => {
        e.stopPropagation();
        sfx.zap();
        optBtn.classList.remove('is-nope');
        void optBtn.offsetWidth;
        optBtn.classList.add('is-nope');
        if (optBtn.dataset.opt === 'downscroll') {
          geminyKbSayEl.innerHTML = L(
            '✨ <b>Geminy:</b> Đã bảo ngày xưa <b>làm gì có Downscroll</b>!! Tui đang code CSS ngược màn hình mà lú quá chưa xong nè!! 🤯🔧',
            '✨ <b>Geminy:</b> Told you <b>Downscroll didn’t exist</b> back then!! I’m still debugging inverted CSS over here!! 🤯🔧'
          );
        } else {
          foxKbSayEl.innerHTML = L(
            '🦊 <b>Cáo Tác Giả:</b> Không có DFJK hay WASD đâu!! Người chơi FNF hệ cổ đại phải bấm <b>⬅️⬇️⬆️➡️</b> bằng một tay mới đúng bài!! 🤡🔥',
            '🦊 <b>Author Fox:</b> No DFJK or WASD!! True vintage FNF players use <b>⬅️⬇️⬆️➡️</b> only!! 🤡🔥'
          );
        }
      });
    });

    async function startBattleFlow() {
      if (busy || ctx.isFinished() || unplugged || battleStarted) return;
      busy = true;
      startBtn.style.display = 'none';
      stageFxEl.classList.add('show');
      stageFxEl.classList.remove('is-spam', 'is-flash');
      fnfHudEl.classList.add('show');
      fnfHudEl.classList.remove('is-spam');
      detentionSlipEl.classList.remove('show');
      songPillEl.textContent = L('🎵 Bài: 7h15 Đi Trễ (Dễ)', '🎵 Song: 7:15 Late (Easy)');

      principal.setMood('strict', L('Lên nhạc đi Bác Bảo Vệ!! 🎤', 'Drop the beat, Security Guard!! 🎤'));
      teo.setMood('troll', L('3... 2... 1... Bíp bóp!! 🧢🎤', '3... 2... 1... Beep boop!! 🧢🎤'));
      guard.setMood(
        'blank',
        L(
          '... (Nghe đồn tuần sau có bản chính thức... mà tuần nào thì bác không biết 🔊😐)',
          '... (Heard the full update drops next week... which week, nobody knows 🔊😐)'
        )
      );

      const steps = [
        { n: 3, text: '3' },
        { n: 2, text: '2' },
        { n: 1, text: '1' },
        { n: 0, text: L('RAP!!', 'GO!!') }
      ];

      for (const s of steps) {
        if (ctx.isFinished() || unplugged) return;
        countdownEl.textContent = s.text;
        countdownEl.classList.remove('pop');
        void countdownEl.offsetWidth;
        countdownEl.classList.add('pop');
        audio.playCountdown(s.n);
        await ctx.wait(420);
      }
      countdownEl.textContent = '';
      countdownEl.classList.remove('pop');

      battleStarted = true;
      busy = false;
      plugBtn.classList.add('is-ready');
      rhythm.start();
    }

    function triggerUnplugWin() {
      if (unplugged || ctx.isFinished()) return;
      if (!battleStarted) {
        sfx.click();
        guard.setMood(
          'stare',
          L(
            'Khoan! Thầy còn chưa lên nhạc mà rút dây loa gì cháu?! Bắt đầu Rap Battle đi đã 🔌😐',
            'Hold on! The beat hasn’t even dropped yet—start the Rap Battle first, kid 🔌😐'
          )
        );
        return;
      }

      unplugged = true;
      clearTimers();
      keybindModal.close();

      // Stop rhythm & shatter falling arrows!
      rhythm.stop({ shatter: true });
      audio.playUnplugPowerDown();
      sfx.zap();

      // Visual unplug & power-off
      plugBtn.classList.remove('is-ready');
      plugBtn.classList.add('is-unplugged');
      boomboxEl.classList.add('is-dead');
      if (powerLedEl) powerLedEl.setAttribute('fill', '#475569');
      detentionSlipEl.classList.remove('show');
      foxCameoEl.classList.remove('show');
      stageFxEl.classList.remove('show', 'is-spam', 'is-flash');
      sparkEl.classList.add('flash');

      ctx.run(async () => {
        await ctx.shakeStage(380);
        sparkEl.classList.remove('flash');
        fnfHudEl.classList.remove('show');

        principal.setMood(
          'dizzy',
          L(
            'Á—alo?! Alo 1 2 3?! Ai rút điện loa giữa chừng vậy?! Mất mood rap ngang luôn!! 🎤💀',
            'H-hello?! Mic check 1 2 3?! Who unplugged the speaker?! Totally killed my flow!! 🎤💀'
          )
        );
        await ctx.wait(1500);

        guard.setMood(
          'blank',
          L(
            'Rút loa của bác rồi thầy ơi... hết nhạc rồi, thôi mở cổng cho cháu nó vào học đi 🔌😐',
            'He unplugged my speaker, Principal... no more beat, might as well open the gate 🔌😐'
          )
        );
        await ctx.wait(1300);

        scene.setState('gateOpen', true);
        sfx.win();
        teo.setMood(
          'troll',
          L(
            'Mic drop!! Cần gì bấm 999 nốt/giây, rút loa Bác Bảo Vệ là xong phim!! 🔌🎤🤡',
            'Mic drop!! Who needs 999 notes/sec when you can just unplug the Guard’s speaker?! 🔌🎤🤡'
          )
        );
        await walkTeoIntoGate();

        ctx.win(
          L('🔌 Rút Loa Thành Công! (SFC++)', '🔌 Unplugged Victory! (SFC++)'),
          L(
            'Thầy Hiệu Trưởng bật Mod Spam 999 nốt/giây nhưng không tính tới chuyện Tèo rút thẳng phích cắm Loa Kéo của Bác Bảo Vệ! Mất nhạc, mất mood, cổng trường mở toang — Tèo vào lớp nhẹ tênh! 🎤🤡',
            'The Principal unleashed a 999-notes/sec Spam Mod, never expecting Tèo to straight-up unplug the Security Guard’s Boombox! No beat, no flow, gate wide open—Tèo strolls right into class! 🎤🤡'
          )
        );
      });
    }

    // Event bindings (all auto-cleaned via ctx.on)
    ctx.on(startBtn, 'click', e => {
      e.stopPropagation();
      sfx.click();
      startBattleFlow();
    });

    ctx.on(keybindBtn, 'click', e => {
      e.stopPropagation();
      openKeybindTrollModal();
    });

    ctx.on(principal.el, 'click', e => {
      e.stopPropagation();
      if (!battleStarted && !busy) {
        sfx.click();
        startBattleFlow();
      }
    });

    ctx.on(guard.el, 'click', e => {
      e.stopPropagation();
      if (unplugged || ctx.isFinished()) return;
      sfx.click();
      if (!battleStarted) {
        guard.setMood(
          'blank',
          L(
            'Lên nhạc đã cháu, bản chơi thử cổng trường này còn ra đều hơn mấy dự án gọi vốn trăm tỷ đó... 🔊😐',
            'Start the song first kid, this gate demo ships faster than multi-million crowdfunding promises... 🔊😐'
          )
        );
      } else {
        guard.setMood(
          'blank',
          L(
            'Bác ngồi bốt chờ update suốt từ mấy năm nay còn chưa thấy... cháu lo bấm nhạc đi, đừng nhìn ổ cắm... 😐',
            'I’ve been sitting in this booth waiting years for the full game update... focus on your notes, not the outlet... 😐'
          )
        );
      }
    });

    ctx.on(plugBtn, 'click', e => {
      e.stopPropagation();
      triggerUnplugWin();
    });

    // Gag 1: Psych Engine BOTPLAY button -> Author Fox disables it!
    ctx.on(botplayBtn, 'click', e => {
      e.stopPropagation();
      if (botplayLocked) {
        sfx.click();
        return;
      }
      botplayLocked = true;
      sfx.zap();
      botplayBtn.textContent = L('🚧 CHƯA CÓ', '🚧 NOT YET');
      botplayBtn.classList.add('is-locked');
      foxCameoEl.classList.add('show');
      foxTimer = setTimeout(() => foxCameoEl.classList.remove('show'), 2800);
    });

    // Gag 2: Try clicking/dragging the FNF Health Bar -> Principal BONKs your cursor!
    ctx.on(healthWrapEl, 'pointerdown', e => {
      e.stopPropagation();
      if (!battleStarted || unplugged || ctx.isFinished()) return;
      audio.playBonk();
      healthWrapEl.classList.remove('is-bonked');
      void healthWrapEl.offsetWidth;
      healthWrapEl.classList.add('is-bonked');
      principal.setMood(
        'rage',
        L('NÀY!! Ai cho cầm chuột kéo thanh máu hả?! 📏💥', 'HEY!! Stop trying to drag the health bar!! 📏💥')
      );
      setTimeout(() => healthWrapEl.classList.remove('is-bonked'), 320);
    });

    // Dismiss Detention Slip (Phase 2 annoyance)
    ctx.on(slipCloseBtn, 'click', e => {
      e.stopPropagation();
      sfx.click();
      detentionSlipEl.classList.remove('show');
      slipTimer = setTimeout(() => {
        if (rhythm.getState().running && !unplugged) {
          detentionSlipEl.classList.add('show');
        }
      }, 2600);
    });

    // Keyboard & mouse/touch input for 4 FNF lanes
    ctx.on(window, 'keydown', e => {
      if (ctx.isFinished() || unplugged || keybindModal.isOpen()) return;
      rhythm.handleKeyDown(e);
    });

    ctx.on(window, 'keyup', e => {
      rhythm.handleKeyUp(e);
    });

    playerReceptors.forEach(btn => {
      const lane = Number(btn.dataset.lane);
      ctx.on(btn, 'pointerdown', e => {
        e.stopPropagation();
        e.preventDefault();
        if (ctx.isFinished() || unplugged || keybindModal.isOpen()) return;
        if (!Number.isNaN(lane)) {
          rhythm.pressLane(lane);
        }
      });
      ['pointerup', 'pointercancel', 'pointerleave'].forEach(evt => {
        ctx.on(btn, evt, () => {
          if (!Number.isNaN(lane)) {
            rhythm.releaseLane(lane);
          }
        });
      });
    });

    ctx.onCleanup(() => {
      clearTimers();
      rhythm.stop();
      teoGearEl.remove();
      principalMicEl.remove();
      teo.el.classList.remove(...SING_CLASSES);
      principal.el.classList.remove(...SING_CLASSES);
      guard.el.classList.remove('m77-bop');
    });
  }
};
