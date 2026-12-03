export const level39 = {
  id: 'level_39',
  category: 'academic',
  title: { vi: 'Màn 39: Đột Biến Đậu Hà Lan', en: 'Level 39: Mendel Pea Gene Hack' },
  hint: {
    vi: 'Cổng khóa, Thầy canh... thử nghiên cứu chậu Cây Đậu Hà Lan thân lùn (aa) cạnh bảng Nội Quy xem kiến thức Mendel có cứu nổi Tèo không! 🫛🧬',
    en: 'Gate locked, Principal on patrol... inspect that dwarf Pea Plant (aa) by the Ruleboard and see if Mendel\'s genetics can save Tèo! 🫛🧬'
  },
  hints: [
    {
      vi: 'Cổng trước khóa điện và Thầy đứng sát bên rồi! Hãy bấm vào chậu Cây Đậu Hà Lan thân lùn (#m39-pea-plant) cạnh bảng Nội Quy để mở Phòng Lab chỉnh sửa Gene Le.',
      en: 'The front gate is electrified and the Principal is right beside it! Click the dwarf Pea Plant pot (#m39-pea-plant) next to the Ruleboard to open the Le Gene Editing Lab.'
    },
    {
      vi: 'Chuẩn Mendel: 1) Chọn "Thay thế 1 cặp nu" và bấm đúng codon ACC (vị trí thứ 4) để đổi thành GCC (Alanine) — đừng chọn Mất/Thêm (Dịch khung) hay bấm nhầm UGG (Vô nghĩa)! 2) Đặt Lignin = THẤP và Gibberellin/Auxin = CAO. 3) Lấy Gương trong Thùng Rác chiếu sáng lên đỉnh tường kích hoạt hướng sáng dương!',
      en: 'Mendel protocol: 1) Select "Substitute 1 base" and click codon ACC (4th position) to mutate it to GCC (Alanine)—don\'t pick Delete/Insert (Frameshift) or hit UGG (Nonsense)! 2) Set Lignin = LOW and Gibberellin/Auxin = HIGH. 3) Grab the Mirror in the Trash Can and shine sunlight onto the top of the wall for positive phototropism!'
    },
    {
      text: {
        vi: '1) Bấm chậu Cây Đậu Hà Lan -> chọn "Thay thế 1 cặp nu" -> bấm codon ACC để đổi thành GCC.\n2) Đặt Lignin = THẤP, Gibberellin/Auxin = CAO -> Kích hoạt Biểu Hiện Gene.\n3) Lục Thùng Rác (#trash-can) lấy 🪞 Tấm Gương rồi dùng lên Bức Tường Trái (#left-wall) để dây đậu leo vắt qua bảng Nội Quy!',
        en: '1) Click the Pea Plant pot -> pick "Substitute 1 base" -> click codon ACC to mutate to GCC.\n2) Set Lignin = LOW, Gibberellin/Auxin = HIGH -> Activate Gene Expression.\n3) Search Trash Can (#trash-can) for 🪞 Mirror and use it on the Left Wall (#left-wall) so the vine climbs right over the Ruleboard!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.geneModalOpen) {
          if (!s.missenseDone) {
            if (s.selectedMut !== 'sub') {
              return [{ el: '#m39-mut-missense', label: ctx.L('1️⃣ Chọn Thay thế 1 cặp nu!', '1️⃣ Pick Substitute 1 base!') }];
            }
            return [{ el: '#m39-codon-3', label: ctx.L('1️⃣ Bấm vào codon ACC!', '1️⃣ Click codon ACC!') }];
          }
          if (s.ligninVal !== 'low') {
            return [{ el: '.m39-lignin-btn[data-val="low"]', label: ctx.L('2️⃣ Đặt Lignin = THẤP', '2️⃣ Set Lignin = LOW') }];
          }
          if (s.auxinVal !== 'high') {
            return [{ el: '.m39-auxin-btn[data-val="high"]', label: ctx.L('2️⃣ Đặt Gibberellin = CAO', '2️⃣ Set Gibberellin = HIGH') }];
          }
          return [{ el: '#m39-apply-gene', label: ctx.L('2️⃣ Kích hoạt Biểu Hiện Gene!', '2️⃣ Activate Gene Expression!') }];
        }

        if (s.mutatedStep < 2) {
          return [{ el: s.peaEl, label: ctx.L('1️⃣ Bấm chậu Đậu Hà Lan!', '1️⃣ Click the Pea Plant!') }];
        }

        if (!inv.has('guong')) {
          return [{ el: '#trash-can', label: ctx.L('3️⃣ Lục Thùng Rác lấy Gương', '3️⃣ Search Trash for Mirror') }];
        }
        if (inv.getSelected()?.id !== 'guong') {
          return [{ selector: '.tk-inv-slot[data-item-id="guong"]', label: ctx.L('3️⃣ Chọn 🪞 Tấm Gương', '3️⃣ Select 🪞 Mirror') }];
        }
        return [{ el: '#left-wall', label: ctx.L('3️⃣ Chiếu sáng lên Đỉnh Tường!', '3️⃣ Shine light on Wall Top!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Tui bảo vệ vô tri mà, hỏi mấy cái gene gì đó qua hỏi Thầy KHTN đứng bên chậu đậu kìa 🗿)',
        en: '... (I\'m just a clueless guard, ask the Science Teacher standing by the pea pot about genes and stuff 🗿)'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Thầy đứng canh ngay cổng rồi... giá mà đột biến được chậu Cây Đậu Hà Lan thân lùn kia thành dây leo vắt qua tường nhỉ 🫛🧬',
        en: 'The Principal is camping the gate... if only I could mutate that dwarf Pea Plant into a vine climbing over the wall 🫛🧬'
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '07:45 rồi Tèo! Hôm nay không có thang chữ H đâu mà trèo, đừng hòng qua cổng nhé!! 📏',
        en: "07:45 already, Tèo! No H-letter ladder to save you today—forget getting past this gate!! 📏"
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    // Thầy KHTN đứng sẵn ngoài sân bên cạnh chậu Đậu Hà Lan làm thí nghiệm Mendel
    const bioTeacher = ctx.spawn('science_teacher', {
      left: '38%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: L(
        'Thầy đang nghiên cứu thí nghiệm Mendel trên chậu Đậu Hà Lan thân lùn (aa) ngoài sân đây! 🫛🔬',
        "I'm out here running Mendel's genetics experiment on this dwarf Pea Plant (aa)! 🫛🔬"
      )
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
    hud.setBadge(L('⏰ 07:45 (TRỄ!)', '⏰ 07:45 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 31/03/20XX', 'Tue, 31/03/20XX')
    });

    // Chậu Cây Đậu Hà Lan thân lùn (aa): thân thấp lúp xúp, lá kép xanh, hoa trắng nhỏ
    const peaEl = document.createElement('div');
    peaEl.id = 'm39-pea-plant';
    peaEl.title = L('Chậu Cây Đậu Hà Lan thân lùn (aa) — Bấm để chỉnh sửa gene Le', 'Dwarf Pea Plant (aa) — Click to edit Le gene');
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
    groundVineEl.title = L('Dây đậu Hà Lan đột biến (Aa) — đang bò bẹp dưới đất!', 'Mutated Pea Vine (Aa) — creeping flat along the ground!');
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
          <span>${L('🧬 PHÒNG LAB CHỈNH SỬA GENE ĐẬU HÀ LAN (MENDEL)', '🧬 MENDEL PEA GENE EDITING LAB')}</span>
          <button type="button" id="m39-gene-close" class="tk-btn">${L('✖ Đóng', '✖ Close')}</button>
        </div>

        <div class="m39-seq-box">
          <div class="m39-seq-label">${L('Chuỗi mRNA mục tiêu (gene <i>Le</i> quy định chiều cao thân):', 'Target mRNA sequence (stem-height gene <i>Le</i>):')}</div>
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
          <div id="m39-seq-status" class="m39-seq-status">${L('Kiểu gene: <b>aa</b> — Thân lùn (Codon ACC tạo Threonine làm hỏng enzyme Gibberellin)', 'Genotype: <b>aa</b> — Dwarf stem (Codon ACC encodes Threonine, breaking Gibberellin enzyme)')}</div>
          <div id="m39-mut-guide" class="m39-mut-guide">${L('Bước 1: Chọn 1 công cụ đột biến bên dưới, rồi bấm vào codon trên chuỗi mRNA!', 'Step 1: Pick a mutation tool below, then click a codon on the mRNA strand!')}</div>
        </div>

        <div class="m39-step-block">
          <div class="m39-step-title">${L('Bước 1 — Chọn công cụ đột biến điểm:', 'Step 1 — Pick a point-mutation tool:')}</div>
          <div class="m39-mut-grid">
            <button type="button" id="m39-mut-del" class="m39-mut-btn" data-mut="del">
              <b>${L('✂️ Mất 1 cặp nu', '✂️ Delete 1 base')}</b>
              <small>${L('Xóa 1 nucleotide', 'Remove 1 nucleotide')}</small>
            </button>
            <button type="button" id="m39-mut-ins" class="m39-mut-btn" data-mut="ins">
              <b>${L('➕ Thêm 1 cặp nu', '➕ Insert 1 base')}</b>
              <small>${L('Chèn 1 nucleotide', 'Insert 1 nucleotide')}</small>
            </button>
            <button type="button" id="m39-mut-missense" class="m39-mut-btn" data-mut="sub">
              <b>${L('🔄 Thay thế 1 cặp nu', '🔄 Substitute 1 base')}</b>
              <small>${L('Thay 1 nucleotide tại codon', 'Swap 1 nucleotide in codon')}</small>
            </button>
          </div>
        </div>

        <div id="m39-step2-block" class="m39-step-block disabled">
          <div class="m39-step-title">${L('Bước 2 — Chỉnh mức biểu hiện Gene (Operon / Hormone):', 'Step 2 — Tune Gene Expression (Hormones):')}</div>
          <div class="m39-hormone-row">
            <span>${L('🪵 <b>Lignin</b> (Độ cứng thành tế bào):', '🪵 <b>Lignin</b> (Cell-wall rigidity):')}</span>
            <div class="m39-pill-group">
              <button type="button" class="m39-pill m39-lignin-btn" data-val="low">${L('Thấp', 'Low')}</button>
              <button type="button" class="m39-pill m39-lignin-btn active" data-val="mid">${L('Trung bình', 'Medium')}</button>
              <button type="button" class="m39-pill m39-lignin-btn" data-val="high">${L('Cao', 'High')}</button>
            </div>
          </div>
          <div class="m39-hormone-row">
            <span>${L('🌱 <b>Gibberellin / Auxin</b> (Vươn dài lóng):', '🌱 <b>Gibberellin / Auxin</b> (Stem elongation):')}</span>
            <div class="m39-pill-group">
              <button type="button" class="m39-pill m39-auxin-btn" data-val="low">${L('Thấp', 'Low')}</button>
              <button type="button" class="m39-pill m39-auxin-btn active" data-val="mid">${L('Trung bình', 'Medium')}</button>
              <button type="button" class="m39-pill m39-auxin-btn" data-val="high">${L('Cao', 'High')}</button>
            </div>
          </div>
          <button type="button" id="m39-apply-gene" class="tk-btn tk-btn-primary" style="width:100%;justify-content:center;margin-top:8px;">
            ${L('⚡ Kích hoạt Biểu Hiện Gene!', '⚡ Activate Gene Expression!')}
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
          del: L(
            '✂️ Đã chọn Mất 1 cặp nu — bấm vào codon trên chuỗi mRNA để cắt!',
            '✂️ Selected Delete 1 base — click any codon on the mRNA strand to snip!'
          ),
          ins: L(
            '➕ Đã chọn Thêm 1 cặp nu — bấm vào codon trên chuỗi mRNA để chèn!',
            '➕ Selected Insert 1 base — click any codon on the mRNA strand to insert!'
          ),
          sub: L(
            '🔄 Đã chọn Thay thế 1 cặp nu — bấm đúng codon cần sửa trên chuỗi mRNA!',
            '🔄 Selected Substitute 1 base — click the exact codon to fix on the mRNA strand!'
          )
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
          mutGuideEl.textContent = L(
            '⚠️ Chọn 1 công cụ đột biến bên dưới trước khi bấm vào codon nha!',
            '⚠️ Select a mutation tool below before clicking a codon!'
          );
          return;
        }

        // 1. Mất 1 cặp nu ở bất kỳ vị trí nào -> Đột biến dịch khung (Frameshift), mất UAA -> Chết héo!
        if (selectedMut === 'del') {
          failWithBioTroll(
            'wilted',
            L(
              `Á mất 1 cặp nu tại ${codon} làm dịch khung mất luôn mã kết thúc UAA — cây đậu chết héo rồi!! 🥀😭`,
              `Ack, deleting 1 base at ${codon} caused a frameshift and wiped the UAA stop codon—the pea plant wilted!! 🥀😭`
            ),
            L(
              'Đột biến dịch khung (Frameshift)! Mất 1 cặp nu là mất luôn mã kết thúc UAA phía cuối — cây đậu chết héo là đúng rồi 🧬🤡',
              'Frameshift mutation! Deleting 1 base ruins the downstream reading frame and kills the UAA stop codon—no wonder it wilted 🧬🤡'
            ),
            L('Học Sinh học kiểu gì mà làm chết luôn cây đậu Mendel vậy Tèo?! Đứng ngoài!! 📏', 'How do you fail Biology so hard you kill Mendel\'s pea plant, Tèo?! Stay outside!! 📏'),
            L('🧬 DỊCH KHUNG (MẤT 1 CẶP NU)!', '🧬 FRAMESHIFT (BASE DELETION)!'),
            L(
              'Chọn "Mất 1 cặp nu" gây đột biến dịch khung (Frameshift), làm mất mã kết thúc UAA khiến cây đậu biến dạng chết héo 🤡',
              'Picking "Delete 1 base" triggered a frameshift mutation, wiping out the UAA stop codon and killing the plant 🤡'
            )
          );
          return;
        }

        // 2. Thêm 1 cặp nu ở bất kỳ vị trí nào -> Đột biến dịch khung (Frameshift), mất UAA -> Biến dạng chết héo!
        if (selectedMut === 'ins') {
          failWithBioTroll(
            'blob',
            L(
              `Á thêm 1 cặp nu tại ${codon} cũng dịch khung mất mã kết thúc UAA — cây biến dạng héo quắt luôn!! 😭`,
              `Ack, inserting 1 base at ${codon} also frameshifted out the UAA stop codon—mutated into a withered blob!! 😭`
            ),
            L(
              'Thêm 1 cặp nu cũng gây đột biến dịch khung (Frameshift), phá hỏng toàn bộ trình tự và mất mã kết thúc UAA nhé em 🧬🤡',
              'Inserting 1 base also triggers a frameshift mutation, scrambling the sequence and losing the UAA stop codon 🧬🤡'
            ),
            L('Làm biến dạng luôn cây đậu trường rồi còn đòi vào lớp hả Tèo?! 📏', 'You turned the school pea plant into a mutant blob and still expect to enter?! 📏'),
            L('🧬 DỊCH KHUNG (THÊM 1 CẶP NU)!', '🧬 FRAMESHIFT (BASE INSERTION)!'),
            L(
              'Chọn "Thêm 1 cặp nu" cũng gây đột biến dịch khung (Frameshift), làm mất mã kết thúc UAA khiến cây đậu biến dạng chết héo 🤡',
              'Picking "Insert 1 base" also triggered a frameshift mutation, erasing the UAA stop codon and withering the plant 🤡'
            )
          );
          return;
        }

        // 3. Thay thế 1 cặp nu nhưng bấm nhầm UGG (vị trí thứ 3) -> Mã kết thúc sớm (Nonsense)!
        if (idx === 2) {
          btn.textContent = 'UAG';
          failWithBioTroll(
            'wilted',
            L(
              'Á thay thế nhầm ngay UGG biến thành mã kết thúc sớm UAG — protein cụt ngủn, cây chết đứng luôn rồi!! 💀😭',
              'Ack, substituted UGG into premature stop codon UAG—truncated protein, plant died on the spot!! 💀😭'
            ),
            L(
              'Đột biến vô nghĩa (Nonsense)! Đổi UGG thành mã kết thúc sớm UAA/UAG/UGA là chuỗi polypeptide bị cắt cụt ngay lập tức 🧬🤡',
              'Nonsense mutation! Mutating UGG into a premature stop codon (UAA/UAG/UGA) truncates the polypeptide immediately 🧬🤡'
            ),
            L('Chết đứng như cây đậu của em luôn đi Tèo!! 🤡📏', 'Stand frozen outside just like your dead pea plant, Tèo!! 🤡📏'),
            L('💀 ĐỘT BIẾN VÔ NGHĨA (NONSENSE)!', '💀 NONSENSE MUTATION!'),
            L(
              'Thay thế nhầm vào codon UGG biến thành mã kết thúc sớm (UAA/UAG/UGA), chuỗi protein bị cắt cụt làm cây đậu chết đứng 🤡',
              'Substituting codon UGG turned it into a premature stop codon (UAA/UAG/UGA), truncating the protein and killing the plant 🤡'
            )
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
          seqStatusEl.innerHTML = L(
            '✅ Kiểu gene: <b>Aa</b> — Thân cao leo giàn (Khôi phục enzyme Gibberellin & tua cuốn!)',
            '✅ Genotype: <b>Aa</b> — Tall climbing vine (Restored Gibberellin enzyme & tendrils!)'
          );
          seqStatusEl.classList.add('ok');
          mutGuideEl.textContent = L(
            '🎉 Đột biến sai nghĩa ACC → GCC (Alanine) thành công! Giờ chỉnh hormone ở Bước 2!',
            '🎉 Missense mutation ACC → GCC (Alanine) succeeded! Now tune hormones in Step 2!'
          );
          step2BlockEl.classList.remove('disabled');
          geneModalEl.querySelector('#m39-mut-missense').classList.add('done');
          return;
        }

        // Các codon khác (AUG, GCU, CUA, UAA): nhắc tìm đúng codon gây hỏng Gibberellin
        sfx.click();
        mutGuideEl.textContent = L(
          `Codon ${codon} không phải chỗ làm hỏng enzyme Gibberellin! Nhìn trạng thái trên kia xem codon nào tạo Threonine kìa 👀`,
          `Codon ${codon} isn't the broken Gibberellin site! Check the status above to see which codon encodes Threonine 👀`
        );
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
          L(
            'RẮC!! Lignin cao làm thân đậu giòn như que củi — vừa leo là gãy đôi luôn rồi!! 🪵💥',
            'SNAP!! High Lignin made the stem brittle like dry twigs—snapped in half the moment it grew!! 🪵💥'
          ),
          L(
            'Đột biến sang GCC chuẩn rồi mà để Lignin cao thì thành tế bào giòn rụm, uốn phát gãy rắc ngay 🧬🤡',
            'Mutating to GCC was right, but keeping Lignin high makes cell walls too stiff—snaps right off when bending 🧬🤡'
          ),
          L('Cây gãy làm đôi rồi kìa Tèo, hết đường leo tường nhé!! 📏', 'Your plant snapped in two, Tèo—no climbing that wall!! 📏'),
          L('🪵 THÂN GIÒN GÃY RẮC!', '🪵 BRITTLE STEM SNAPPED!'),
          L(
            'Để Lignin ở mức Trung bình/Cao khiến thân đậu quá cứng giòn, gãy rắc khi leo — hãy kéo Lignin về THẤP 🤡',
            'Leaving Lignin at Medium/High makes the stem rigid and brittle so it snaps—set Lignin to LOW 🤡'
          )
        );
        return;
      }

      if (auxinVal !== 'high') {
        failWithBioTroll(
          'stunted',
          L(
            'Ủa đổi sang Aa rồi mà quên tăng Gibberellin nên cây đậu vẫn lùn tịt như cũ!! 🌱😭',
            'Wait, mutated to Aa yet forgot to boost Gibberellin—the pea plant is still tiny!! 🌱😭'
          ),
          L(
            'Thiếu Gibberellin/Auxin thì lóng thân không vươn dài được đâu em — vẫn lùn tịt khỏi tới đỉnh tường nhé 🧬🤡',
            "Without high Gibberellin/Auxin, internodes won't elongate—it stays short and nowhere near the wall top 🧬🤡"
          ),
          L('Cây đậu lùn ngang đầu gối thế kia mà đòi bắc lên tường hả Tèo?! 🤡📏', 'A knee-high pea sprout reaching the top of the wall?! Nice try, Tèo 🤡📏'),
          L('🌱 CÂY VẪN LÙN TỊT!', '🌱 STILL STUNTED!'),
          L(
            'Gibberellin / Auxin chưa ở mức CAO nên lóng thân đậu Hà Lan vẫn ngắn cũn cỡn không tới đỉnh tường 🤡',
            'Gibberellin / Auxin was not set to HIGH, so the pea stem stayed way too short to climb the wall 🤡'
          )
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
        L(
          'Thành dây đậu Hà Lan (Aa) mềm dài có tua cuốn rồi!! Cơ mà nó đang bò bẹp dưới đất... cần chiếu ánh sáng lên ĐỈNH TƯỜNG kích thích hướng sáng dương! ☀️🪞',
          'Got a long flexible Pea Vine (Aa) with tendrils!! Except it\'s crawling flat on the ground... gotta shine sunlight onto the WALL TOP to trigger positive phototropism! ☀️🪞'
        )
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
      teo.say(
        L(
          'Dây đậu có tua cuốn rồi nhưng đang bò bẹp dưới đất! Kiếm 🪞 Tấm Gương chiếu ánh sáng nghiêng lên ĐỈNH TƯỜNG để kích thích tính hướng sáng dương!',
          'The vine has tendrils, but it\'s sprawling on the ground! Find a 🪞 Mirror to reflect sunlight onto the WALL TOP for positive phototropism!'
        )
      );
    });

    // Bước 3: Nhặt 🪞 Tấm Gương trong Thùng Rác -> Chiếu sáng lên Đỉnh Tường hoặc Mặt Trời!
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.isFinished() || busy) return;
        if (tookMirror) {
          teo.say(L('Thùng rác hết đồ rồi!', 'Trash can is empty now!'));
          return;
        }
        tookMirror = true;
        inventory.add({
          id: 'guong',
          name: L('Tấm Gương', 'Mirror'),
          icon: '🪞',
          desc: L(
            'Chiếu phản xạ ánh sáng Mặt Trời lên đỉnh tường để kích thích tính hướng sáng dương của dây đậu!',
            'Reflects sunlight onto the top of the wall to trigger positive phototropism in the pea vine!'
          )
        });
        teo.say(
          L(
            'Nhặt được 🪞 Tấm Gương trong thùng rác! Dùng để chiếu ánh sáng nghiêng lên Đỉnh Tường Trái xem sao!',
            'Found a 🪞 Mirror in the trash can! Use it to bounce sunlight onto the Left Wall top!'
          )
        );
      },
      { allowWithItem: true }
    );

    const activatePhototropism = () => {
      if (ctx.isFinished() || busy) return false;
      if (mutatedStep < 2) {
        sfx.blip();
        teo.say(
          L(
            'Cây đậu thân lùn (aa) chiếu sáng cũng chỉ mọc đứng tại chỗ chứ không leo tường được đâu! Bấm vào chậu đậu sửa Gene Le trước đi 🫛🧬',
            'Shining light on a dwarf (aa) pea plant won\'t make it climb! Click the pea pot and edit the Le gene first 🫛🧬'
          )
        );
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

      teo.setMood(
        'troll',
        L(
          'Ánh sáng chiếu lên đỉnh tường rồi — tính hướng sáng dương kích hoạt, tua cuốn bám tường vươn lên kìa!! ☀️🫛',
          'Sunlight hit the wall top—positive phototropism activated, the tendrils are climbing right up!! ☀️🫛'
        )
      );

      ctx.run(async () => {
        await ctx.wait(700);
        groundVineEl.style.display = 'none';
        wallVineEl.style.display = 'block';
        bioTeacher.setMood(
          'shock',
          L(
            'Ớ?! Đột biến Aa + hướng sáng dương thành công ngay trước mắt thầy luôn hả?! 🤯🫛',
            'Whoa?! Aa mutation + positive phototropism succeeded right before my eyes?! 🤯🫛'
          )
        );
        sfx.blip();
        await ctx.wait(900);
        await teo.moveTo({ left: '28%', duration: 650 });
        await teo.moveTo({ left: '31%', bottom: '47%', duration: 850 });
        principal.setMood(
          'dizzy',
          L(
            'Ủa... cây đậu Hà Lan thân lùn ngoài bụi cây từ bao giờ hóa thành dây leo cho thằng Tèo trèo qua tường vậy?! 🤯🫛',
            'Wait... since when did that dwarf pea plant turn into a giant vine for Tèo to climb over the wall?! 🤯🫛'
          )
        );
        await teo.moveTo({ left: '36%', bottom: '34%', duration: 500 });
        await teo.fadeOut(400);
        ctx.win(
          L('🫛 HẬU DUỆ MENDEL HỌC ĐƯỜNG!', '🫛 CAMPUS HEIR OF MENDEL!'),
          L(
            'Đột biến sai nghĩa ACC → GCC, hạ Lignin, tăng Gibberellin/Auxin và chiếu sáng hướng sáng dương — biến cây đậu thân lùn (aa) thành dây leo bám tường đưa Tèo vào lớp ngon ơ 🤡🧬',
            'Missense mutation ACC → GCC, low Lignin, high Gibberellin/Auxin, plus positive phototropism—turned a dwarf pea (aa) into a wall-climbing vine for Tèo 🤡🧬'
          )
        );
      });
    };

    scene.hotspot('#left-wall').onUse('guong', activatePhototropism, { consume: false });
    scene.hotspot('#sky-sun').onUse('guong', activatePhototropism, { consume: false });

    scene.hotspot('#left-wall').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say(
        L(
          'Tường cao vút không có thang đâu — thử biến chậu cây đậu Hà Lan cạnh bảng Nội Quy thành dây leo xem!',
          'The wall is sky-high with no ladder—try mutating that Pea Plant by the Ruleboard into a climbing vine!'
        )
      );
    });

    // Thoại Thầy KHTN (đang thí nghiệm Mendel) & Bác Bảo Vệ (vô tri hoàn toàn)
    const bioLines = [
      L(
        'Chậu đậu Hà Lan này mang kiểu gene đồng hợp lặn aa nên thân lùn tịt — do codon ACC tạo Threonine làm hỏng enzyme Gibberellin đó! 🫛🔬',
        'This pea pot is homozygous recessive aa so it stays dwarf—because codon ACC codes for Threonine, breaking the Gibberellin enzyme! 🫛🔬'
      ),
      L(
        'Thay thế nu ngay codon UGG sẽ thành mã kết thúc sớm (Nonsense), còn thêm hay bớt 1 nu là dịch khung mất mã kết thúc UAA liền!',
        'Substituting codon UGG turns it into a premature stop (Nonsense), while adding or deleting 1 base frameshifts away the UAA stop codon!'
      ),
      L(
        'Muốn thành dây leo mềm dài qua tường thì phải sửa ACC → GCC (Aa), hạ Lignin thấp xuống và tăng Gibberellin/Auxin cao lên, rồi chiếu sáng nghiêng kích hoạt hướng sáng dương ☀️',
        'To grow a long flexible wall-climbing vine, fix ACC → GCC (Aa), lower Lignin, raise Gibberellin/Auxin, then angle light onto the wall for positive phototropism ☀️'
      )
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
        bioTeacher.say(
          L(
            'Chiếu gương lên đỉnh tường để kích thích tính hướng sáng dương cho dây đậu đi chứ rọi thầy làm gì! 🔬☀️',
            'Aim the mirror at the wall top to trigger phototropism in the vine—stop blinding me! 🔬☀️'
          )
        );
        return false;
      },
      { consume: false }
    );

    const guardLines = [
      L(
        '... (Tui bảo vệ vô tri mà, Sinh học với chậu đậu hỏi Thầy KHTN đứng bên cạnh kìa 🗿)',
        '... (I\'m a clueless guard—ask the Science Teacher next to the pea pot about Biology 🗿)'
      ),
      L(
        'Tui chỉ biết ngồi chốt nhìn cổng thôi chứ không biết codon là cái gì đâu...',
        'I only know how to sit in my booth, no clue what a codon is...'
      ),
      L('Chúc cháu giải được bài Sinh học của Thầy KHTN nha 🤡', 'Good luck passing the Science Teacher\'s Biology quiz kiddo 🤡')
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
      teo.setMood('cry', L('Á cổng có điện + Thầy đứng ngay đây!! ⚡😭', 'Ow, 220V gate + Principal right here!! ⚡😭'));
      principal.setMood('rage', L('Đừng hòng qua cổng chính hôm nay nha Tèo!! 📏', 'No way you\'re crossing the front gate today, Tèo!! 📏'));
      ctx.run(async () => {
        await ctx.wait(800);
        ctx.lose(
          L('⚡ CỔNG ĐIỆN 220V!', '⚡ 220V ELECTRIC GATE!'),
          L(
            'Cổng chính vừa khóa điện vừa có Thầy canh — thử đột biến cây đậu Hà Lan leo tường đi 🤡',
            'The front gate is electrified and guarded—mutate the Pea Plant to climb over the wall instead 🤡'
          )
        );
      });
    };

    principal.onClick(caughtAtGate);
    principal.onUse('guong', () => {
      if (ctx.isFinished() || busy) return false;
      ctx.finish();
      sfx.zap();
      teo.setMood('cry', L('Á lỡ rọi gương vô mắt Thầy rồi!! 😭', 'Oops, I reflected sunlight right into his eyes!! 😭'));
      principal.setMood('rage', L('DÁM CHIẾU GƯƠNG CHÓI MẮT THẦY HẢ TÈO?! GHI SỔ ĐẦU BÀI!! 🤬📏', 'BLINDING ME WITH A MIRROR, TÈO?! DETENTION!! 🤬📏'));
      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(
          L('🪞 CHIẾU NHẦM MẮT THẦY!', '🪞 BLINDED THE PRINCIPAL!'),
          L(
            'Gương dùng để chiếu ánh sáng lên Đỉnh Tường Trái chứ ai đi rọi thẳng mặt Thầy Hiệu Trưởng 🤡',
            'The Mirror is for shining light onto the Left Wall top, not dazzling the Principal 🤡'
          )
        );
      });
    });

    scene.hotspot('#gate-doors').onClick(caughtAtGate);
    scene.hotspot('#gate-lock').onClick(caughtAtGate);
    scene.hotspot('#rules-board').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say(
        L(
          'Nội quy: "Cấm mang thang chữ H, nhưng không cấm thí nghiệm lai tạo & đột biến đậu Hà Lan của Mendel" 📜🤡',
          'Rules: "H-letter ladders are banned, though Mendel\'s pea breeding & mutation experiments are totally allowed" 📜🤡'
        )
      );
    });
    scene.hotspot('#foreground-bushes').onClick(() => {
      if (ctx.isFinished() || busy) return;
      teo.say(
        L(
          'Chậu Cây Đậu Hà Lan thân lùn (aa) đặt ngay cạnh bảng Nội Quy kia kìa — bấm vào nó để sửa gene!',
          'That dwarf Pea Plant (aa) pot is right next to the Ruleboard—click it to edit its genes!'
        )
      );
    });
  }
};
