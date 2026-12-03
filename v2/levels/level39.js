export const level39 = {
  id: 'level_39',
  title: 'Màn 39: Đột Biến Đậu Hà Lan',
  hint: 'Cổng khóa, Thầy canh... thử nghiên cứu chậu Cây Đậu Hà Lan thân lùn (aa) cạnh bảng Nội Quy xem kiến thức Mendel có cứu nổi Tèo không! 🫛🧬',
  hints: [
    'Cổng trước khóa điện và Thầy đứng sát bên rồi! Hãy bấm vào chậu Cây Đậu Hà Lan thân lùn (#m39-pea-plant) cạnh bảng Nội Quy để mở Phòng Lab chỉnh sửa Gene Le.',
    'Chuẩn Mendel: 1) Chọn "Thay thế 1 cặp nu" và bấm đúng codon ACC (vị trí thứ 4) để đổi thành GCC (Alanine) — đừng chọn Mất/Thêm (Dịch khung) hay bấm nhầm UGG (Vô nghĩa)! 2) Đặt Lignin = THẤP và Gibberellin/Auxin = CAO. 3) Lấy Gương trong Thùng Rác chiếu sáng lên đỉnh tường kích hoạt hướng sáng dương!',
    {
      text: '1) Bấm chậu Cây Đậu Hà Lan -> chọn "Thay thế 1 cặp nu" -> bấm codon ACC để đổi thành GCC.\n2) Đặt Lignin = THẤP, Gibberellin/Auxin = CAO -> Kích hoạt Biểu Hiện Gene.\n3) Lục Thùng Rác (#trash-can) lấy 🪞 Tấm Gương rồi dùng lên Bức Tường Trái (#left-wall) để dây đậu leo vắt qua bảng Nội Quy!',
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.geneModalOpen) {
          if (!s.missenseDone) {
            if (s.selectedMut !== 'sub') {
              return [{ el: '#m39-mut-missense', label: '1️⃣ Chọn Thay thế 1 cặp nu!' }];
            }
            return [{ el: '#m39-codon-3', label: '1️⃣ Bấm vào codon ACC!' }];
          }
          if (s.ligninVal !== 'low') {
            return [{ el: '.m39-lignin-btn[data-val="low"]', label: '2️⃣ Đặt Lignin = THẤP' }];
          }
          if (s.auxinVal !== 'high') {
            return [{ el: '.m39-auxin-btn[data-val="high"]', label: '2️⃣ Đặt Gibberellin = CAO' }];
          }
          return [{ el: '#m39-apply-gene', label: '2️⃣ Kích hoạt Biểu Hiện Gene!' }];
        }

        if (s.mutatedStep < 2) {
          return [{ el: s.peaEl, label: '1️⃣ Bấm chậu Đậu Hà Lan!' }];
        }

        if (!inv.has('guong')) {
          return [{ el: '#trash-can', label: '3️⃣ Lục Thùng Rác lấy Gương' }];
        }
        if (inv.getSelected()?.id !== 'guong') {
          return [{ selector: '.tk-inv-slot[data-item-id="guong"]', label: '3️⃣ Chọn 🪞 Tấm Gương' }];
        }
        return [{ el: '#left-wall', label: '3️⃣ Chiếu sáng lên Đỉnh Tường!' }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: '... (Tui bảo vệ vô tri mà, hỏi mấy cái gene gì đó qua hỏi Thầy KHTN đứng bên chậu đậu kìa 🗿)'
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: 'Thầy đứng canh ngay cổng rồi... giá mà đột biến được chậu Cây Đậu Hà Lan thân lùn kia thành dây leo vắt qua tường nhỉ 🫛🧬'
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: '07:45 rồi Tèo! Hôm nay không có thang chữ H đâu mà trèo, đừng hòng qua cổng nhé!! 📏'
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, stageEl } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    // Thầy KHTN đứng sẵn ngoài sân bên cạnh chậu Đậu Hà Lan làm thí nghiệm Mendel
    const bioTeacher = ctx.spawn('science_teacher', {
      left: '38%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: 'Thầy đang nghiên cứu thí nghiệm Mendel trên chậu Đậu Hà Lan thân lùn (aa) ngoài sân đây! 🫛🔬'
    });

    let mutatedStep = 0; // 0: aa dwarf, 1: Aa missense done, 2: vine on ground, 3: climbed wall
    let geneModalOpen = false;
    let selectedMut = null; // 'del' | 'ins' | 'sub'
    let missenseDone = false;
    let ligninVal = 'mid'; // 'low' | 'mid' | 'high'
    let auxinVal = 'mid'; // 'low' | 'mid' | 'high'
    let tookMirror = false;
    let busy = false;

    scene.setState('gateOpen', false);
    hud.setBadge('⏰ 07:45 (TRỄ!)', { variant: 'danger', date: 'Thứ 3, 31/03/20XX' });

    // Chậu Cây Đậu Hà Lan thân lùn (aa): thân thấp lúp xúp, lá kép xanh, hoa trắng nhỏ
    const peaEl = document.createElement('div');
    peaEl.id = 'm39-pea-plant';
    peaEl.title = 'Chậu Cây Đậu Hà Lan thân lùn (aa) — Bấm để chỉnh sửa gene Le';
    peaEl.innerHTML = `
      <svg viewBox="0 0 118 145" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="59" cy="138" rx="30" ry="6" fill="rgba(0,0,0,0.24)" />
        <!-- Thân đậu thấp lúp xúp & các nhánh lá kép xanh -->
        <path d="M59 102 L59 72 M59 92 L40 78 M59 86 L78 72" fill="none" stroke="#15803d" stroke-width="5.5" stroke-linecap="round" />
        <ellipse cx="36" cy="76" rx="11" ry="6" transform="rotate(-24 36 76)" fill="#22c55e" stroke="#0f172a" stroke-width="2.4" />
        <ellipse cx="46" cy="86" rx="10" ry="5.5" transform="rotate(14 46 86)" fill="#4ade80" stroke="#0f172a" stroke-width="2.2" />
        <ellipse cx="82" cy="70" rx="11" ry="6" transform="rotate(24 82 70)" fill="#22c55e" stroke="#0f172a" stroke-width="2.4" />
        <ellipse cx="72" cy="82" rx="10" ry="5.5" transform="rotate(-16 72 82)" fill="#4ade80" stroke="#0f172a" stroke-width="2.2" />
        <ellipse cx="59" cy="66" rx="10" ry="6" fill="#22c55e" stroke="#0f172a" stroke-width="2.4" />
        <!-- Hoa đậu trắng nhỏ -->
        <g>
          <circle cx="42" cy="66" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <circle cx="42" cy="66" r="2.2" fill="#fde047" />
          <circle cx="76" cy="60" r="6" fill="#ffffff" stroke="#0f172a" stroke-width="2" />
          <circle cx="76" cy="60" r="2.2" fill="#fde047" />
        </g>
        <!-- Chậu đất nung & Đất trồng -->
        <ellipse cx="59" cy="100" rx="22" ry="6" fill="#78350f" stroke="#0f172a" stroke-width="2.4" />
        <polygon points="39,104 79,104 73,137 45,137" fill="#ea580c" stroke="#0f172a" stroke-width="3" stroke-linejoin="round" />
        <rect x="35" y="97" width="48" height="10" rx="3" fill="#f97316" stroke="#0f172a" stroke-width="3" />
        <text x="59" y="124" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="10" font-weight="900">aa</text>
      </svg>
    `;
    ctx.overlay(peaEl);

    // Dây đậu Hà Lan đột biến (Aa) nằm bẹp dưới đất sau khi chỉnh Lignin Thấp + Gibberellin Cao
    const groundVineEl = document.createElement('div');
    groundVineEl.id = 'm39-vine-ground';
    groundVineEl.title = 'Dây đậu Hà Lan đột biến (Aa) — đang bò bẹp dưới đất!';
    groundVineEl.innerHTML = `
      <svg viewBox="0 0 280 86" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="78" rx="26" ry="5" fill="rgba(0,0,0,0.22)" />
        <path d="M42 46 Q 92 66, 138 64 T 218 58 T 258 60" fill="none" stroke="#0f172a" stroke-width="11" stroke-linecap="round" />
        <path d="M42 46 Q 92 66, 138 64 T 218 58 T 258 60" fill="none" stroke="#22c55e" stroke-width="6" stroke-linecap="round" />
        <!-- Tua cuốn xoắn ốc -->
        <path d="M126 62 C130 48, 140 48, 136 58 C133 65, 144 65, 146 54" fill="none" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
        <path d="M204 58 C208 44, 218 44, 214 54 C211 61, 222 61, 224 50" fill="none" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
        <!-- Lá kép & hoa đậu trắng -->
        <ellipse cx="102" cy="54" rx="11" ry="6" transform="rotate(-18 102 54)" fill="#4ade80" stroke="#0f172a" stroke-width="2.2" />
        <ellipse cx="168" cy="56" rx="11" ry="6" transform="rotate(14 168 56)" fill="#4ade80" stroke="#0f172a" stroke-width="2.2" />
        <circle cx="258" cy="59" r="8" fill="#ffffff" stroke="#0f172a" stroke-width="2.4" />
        <circle cx="258" cy="59" r="3" fill="#fde047" />
        <!-- Chậu cây -->
        <ellipse cx="42" cy="44" rx="20" ry="5" fill="#78350f" stroke="#0f172a" stroke-width="2.2" />
        <polygon points="24,47 60,47 55,77 29,77" fill="#ea580c" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <rect x="20" y="41" width="44" height="9" rx="3" fill="#f97316" stroke="#0f172a" stroke-width="2.8" />
        <text x="42" y="66" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">Aa</text>
      </svg>
    `;
    ctx.overlay(groundVineEl);

    // Dây đậu leo có tua cuốn bám chặt lên bức tường trường (vắt qua bảng Nội Quy tới đỉnh tường!)
    const wallVineEl = document.createElement('div');
    wallVineEl.id = 'm39-vine-wall';
    wallVineEl.innerHTML = `
      <svg viewBox="0 0 140 280" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="42" cy="272" rx="26" ry="5" fill="rgba(0,0,0,0.22)" />
        <path d="M42 234 Q 64 195, 44 152 T 68 78 T 94 22 Q 112 10, 126 24" fill="none" stroke="#0f172a" stroke-width="13" stroke-linecap="round" />
        <path d="M42 234 Q 64 195, 44 152 T 68 78 T 94 22 Q 112 10, 126 24" fill="none" stroke="#22c55e" stroke-width="7.5" stroke-linecap="round" />
        <!-- Tua cuốn xoắn ốc bám tường -->
        <path d="M48 178 C32 174, 32 162, 43 166 C50 169, 49 158, 38 155" fill="none" stroke="#15803d" stroke-width="2.8" stroke-linecap="round" />
        <path d="M56 122 C72 118, 72 106, 61 110 C54 113, 55 102, 66 99" fill="none" stroke="#15803d" stroke-width="2.8" stroke-linecap="round" />
        <path d="M74 64 C58 60, 58 48, 69 52 C76 55, 75 44, 64 41" fill="none" stroke="#15803d" stroke-width="2.8" stroke-linecap="round" />
        <path d="M98 20 C102 6, 114 6, 110 17 C106 24, 118 24, 121 13" fill="none" stroke="#15803d" stroke-width="2.6" stroke-linecap="round" />
        <!-- Lá kép xanh & hoa đậu trắng -->
        <ellipse cx="28" cy="196" rx="12" ry="6.5" transform="rotate(-28 28 196)" fill="#4ade80" stroke="#0f172a" stroke-width="2.4" />
        <ellipse cx="64" cy="144" rx="12" ry="6.5" transform="rotate(24 64 144)" fill="#4ade80" stroke="#0f172a" stroke-width="2.4" />
        <ellipse cx="48" cy="92" rx="12" ry="6.5" transform="rotate(-22 48 92)" fill="#4ade80" stroke="#0f172a" stroke-width="2.4" />
        <ellipse cx="86" cy="44" rx="12" ry="6.5" transform="rotate(22 86 44)" fill="#4ade80" stroke="#0f172a" stroke-width="2.4" />
        <circle cx="126" cy="24" r="9.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.5" />
        <circle cx="126" cy="24" r="3.6" fill="#fde047" />
        <!-- Chậu cây -->
        <ellipse cx="42" cy="234" rx="20" ry="5" fill="#78350f" stroke="#0f172a" stroke-width="2.2" />
        <polygon points="24,237 60,237 55,270 29,270" fill="#ea580c" stroke="#0f172a" stroke-width="2.8" stroke-linejoin="round" />
        <rect x="20" y="231" width="44" height="9" rx="3" fill="#f97316" stroke="#0f172a" stroke-width="2.8" />
        <text x="42" y="257" text-anchor="middle" fill="#fef08a" font-family="'Segoe UI', sans-serif" font-size="9" font-weight="900">Aa</text>
      </svg>
    `;
    ctx.overlay(wallVineEl);

    // Chùm tia sáng phản chiếu từ Gương lên đỉnh tường
    const sunbeamEl = document.createElement('div');
    sunbeamEl.id = 'm39-sunbeam';
    ctx.overlay(sunbeamEl);

    // Bảng Chỉnh Sửa DNA / Gene Đậu Hà Lan (Mendel)
    const codons = ['AUG', 'GCU', 'UGG', 'ACC', 'CUA', 'UAA'];
    const geneModalEl = document.createElement('div');
    geneModalEl.id = 'm39-gene-modal';
    geneModalEl.innerHTML = `
      <div class="m39-gene-card">
        <div class="m39-gene-head">
          <span>🧬 PHÒNG LAB CHỈNH SỬA GENE ĐẬU HÀ LAN (MENDEL)</span>
          <button type="button" id="m39-gene-close" class="tk-btn">✖ Đóng</button>
        </div>

        <div class="m39-seq-box">
          <div class="m39-seq-label">Chuỗi mRNA mục tiêu (gene <i>Le</i> quy định chiều cao thân):</div>
          <div id="m39-codon-row" class="m39-codon-row">
            <span class="m39-prime">5' -</span>
            ${codons
              .map(
                (c, i) =>
                  `${i > 0 ? '<span class="m39-dot">•</span>' : ''}<button type="button" id="m39-codon-${i}" class="m39-codon-btn" data-idx="${i}" data-codon="${c}">${c}</button>`
              )
              .join('')}
            <span class="m39-prime">- 3'</span>
          </div>
          <div id="m39-seq-status" class="m39-seq-status">Kiểu gene: <b>aa</b> — Thân lùn (Codon ACC tạo Threonine làm hỏng enzyme Gibberellin)</div>
          <div id="m39-mut-guide" class="m39-mut-guide">Bước 1: Chọn 1 công cụ đột biến bên dưới, rồi bấm vào codon trên chuỗi mRNA!</div>
        </div>

        <div class="m39-step-block">
          <div class="m39-step-title">Bước 1 — Chọn công cụ đột biến điểm:</div>
          <div class="m39-mut-grid">
            <button type="button" id="m39-mut-del" class="m39-mut-btn" data-mut="del">
              <b>✂️ Mất 1 cặp nu</b>
              <small>Xóa 1 nucleotide</small>
            </button>
            <button type="button" id="m39-mut-ins" class="m39-mut-btn" data-mut="ins">
              <b>➕ Thêm 1 cặp nu</b>
              <small>Chèn 1 nucleotide</small>
            </button>
            <button type="button" id="m39-mut-missense" class="m39-mut-btn" data-mut="sub">
              <b>🔄 Thay thế 1 cặp nu</b>
              <small>Thay 1 nucleotide tại codon</small>
            </button>
          </div>
        </div>

        <div id="m39-step2-block" class="m39-step-block disabled">
          <div class="m39-step-title">Bước 2 — Chỉnh mức biểu hiện Gene (Operon / Hormone):</div>
          <div class="m39-hormone-row">
            <span>🪵 <b>Lignin</b> (Độ cứng thành tế bào):</span>
            <div class="m39-pill-group">
              <button type="button" class="m39-pill m39-lignin-btn" data-val="low">Thấp</button>
              <button type="button" class="m39-pill m39-lignin-btn active" data-val="mid">Trung bình</button>
              <button type="button" class="m39-pill m39-lignin-btn" data-val="high">Cao</button>
            </div>
          </div>
          <div class="m39-hormone-row">
            <span>🌱 <b>Gibberellin / Auxin</b> (Vươn dài lóng):</span>
            <div class="m39-pill-group">
              <button type="button" class="m39-pill m39-auxin-btn" data-val="low">Thấp</button>
              <button type="button" class="m39-pill m39-auxin-btn active" data-val="mid">Trung bình</button>
              <button type="button" class="m39-pill m39-auxin-btn" data-val="high">Cao</button>
            </div>
          </div>
          <button type="button" id="m39-apply-gene" class="tk-btn tk-btn-primary" style="width:100%;justify-content:center;margin-top:8px;">
            ⚡ Kích hoạt Biểu Hiện Gene!
          </button>
        </div>
      </div>
    `;
    ctx.overlay(geneModalEl);

    const seqStatusEl = geneModalEl.querySelector('#m39-seq-status');
    const mutGuideEl = geneModalEl.querySelector('#m39-mut-guide');
    const step2BlockEl = geneModalEl.querySelector('#m39-step2-block');

    const closeGeneModal = () => {
      geneModalOpen = false;
      geneModalEl.classList.remove('show');
    };

    const failWithBioTroll = (peaClass, teoLine, bioLine, priLine, title, desc) => {
      ctx.finish();
      closeGeneModal();
      sfx.zap();
      if (peaClass) peaEl.classList.add(peaClass);
      teo.setMood('cry', teoLine);
      bioTeacher.setVisible(true);
      bioTeacher.setMood('troll', bioLine);
      principal.setMood('troll', priLine);
      ctx.run(async () => {
        await ctx.wait(1200);
        ctx.lose(title, desc);
      });
    };

    ctx.onCleanup(() => {
      peaEl.style.display = 'none';
      groundVineEl.style.display = 'none';
      wallVineEl.style.display = 'none';
      sunbeamEl.style.display = 'none';
      geneModalEl.classList.remove('show');
    });

    ctx.state.getHintState = () => ({
      geneModalOpen,
      selectedMut,
      missenseDone,
      ligninVal,
      auxinVal,
      mutatedStep,
      peaEl
    });

    ctx.on(geneModalEl.querySelector('#m39-gene-close'), 'click', e => {
      e.stopPropagation();
      sfx.click();
      closeGeneModal();
    });

    // Chọn công cụ đột biến (Bước 1)
    geneModalEl.querySelectorAll('.m39-mut-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || busy || missenseDone) return;
        sfx.click();
        selectedMut = btn.dataset.mut;
        geneModalEl.querySelectorAll('.m39-mut-btn').forEach(b => b.classList.toggle('selected', b === btn));

        const labels = {
          del: '✂️ Đã chọn Mất 1 cặp nu — bấm vào codon trên chuỗi mRNA để cắt!',
          ins: '➕ Đã chọn Thêm 1 cặp nu — bấm vào codon trên chuỗi mRNA để chèn!',
          sub: '🔄 Đã chọn Thay thế 1 cặp nu — bấm đúng codon cần sửa trên chuỗi mRNA!'
        };
        mutGuideEl.textContent = labels[selectedMut];
      });
    });

    // Bấm vào từng codon trên chuỗi mRNA
    geneModalEl.querySelectorAll('.m39-codon-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (ctx.isFinished() || busy || missenseDone) return;
        const idx = Number(btn.dataset.idx);
        const codon = btn.dataset.codon;

        if (!selectedMut) {
          sfx.click();
          mutGuideEl.textContent = '⚠️ Chọn 1 công cụ đột biến bên dưới trước khi bấm vào codon nha!';
          return;
        }

        // 1. Mất 1 cặp nu ở bất kỳ vị trí nào -> Đột biến dịch khung (Frameshift), mất UAA -> Chết héo!
        if (selectedMut === 'del') {
          failWithBioTroll(
            'wilted',
            `Á mất 1 cặp nu tại ${codon} làm dịch khung mất luôn mã kết thúc UAA — cây đậu chết héo rồi!! 🥀😭`,
            'Đột biến dịch khung (Frameshift)! Mất 1 cặp nu là mất luôn mã kết thúc UAA phía cuối — cây đậu chết héo là đúng rồi 🧬🤡',
            'Học Sinh học kiểu gì mà làm chết luôn cây đậu Mendel vậy Tèo?! Đứng ngoài!! 📏',
            '🧬 DỊCH KHUNG (MẤT 1 CẶP NU)!',
            'Chọn "Mất 1 cặp nu" gây đột biến dịch khung (Frameshift), làm mất mã kết thúc UAA khiến cây đậu biến dạng chết héo 🤡'
          );
          return;
        }

        // 2. Thêm 1 cặp nu ở bất kỳ vị trí nào -> Đột biến dịch khung (Frameshift), mất UAA -> Biến dạng chết héo!
        if (selectedMut === 'ins') {
          failWithBioTroll(
            'blob',
            `Á thêm 1 cặp nu tại ${codon} cũng dịch khung mất mã kết thúc UAA — cây biến dạng héo quắt luôn!! 😭`,
            'Thêm 1 cặp nu cũng gây đột biến dịch khung (Frameshift), phá hỏng toàn bộ trình tự và mất mã kết thúc UAA nhé em 🧬🤡',
            'Làm biến dạng luôn cây đậu trường rồi còn đòi vào lớp hả Tèo?! 📏',
            '🧬 DỊCH KHUNG (THÊM 1 CẶP NU)!',
            'Chọn "Thêm 1 cặp nu" cũng gây đột biến dịch khung (Frameshift), làm mất mã kết thúc UAA khiến cây đậu biến dạng chết héo 🤡'
          );
          return;
        }

        // 3. Thay thế 1 cặp nu nhưng bấm nhầm UGG (vị trí thứ 3) -> Mã kết thúc sớm (Nonsense)!
        if (idx === 2) {
          btn.textContent = 'UAG';
          failWithBioTroll(
            'wilted',
            'Á thay thế nhầm ngay UGG biến thành mã kết thúc sớm UAG — protein cụt ngủn, cây chết đứng luôn rồi!! 💀😭',
            'Đột biến vô nghĩa (Nonsense)! Đổi UGG thành mã kết thúc sớm UAA/UAG/UGA là chuỗi polypeptide bị cắt cụt ngay lập tức 🧬🤡',
            'Chết đứng như cây đậu của em luôn đi Tèo!! 🤡📏',
            '💀 ĐỘT BIẾN VÔ NGHĨA (NONSENSE)!',
            'Thay thế nhầm vào codon UGG biến thành mã kết thúc sớm (UAA/UAG/UGA), chuỗi protein bị cắt cụt làm cây đậu chết đứng 🤡'
          );
          return;
        }

        // 4. Đáp án đúng duy nhất: Thay thế 1 cặp nu đúng vào codon ACC (vị trí thứ 4) -> GCC (Alanine)!
        if (idx === 3) {
          missenseDone = true;
          mutatedStep = 1;
          sfx.combine();
          btn.textContent = 'GCC';
          btn.classList.add('fixed');
          seqStatusEl.innerHTML =
            '✅ Kiểu gene: <b>Aa</b> — Thân cao leo giàn (Khôi phục enzyme Gibberellin & tua cuốn!)';
          seqStatusEl.classList.add('ok');
          mutGuideEl.textContent = '🎉 Đột biến sai nghĩa ACC → GCC (Alanine) thành công! Giờ chỉnh hormone ở Bước 2!';
          step2BlockEl.classList.remove('disabled');
          geneModalEl.querySelector('#m39-mut-missense').classList.add('done');
          return;
        }

        // Các codon khác (AUG, GCU, CUA, UAA): nhắc tìm đúng codon gây hỏng Gibberellin
        sfx.click();
        mutGuideEl.textContent = `Codon ${codon} không phải chỗ làm hỏng enzyme Gibberellin! Nhìn trạng thái trên kia xem codon nào tạo Threonine kìa 👀`;
      });
    });

    // Bước 2: Chỉnh Lignin & Gibberellin / Auxin
    geneModalEl.querySelectorAll('.m39-lignin-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (!missenseDone) return;
        sfx.click();
        ligninVal = btn.dataset.val;
        geneModalEl.querySelectorAll('.m39-lignin-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    geneModalEl.querySelectorAll('.m39-auxin-btn').forEach(btn => {
      ctx.on(btn, 'click', e => {
        e.stopPropagation();
        if (!missenseDone) return;
        sfx.click();
        auxinVal = btn.dataset.val;
        geneModalEl.querySelectorAll('.m39-auxin-btn').forEach(b => b.classList.toggle('active', b === btn));
      });
    });

    ctx.on(geneModalEl.querySelector('#m39-apply-gene'), 'click', e => {
      e.stopPropagation();
      if (!missenseDone || ctx.isFinished() || busy) return;

      if (ligninVal !== 'low') {
        failWithBioTroll(
          'snapped',
          'RẮC!! Lignin cao làm thân đậu giòn như que củi — vừa leo là gãy đôi luôn rồi!! 🪵💥',
          'Đột biến sang GCC chuẩn rồi mà để Lignin cao thì thành tế bào giòn rụm, uốn phát gãy rắc ngay 🧬🤡',
          'Cây gãy làm đôi rồi kìa Tèo, hết đường leo tường nhé!! 📏',
          '🪵 THÂN GIÒN GÃY RẮC!',
          'Để Lignin ở mức Trung bình/Cao khiến thân đậu quá cứng giòn, gãy rắc khi leo — hãy kéo Lignin về THẤP 🤡'
        );
        return;
      }

      if (auxinVal !== 'high') {
        failWithBioTroll(
          'stunted',
          'Ủa đổi sang Aa rồi mà quên tăng Gibberellin nên cây đậu vẫn lùn tịt như cũ!! 🌱😭',
          'Thiếu Gibberellin/Auxin thì lóng thân không vươn dài được đâu em — vẫn lùn tịt khỏi tới đỉnh tường nhé 🧬🤡',
          'Cây đậu lùn ngang đầu gối thế kia mà đòi bắc lên tường hả Tèo?! 🤡📏',
          '🌱 CÂY VẪN LÙN TỊT!',
          'Gibberellin / Auxin chưa ở mức CAO nên lóng thân đậu Hà Lan vẫn ngắn cũn cỡn không tới đỉnh tường 🤡'
        );
        return;
      }

      // Bước 2 thành công! Cây đậu vươn dài nằm bẹp dưới đất như dây khoai lang
      mutatedStep = 2;
      closeGeneModal();
      sfx.combine();
      peaEl.style.display = 'none';
      groundVineEl.style.display = 'block';
      teo.setMood(
        'troll',
        'Thành dây đậu Hà Lan (Aa) mềm dài có tua cuốn rồi!! Cơ mà nó đang bò bẹp dưới đất... cần chiếu ánh sáng lên ĐỈNH TƯỜNG kích thích hướng sáng dương! ☀️🪞'
      );
    });

    // Bấm chậu cây đậu / dây đậu dưới đất
    ctx.on(peaEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy || mutatedStep >= 2) return;
      sfx.click();
      geneModalOpen = true;
      geneModalEl.classList.add('show');
    });

    ctx.on(groundVineEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished() || busy) return;
      teo.say('Dây đậu có tua cuốn rồi nhưng đang bò bẹp dưới đất! Kiếm 🪞 Tấm Gương chiếu ánh sáng nghiêng lên ĐỈNH TƯỜNG để kích thích tính hướng sáng dương!');
    });

    // Bước 3: Nhặt 🪞 Tấm Gương trong Thùng Rác -> Chiếu sáng lên Đỉnh Tường hoặc Mặt Trời!
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (tookMirror) {
          teo.say('Thùng rác hết đồ rồi!');
          return;
        }
        tookMirror = true;
        inventory.add({
          id: 'guong',
          name: 'Tấm Gương',
          icon: '🪞',
          desc: 'Chiếu phản xạ ánh sáng Mặt Trời lên đỉnh tường để kích thích tính hướng sáng dương của dây đậu!'
        });
        teo.say('Nhặt được 🪞 Tấm Gương trong thùng rác! Dùng để chiếu ánh sáng nghiêng lên Đỉnh Tường Trái xem sao!');
      },
      { allowWithItem: true }
    );

    const activatePhototropism = () => {
      if (ctx.isFinished() || busy) return false;
      if (mutatedStep < 2) {
        sfx.blip();
        teo.say('Cây đậu thân lùn (aa) chiếu sáng cũng chỉ mọc đứng tại chỗ chứ không leo tường được đâu! Bấm vào chậu đậu sửa Gene Le trước đi 🫛🧬');
        return false;
      }

      // THÀNH CÔNG: Tua cuốn bám chặt lên bức tường vắt qua bảng Nội Quy -> Tèo trèo vào trường!
      busy = true;
      ctx.finish();
      inventory.remove('guong');
      sfx.combine();

      const wallEl = ctx.backdropEl.querySelector('#left-wall');
      const sRect = stageEl.getBoundingClientRect();
      const wRect = wallEl.getBoundingClientRect();
      sunbeamEl.style.left = `${Math.round(wRect.left - sRect.left + wRect.width * 0.34)}px`;
      sunbeamEl.style.top = `${Math.round(wRect.top - sRect.top - 95)}px`;
      sunbeamEl.style.display = 'block';

      teo.setMood('troll', 'Ánh sáng chiếu lên đỉnh tường rồi — tính hướng sáng dương kích hoạt, tua cuốn bám tường vươn lên kìa!! ☀️🫛');

      ctx.run(async () => {
        await ctx.wait(700);
        groundVineEl.style.display = 'none';
        wallVineEl.style.display = 'block';
        bioTeacher.setMood('shock', 'Ớ?! Đột biến Aa + hướng sáng dương thành công ngay trước mắt thầy luôn hả?! 🤯🫛');
        sfx.blip();
        await ctx.wait(900);
        await teo.moveTo({ left: '28%', duration: 650 });
        await teo.moveTo({ left: '31%', bottom: '47%', duration: 850 });
        principal.setMood(
          'dizzy',
          'Ủa... cây đậu Hà Lan thân lùn ngoài bụi cây từ bao giờ hóa thành dây leo cho thằng Tèo trèo qua tường vậy?! 🤯🫛'
        );
        await teo.moveTo({ left: '36%', bottom: '34%', duration: 500 });
        await teo.fadeOut(400);
        ctx.win(
          '🫛 HẬU DUỆ MENDEL HỌC ĐƯỜNG!',
          'Đột biến sai nghĩa ACC → GCC, hạ Lignin, tăng Gibberellin/Auxin và chiếu sáng hướng sáng dương — biến cây đậu thân lùn (aa) thành dây leo bám tường đưa Tèo vào lớp ngon ơ 🤡🧬'
        );
      });
    };

    scene.hotspot('#left-wall').onUse('guong', activatePhototropism, { consume: false });
    scene.hotspot('#sky-sun').onUse('guong', activatePhototropism, { consume: false });

    scene.hotspot('#left-wall').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say('Tường cao vút không có thang đâu — thử biến chậu cây đậu Hà Lan cạnh bảng Nội Quy thành dây leo xem!');
    });

    // Thoại Thầy KHTN (đang thí nghiệm Mendel) & Bác Bảo Vệ (vô tri hoàn toàn)
    const bioLines = [
      'Chậu đậu Hà Lan này mang kiểu gene đồng hợp lặn aa nên thân lùn tịt — do codon ACC tạo Threonine làm hỏng enzyme Gibberellin đó! 🫛🔬',
      'Thay thế nu ngay codon UGG sẽ thành mã kết thúc sớm (Nonsense), còn thêm hay bớt 1 nu là dịch khung mất mã kết thúc UAA liền!',
      'Muốn thành dây leo mềm dài qua tường thì phải sửa ACC → GCC (Aa), hạ Lignin thấp xuống và tăng Gibberellin/Auxin cao lên, rồi chiếu sáng nghiêng kích hoạt hướng sáng dương ☀️'
    ];
    let bioIdx = 0;
    bioTeacher.onClick(() => {
      if (ctx.isFinished() || busy) return;
      bioTeacher.say(bioLines[bioIdx]);
      bioIdx = (bioIdx + 1) % bioLines.length;
    });
    bioTeacher.onUse(
      'guong',
      () => {
        if (ctx.isFinished() || busy) return false;
        sfx.click();
        bioTeacher.say('Chiếu gương lên đỉnh tường để kích thích tính hướng sáng dương cho dây đậu đi chứ rọi thầy làm gì! 🔬☀️');
        return false;
      },
      { consume: false }
    );

    const guardLines = [
      '... (Tui bảo vệ vô tri mà, Sinh học với chậu đậu hỏi Thầy KHTN đứng bên cạnh kìa 🗿)',
      'Tui chỉ biết ngồi chốt nhìn cổng thôi chứ không biết codon là cái gì đâu...',
      'Chúc cháu giải được bài Sinh học của Thầy KHTN nha 🤡'
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (ctx.isFinished() || busy) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });

    const caughtAtGate = () => {
      if (ctx.isFinished() || busy) return;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage();
      teo.setMood('cry', 'Á cổng có điện + Thầy đứng ngay đây!! ⚡😭');
      principal.setMood('rage', 'Đừng hòng qua cổng chính hôm nay nha Tèo!! 📏');
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose('⚡ CỔNG ĐIỆN 220V!', 'Cổng chính vừa khóa điện vừa có Thầy canh — thử đột biến cây đậu Hà Lan leo tường đi 🤡');
      });
    };

    principal.onClick(caughtAtGate);
    principal.onUse('guong', () => {
      if (ctx.isFinished() || busy) return false;
      ctx.finish();
      sfx.zap();
      teo.setMood('cry', 'Á lỡ rọi gương vô mắt Thầy rồi!! 😭');
      principal.setMood('rage', 'DÁM CHIẾU GƯƠNG CHÓI MẮT THẦY HẢ TÈO?! GHI SỔ ĐẦU BÀI!! 🤬📏');
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose('🪞 CHIẾU NHẦM MẮT THẦY!', 'Gương dùng để chiếu ánh sáng lên Đỉnh Tường Trái chứ ai đi rọi thẳng mặt Thầy Hiệu Trưởng 🤡');
      });
    });

    scene.hotspot('#gate-doors').onClick(caughtAtGate);
    scene.hotspot('#gate-lock').onClick(caughtAtGate);
    scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say('Nội quy: "Cấm mang thang chữ H, nhưng không cấm thí nghiệm lai tạo & đột biến đậu Hà Lan của Mendel" 📜🤡');
    });
    scene.hotspot('#foreground-bushes').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say('Chậu Cây Đậu Hà Lan thân lùn (aa) đặt ngay cạnh bảng Nội Quy kia kìa — bấm vào nó để sửa gene!');
    });
  }
};
