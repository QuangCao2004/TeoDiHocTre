import { makeDraggable } from '../../shared/drag.js';
import { createBsodOverlay } from '../../shared/ui.js';

// Cờ debug tạm: đặt 'linux' | 'windows' | 'macos' | 'mobile' để test nhánh khác; để null khi phát hành
const DEBUG_OS_OVERRIDE = null;

export function detectDeviceOS() {
  if (DEBUG_OS_OVERRIDE) return DEBUG_OS_OVERRIDE;
  if (typeof navigator === 'undefined') return 'linux';
  const ua = navigator.userAgent || '';
  const platform = navigator.userAgentData?.platform || navigator.platform || '';
  const mobileHint = navigator.userAgentData?.mobile === true;
  const coarseSmall =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(pointer: coarse)')?.matches &&
    window.innerWidth <= 920;

  if (mobileHint || /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua) || coarseSmall) {
    return 'mobile';
  }
  if (/Mac|Darwin/i.test(`${platform} ${ua}`)) return 'macos';
  if (/Linux|X11|Ubuntu|Debian|Fedora|Arch/i.test(`${platform} ${ua}`)) return 'linux';
  if (/Win/i.test(`${platform} ${ua}`)) return 'windows';
  return 'windows';
}

export const level56 = {
  id: 'level_56',
  styles: [new URL('./level56.css', import.meta.url).href],
  category: 'meta',
  title: {
    vi: 'Màn 56: Hệ Điều Hành Nhân Phẩm',
    en: 'Level 56: OS Discrimination Gate'
  },
  hint: {
    vi: 'Màn này soi thẳng hệ điều hành bạn đang dùng (Linux / Windows / macOS / Mobile) để mở cổng! 🤡💻',
    en: 'This level inspects your real OS (Linux / Windows / macOS / Mobile) to unlock the gate! 🤡💻'
  },
  hints: [
    {
      vi: 'Cả 3 hệ điều hành PC đều cần phối hợp ngoài khung (và đừng bấm vào nút bẫy):\n• 🐧 Linux: Hỏi Bác Bảo Vệ lấy mật khẩu sudo.\n• 🪟 Windows: Active Hours chặn Restart ban ngày — thử chỉnh đồng hồ góc phải!\n• 🍎 macOS: Tìm ảnh dìm trong Thùng Rác & làm Thầy mở AirDrop trên iPad!\n• 📱 Mobile: Game không hỗ trợ mobile — nhưng ráng lì chạm nút né thử xem! 🤡',
      en: 'Each PC OS requires external clues (avoid the trap buttons):\n• 🐧 Linux: Ask the Guard for the sudo password.\n• 🪟 Windows: Active Hours block daytime Restarts—adjust the corner clock!\n• 🍎 macOS: Grab the meme from Trash & get The Principal to enable AirDrop!\n• 📱 Mobile: Mobile is unsupported—but try stubbornly chasing the dodging button! 🤡'
    },
    {
      vi: 'Cách qua:\n• 🐧 Linux: Mở sudo ./bypass-gate.sh → bấm Bác Bảo Vệ lấy "archbtw" → gõ "archbtw".\n• 🪟 Windows: Bấm Đồng hồ ⏰ 07:30 góc phải để tua sang 23:59 (hết Active Hours) → bấm Ép Windows Update.\n• 🍎 macOS: Lục Thùng Rác lấy Anh_Dim_Thay.png → bấm Thầy để thầy bật AirDrop "Mọi người" → bấm AirDrop.\n• 📱 Mobile: Ráng chạm nút đỏ né ngón tay đủ 4 lần là được cho qua (kèm ăn cà khịa)! 🤡',
      en: 'Exact steps:\n• 🐧 Linux: Run sudo ./bypass-gate.sh → ask Guard for "archbtw" → type "archbtw".\n• 🪟 Windows: Click the ⏰ 07:30 clock badge to jump to 23:59 (outside Active Hours) → Force Windows Update.\n• 🍎 macOS: Search Trash Can for meme → click Principal so he turns AirDrop "Everyone" on → send AirDrop.\n• 📱 Mobile: Stubbornly tap the dodging red button 4 times to pass (with bonus roasting)! 🤡'
    },
    {
      text: {
        vi: 'Bấm "Chỉ chỗ" để hệ thống đánh dấu đúng bước tiếp theo trên hệ điều hành bạn đang dùng!',
        en: 'Click Spotlight to highlight the next step for your currently detected OS!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.os === 'linux') {
          if (!s.pwOpen) {
            return [{ el: '#m56-linux-sudo', label: ctx.L('1️⃣ Bấm chạy sudo hack cổng!', '1️⃣ Run sudo gate bypass!') }];
          }
          if (!s.askedGuard) {
            return [{ el: s.guardEl, label: ctx.L('2️⃣ Hỏi Bác Bảo Vệ mật khẩu root!', '2️⃣ Ask Guard for root password!') }];
          }
          return [{ el: '#m56-pw-submit', label: ctx.L('3️⃣ Gõ "archbtw" rồi Xác nhận!', '3️⃣ Type "archbtw" and submit!') }];
        }
        if (s.os === 'windows') {
          if (!s.pastActiveHours) {
            return [{ el: ctx.badgeEl, label: ctx.L('1️⃣ Chỉnh đồng hồ qua đêm (hết Active Hours)!', '1️⃣ Shift clock past Active Hours!') }];
          }
          return [{ el: '#m56-win-upd-btn', label: ctx.L('2️⃣ Ép Windows Update ngay!', '2️⃣ Force Windows Update now!') }];
        }
        if (s.os === 'macos') {
          if (!s.hasMemePhoto) {
            return [{ el: '#trash-can', label: ctx.L('1️⃣ Lục Thùng Rác tìm ảnh dìm!', '1️⃣ Search Trash for meme!') }];
          }
          if (!s.airdropOpen) {
            return [{ el: s.principalEl, label: ctx.L('2️⃣ Chọc Thầy mở AirDrop trên iPad!', '2️⃣ Bait Principal to enable AirDrop!') }];
          }
          return [{ el: '#m56-mac-airdrop-btn', label: ctx.L('3️⃣ AirDrop thẳng vào iPad của Thầy!', '3️⃣ AirDrop Principal\'s iPad!') }];
        }
        return [{ el: '#m56-mobile-dodge-btn', label: ctx.L('📱 Ráng chạm nút đỏ đủ 4 lần để qua (và ăn cà khịa)!', '📱 Tap the dodging button 4 times to pass (and get roasted)!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: false,
  actors: {
    guard: { mood: 'blank' },
    teo: { left: '20%', bottom: '13%', zIndex: 10, mood: 'confused' },
    principal: { left: '67%', bottom: '13%', zIndex: 11, mood: 'strict' }
  },

  setup(ctx) {
    const { hud, sfx, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const os = detectDeviceOS();
    let busy = false;
    let askedGuard = false;
    let pwOpen = false;
    let pastActiveHours = false;
    let hasMemePhoto = false;
    let airdropOpen = false;
    let dodgeCount = 0;

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:30 (TRỄ!)', '⏰ 07:30 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 7, 25/04/20XX', 'Sat, 25/04/20XX')
    });
    ctx.state.getHintState = () => ({
      os,
      askedGuard,
      pwOpen,
      pastActiveHours,
      hasMemePhoto,
      airdropOpen,
      guardEl: guard.el,
      principalEl: principal.el
    });

    const panelEl = document.createElement('div');
    panelEl.id = 'm56-os-panel';
    panelEl.className = `os-${os}`;
    ctx.overlay(panelEl);
    makeDraggable(ctx, panelEl, {
      canDrag: e => !busy && (e.type !== 'pointerdown' || Boolean(e.target.closest('.m56-panel-head')))
    });

    const nightTintEl = document.createElement('div');
    nightTintEl.id = 'm56-night-tint';
    ctx.overlay(nightTintEl);

    const winUpdateEl = document.createElement('div');
    winUpdateEl.id = 'm56-win-update';
    winUpdateEl.innerHTML = `
      <div class="m56-win-spinner"></div>
      <div style="font-size:1.25rem;font-weight:900;">${L('Đang cấu hình Windows Update... 99%', 'Working on updates... 99% complete')}</div>
      <div style="font-size:0.88rem;opacity:0.9;">${L('Đừng tắt nguồn Cổng Trường 220V & Thầy Hiệu Trưởng', "Don't turn off the 220V Gate or The Principal")}</div>
    `;
    ctx.overlay(winUpdateEl);

    const beachballEl = document.createElement('div');
    beachballEl.className = 'm56-beachball';
    beachballEl.innerHTML = `
      <div class="m56-beachball-disc"></div>
      <div style="font-size:1.1rem;font-weight:900;">${L('GateManager.app không phản hồi...', 'GateManager.app is not responding...')}</div>
      <div style="font-size:0.84rem;opacity:0.9;">${L('Bánh xe cầu vồng đang quay tới trưa luôn 🎡🤡', 'Spinning Beachball of Death until noon 🎡🤡')}</div>
    `;
    ctx.overlay(beachballEl);

    const bsod = createBsodOverlay(ctx, {
      title: 'FATAL ERROR: CRITICAL_SYSTEM32_DELETED',
      codeHtml: `
        Error Code: ERR_SYSTEM32_NOT_FOUND<br>
        Module: SchoolGate_Win11_Kernel.sys<br>
        ${L(
        'Reason: Teo da xoa thu muc C:\\Windows\\System32 khien Cong Truong 220V sap nguon vinh vien.',
        'Reason: Teo deleted C:\\Windows\\System32 and crashed the 220V School Gate permanently.'
      )}
      `
    });

    const kernelPanicEl = document.createElement('div');
    kernelPanicEl.id = 'm56-kernel-panic';
    kernelPanicEl.innerHTML = `
      <div class="m56-kp-card">
        <div class="m56-kp-title">🐧 KERNEL PANIC — /school DELETED</div>
        <div>[  0.000000] VFS: Unable to mount /school/gate-220v</div>
        <div>[  0.000001] Culprit: teo (uid=0 via sudo rm -rf)</div>
        <div>[  0.000002] ---[ end Kernel panic - not syncing ]---</div>
      </div>
    `;
    ctx.overlay(kernelPanicEl);

    const dodgeBtn = document.createElement('button');
    dodgeBtn.id = 'm56-mobile-dodge-btn';
    dodgeBtn.type = 'button';
    dodgeBtn.textContent = L('🔓 MỞ CỔNG CHO MOBILE', '🔓 UNLOCK FOR MOBILE');
    ctx.overlay(dodgeBtn);

    const winLevel56 = winDesc => {
      ctx.win(L('🎉 QUA MÀN 56!', '🎉 LEVEL 56 CLEARED!'), winDesc);
    };

    // Teo đi vào cổng rồi biến mất; bubble của Teo nâng cao hơn bubble Thầy để không đè nhau
    const enterGateAndVanish = async (stackBubble = false) => {
      if (stackBubble) teo.el.classList.add('m56-teo-bubble-high');
      await teo.moveTo({ left: '72%', bottom: '20%', duration: 950 });
      await ctx.wait(450);
      await teo.fadeOut(350);
      teo.setVisible(false);
    };

    const walkThroughGate = winDesc => {
      busy = true;
      ctx.finish();
      ctx.scene.setState('gateOpen', true);
      sfx.pickup();
      ctx.run(async () => {
        await ctx.wait(550);
        await enterGateAndVanish(true);
        winLevel56(winDesc);
      });
    };

    const failImmediate = (delayMs, loseTitle, loseDesc) => {
      busy = true;
      ctx.finish();
      ctx.run(async () => {
        await ctx.wait(delayMs);
        ctx.lose(loseTitle, loseDesc);
      });
    };

    const wireCommonHotspots = ({
      gateHint,
      rulesLine,
      teoClickLine,
      principalClickLine,
      onPrincipal,
      onTrash,
      guardLines
    }) => {
      const onGate = () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        teo.setMood('confused', gateHint);
      };
      ctx.scene.hotspot('#gate-doors').onClick(onGate);
      ctx.scene.hotspot('#gate-lock').onClick(onGate);
      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        teo.say(rulesLine);
      });
      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (busy || ctx.isFinished()) return;
        if (onTrash) {
          onTrash();
          return;
        }
        sfx.click();
        teo.say(L('Thùng rác chỉ toàn giấy nháp, chẳng có đồ hack cổng đâu! 🗑️', 'Just scrap paper in the trash, nothing useful for the gate! 🗑️'));
      });
      teo.onClick(() => {
        if (busy || ctx.isFinished()) return;
        teo.say(teoClickLine);
      });
      principal.onClick(() => {
        if (busy || ctx.isFinished()) return;
        if (onPrincipal) {
          onPrincipal();
          return;
        }
        principal.say(principalClickLine);
      });
      if (guardLines?.length) {
        let guardIdx = 0;
        guard.onClick(() => {
          if (busy || ctx.isFinished()) return;
          guard.say(guardLines[guardIdx]);
          guardIdx = (guardIdx + 1) % guardLines.length;
        });
      }
    };

    // =========================================================================
    // 1. LINUX: Root Terminal (sudo) + Bác Bảo Vệ btw I use Arch
    // =========================================================================
    function setupLinux() {
      teo.setMood(
        'troll',
        L(
          'Phát hiện người chơi hệ LINUX!! Mở Terminal hack quyền root cổng trường luôn cho ngầu 🐧💻',
          'LINUX user detected!! Let\'s pop open a Terminal and sudo our way past this gate 🐧💻'
        ),
        { autoHide: false }
      );
      principal.setMood(
        'strict',
        L(
          'Cổng trường chạy quyền root, học sinh không có mật khẩu sudo thì miễn bàn nha Tèo!! 🐧📏',
          'This gate runs on root! Without the sudo password, step away from the keyboard!! 🐧📏'
        ),
        { autoHide: false }
      );
      guard.setMood(
        'blank',
        L(
          '... (Tui cũng cài Arch trong chốt bảo vệ nè... quên mật khẩu root thì hỏi tui thử xem 🗿🐧)',
          '... (I run Arch inside this booth too... ask me if you forgot the root password 🗿🐧)'
        )
      );

      panelEl.innerHTML = `
        <div class="m56-panel-head">
          <span>🐧 teo@thcs-troll: ~/gate-220v</span>
          <span>bash</span>
        </div>
        <div class="m56-panel-body">
          <div class="m56-terminal-log" id="m56-term-log">$ ./status --gate
[LOCKED] 220V Principal Guard active (uid=0).</div>
          <div class="m56-pw-row" id="m56-pw-row">
            <input type="text" id="m56-pw-input" class="m56-pw-input" placeholder="[sudo] password..." autocomplete="off" />
            <button type="button" class="m56-action-btn primary" id="m56-pw-submit" style="width:auto;padding:5px 10px;">Enter</button>
          </div>
          <div class="m56-btn-grid">
            <button type="button" class="m56-action-btn" id="m56-linux-please">$ ./open-gate --please</button>
            <button type="button" class="m56-action-btn" id="m56-linux-sudo">$ sudo ./bypass-gate.sh</button>
            <button type="button" class="m56-action-btn" id="m56-linux-rm">$ sudo rm -rf /school --no-preserve-root</button>
          </div>
        </div>
      `;

      const termLog = panelEl.querySelector('#m56-term-log');
      const pwRow = panelEl.querySelector('#m56-pw-row');
      const pwInput = panelEl.querySelector('#m56-pw-input');
      const pwSubmit = panelEl.querySelector('#m56-pw-submit');
      const appendLog = line => {
        termLog.textContent += `\n${line}`;
        termLog.scrollTop = termLog.scrollHeight;
      };

      guard.onClick(() => {
        if (busy || ctx.isFinished()) return;
        askedGuard = true;
        sfx.blip();
        guard.setMood('stare', L('Btw I use Arch... mật khẩu root trường dán sau bốt là "archbtw" đó cháu 🗿🐧', 'Btw I use Arch... the school root password taped here is "archbtw" 🗿🐧'));
        appendLog('# Guard hint: password = "archbtw"');
      });

      ctx.on(panelEl.querySelector('#m56-linux-please'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        sfx.click();
        appendLog('$ ./open-gate --please\n[ERR] Permission denied (uid=1000 teo).');
        teo.setMood('confused', L('Xin tử tế không mở đâu — phải xài sudo mới được!! 🐧', 'Asking nicely got Permission Denied—we need sudo!! 🐧'));
        principal.setMood('troll', L('Không có quyền root mà đòi vào trường hả em? Về học lại Linux đi 🤡🐧', 'No root privileges, no school entry! Come back with sudo 🤡🐧'));
      });

      ctx.on(panelEl.querySelector('#m56-linux-sudo'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        sfx.click();
        pwOpen = true;
        pwRow.classList.add('show');
        appendLog('$ sudo ./bypass-gate.sh\n[sudo] password for teo:');
        if (!askedGuard) {
          teo.setMood('confused', L('Ủa đòi mật khẩu sudo rồi! Hỏi thử Bác Bảo Vệ (hệ Arch) coi biết không?! 🐧', 'Prompting for sudo password! Maybe the Arch-user Guard knows it?! 🐧'));
        }
        pwInput.focus();
      });

      const submitSudoPw = () => {
        if (busy || ctx.isFinished()) return;
        const val = pwInput.value.trim().toLowerCase();
        if (val !== 'archbtw') {
          sfx.clock();
          appendLog('Sorry, try again. (Hỏi Bác Bảo Vệ!)');
          teo.setMood('panic', L('Sai mật khẩu root rồi! Bấm hỏi Bác Bảo Vệ (cài Arch) thử coi! 🐧', 'Wrong root password! Ask the Arch-user Guard! 🐧'));
          guard.setMood('stare', L('Hỏi tui đi chứ gõ bậy là sai hoài đó cháu... 🗿🐧', 'Ask me instead of guessing randomly, kiddo... 🗿🐧'));
          return;
        }
        appendLog('[ROOT GRANTED] chmod 777 /gate/220v -> OPEN!\n[OK] Welcome, root Tèo.');
        guard.setMood('stare', L('... (Ảo thật, nó dùng sudo mở thẳng cổng bằng Arch Terminal luôn... 🗿🐧)', '... (No way, he actually sudo-unlocked the school gate... 🗿🐧)'));
        principal.setMood('dizzy', L('Ủa khoan?! Ai lộ mật khẩu root trường cho nó vậy?! 🤯🐧', 'Hold on?! Who leaked the school root password to him?! 🤯🐧'));
        teo.setMood('troll', L('I use Linux btw!! Quyền root vào thẳng lớp không cần xin phép 🐧💻🤡', 'I use Linux btw!! Root access straight into class 🐧💻🤡'));
        walkThroughGate(
          L(
            'Hỏi Bác Bảo Vệ lấy mật khẩu "archbtw" rồi chạy sudo bẻ khóa thẳng cổng 220V vào trường 🐧💻🤡',
            'Got "archbtw" from the Guard and used sudo to unlock the 220V gate straight into class 🐧💻🤡'
          )
        );
      };

      ctx.on(pwSubmit, 'click', e => {
        e.stopPropagation();
        submitSudoPw();
      });
      ctx.on(pwInput, 'keydown', e => {
        if (e.key === 'Enter') {
          e.preventDefault();
          submitSudoPw();
        }
      });

      ctx.on(panelEl.querySelector('#m56-linux-rm'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        busy = true;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage(260);

        const hideEl = el => {
          if (!el) return;
          el.style.transition = 'opacity 0.2s ease, transform 0.22s ease';
          el.style.transformOrigin = 'center bottom';
          el.style.opacity = '0';
          el.style.transform = 'scale(0.88)';
        };
        const q = sel => ctx.backdropEl.querySelector(sel);

        const bushes = q('#foreground-bushes');
        const gate = q('#gate-doors');
        const gatePillars = gate?.nextElementSibling;
        const schoolSign = gatePillars?.nextElementSibling;
        const treesGroup = q('#left-tree')?.parentElement;

        appendLog('$ sudo rm -rf /school --no-preserve-root');
        appendLog("rm: removing '/school/rules-board'...");
        [q('#rules-board'), q('#street-props'), bushes, bushes?.nextElementSibling].forEach(hideEl);
        principal.setMood('rage', L('Á À TÈO!! DÁM GÕ rm -rf XÓA TRƯỜNG HẢ?! 🐧💥', 'TÈO!! DID YOU JUST rm -rf THE SCHOOL?! 🐧💥'));

        ctx.run(async () => {
          await ctx.wait(320);
          sfx.zap();
          appendLog("rm: removing '/school/gate-220v'...");
          [gate, gatePillars, schoolSign, q('#guardhouse')].forEach(hideEl);
          guard.setState('outsideMode', true);
          guard.setMood('stare', L('... (Ê khoan, bốt bảo vệ của tui cũng bay màu luôn hả?! 🗿💨)', '... (Wait, my guard booth got deleted too?! 🗿💨)'));

          await ctx.wait(340);
          sfx.zap();
          ctx.shakeStage(240);
          appendLog("rm: removing '/school/building'...\n[PANIC] Kernel panic: /school deleted!");
          // Xóa luôn dãy tường từ #left-wall tới #gate-doors + tòa trường + hàng cây
          let cur = q('#left-wall');
          while (cur && cur !== gate) {
            hideEl(cur);
            cur = cur.nextElementSibling;
          }
          [treesGroup, q('#school-building')].forEach(hideEl);
          teo.setMood('cry', L('Ối em quên cờ --dry-run thầy ơiiii!! 😭🐧', 'Oops I forgot --dry-run, Principal!! 😭🐧'));

          await ctx.wait(550);
          kernelPanicEl.classList.add('show');
          ctx.lose(
            L('🐧 KERNEL PANIC: TRƯỜNG BỊ XÓA!', '🐧 KERNEL PANIC: SCHOOL DELETED!'),
            L('Chạy "sudo rm -rf /school" làm bay màu sạch ngôi trường lẫn tiết học sáng nay 🤡🐧', 'Ran "sudo rm -rf /school" and wiped the entire school off the map 🤡🐧')
          );
        });
      });

      wireCommonHotspots({
        gateHint: L('Cổng khóa quyền root rồi! Mở bằng bảng Terminal phía trên bên trái nhé 🐧', 'Gate is root-locked! Use the Linux Terminal panel on the left 🐧'),
        rulesLine: L('Nội quy Linux: "Cấm học sinh chạy rm -rf /school, mọi vấn đề về sudo liên hệ Bốt Bảo Vệ." 📜🐧', 'Linux Rules: "No running rm -rf /school. For sudo issues, ask the Guard Booth." 📜🐧'),
        teoClickLine: L('Bấm chạy "sudo ./bypass-gate.sh" bên trái, nếu thiếu mật khẩu thì hỏi Bác Bảo Vệ thử coi! 🐧', 'Run "sudo ./bypass-gate.sh" on the left—if it asks for a password, ask the Guard! 🐧'),
        principalClickLine: L('Không có mật khẩu sudo thì đừng hòng qua cổng trường nha Tèo!! 🐧📏', 'No sudo password, no stepping through this gate, Tèo!! 🐧📏')
      });
    }

    // =========================================================================
    // 2. WINDOWS: Active Hours Clock Hack + BSOD System32 vs Update Freeze 99%
    // =========================================================================
    function setupWindows() {
      teo.setMood(
        'troll',
        L(
          'Phát hiện người chơi hệ WINDOWS!! Chắc cổng chạy Win 11 — cơ mà ban ngày dính Active Hours thì ép Update kiểu gì ta 🪟🤔',
          'WINDOWS user detected!! Gate runs Win 11—though daytime Active Hours might block updates 🪟🤔'
        ),
        { autoHide: false }
      );
      principal.setMood(
        'strict',
        L(
          'Cổng trường bật Windows Defender lẫn khóa Active Hours ban ngày rồi — đừng hòng Restart nha em!! 🪟📏',
          'Gate has Windows Defender AND daytime Active Hours enabled—no Restarting on my watch!! 🪟📏'
        ),
        { autoHide: false }
      );
      guard.setMood(
        'sleep',
        L(
          '... (Active Hours khóa tới 22:00 đêm lận... mà hồi Màn 1 cái đồng hồ góc phải bấm chỉnh được thì phải 🗿🕛)',
          '... (Active Hours block restarts till 22:00... pretty sure you could click that corner clock back in Level 1 🗿🕛)'
        )
      );

      panelEl.innerHTML = `
        <div class="m56-panel-head">
          <span>🪟 Windows Gate Control v11.0</span>
          <span>_ □ ✕</span>
        </div>
        <div class="m56-panel-body">
          <div class="m56-desc-box" id="m56-win-log">
            ${L('🛡️ Windows Defender: Đang bảo vệ cổng 220V.<br>🕒 Active Hours: 06:00 – 22:00 (Chặn Restart ban ngày).', '🛡️ Windows Defender: Gate 220V protected.<br>🕒 Active Hours: 06:00 – 22:00 (Daytime Restart blocked).')}
          </div>
          <div class="m56-btn-grid">
            <button type="button" class="m56-action-btn" id="m56-win-def-btn">🛡️ ${L('Quét virus học sinh "Teo.exe"', 'Scan "Teo.exe" Threat')}</button>
            <button type="button" class="m56-action-btn" id="m56-win-upd-btn">🔄 ${L('Ép Windows Update & Restart Cổng!', 'Force Windows Update & Restart Gate!')}</button>
            <button type="button" class="m56-action-btn" id="m56-win-sys32-btn">🗑️ ${L('Xóa thư mục C:\\Windows\\System32', 'Delete C:\\Windows\\System32')}</button>
          </div>
        </div>
      `;

      const winLogEl = panelEl.querySelector('#m56-win-log');

      hud.onBadgeClick(() => {
        if (busy || ctx.isFinished()) return;
        if (pastActiveHours) {
          sfx.click();
          teo.say(L('Đồng hồ qua 23:59 hết Active Hours rồi! Giờ bấm Ép Windows Update & Restart đi! 🪟', 'Clock is already 23:59 outside Active Hours! Hit Force Windows Update now! 🪟'));
          return;
        }
        pastActiveHours = true;
        sfx.clock();
        ctx.scene.setState('nightMode', true);
        const sunEl = ctx.backdropEl.querySelector('#sky-sun');
        const cloudEl = ctx.backdropEl.querySelector('#sky-cloud-1');
        if (sunEl) sunEl.style.opacity = '0';
        if (cloudEl) cloudEl.style.opacity = '0.3';
        nightTintEl.classList.add('show');
        hud.setBadge(L('🌙 23:59 (ĐÊM!)', '🌙 23:59 (NIGHT!)'), {
          variant: 'night',
          date: L('Thứ 7, 25/04/20XX', 'Sat, 25/04/20XX')
        });
        winLogEl.innerHTML = L(
          '🕒 Giờ hệ thống: 23:59 (Ngoài Active Hours)<br>🔄 Sẵn sàng Restart cài Windows Update (99%)!',
          '🕒 System Clock: 23:59 (Outside Active Hours)<br>🔄 Ready to Restart for Windows Update (99%)!'
        );
        guard.setMood('stare', L('... (Ủa mới 7 rưỡi sáng mà đồng hồ nhảy cái rụp tới nửa đêm luôn rồi hả... 🗿🕛)', '... (Wait how did 7:30 AM jump straight to midnight... 🗿🕛)'));
        teo.setMood('troll', L('23:59 đêm hết Active Hours rồi!! Giờ ép Windows Update cho Thầy đứng hình luôn!! 🪟🤡', '23:59—Active Hours are over!! Time to force Windows Update and freeze The Principal!! 🪟🤡'));
      });

      ctx.on(panelEl.querySelector('#m56-win-def-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        busy = true;
        ctx.finish();
        sfx.zap();
        ctx.shakeStage(240);
        winLogEl.innerHTML = L(
          '⚠️ Phát hiện Trojan nguy hiểm: <b>Teo_DiHocTre.exe</b>!<br>🗑️ Đang tự động xóa khỏi Cổng Trường...',
          '⚠️ Severe threat detected: <b>Teo_LateForSchool.exe</b>!<br>🗑️ Permanently deleting from School Gate...'
        );
        teo.setMood('panic', L('Á KHOAN!! Sao Windows Defender nhận nhầm em là virus rồi XÓA THẬT LUÔN VẬY?! 😱🛡️🗑️', 'WAIT STOP!! Windows Defender flagged ME as a Trojan and is actually DELETING ME?! 😱🛡️🗑️'));
        principal.setMood('troll', L('Hoan hô Windows Defender!! Quét bay luôn "virus" đi học trễ rồi 🤡🛡️', 'Bravo Windows Defender!! Permanently deleted the tardy "malware" 🤡🛡️'));
        guard.setMood('stare', L('... (Nó cách ly rồi xóa thẳng thằng Tèo vào Recycle Bin luôn... 🗿🗑️)', '... (It actually quarantined and deleted Tèo straight into the Recycle Bin... 🗿🗑️)'));

        ctx.run(async () => {
          await ctx.wait(700);
          sfx.clock();
          teo.el.style.transition = 'transform 0.65s ease-in, opacity 0.55s ease-in';
          void teo.el.offsetWidth;
          teo.el.style.transform = 'scale(0.05) rotate(360deg)';
          teo.el.style.opacity = '0';
          await ctx.wait(700);
          teo.setVisible(false);
          ctx.lose(
            L('🛡️ WINDOWS DEFENDER ĐÃ XÓA TÈO!', '🛡️ WINDOWS DEFENDER DELETED TÈO!'),
            L(
              'Windows Defender nhận nhầm "Teo_DiHocTre.exe" là virus và xóa bay Tèo vào sọt rác luôn 🤡🛡️',
              'Windows Defender flagged "Teo_LateForSchool.exe" as malware and deleted Tèo 🤡🛡️'
            )
          );
        });
      });

      ctx.on(panelEl.querySelector('#m56-win-sys32-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        busy = true;
        ctx.finish();
        sfx.zap();
        teo.setMood('panic', L('Á ĐANG XÓA SYSTEM32 — TOANG MÀN HÌNH XANH RỒI!! 😱🪟', 'AAAH DELETING SYSTEM32 — INCOMING BSOD!! 😱🪟'));
        principal.setMood('rage', L('ĐỪNG XÓA SYSTEM32 CỦA CỔNG TRƯỜNG TÈO ƠIIII!! ⚡🪟', 'DO NOT DELETE THE GATE SYSTEM32 FOLDER, TÈO!! ⚡🪟'));
        ctx.run(async () => {
          await ctx.shakeStage(440);
          await ctx.wait(550);
          sfx.zap();
          bsod.show();
          ctx.lose(
            L('🪟 GAME CRASHED (BSOD SYSTEM32)!', '🪟 GAME CRASHED (BSOD SYSTEM32)!'),
            L('Xóa System32 làm nguyên cổng trường dính Màn Hình Xanh vĩnh viễn 🤡🪟', 'Deleted System32 and crashed the school gate into a Blue Screen of Death 🤡🪟')
          );
        });
      });

      ctx.on(panelEl.querySelector('#m56-win-upd-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        if (!pastActiveHours) {
          sfx.clock();
          winLogEl.innerHTML = L(
            '⛔ Bị chặn bởi Active Hours (06:00–22:00)!<br>Không thể Restart vào giờ hành chính (07:30).',
            '⛔ Blocked by Active Hours (06:00–22:00)!<br>Cannot Restart at 07:30 AM.'
          );
          teo.setMood('confused', L('Bị Active Hours ban ngày chặn Restart mất tiêu!! Giá mà chỉnh đồng hồ góc phải qua 22:00 đêm được nhỉ... 🕒🤔', 'Active Hours blocked the daytime Restart!! Wish we could shift that corner clock past 22:00... 🕒🤔'));
          principal.setMood('troll', L('Cổng trường cài Active Hours 06:00–22:00 rồi em, 07:30 sáng không tự Restart đâu!! 🪟🤡', 'Active Hours 06:00–22:00 are locked in—zero daytime Restarts, kiddo!! 🪟🤡'));
          return;
        }
        busy = true;
        ctx.finish();
        sfx.clock();
        winUpdateEl.classList.add('show');

        ctx.run(async () => {
          await ctx.wait(1300);
          winUpdateEl.classList.remove('show');
          ctx.scene.setState('gateOpen', true);

          // Thầy Hiệu Trưởng bị đơ cứng đứng xoay vòng Windows Update 99%!
          const frozenTag = document.createElement('div');
          frozenTag.className = 'm56-frozen-tag';
          frozenTag.textContent = L('🔄 Đang Update 99%...', '🔄 Updating 99%...');
          principal.el.appendChild(frozenTag);
          principal.setMood('dizzy', L('Đang... cài... Windows... Update... 99%... đừng tắt thầy... 🪟🔄', 'Working... on... updates... 99%... do not turn off... 🪟🔄'));
          guard.setMood('stare', L('... (Ép Windows Update làm Thầy với Cổng đơ cứng tại 99% luôn... quá ác 🗿🪟)', '... (Forced Windows Update froze both the Principal and the Gate at 99%... savage 🗿🪟)'));
          teo.setMood('troll', L('Đỉnh cao Windows: ép Restart làm cả Thầy lẫn Cổng đứng hình 99% luôn!! Chúc thầy Update vui vẻ 🪟🔄🤡', 'Peak Windows play: forced a Restart so both Principal and Gate froze at 99%!! Have fun updating 🪟🔄🤡'));

          await ctx.wait(700);
          await enterGateAndVanish(true);
          winLevel56(
            L(
              'Chỉnh đồng hồ qua 23:59 vượt Active Hours rồi ép Windows Update khiến Thầy và Cổng đơ cứng tại 99% 🪟🔄🤡',
              'Shifted the clock to 23:59 past Active Hours, then forced Windows Update to freeze Principal & Gate at 99% 🪟🔄🤡'
            )
          );
        });
      });

      wireCommonHotspots({
        gateHint: L('Cổng bị Windows Defender khóa rồi! Bấm bảng điều khiển Windows bên trái thử coi 🪟', 'Locked by Windows Defender! Check the Windows Control panel on the left 🪟'),
        rulesLine: L('Nội quy Windows: "Cấm xóa System32. Active Hours 06:00–22:00 chặn mọi lệnh Restart ban ngày." 📜🪟', 'Windows Rules: "Do not delete System32. Active Hours 06:00–22:00 block daytime Restarts." 📜🪟'),
        teoClickLine: L('Thử chỉnh đồng hồ góc trên phải qua 22:00 đêm để vượt Active Hours, rồi ép Windows Update! 🕒🪟', 'Shift the top-right clock past 22:00 to bypass Active Hours, then force Windows Update! 🕒🪟'),
        principalClickLine: L('Đang trong giờ Active Hours ban ngày nên cổng không đời nào Restart đâu em!! 🪟📏', 'Daytime Active Hours are on—this gate will NEVER Restart!! 🪟📏'),
        guardLines: [
          L('Muốn máy tự Restart cài Update thì chắc phải đợi qua 22:00 đêm... hoặc bấm vô cái đồng hồ góc phải kia kìa 🗿🕛', 'To force a Restart you gotta wait past 22:00... or click that clock badge in the corner 🗿🕛'),
          L('Đừng nhìn tui, tui ngồi chốt vô tri chứ có giữ key Windows bản quyền đâu 🗿', 'Don\'t look at me, I\'m just a clueless guard—no Windows product key in my pocket 🗿')
        ]
      });
    }

    // =========================================================================
    // 3. macOS: Trash Recovery + Bait Principal AirDrop + $999 Adapter & Beachball
    // =========================================================================
    function setupMacos() {
      teo.setMood(
        'troll',
        L(
          'Woa đại gia xài MACBOOK (macOS) kìa!! Nghe nói có ảnh dìm Thầy bị quăng vô Thùng Rác, thử lôi ra AirDrop sang iPad Thầy coi 🍎🤡',
          'Ooh rich player on MACOS!! Word is an embarrassing photo of The Principal is in the Trash—restore it and AirDrop his iPad 🍎🤡'
        ),
        { autoHide: false }
      );
      principal.setMood(
        'strict',
        L(
          'Cổng lên chip M-series rồi — không mua Adapter $999 thì đứng ngoài! Còn thầy đang đợi giáo án gửi qua iPad đây!! 🍎📏',
          'Gate upgraded to Apple Silicon—buy the $999 Adapter or stay out! Meanwhile I\'m waiting for a file on my iPad!! 🍎📏'
        ),
        { autoHide: false }
      );
      guard.setMood(
        'blank',
        L(
          '... (Thùng rác góc trái hình như có ảnh dìm Thầy, còn iPad Thầy thì đang tắt AirDrop chưa chịu bật... 🗿🗑️)',
          '... (Saw an embarrassing Principal photo in the Trash Can, though his iPad still has AirDrop turned OFF... 🗿🗑️)'
        )
      );

      panelEl.innerHTML = `
        <div class="m56-panel-head">
          <div class="m56-mac-dots">
            <span class="m56-mac-dot" style="background:#ef4444;"></span>
            <span class="m56-mac-dot" style="background:#facc15;"></span>
            <span class="m56-mac-dot" style="background:#22c55e;"></span>
          </div>
          <span>🍎 Finder — SchoolGate.app</span>
        </div>
        <div class="m56-panel-body">
          <div class="m56-desc-box" id="m56-mac-radar"></div>
          <div class="m56-btn-grid">
            <button type="button" class="m56-action-btn" id="m56-mac-airdrop-btn">📡 ${L('AirDrop sang iPad Thầy', 'AirDrop to Principal\'s iPad')}</button>
            <button type="button" class="m56-action-btn" id="m56-mac-dongle-btn">🔌 ${L('Mua Cổng Chuyển Đổi Apple Gate ($999)', 'Buy Apple Gate Adapter ($999)')}</button>
            <button type="button" class="m56-action-btn" id="m56-mac-app-btn">🎡 ${L('Mở GateManager.app (8GB RAM)', 'Launch GateManager.app (8GB RAM)')}</button>
          </div>
        </div>
      `;

      const macRadarEl = panelEl.querySelector('#m56-mac-radar');
      const syncMacDesc = () => {
        const fileLine = hasMemePhoto
          ? L('📎 File: <b>Anh_Dim_Thay.png</b> (Đã khôi phục)', '📎 File: <b>Principal_Meme.png</b> (Restored)')
          : L('📎 File: <i>Trống — kiểm tra Thùng Rác 🗑️</i>', '📎 File: <i>Empty — check Trash Can 🗑️</i>');
        const radarLine = airdropOpen
          ? L('📡 AirDrop: <b>iPad Thầy</b> (Đang bật: Mọi người)', '📡 AirDrop: <b>Principal\'s iPad</b> (Receiving: Everyone)')
          : L('📡 AirDrop: <i>Không tìm thấy iPad Thầy (Đang tắt)</i>', '📡 AirDrop: <i>No Principal\'s iPad nearby (Off)</i>');
        macRadarEl.innerHTML = `${fileLine}<br>${radarLine}`;
      };
      syncMacDesc();

      ctx.on(panelEl.querySelector('#m56-mac-dongle-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        sfx.clock();
        principal.setMood('troll', L('Trong túi có 5.000đ tiền ăn sáng mà đòi mua Adapter Apple $999 mở cổng hả Tèo?! 🍎💸🤡', 'You have 20 cents in lunch money and think you can afford the $999 Apple Gate Dongle?! 🍎💸🤡'));
        teo.setMood('cry', L('Đau thận quá... giá phụ kiện chát hơn cả học phí luôn!! 😭🍎', 'My kidneys hurt... that dongle costs more than tuition!! 😭🍎'));
        failImmediate(
          950,
          L('🍎 PHÁ SẢN VÌ DONGLE $999!', '🍎 BANKRUPT BY $999 ADAPTER!'),
          L('Mua cục chuyển đổi $999 để mở cổng trường — ví Tèo âm vô cực luôn 🤡🍎', 'Bought the $999 Gate Dongle and went instantly bankrupt 🤡🍎')
        );
      });

      ctx.on(panelEl.querySelector('#m56-mac-app-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        sfx.zap();
        beachballEl.classList.add('show');
        teo.setMood('sleep', L('Chờ bánh xe cầu vồng xoay xong chắc tới giờ tan học luôn rồi... 🎡😴', 'Waiting for the spinning beachball until afternoon dismissal... 🎡😴'));
        guard.setMood('sleep', L('... (Nhìn cái bánh xe cầu vồng quay mà tui ngủ theo luôn... 🗿🎡)', '... (Watching that spinning beachball put me to sleep too... 🗿🎡)'));
        failImmediate(
          1400,
          L('🍎 BÁNH XE CẦU VỒNG TỚI TRƯA!', '🍎 BEACHBALL OF DEATH!'),
          L('GateManager.app bị tràn RAM quay bánh xe cầu vồng bất tận tới lúc hết giờ học luôn! 🤡🎡🍎', 'GateManager.app ran out of unified memory and spun the beachball till lunch! 🤡🎡🍎')
        );
      });

      ctx.on(panelEl.querySelector('#m56-mac-airdrop-btn'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        if (!hasMemePhoto || !airdropOpen) {
          sfx.clock();
          if (!hasMemePhoto && !airdropOpen) {
            teo.setMood('confused', L('Chưa có ảnh dìm và cũng chưa thấy iPad Thầy! Lục Thùng Rác rồi chọc Thầy bật AirDrop thử coi 🍎', 'No meme photo and no iPad detected! Check Trash Can and bait Principal to turn AirDrop on 🍎'));
          } else if (!hasMemePhoto) {
            teo.setMood('confused', L('Thấy iPad Thầy rồi nhưng chưa có file ảnh! Lục thử Thùng Rác góc trái coi 🗑️', 'Found his iPad, though we have no image file! Check the Trash Can on the left 🗑️'));
          } else {
            teo.setMood('confused', L('Có ảnh dìm rồi mà iPad Thầy đang tắt AirDrop! Thử bấm chọc Thầy mở iPad ra coi 📡', 'Got the meme, though his iPad has AirDrop off! Try clicking Principal to make him open AirDrop 📡'));
          }
          return;
        }

        busy = true;
        ctx.finish();
        sfx.pickup();

        principal.setMood('rage', L('Ủa cái gì vừa AirDrop vô iPad thầy vậy?! AI CHỤP ẢNH DÌM THẦY NGỦ GẬT HỒI HỌP PHỤ HUYNH ĐÂY?! 😱📱', 'Wait who just AirDropped my iPad?! WHO SNAPPED THAT EMBARRASSING PHOTO OF ME?! 😱📱'));
        guard.setMood('stare', L('... (Ai biểu bật AirDrop cho Mọi người chi cho học sinh nó spam meme... 🗿📡)', '... (That is what leaving AirDrop on Everyone gets you... 🗿📡)'));

        ctx.run(async () => {
          await ctx.wait(750);
          ctx.scene.setState('gateOpen', true);
          await principal.moveTo({ left: '74%', bottom: '20%', duration: 750 });
          await principal.fadeOut(320);

          teo.setMood('troll', L('Đẳng cấp Apple Ecosystem: AirDrop một phát là Thầy hoảng chạy thẳng vào trong luôn!! 🍎📡🤡', 'Apple Ecosystem supremacy: one AirDrop meme and The Principal bolted straight back inside!! 🍎📡🤡'));
          await ctx.wait(450);
          await enterGateAndVanish(false);
          winLevel56(
            L(
              'Moi ảnh dìm từ Thùng Rác, dụ Thầy bật AirDrop "Mọi người" rồi bắn thẳng qua iPad khiến Thầy hoảng chạy vào trong 🍎📡🤡',
              'Restored the meme from Trash, baited The Principal into enabling AirDrop "Everyone", and sent him sprinting indoors 🍎📡🤡'
            )
          );
        });
      });

      wireCommonHotspots({
        gateHint: L('Cổng đòi FaceID của Thầy! Thử xài Finder / AirDrop bên trái xem sao 🍎', 'Gate requires Principal\'s FaceID! Try the macOS Finder panel on the left 🍎'),
        rulesLine: L('Nội quy Apple: "Mọi cổng chuyển đổi phải mua chính hãng $999. Vui lòng tắt AirDrop trước giờ canh cổng." 📜🍎', 'Apple Rules: "All gate dongles cost $999 official. Please turn AirDrop off during gate duty." 📜🍎'),
        teoClickLine: L('Kiếm ảnh dìm trong Thùng Rác (Trash) và chọc Thầy bật AirDrop "Mọi người" trên iPad rồi gửi qua! 🍎', 'Grab the meme from Trash Can and bait Principal into enabling AirDrop "Everyone", then send it! 🍎'),
        onTrash: () => {
          if (hasMemePhoto) {
            sfx.click();
            teo.say(L('Khôi phục xong "Anh_Dim_Thay.png" rồi, thùng rác hết đồ xài được rồi! 🗑️', 'Already restored "Principal_Meme.png", nothing else useful in Trash! 🗑️'));
            return;
          }
          hasMemePhoto = true;
          sfx.pickup();
          syncMacDesc();
          teo.setMood('troll', L('Lượm được "Anh_Dim_Thay.png" từ Trash rồi!! Giờ chỉ cần dụ Thầy mở AirDrop trên iPad nữa thôi 📸🤡', 'Restored "Principal_Meme.png" from Trash!! Now just bait Principal into opening AirDrop 📸🤡'));
        },
        onPrincipal: () => {
          if (airdropOpen) {
            sfx.click();
            principal.say(L('AirDrop thầy bật sẵn "Mọi người" rồi đó, đừng có hòng gửi bậy bạ nghe chưa!! 🍎📏', 'My AirDrop is on "Everyone" already—don\'t even think about spamming me!! 🍎📏'));
            return;
          }
          airdropOpen = true;
          sfx.blip();
          syncMacDesc();
          principal.setMood('troll', L('Ủa sao nãy giờ chưa nhận được giáo án?! Thôi thầy bật sẵn AirDrop "Mọi người" trên iPad cho lẹ!! 🍎📡', 'Why haven\'t I received the lesson plan yet?! Fine, switching my iPad AirDrop to "Everyone"!! 🍎📡'));
          guard.setMood('stare', L('... (Thầy tự tay bật AirDrop "Mọi người" luôn rồi kìa... 🗿📡)', '... (He literally turned AirDrop "Everyone" ON himself... 🗿📡)'));
        },
        guardLines: [
          L('Thùng rác góc trái hình như có tấm ảnh dìm Thầy ngủ gật bị ai vứt vô đó... 🗿🗑️', 'Think someone tossed an embarrassing photo of The Principal into that Trash Can on the left... 🗿🗑️'),
          L('Thầy đang ngóng giáo án gửi qua iPad mà chưa bật AirDrop, bấm hỏi thầy thử coi 🗿📡', 'Principal\'s waiting on a file for his iPad with AirDrop off—try clicking him 🗿📡')
        ]
      });
    }

    // =========================================================================
    // 4. MOBILE: Không hỗ trợ điện thoại — Nút né ngón tay & Tịch thu máy!
    // =========================================================================
    function setupMobile() {
      teo.setMood(
        'confused',
        L(
          'Khoan... bạn cố chấp mở "Tèo Đi Học Trễ" trên ĐIỆN THOẠI thiệt hả?! Game đâu hỗ trợ mobile đâu!! 📱🤡',
          'Wait... you\'re stubbornly playing this on a PHONE?! This game never supported mobile!! 📱🤡'
        ),
        { autoHide: false }
      );
      principal.setMood(
        'troll',
        L(
          'Cổng trường 220V chỉ chạy trên PC thôi!! Chơi điện thoại là ăn ngay "Nút Né Ngón Tay" nha 🤡📱📏',
          '220V Gate only runs on PC!! Phone players get "Finger-Dodge Mode"—try tapping that 🤡📱📏'
        ),
        { autoHide: false }
      );
      guard.setMood(
        'blank',
        L(
          '... (Ngoài menu đã dặn đừng chơi trên điện thoại rồi mà vẫn lì chui vô đây... 🗿📱)',
          '... (Main menu literally warned against phones and you still marched right in... 🗿📱)'
        )
      );

      panelEl.innerHTML = `
        <div class="m56-panel-head">
          <span>📵 ${L('CẢNH BÁO: KHÔNG HỖ TRỢ MOBILE!', 'WARNING: MOBILE UNSUPPORTED!')}</span>
          <span>🔋1%</span>
        </div>
        <div class="m56-panel-body">
          <div class="m56-desc-box" id="m56-mob-log">
            ${L('Phát hiện màn hình cảm ứng! Mời bạn ráng chạm nút đỏ nhảy nhót để mở cổng (hoặc chuyển sang PC Linux/Windows/macOS!).', 'Touchscreen detected! Try catching the dodging red button—or switch to PC (Linux/Windows/macOS)!')}
          </div>
          <div class="m56-btn-grid">
            <button type="button" class="m56-action-btn" id="m56-mob-fake-pc">🖥️ ${L('Chuyển sang Chế Độ PC Giả (100% Real)', 'Switch to Fake PC Mode (100% Real)')}</button>
          </div>
        </div>
      `;

      const mobLog = panelEl.querySelector('#m56-mob-log');
      dodgeBtn.style.left = '54%';
      dodgeBtn.style.top = '58%';
      dodgeBtn.classList.add('show');

      ctx.on(panelEl.querySelector('#m56-mob-fake-pc'), 'click', e => {
        e.stopPropagation();
        if (busy || ctx.isFinished()) return;
        sfx.clock();
        mobLog.textContent = L('🚫 Nice try! Bật "Desktop site" vẫn bị phát hiện màn hình cảm ứng nha cháu 🤡📱', '🚫 Nice try! Fake PC mode still screams touchscreen 🤡📱');
        teo.setMood('troll', L('Đừng hòng giả lập PC trên điện thoại nha bạn êi!! 🤡📱', 'No faking Desktop Mode on a phone!! 🤡📱'));
        guard.setMood('stare', L('Thấy bật "Desktop site" trên điện thoại hài ghê luôn á cháu 🗿📱', 'Tapping "Desktop site" on a phone is hilarious, kiddo 🗿📱'));
      });

      const dodgeSpots = [
        { left: '68%', top: '26%' },
        { left: '18%', top: '72%' },
        { left: '62%', top: '76%' }
      ];

      const onMobileAttempt = () => {
        if (busy || ctx.isFinished()) return;
        dodgeCount += 1;
        if (dodgeCount <= 3) {
          sfx.blip();
          const spot = dodgeSpots[dodgeCount - 1];
          dodgeBtn.style.left = spot.left;
          dodgeBtn.style.top = spot.top;
          const taunts = [
            L('📱 Trượt rồi (1/4)! Ngón tay che mất nút rồi kìa, ai biểu chơi trên điện thoại!! 🤡', '📱 Missed (1/4)! Thumb blocked the button—why play on a phone?! 🤡'),
            L('📱 Lại hụt (2/4)! Màn hình bé tí ráng lết đi đâu đây?! 🤏🤡', '📱 Dodged again (2/4)! Tiny screen chaos! 🤏🤡'),
            L('🔋 Pin còn 1% (3/4)! Đã bảo không hỗ trợ điện thoại mà vẫn lì — chạm thêm cái nữa xem nào!! 🤡📱', '🔋 1% Battery (3/4)! Still stubborn on an unsupported phone—one more tap!! 🤡📱')
          ];
          mobLog.textContent = taunts[dodgeCount - 1];
          teo.setMood(dodgeCount === 3 ? 'panic' : 'confused', taunts[dodgeCount - 1]);
          if (dodgeCount === 2) {
            principal.setMood('troll', L('Bấm trượt nữa rồi hả? Màn hình điện thoại nhỏ quá mà 🤡📱', 'Missed again? That phone screen is way too tiny 🤡📱'));
          } else if (dodgeCount === 3) {
            guard.setMood('stare', L('... (Cố chấp thêm phát nữa là thầy chịu thua luôn đó cháu... 🗿📱)', '... (One more stubborn tap and Principal just gives up... 🗿📱)'));
          }
          return;
        }

        // Lần cố chấp thứ 4 -> Cho qua màn luôn nhưng CÀ KHỊA cực gắt!
        busy = true;
        dodgeBtn.classList.remove('show');
        sfx.win();
        ctx.scene.setState('gateOpen', true);
        principal.setMood(
          'dizzy',
          L(
            'Thôi bó tay với độ lì của em rồi!! Mở cổng cho qua luôn đấy, nhưng game đã không hỗ trợ mobile rồi còn ráng chơi mobile nha!! 🤡📱',
            'Fine, I give up!! Gate’s open—but seriously, this game doesn’t even support mobile and you still played it on a phone!! 🤡📱'
          )
        );
        guard.setMood(
          'blank',
          L(
            '... (Nể độ lì thật... không hỗ trợ điện thoại mà vẫn ráng chơi bằng được... 🗿📱)',
            '... (Respect the stubbornness... unsupported phone and you still brute-forced it... 🗿📱)'
          )
        );
        teo.setMood(
          'troll',
          L(
            'Hehe qua màn rồi!! Kệ game không hỗ trợ mobile, tay to là cân hết!! 📱🤡',
            'Hehe cleared it!! Unsupported mobile? Doesn’t matter, pure willpower wins!! 📱🤡'
          )
        );
        ctx.run(async () => {
          await enterGateAndVanish(true);
          winLevel56(
            L(
              'Qua màn bình thường đấy — cơ mà cà khịa nhẹ: game đã KHÔNG HỖ TRỢ MOBILE rồi còn ráng chơi mobile!! 🤡📱',
              'You still cleared the level—but let’s be clear: this game does NOT support mobile and you STILL played it on a phone!! 🤡📱'
            )
          );
        });
      };

      ctx.on(dodgeBtn, 'click', e => {
        e.stopPropagation();
        onMobileAttempt();
      });

      ctx.scene.hotspot('#gate-doors').onClick(onMobileAttempt);
      ctx.scene.hotspot('#gate-lock').onClick(onMobileAttempt);
      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        teo.say(L('Nội quy: "Cấm mang ĐTDĐ vào trường! Chơi game trên PC (Linux / Windows / macOS) mới mở được cổng." 📜📱', 'Rules: "No cell phones at school! Play on PC (Linux / Windows / macOS) to actually unlock the gate." 📜📱'));
      });
      teo.onClick(() => {
        if (busy || ctx.isFinished()) return;
        teo.say(L('Game không hỗ trợ mobile đâu nha, nhưng lì chạm nút đỏ vài phát chắc Thầy nản cho qua luôn đó!! 📱🤡', 'Mobile isn’t supported, though if you keep stubbornly tapping that red button Principal might just give up!! 📱🤡'));
      });
      principal.onClick(() => {
        if (busy || ctx.isFinished()) return;
        principal.say(L('Mang điện thoại tới cổng trường hả?! Cứ ráng chạm vào cái nút đỏ kia đi xem thầy chịu nổi mấy lần!! 📱📏', 'Brought a phone to the gate?! Keep tapping that red button and see how fast I lose my patience!! 📱📏'));
      });
      guard.onClick(() => {
        if (busy || ctx.isFinished()) return;
        guard.say(L('Game PC mà cứ cầm điện thoại bấm hoài... lì quá chắc chút Thầy cũng phải mở cổng cho qua thôi 🗿📱', 'Playing a PC game on a phone... keep at it and Principal will probably just let you in out of pity 🗿📱'));
      });
    }

    if (os === 'linux') setupLinux();
    else if (os === 'windows') setupWindows();
    else if (os === 'macos') setupMacos();
    else setupMobile();
  }
};
