import { observeStageLayout, worldToStage } from '../../shared/layout.js';
import { createModal, createSceneSwitchBtn } from '../../shared/ui.js';

const CHEMICALS = [
  {
    id: 'kno3',
    formula: 'KNO₃',
    name: { vi: 'Kali Nitrat', en: 'Potassium Nitrate' },
    note: { vi: 'Chất oxy hóa mạnh', en: 'Strong oxidizer' },
    danger: false,
    state: 'solid',
    color: '#f1f5f9',
    stroke: '#94a3b8'
  },
  {
    id: 'sugar',
    formula: 'C₁₂H₂₂O₁₁',
    name: { vi: 'Đường Kính', en: 'Sucrose (Sugar)' },
    note: { vi: 'Nhiên liệu giàu Cacbon', en: 'Carbon-rich fuel' },
    danger: false,
    state: 'solid',
    color: '#fef3c7',
    stroke: '#d97706'
  },
  {
    id: 'baking_soda',
    formula: 'NaHCO₃',
    name: { vi: 'Baking Soda', en: 'Baking Soda' },
    note: { vi: 'Muối nở làm bánh', en: 'Household leavening' },
    danger: false,
    state: 'solid',
    color: '#e0f2fe',
    stroke: '#0284c7'
  },
  {
    id: 'vinegar',
    formula: 'CH₃COOH',
    name: { vi: 'Giấm Ăn', en: 'Vinegar (Acetic Acid)' },
    note: { vi: 'Axit nhẹ 5%', en: 'Mild 5% acid' },
    danger: false,
    state: 'liquid',
    color: '#fcd34d',
    stroke: '#d97706'
  },
  {
    id: 'sodium',
    formula: 'Na',
    name: { vi: 'Natri Kim Loại', en: 'Metallic Sodium' },
    note: { vi: '⚠️ Kim loại kiềm cực nhạy!', en: '⚠️ Reactive alkali metal!' },
    danger: true,
    state: 'metal',
    color: '#fed7aa',
    stroke: '#ea580c'
  },
  {
    id: 'water',
    formula: 'H₂O',
    name: { vi: 'Nước Cất', en: 'Distilled Water' },
    note: { vi: 'Dung môi trung tính', en: 'Neutral solvent' },
    danger: false,
    state: 'liquid',
    color: '#38bdf8',
    stroke: '#0284c7'
  }
];

function getChemSvg(id, cls = 'm66-chem-svg') {
  switch (id) {
    case 'kno3':
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="11" y="13" width="26" height="30" rx="5" fill="#ffffff" stroke="#0f172a" stroke-width="3"/>
        <path d="M13 27 Q24 20 35 27 L35 40 Q35 41 33 41 L15 41 Q13 41 13 40 Z" fill="#e2e8f0"/>
        <circle cx="19" cy="34" r="1.5" fill="#64748b"/>
        <circle cx="25" cy="31" r="1.5" fill="#64748b"/>
        <circle cx="29" cy="36" r="1.5" fill="#64748b"/>
        <rect x="14" y="6" width="20" height="7" rx="2" fill="#475569" stroke="#0f172a" stroke-width="3"/>
        <rect x="15" y="17" width="18" height="8" rx="1.5" fill="#38bdf8" stroke="#0f172a" stroke-width="2"/>
      </svg>`;
    case 'sugar':
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="14" width="28" height="29" rx="6" fill="#fffbeb" stroke="#0f172a" stroke-width="3"/>
        <path d="M12 26 Q24 21 36 26 L36 40 Q36 41 34 41 L14 41 Q12 41 12 40 Z" fill="#fef08a"/>
        <rect x="14" y="7" width="20" height="7" rx="2" fill="#f59e0b" stroke="#0f172a" stroke-width="3"/>
        <rect x="15" y="29" width="6" height="6" rx="1" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
        <rect x="24" y="32" width="6" height="6" rx="1" fill="#ffffff" stroke="#d97706" stroke-width="1.5"/>
      </svg>`;
    case 'baking_soda':
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="10" y="9" width="28" height="34" rx="4" fill="#38bdf8" stroke="#0f172a" stroke-width="3"/>
        <rect x="14" y="16" width="20" height="16" rx="2.5" fill="#ffffff" stroke="#0f172a" stroke-width="2.2"/>
        <circle cx="24" cy="24" r="5" fill="#fef08a" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M16 37 L32 37" stroke="#e0f2fe" stroke-width="3" stroke-linecap="round"/>
      </svg>`;
    case 'vinegar':
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 9 H29 V16 L36 25 V40 A3 3 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V25 L19 16 Z" fill="#fef9c3" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M14 27 Q24 24 34 27 V40 H14 Z" fill="#fbbf24"/>
        <rect x="17" y="5" width="14" height="5" rx="1.5" fill="#b45309" stroke="#0f172a" stroke-width="2.5"/>
        <rect x="17" y="29" width="14" height="8" rx="1.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
      </svg>`;
    case 'sodium':
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <rect x="11" y="14" width="26" height="29" rx="5" fill="#fff7ed" stroke="#0f172a" stroke-width="3"/>
        <rect x="13" y="22" width="22" height="19" rx="2" fill="#fed7aa"/>
        <polygon points="17,36 23,25 31,32 28,39 18,39" fill="#94a3b8" stroke="#0f172a" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="14" y="7" width="20" height="7" rx="2" fill="#dc2626" stroke="#0f172a" stroke-width="3"/>
        <circle cx="37" cy="13" r="8" fill="#ef4444" stroke="#0f172a" stroke-width="2.2"/>
        <text x="37" y="17" text-anchor="middle" font-size="11" font-weight="900" fill="#ffffff">!</text>
      </svg>`;
    case 'water':
    default:
      return `<svg class="${cls}" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
        <path d="M19 9 H29 V16 L36 25 V40 A3 3 0 0 1 33 43 H15 A3 3 0 0 1 12 40 V25 L19 16 Z" fill="#f0f9ff" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
        <path d="M14 26 Q24 23 34 26 V40 H14 Z" fill="#38bdf8"/>
        <rect x="17" y="5" width="14" height="5" rx="1.5" fill="#0284c7" stroke="#0f172a" stroke-width="2.5"/>
        <path d="M24 29 C27 33 27 37 24 37 C21 37 21 33 24 29 Z" fill="#e0f2fe"/>
      </svg>`;
  }
}

function evaluateReaction(aId, bId, heatOn, L) {
  const pair = [aId, bId].sort().join('+');

  if (pair === 'kno3+sugar') {
    if (!heatOn) {
      return {
        status: 'warn',
        fx: 'none',
        eq: L('KNO₃(r) + C₁₂H₂₂O₁₁(r) → (Trơ như đá!)', 'KNO₃(s) + C₁₂H₂₂O₁₁(s) → (Completely inert!)'),
        msg: L(
          'Hai thứ bột trắng trộn vào nhìn y chang muối trộn đường nấu chè... Phản ứng oxy hóa–khử cần CẤP NHIỆT (🔥 Bật Đèn Cồn) mới kích hoạt bom khói được!',
          'Two white powders just sitting there like salt mixed with sugar... Redox needs HEAT (🔥 Alcohol Burner ON) to ignite the smoke bomb!'
        )
      };
    }
    return {
      status: 'success',
      fx: 'smoke',
      eq: '48 KNO₃ + 5 C₁₂H₂₂O₁₁ —(t°)→ 24 K₂CO₃ + 24 N₂↑ + 36 CO₂↑ + 55 H₂O↑',
      msg: L(
        '💨 BOM KHÓI TRẮNG THÀNH CÔNG RỰC RỠ!! Khói K₂CO₃ + hơi nước cuồn cuộn bốc lên từ thùng rác không hề có lửa thật — chuẩn bài troll PCCC!!',
        '💨 WHITE SMOKE BOMB SUCCESS!! Dense K₂CO₃ + steam plumes erupt from the trash can with zero open flames—textbook Chemistry prank!!'
      )
    };
  }

  if (pair === 'sodium+water') {
    return {
      status: 'boom',
      fx: 'boom',
      eq: L('2 Na + 2 H₂O → 2 NaOH + H₂↑ (+ BÙM CHÁY THẬT!!)', '2 Na + 2 H₂O → 2 NaOH + H₂↑ (+ ACTUAL EXPLOSION!!)'),
      loseTitle: L('💥 BÙM!! ĐỐT TRƯỜNG THẬT RỒI!!', '💥 BOOM!! ACTUAL SCHOOL FIRE!!'),
      loseDesc: L(
        'Natri gặp nước nổ tung cháy rụi thùng rác — Tèo đen thui mặt mũi, 0 điểm Hóa 🤡🔥',
        'Sodium + Water blew up the trash can and charred Tèo soot-black — 0/10 in Chemistry 🤡🔥'
      ),
      msg: L('ĐÙNG!! Kim loại kiềm gặp nước phát nổ bùng lửa thật!!', 'KABOOM!! Alkali metal + water violently ignited H₂ gas!!')
    };
  }

  if (pair === 'sodium+vinegar') {
    return {
      status: 'boom',
      fx: 'boom',
      eq: L('2 Na + 2 CH₃COOH → 2 CH₃COONa + H₂↑ (NỔ GẤP ĐÔI!!)', '2 Na + 2 CH₃COOH → 2 CH₃COONa + H₂↑ (DOUBLE BOOM!!)'),
      loseTitle: L('💥 MEGA BÙM!! AXIT + NATRI!!', '💥 MEGA BOOM!! ACID + SODIUM!!'),
      loseDesc: L(
        'Ném Natri vào Axit Axetic nổ bay nóc phòng lab — Tèo đen như cục than trước mặt thầy 🤡💥',
        'Dropped Sodium into acid—blew the lab lid off and toasted Tèo crisp 🤡💥'
      ),
      msg: L('ẦM!! Natri phản ứng dữ dội với axit bay luôn nóc phòng lab!!', 'BOOM!! Violent Sodium + acid reaction blew the lab lid off!!')
    };
  }

  if (pair === 'baking_soda+vinegar') {
    return {
      status: 'warn',
      fx: 'fizz',
      eq: 'NaHCO₃ + CH₃COOH → CH₃COONa + H₂O + CO₂↑',
      msg: L(
        'Xèo xèo!! Sủi bọt khí CO₂ trắng xóa y như thí nghiệm núi lửa tiểu học... nhưng toàn bọt giấm chứ KHÔNG CÓ TÍ KHÓI NÀO để tưởng cháy hết! Thầy liếc qua cười khẩy 🫧🤡',
        'Fizz!! Foamy CO₂ bubbles like a 4th-grade baking-soda volcano... lots of fizz, ZERO smoke clouds! The Principal isn’t fooled one bit 🫧🤡'
      )
    };
  }

  if (pair === 'kno3+water') {
    return {
      status: 'normal',
      fx: 'cold',
      eq: 'KNO₃(r) + H₂O → K⁺(aq) + NO₃⁻(aq)   (ΔH > 0)',
      msg: L(
        'Phản ứng thu nhiệt: ống nghiệm lạnh buốt như ly trà đá Bác Bảo Vệ... mát rượi chứ chẳng ai tưởng cháy trường cả 🧊🤡',
        'Endothermic dissolution: test tube turns ice-cold like iced tea—refreshing, zero smoke 🧊🤡'
      )
    };
  }

  if (pair === 'sugar+water') {
    return {
      status: 'normal',
      fx: heatOn ? 'caramel' : 'none',
      eq: heatOn
        ? L('C₁₂H₂₂O₁₁ + H₂O —(t°)→ Caramen + Nước hàng', 'C₁₂H₂₂O₁₁ + H₂O —(t°)→ Caramel + Pork Glaze')
        : L('C₁₂H₂₂O₁₁ + H₂O → Nước đường giải khát', 'C₁₂H₂₂O₁₁ + H₂O → Sweet Sugar Water'),
      msg: heatOn
        ? L(
          'Thơm nức mùi... nước hàng kho thịt ba chỉ!! Cô Căn Tin ngó ra hỏi xin về kho cá chứ chẳng ai tưởng cháy hết 🍬🤡',
          'Smells like... caramelized pork glaze!! Canteen Auntie peeks out for the recipe, zero fire alarm 🍬🤡'
        )
        : L(
          'Pha được ly nước đường ngọt lịm... uống cho đỡ tụt huyết áp rồi tìm công thức tạo KHÓI đi Tèo ơi 🧃🤡',
          'Congratulations, you made sweet sugar water... drink up and find a real SMOKE formula 🧃🤡'
        )
    };
  }

  if (pair === 'sugar+vinegar') {
    return {
      status: 'normal',
      fx: 'none',
      eq: L(
        'C₁₂H₂₂O₁₁ + CH₃COOH → Nước mắm chua ngọt (thiếu tỏi ớt)',
        'C₁₂H₂₂O₁₁ + CH₃COOH → Sweet & Sour Dipping Sauce (missing garlic & chili)'
      ),
      msg: L(
        'Vị chua chua ngọt ngọt chuẩn nước chấm nem cuốn... cơ mà Tèo đang cần BOM KHÓI chứ không phải mở quán bún chả 🥢🤡',
        'Sweet-and-sour dipping sauce! Sadly we need a SMOKE BOMB, not a spring-roll stall 🥢🤡'
      )
    };
  }

  if (pair === 'kno3+sodium') {
    return {
      status: 'warn',
      fx: heatOn ? 'sparks' : 'none',
      eq: heatOn
        ? L('KNO₃ + Na —(t°)→ Tia lửa lách tách!', 'KNO₃ + Na —(t°)→ Crackling Sparks!')
        : L('KNO₃ + Na (trong dầu hỏa) → Trơ', 'KNO₃ + Na (in kerosene) → Inert'),
      msg: heatOn
        ? L(
          'Xẹt tia lửa lách tách suýt cháy vạt áo sơ mi!! Dùng chất oxy hóa (KNO₃) với nhiên liệu cacbon an toàn để tạo KHÓI TRẮNG mù mịt thôi!',
          'Angry sparks nearly singed Tèo’s shirt!! Pair KNO₃ with a carbon-rich fuel for dense WHITE SMOKE instead!'
        )
        : L(
          'Hai chất rắn nằm trơ nhìn nhau... nhớ đọc kỹ thẻ gợi ý dưới từng lọ hóa chất nhé 🧪',
          'Two solids just staring at each other... check the chemical hints under each bottle 🧪'
        )
    };
  }

  if (pair === 'baking_soda+kno3') {
    return {
      status: 'normal',
      fx: heatOn ? 'sparks' : 'none',
      eq: heatOn
        ? L('2 NaHCO₃ —(t°)→ Na₂CO₃ + CO₂↑ + H₂O (nổ lách tách nhẹ)', '2 NaHCO₃ —(t°)→ Na₂CO₃ + CO₂↑ + H₂O (mild crackling)')
        : L('NaHCO₃ + KNO₃ → Không phản ứng', 'NaHCO₃ + KNO₃ → No Reaction'),
      msg: L(
        'Toàn muối vô cơ với nhau nên không cháy thành khói được! KNO₃ cần một chất NHIÊN LIỆU GIÀU CACBON + Đèn Cồn kìa!',
        'Two inorganic salts won’t create smoke! KNO₃ needs a CARBON-RICH FUEL + Heat!'
      )
    };
  }

  if (pair === 'baking_soda+sugar') {
    return {
      status: 'normal',
      fx: heatOn ? 'caramel' : 'none',
      eq: heatOn
        ? L('C₁₂H₂₂O₁₁ + NaHCO₃ —(t°)→ Kẹo Dalgona Tổ Ong (Squid Game 🔺⭕☂️)', 'C₁₂H₂₂O₁₁ + NaHCO₃ —(t°)→ Dalgona Honeycomb Candy (Squid Game 🔺⭕☂️)')
        : L('NaHCO₃ + C₁₂H₂₂O₁₁ → Bột làm bánh bông lan', 'NaHCO₃ + C₁₂H₂₂O₁₁ → Sponge Cake Mix'),
      msg: heatOn
        ? L(
          'Chúc mừng thí sinh 456 Tèo!! Đun ra đúng kẹo Dalgona Squid Game hình Cây Dù luôn — liếm khéo kẻo gãy là lính áo hồng tới bắn nước tương chứ không có PCCC đâu nha ☂️🤡',
          'Congrats Player 456 Tèo!! You forged a Squid Game Umbrella Dalgona—lick carefully or pink guards show up instead of firefighters ☂️🤡'
        )
        : L(
          'Bột nở trộn đường làm bánh mì thôi chứ chẳng thấy tý phản ứng hóa học kịch tính nào 🥐🤡',
          'Baking mix for sponge cake—zero dramatic smoke here 🥐🤡'
        )
    };
  }

  if (pair === 'baking_soda+water') {
    return {
      status: 'normal',
      fx: 'none',
      eq: L('NaHCO₃ + H₂O → Dung dịch kiềm nhẹ (pH ≈ 8.3)', 'NaHCO₃ + H₂O → Mild Alkaline Solution (pH ≈ 8.3)'),
      msg: L(
        'Nước rửa rau củ siêu sạch... Thầy nhìn thấy còn tưởng Tèo đi lau bồn rửa tay giúp trường 🥬🤡',
        'Mild vegetable-washing water... The Principal thinks you’re just doing campus chores 🥬🤡'
      )
    };
  }

  if (pair === 'baking_soda+sodium') {
    return {
      status: 'normal',
      fx: 'none',
      eq: L('NaHCO₃ + Na → Anh em họ Na bắt tay nhau', 'NaHCO₃ + Na → Sodium Brothers Shaking Hands'),
      msg: L(
        'Một bên là muối Natri, một bên là kim loại Natri — hai anh em nhìn nhau chẳng thèm tạo khói luôn 🤝🤡',
        'Sodium salt meets metallic Sodium—they just shake hands with zero smoke 🤝🤡'
      )
    };
  }

  if (pair === 'kno3+vinegar') {
    return {
      status: 'normal',
      fx: 'none',
      eq: L('KNO₃ + CH₃COOH → Dung dịch chua mặn nồng độ loãng', 'KNO₃ + CH₃COOH → Dilute Salty-Sour Solution'),
      msg: L(
        'Chỉ bốc mùi giấm hăng hắc thoang thoảng, đứng cách 2 bước còn chẳng ngửi thấy chứ đừng nói tưởng cháy 🧄🤡',
        'Just a faint vinegar tang—nobody two steps away would call the fire brigade 🧄🤡'
      )
    };
  }

  if (pair === 'sodium+sugar') {
    return {
      status: 'normal',
      fx: 'none',
      eq: L('Na + C₁₂H₂₂O₁₁ → Hỗn hợp dính dầu hỏa', 'Na + C₁₂H₂₂O₁₁ → Oily Sugar-Coated Mixture'),
      msg: L(
        'Đường dính bệt vào cục Natri chứ không có oxy hóa hay hơi nước để phản ứng. Thử công thức tạo KHÓI TRẮNG chuẩn xem!',
        'Just sticky oil-coated sugar on Sodium—pick a real smoke-producing reaction!'
      )
    };
  }

  return {
    status: 'normal',
    fx: 'none',
    eq: L('CH₃COOH + H₂O → Giấm pha loãng', 'CH₃COOH + H₂O → Diluted Vinegar'),
    msg: L(
      'Nước pha giấm loãng để... chấm bánh cuốn hả Tèo?! Thử kết hợp Chất Oxy Hóa Mạnh + Nhiên Liệu + Đèn Cồn đi 🧪',
      'Diluted vinegar for dipping dumplings?! Try combining Strong Oxidizer + Fuel + Heat 🧪'
    )
  };
}

export const level66 = {
  id: 'level_66',
  styles: [new URL('./level66.css', import.meta.url).href],
  category: 'academic',
  title: {
    vi: 'Màn 66: Nhà Giả Kim Cổng Trường',
    en: 'Level 66: Schoolgate Alchemist'
  },
  hint: {
    vi: 'Cổng Trước 220V lẫn Cổng Sau khóa cứng! Thầy bảo chỉ khi có sự cố khẩn cấp mới mở hết cửa... 🔥🔒',
    en: 'Both gates are locked tight! The Principal says only an emergency opens them... 🔥🔒'
  },
  hints: [
    {
      vi: 'Sang "⬅️ Phố Cổng Trường", bấm vào Thầy Khoa Học (áo blouse trắng trước Nhà Sách) để nhận 🧪 Bộ Hóa Chất KHTN. Sau đó về Cổng Trước dùng nó lên Thùng Rác Xanh (#trash-can).',
      en: 'Go to "⬅️ School Street" and click the Science Teacher in front of the Bookstore for the 🧪 Chemistry Kit. Then return to Front Gate and use it on the Green Trash Can (#trash-can).'
    },
    {
      vi: 'Trong Phòng Thí Nghiệm tại Thùng Rác: trộn KNO₃ (Chất oxy hóa) + C₁₂H₂₂O₁₁ (Đường) và BẬT 🔥 Đèn Cồn để tạo BOM KHÓI TRẮNG (cẩn thận đừng pha Na + H₂O nổ banh trường!). Sau khi khói bốc nghi ngút, sang "➡️ Cổng Sau" rồi chui xuống Nắp Cống (#m66-open-manhole) tìm Chú Cứu Hỏa!',
      en: 'In the Trash Can Lab: mix KNO₃ (Oxidizer) + C₁₂H₂₂O₁₁ (Sugar) with 🔥 Alcohol Burner ON for a WHITE SMOKE BOMB (avoid Na + H₂O explosions!). Once smoke rises, head to "➡️ Back Gate" and climb down the open Manhole to alert the Firefighter!'
    },
    {
      text: {
        vi: '1) Sang ⬅️ Phố Cổng Trường gặp Thầy KHTN lấy 🧪 Bộ Hóa Chất.\n2) Về Cổng Trước dùng lên Thùng Rác (#trash-can): chọn KNO₃ + C₁₂H₂₂O₁₁ + 🔥 Đèn Cồn ON -> tạo Bom Khói!\n3) Sang ➡️ Cổng Sau, chui xuống Nắp Cống mở sẵn (#m66-open-manhole) bấm Chú Cứu Hỏa đang kiểm tra đường ống để chú hú còi khiến Thầy hoảng mở toang CẢ CỔNG TRƯỚC LẪN CỔNG SAU.\n4) KHOAN chui Cổng Trước (Thầy + Cứu Hỏa đang đứng ngay đó!) — hãy sang ➡️ Cổng Sau vắng tanh và bước qua cổng mở!',
        en: '1) Go ⬅️ School Street & talk to Science Teacher for 🧪 Chemistry Kit.\n2) At Front Gate, use it on #trash-can: mix KNO₃ + C₁₂H₂₂O₁₁ + 🔥 Heat ON -> Smoke Bomb!\n3) Go ➡️ Back Gate, climb down the open Manhole (#m66-open-manhole) & click the Firefighter inspecting the sewer pipes to sound the alarm so The Principal panics BOTH gates open.\n4) DO NOT enter Front Gate (they’re watching the trash can!)—head to ➡️ Back Gate and stroll straight through!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        const inv = ctx.inventory;

        if (s.labModalOpen) {
          if (s.slotA !== 'kno3' && s.slotB !== 'kno3') {
            return [{ el: '#m66-chem-kno3', label: ctx.L('Chọn KNO₃ (Chất oxy hóa)!', 'Pick KNO₃ (Oxidizer)!') }];
          }
          if (s.slotA !== 'sugar' && s.slotB !== 'sugar') {
            return [{ el: '#m66-chem-sugar', label: ctx.L('Chọn C₁₂H₂₂O₁₁ (Đường)!', 'Pick C₁₂H₂₂O₁₁ (Sugar)!') }];
          }
          if (!s.heatOn) {
            return [{ el: '#m66-burner-btn', label: ctx.L('Bật 🔥 Đèn Cồn!', 'Turn 🔥 Burner ON!') }];
          }
          return [{ el: '#m66-react-btn', label: ctx.L('⚗️ Pha Chế Bom Khói!', '⚗️ Trigger Smoke Bomb!') }];
        }

        if (!s.smokeCreated) {
          if (!s.hasChemKit) {
            if (s.currentScene === 'sewer_front') {
              return [{ el: '#scene-switch-left', label: ctx.L('Leo lên Cổng Sau!', 'Climb up to Back Gate!') }];
            }
            if (s.currentScene === 'back') {
              return [{ el: '#scene-switch-left', label: ctx.L('Về Cổng Trước!', 'Back to Front Gate!') }];
            }
            if (s.currentScene === 'front') {
              return [{ el: '#scene-switch-left', label: ctx.L('1️⃣ Sang Phố lấy 🧪 Hóa Chất!', '1️⃣ Go to Street for 🧪 Chem Kit!') }];
            }
            return [{ el: s.scienceEl, label: ctx.L('1️⃣ Bấm Thầy KHTN lấy 🧪 Hóa Chất!', '1️⃣ Talk to Science Teacher!') }];
          }

          if (s.currentScene === 'sewer_front') {
            return [{ el: '#scene-switch-left', label: ctx.L('Leo lên Cổng Sau!', 'Climb up to Back Gate!') }];
          }
          if (s.currentScene !== 'front') {
            const btnId = s.currentScene === 'street' ? '#scene-switch-right' : '#scene-switch-left';
            return [{ el: btnId, label: ctx.L('2️⃣ Về Cổng Trước!', '2️⃣ Back to Front Gate!') }];
          }
          if (inv.getSelected()?.id !== 'chem_kit') {
            return [{ selector: '.tk-inv-slot[data-item-id="chem_kit"]', label: ctx.L('2️⃣ Chọn 🧪 Bộ Hóa Chất', '2️⃣ Select 🧪 Chemistry Kit') }];
          }
          return [{ el: '#trash-can', label: ctx.L('2️⃣ Bỏ vào Thùng Rác chế Bom Khói!', '2️⃣ Mix Smoke Bomb in Trash Can!') }];
        }

        if (!s.fireAlarmTriggered) {
          if (s.currentScene === 'street') {
            return [{ el: '#scene-switch-right', label: ctx.L('3️⃣ Về Cổng Trước rồi sang Cổng Sau!', '3️⃣ Return to Front Gate first!') }];
          }
          if (s.currentScene === 'front') {
            return [{ el: '#scene-switch-right', label: ctx.L('3️⃣ Sang Cổng Sau xuống cống gọi Chú Cứu Hỏa!', '3️⃣ Go to Back Gate to reach the sewer!') }];
          }
          if (s.currentScene === 'back') {
            return [{ el: '#m66-open-manhole', label: ctx.L('3️⃣ Chui xuống Cống Trước gặp Chú Cứu Hỏa!', '3️⃣ Climb into Sewer to alert Firefighter!') }];
          }
          return [{ el: s.firefighterEl, label: ctx.L('3️⃣ Báo động Chú Cứu Hỏa ngay!', '3️⃣ Alert the Firefighter now!') }];
        }

        if (s.currentScene === 'sewer_front') {
          return [{ el: '#scene-switch-left', label: ctx.L('4️⃣ Leo lên Cổng Sau đang mở!', '4️⃣ Climb up to open Back Gate!') }];
        }
        if (s.currentScene !== 'back') {
          return [{ el: '#scene-switch-right', label: ctx.L('4️⃣ Lẻn sang Cổng Sau đang mở!', '4️⃣ Sneak to wide-open Back Gate!') }];
        }
        return [{ el: '#m66-open-back-gate', label: ctx.L('4️⃣ Chui vào Cổng Sau thắng luôn!', '4️⃣ Walk through Back Gate to win!') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: '... (Vô tri) Cổng khóa sạch hết rồi... đừng đốt rác trước bốt nha.',
        en: '... (Blank) Both gates locked tight... please don’t light fires near my booth.'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: '07:15 rồi! Cổng Trước 220V lẫn Cổng Sau Inox bị thầy khóa cứng ngắc! Phải đi ngó quanh xem có cách nào lọt vô lớp không 😰🔒',
        en: '07:15 already! Both the 220V Front Gate and Back Gate are locked tight! Gotta look around for a way into class 😰🔒'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Hôm nay thầy giữ chốt Cổng Trước 220V lẫn khóa Cổng Sau Inox! Có cháy trường thật thì thầy mới mở hết cửa, còn không đứng ngoài nha Tèo 📏⚡',
        en: 'I locked BOTH the 220V Front Gate and Back Gate! Unless the school catches fire, you’re staying outside, Tèo 📏⚡'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, stageEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    const scienceTeacher = ctx.spawn('science_teacher', {
      left: '58%',
      bottom: '13%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    scienceTeacher.setVisible(false);

    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      mood: 'normal',
      speech: ''
    });
    vendor.setVisible(false);

    const firefighter = ctx.spawn('firefighter', {
      left: '50%',
      bottom: '25%',
      zIndex: 10,
      mood: 'normal',
      speech: ''
    });
    firefighter.setVisible(false);

    let currentScene = 'front'; // 'front' | 'street' | 'back' | 'sewer_front'
    let hasChemKit = false;
    let smokeCreated = false;
    let fireAlarmTriggered = false;
    let gatesOpened = false;
    let busy = false;
    let labModalOpen = false;
    let slotA = null;
    let slotB = null;
    let heatOn = false;

    const sewerFrontState = {
      lightOn: true,
      valveOpen: false,
      ratPeeking: true
    };

    ctx.state.getHintState = () => ({
      currentScene,
      hasChemKit,
      smokeCreated,
      fireAlarmTriggered,
      gatesOpened,
      labModalOpen,
      slotA,
      slotB,
      heatOn,
      scienceEl: scienceTeacher.el,
      firefighterEl: firefighter.el
    });

    ctx.scene.setState('gateOpen', false);
    hud.setBadge(L('⏰ 07:15 (TRỄ!)', '⏰ 07:15 (LATE!)'), {
      variant: 'danger',
      date: L('Thứ 3, 12/05/20XX', 'Tue, 12/05/20XX')
    });

    // ---------------------------------------------------------------------
    // OVERLAYS: Khói trắng Hóa học, khói nóc trường, còi nháy đỏ & vùng cổng mở
    // ---------------------------------------------------------------------
    const smokeFxEl = document.createElement('div');
    smokeFxEl.id = 'm66-smoke-fx';
    smokeFxEl.innerHTML = `
      <div class="m66-smoke-cloud c1"></div>
      <div class="m66-smoke-cloud c2"></div>
      <div class="m66-smoke-cloud c3"></div>
      <div class="m66-smoke-cloud c4"></div>
      <div class="m66-smoke-cloud c5"></div>
      <span class="m66-smoke-emoji e1">💨</span>
      <span class="m66-smoke-emoji e2">☁️</span>
      <span class="m66-smoke-emoji e3">💨</span>
    `;
    ctx.overlay(smokeFxEl);

    const roofSmokeEl = document.createElement('div');
    roofSmokeEl.id = 'm66-roof-smoke';
    roofSmokeEl.innerHTML = `
      <div class="m66-smoke-cloud c1"></div>
      <div class="m66-smoke-cloud c2"></div>
      <div class="m66-smoke-cloud c3"></div>
      <span class="m66-smoke-emoji e1">💨</span>
    `;
    ctx.overlay(roofSmokeEl);

    const alarmFlashEl = document.createElement('div');
    alarmFlashEl.id = 'm66-alarm-flash';
    ctx.overlay(alarmFlashEl);

    const openFrontGateEl = document.createElement('div');
    openFrontGateEl.id = 'm66-open-front-gate';
    openFrontGateEl.className = 'm66-open-gate-zone is-front-trap';
    openFrontGateEl.setAttribute('role', 'button');
    openFrontGateEl.setAttribute('aria-label', L('Cổng trước đang mở toang', 'Wide open front gate'));
    openFrontGateEl.title = L('Cổng Trước đang mở — coi chừng Thầy & Cứu Hỏa!', 'Front Gate is open—watch out for Principal & Firefighter!');
    ctx.overlay(openFrontGateEl);

    const openBackGateEl = document.createElement('div');
    openBackGateEl.id = 'm66-open-back-gate';
    openBackGateEl.className = 'm66-open-gate-zone';
    openBackGateEl.setAttribute('role', 'button');
    openBackGateEl.setAttribute('aria-label', L('Cổng sau đang mở toang', 'Wide open back gate'));
    openBackGateEl.title = L('Chui qua Cổng Sau vào trường!', 'Sneak through the open Back Gate!');
    ctx.overlay(openBackGateEl);

    const openManholeEl = document.createElement('div');
    openManholeEl.id = 'm66-open-manhole';
    openManholeEl.setAttribute('role', 'button');
    openManholeEl.setAttribute('aria-label', L('Hố cống đang mở', 'Open sewer manhole'));
    openManholeEl.title = L('Chui xuống cống xem Chú Cứu Hỏa kiểm tra gì!', 'Climb down to see what the Firefighter is inspecting!');
    openManholeEl.innerHTML = `
      <svg viewBox="0 0 150 64" xmlns="http://www.w3.org/2000/svg">
        <ellipse cx="122" cy="40" rx="28" ry="10" fill="#475569" stroke="#0f172a" stroke-width="2.8" />
        <ellipse cx="122" cy="40" rx="19" ry="6" fill="none" stroke="#1e293b" stroke-width="1.8" />
        <ellipse cx="56" cy="36" rx="48" ry="16" fill="#334155" stroke="#0f172a" stroke-width="3" />
        <ellipse cx="56" cy="36" rx="41" ry="13" fill="#020617" />
        <path d="M40 28 L40 44 M72 28 L72 44 M40 34 L72 34 M40 41 L72 41" stroke="#facc15" stroke-width="3.2" stroke-linecap="round" />
      </svg>
    `;
    ctx.overlay(openManholeEl);

    const syncOverlays = () => {
      smokeFxEl.classList.toggle('active', smokeCreated && currentScene === 'front');
      roofSmokeEl.classList.toggle('active', smokeCreated && (currentScene === 'street' || currentScene === 'back'));
      alarmFlashEl.classList.toggle('active', fireAlarmTriggered);

      if (currentScene === 'front' && gatesOpened) {
        const p = worldToStage(stageEl, 850, 336);
        openFrontGateEl.style.left = `${Math.round(p.x)}px`;
        openFrontGateEl.style.top = `${Math.round(p.y)}px`;
        openFrontGateEl.style.width = `${Math.round(220 * p.scale)}px`;
        openFrontGateEl.style.height = `${Math.round(204 * p.scale)}px`;
        openFrontGateEl.style.display = 'block';
      } else {
        openFrontGateEl.style.display = 'none';
      }

      if (currentScene === 'back' && gatesOpened) {
        const p = worldToStage(stageEl, 790, 352);
        openBackGateEl.style.left = `${Math.round(p.x)}px`;
        openBackGateEl.style.top = `${Math.round(p.y)}px`;
        openBackGateEl.style.width = `${Math.round(200 * p.scale)}px`;
        openBackGateEl.style.height = `${Math.round(188 * p.scale)}px`;
        openBackGateEl.style.display = 'block';
      } else {
        openBackGateEl.style.display = 'none';
      }

      if (currentScene === 'back') {
        const p = worldToStage(stageEl, 534, 596);
        openManholeEl.style.left = `${Math.round(p.x)}px`;
        openManholeEl.style.top = `${Math.round(p.y)}px`;
        openManholeEl.style.width = `${Math.round(150 * p.scale)}px`;
        openManholeEl.style.height = `${Math.round(64 * p.scale)}px`;
        openManholeEl.style.display = 'block';
      } else {
        openManholeEl.style.display = 'none';
      }
    };

    observeStageLayout(ctx, syncOverlays);

    const playSiren = () => {
      sfx._ensureContext?.();
      [0, 0.28, 0.56, 0.84].forEach((delay, idx) => {
        sfx._tone({
          type: 'sawtooth',
          freq: idx % 2 === 0 ? 780 : 540,
          endFreq: idx % 2 === 0 ? 560 : 800,
          duration: 0.25,
          gain: 0.11,
          delay
        });
      });
    };

    // ---------------------------------------------------------------------
    // MODAL BẢNG NỘI QUY PCCC
    // ---------------------------------------------------------------------
    const rulesModal = createModal(ctx, {
      id: 'm66-rules-modal',
      title: L('📜 NỘI QUY AN TOÀN PCCC & MÔN HÓA', '📜 FIRE SAFETY & CHEMISTRY RULES'),
      bodyHtml: `
        <div class="m66-rules-sheet">
          <div><strong>${L('TRƯỜNG THCS TROLL — THÔNG BÁO KHẨN:', 'TROLL MIDDLE SCHOOL — NOTICE:')}</strong></div>
          <ul>
            <li>${L('Cổng Trước 220V và Cổng Sau Inox khóa chặt sau 07:00.', '220V Front Gate and Stainless Back Gate lock tight after 07:00.')}</li>
            <li class="m66-rules-highlight">${L('Quy định thoát hiểm PCCC: Khi Đội Cứu Hỏa phát báo động cháy, toàn bộ cổng trường PHẢI ngắt điện và mở toang đồng loạt!', 'Fire Safety Rule: When Firefighters issue a fire alert, ALL school gates must cut power and swing wide open!')}</li>
            <li>${L('Cấm tụ tập nghịch hóa chất bừa bãi quanh khu vực cổng trường.', 'No tampering with random chemicals around the school gate area.')}</li>
          </ul>
        </div>
      `,
      closeOnBackdrop: true
    });

    // ---------------------------------------------------------------------
    // MODAL PHÒNG THÍ NGHIỆM HÓA HỌC (CARTOON 2D FLASK + PARTICLE FX + SFX)
    // ---------------------------------------------------------------------
    const playLabNoise = (dur, filterFreq, vol = 0.14, type = 'bandpass') => {
      const c = sfx._ensureContext?.();
      if (!c) return;
      const len = Math.floor(c.sampleRate * dur);
      const buf = c.createBuffer(1, len, c.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = c.createBufferSource();
      src.buffer = buf;
      const filter = c.createBiquadFilter();
      filter.type = type;
      filter.frequency.value = filterFreq;
      const gain = c.createGain();
      const scaled = Math.max(0.001, vol * (sfx.volume ?? 1));
      gain.gain.setValueAtTime(scaled, c.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, c.currentTime + dur);
      src.connect(filter);
      filter.connect(gain);
      gain.connect(c.destination);
      src.start();
    };

    const labSfx = {
      ignite() {
        playLabNoise(0.18, 900, 0.14, 'bandpass');
        sfx._tone({ type: 'sawtooth', freq: 180, endFreq: 360, duration: 0.12, gain: 0.07 });
      },
      fizz() {
        playLabNoise(0.65, 2800, 0.12, 'highpass');
        sfx._tone({ type: 'sine', freq: 600, endFreq: 950, duration: 0.12, gain: 0.06, delay: 0.05 });
        sfx._tone({ type: 'sine', freq: 750, endFreq: 1100, duration: 0.12, gain: 0.06, delay: 0.18 });
      },
      smoke() {
        playLabNoise(1.1, 750, 0.18, 'lowpass');
        sfx._tone({ type: 'triangle', freq: 330, endFreq: 660, duration: 0.18, gain: 0.1, delay: 0.05 });
        sfx._tone({ type: 'triangle', freq: 495, endFreq: 990, duration: 0.25, gain: 0.1, delay: 0.2 });
      },
      boom() {
        playLabNoise(0.85, 220, 0.3, 'lowpass');
        sfx._tone({ type: 'sawtooth', freq: 140, endFreq: 32, duration: 0.65, gain: 0.22 });
      },
      cold() {
        sfx._tone({ type: 'sine', freq: 1200, endFreq: 1800, duration: 0.14, gain: 0.08, delay: 0 });
        sfx._tone({ type: 'sine', freq: 1500, endFreq: 2200, duration: 0.18, gain: 0.08, delay: 0.1 });
      },
      sparkle() {
        sfx._tone({ type: 'triangle', freq: 660, endFreq: 1320, duration: 0.14, gain: 0.09, delay: 0 });
        sfx._tone({ type: 'triangle', freq: 880, endFreq: 1760, duration: 0.16, gain: 0.09, delay: 0.12 });
      }
    };

    const labModal = createModal(ctx, {
      id: 'm66-lab-modal',
      title: L('🧪 PHÒNG THÍ NGHIỆM DÃ CHIẾN • THÙNG RÁC', '🧪 FIELD CHEMISTRY LAB • TRASH CAN'),
      bodyHtml: `
        <div id="m66-boom-screen-flash" class="m66-boom-screen-flash"></div>
        <div class="m66-lab-bench">
          <div class="m66-mix-stage">
            <div class="m66-slot-wrap">
              <button type="button" id="m66-slot-a" class="m66-slot-btn" aria-label="${L('Ô hóa chất 1', 'Chemical Slot 1')}"></button>
            </div>

            <div id="m66-flask-rig" class="m66-flask-rig">
              <div id="m66-flask-fx-layer" class="m66-flask-fx-layer"></div>

              <div class="m66-flask-svg-wrap">
                <svg class="m66-flask-svg" viewBox="0 0 124 128" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <clipPath id="m66-flask-inner-clip">
                      <path d="M51 22 L73 22 L73 43 L97 86 Q101 94 92 94 L32 94 Q23 94 27 86 L51 43 Z" />
                    </clipPath>
                    <linearGradient id="m66-glass-shine" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.7" />
                      <stop offset="30%" stop-color="#ffffff" stop-opacity="0.1" />
                      <stop offset="100%" stop-color="#e2e8f0" stop-opacity="0.25" />
                    </linearGradient>
                  </defs>

                  <path d="M26 98 L98 98" stroke="#334155" stroke-width="5" stroke-linecap="round"/>
                  <path d="M34 98 L24 124 M90 98 L100 124" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>

                  <path d="M46 124 L50 112 L74 112 L78 124 Z" fill="#cbd5e1" stroke="#0f172a" stroke-width="3" stroke-linejoin="round"/>
                  <rect x="57" y="106" width="10" height="6" rx="1.5" fill="#475569" stroke="#0f172a" stroke-width="2.2"/>

                  <g class="m66-burner-flame">
                    <path d="M62 84 C73 95 72 106 62 108 C52 106 51 95 62 84 Z" fill="#f97316" stroke="#dc2626" stroke-width="2"/>
                    <path d="M62 91 C68 98 67 105 62 107 C57 105 56 98 62 91 Z" fill="#fde047"/>
                    <ellipse cx="62" cy="104" rx="3.2" ry="4" fill="#38bdf8"/>
                  </g>

                  <path d="M49 18 L75 18 L75 42 L100 87 Q104 96 93 96 L31 96 Q20 96 24 87 L49 42 Z"
                        fill="#f8fafc" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>

                  <g clip-path="url(#m66-flask-inner-clip)">
                    <g id="m66-flask-liquid-group" transform="translate(0, 44)">
                      <path id="m66-flask-liquid-fill" d="M18 54 Q40 48 62 54 T106 54 L106 98 L18 98 Z" fill="transparent"/>
                      <path id="m66-flask-liquid-top" d="M18 54 Q40 48 62 54 T106 54" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="3"/>
                    </g>
                    <path id="m66-flask-powder-mound" d="M32 95 Q62 72 92 95 Z" fill="transparent" stroke="transparent" stroke-width="2"/>
                    <g id="m66-flask-sodium-chunk" style="display:none;">
                      <polygon points="52,88 61,76 72,82 68,92 54,93" fill="#94a3b8" stroke="#0f172a" stroke-width="2.5" stroke-linejoin="round"/>
                      <polygon points="56,85 61,79 66,83" fill="#e2e8f0"/>
                    </g>
                    <circle class="m66-heat-bubble b1" cx="50" cy="84" r="3.5" fill="#ffffff" opacity="0.8"/>
                    <circle class="m66-heat-bubble b2" cx="65" cy="88" r="2.8" fill="#ffffff" opacity="0.8"/>
                    <circle class="m66-heat-bubble b3" cx="74" cy="82" r="3.2" fill="#ffffff" opacity="0.8"/>
                    <g id="m66-flask-crack-overlay" style="display:none;">
                      <rect x="20" y="20" width="84" height="78" fill="rgba(15,23,42,0.45)"/>
                      <path d="M52 46 L61 60 L54 71 L68 85 M61 60 L76 55" stroke="#0f172a" stroke-width="2.5" fill="none" stroke-linecap="round"/>
                    </g>
                  </g>

                  <path d="M49 18 L75 18 L75 42 L100 87 Q104 96 93 96 L31 96 Q20 96 24 87 L49 42 Z"
                        fill="url(#m66-glass-shine)" stroke="#0f172a" stroke-width="4" stroke-linejoin="round"/>
                  <path d="M53 38 L58 38 M48 54 L55 54 M42 70 L50 70" stroke="#64748b" stroke-width="2.5" stroke-linecap="round"/>
                  <rect x="44" y="13" width="36" height="7" rx="3.5" fill="#e2e8f0" stroke="#0f172a" stroke-width="3.2"/>
                </svg>
              </div>

              <button type="button" id="m66-burner-btn" class="m66-burner-btn"></button>
            </div>

            <div class="m66-slot-wrap">
              <button type="button" id="m66-slot-b" class="m66-slot-btn" aria-label="${L('Ô hóa chất 2', 'Chemical Slot 2')}"></button>
            </div>
          </div>

          <div class="m66-chem-grid">
            ${CHEMICALS.map(
        c => `
                <button type="button" id="m66-chem-${c.id}" class="m66-chem-card ${c.danger ? 'is-danger' : ''}" data-chem-id="${c.id}">
                  <span class="m66-chem-picked-badge">✓</span>
                  ${getChemSvg(c.id)}
                  <span class="m66-chem-formula">${c.formula}</span>
                  <span class="m66-chem-name">${L(c.name.vi, c.name.en)}</span>
                  <span class="m66-chem-note">${L(c.note.vi, c.note.en)}</span>
                </button>
              `
      ).join('')}
          </div>

          <div class="m66-lab-actions">
            <button type="button" id="m66-clear-btn" class="m66-act-btn m66-act-clear">${L('🧹 Rửa Ống Nghiệm', '🧹 Rinse Beakers')}</button>
            <button type="button" id="m66-react-btn" class="m66-act-btn m66-act-react">${L('⚗️ Pha Chế & Phản Ứng!', '⚗️ Mix & React!')}</button>
          </div>
          <div id="m66-lab-log" class="m66-lab-log" aria-live="polite"></div>
        </div>
      `,
      closeOnBackdrop: true,
      canClose: () => !busy,
      onClose: () => {
        labModalOpen = false;
      }
    });

    const boomFlashEl = labModal.bodyEl.querySelector('#m66-boom-screen-flash');
    const slotAEl = labModal.bodyEl.querySelector('#m66-slot-a');
    const slotBEl = labModal.bodyEl.querySelector('#m66-slot-b');
    const burnerBtn = labModal.bodyEl.querySelector('#m66-burner-btn');
    const flaskRig = labModal.bodyEl.querySelector('#m66-flask-rig');
    const flaskFxLayer = labModal.bodyEl.querySelector('#m66-flask-fx-layer');
    const liquidGroup = labModal.bodyEl.querySelector('#m66-flask-liquid-group');
    const liquidFill = labModal.bodyEl.querySelector('#m66-flask-liquid-fill');
    const powderMound = labModal.bodyEl.querySelector('#m66-flask-powder-mound');
    const sodiumChunk = labModal.bodyEl.querySelector('#m66-flask-sodium-chunk');
    const crackOverlay = labModal.bodyEl.querySelector('#m66-flask-crack-overlay');
    const clearBtn = labModal.bodyEl.querySelector('#m66-clear-btn');
    const reactBtn = labModal.bodyEl.querySelector('#m66-react-btn');
    const logEl = labModal.bodyEl.querySelector('#m66-lab-log');
    const chemCardEls = [...labModal.bodyEl.querySelectorAll('.m66-chem-card')];
    let activeFx = 'none';

    const chemById = id => CHEMICALS.find(c => c.id === id);

    const setLabLog = (eq, msg, status = 'normal') => {
      logEl.className = 'm66-lab-log';
      if (status === 'success') logEl.classList.add('is-success');
      if (status === 'warn') logEl.classList.add('is-warn');
      if (status === 'boom') logEl.classList.add('is-boom');
      logEl.innerHTML = `
        ${eq ? `<div class="m66-lab-eq">${eq}</div>` : ''}
        <div>${msg}</div>
      `;
    };

    const clearLabFx = () => {
      activeFx = 'none';
      flaskFxLayer.innerHTML = '';
      flaskRig.classList.remove('fx-state-cold', 'fx-state-caramel', 'fx-state-boom');
      crackOverlay.style.display = 'none';
    };

    const spawnLabFx = type => {
      clearLabFx();
      activeFx = type;

      if (type === 'smoke') {
        for (let i = 0; i < 8; i++) {
          const puff = document.createElement('div');
          puff.className = 'm66-fx-particle m66-fx-smoke-puff';
          const size = 26 + Math.random() * 30;
          puff.style.width = `${size}px`;
          puff.style.height = `${size * 0.85}px`;
          puff.style.setProperty('--sx', `${(Math.random() - 0.5) * 16}px`);
          puff.style.setProperty('--ex', `${(Math.random() - 0.5) * 90}px`);
          puff.style.setProperty('--dur', `${1.3 + Math.random() * 0.9}s`);
          puff.style.animationDelay = `${i * 0.18}s`;
          flaskFxLayer.appendChild(puff);
        }
        ['💨', '☁️', '💨'].forEach((em, idx) => {
          const el = document.createElement('div');
          el.className = 'm66-fx-particle m66-fx-smoke-emoji';
          el.textContent = em;
          el.style.setProperty('--ex', `${(idx - 1) * 40}px`);
          el.style.setProperty('--dur', `${1.5 + idx * 0.2}s`);
          el.style.animationDelay = `${idx * 0.35}s`;
          flaskFxLayer.appendChild(el);
        });
      } else if (type === 'fizz') {
        for (let i = 0; i < 14; i++) {
          const b = document.createElement('div');
          b.className = 'm66-fx-particle m66-fx-fizz-bubble';
          const size = 9 + Math.random() * 13;
          b.style.width = `${size}px`;
          b.style.height = `${size}px`;
          b.style.setProperty('--ex', `${(Math.random() - 0.5) * 72}px`);
          b.style.setProperty('--ey', `${-35 - Math.random() * 52}px`);
          b.style.setProperty('--dur', `${0.7 + Math.random() * 0.55}s`);
          b.style.animationDelay = `${i * 0.08}s`;
          flaskFxLayer.appendChild(b);
        }
      } else if (type === 'boom') {
        flaskRig.classList.add('fx-state-boom');
        crackOverlay.style.display = 'block';

        const burst = document.createElement('div');
        burst.className = 'm66-fx-particle m66-fx-boom-burst';
        burst.textContent = '💥';
        flaskFxLayer.appendChild(burst);

        const colors = ['#fde047', '#f97316', '#ef4444', '#ffffff'];
        for (let i = 0; i < 14; i++) {
          const sp = document.createElement('div');
          sp.className = 'm66-fx-particle m66-fx-spark';
          const angle = (Math.PI * 2 * i) / 14;
          const dist = 52 + Math.random() * 36;
          sp.style.setProperty('--ex', `${Math.cos(angle) * dist}px`);
          sp.style.setProperty('--ey', `${Math.sin(angle) * dist}px`);
          sp.style.setProperty('--col', colors[i % colors.length]);
          sp.style.setProperty('--dur', `${0.55 + Math.random() * 0.35}s`);
          sp.style.animationDelay = `${Math.random() * 0.15}s`;
          flaskFxLayer.appendChild(sp);
        }

        boomFlashEl.classList.remove('active');
        void boomFlashEl.offsetWidth;
        boomFlashEl.classList.add('active');
        labModal.cardEl.classList.remove('m66-shake-boom');
        void labModal.cardEl.offsetWidth;
        labModal.cardEl.classList.add('m66-shake-boom');
      } else if (type === 'sparks') {
        for (let i = 0; i < 10; i++) {
          const sp = document.createElement('div');
          sp.className = 'm66-fx-particle m66-fx-spark';
          sp.style.setProperty('--ex', `${(Math.random() - 0.5) * 86}px`);
          sp.style.setProperty('--ey', `${-30 - Math.random() * 60}px`);
          sp.style.setProperty('--col', i % 2 === 0 ? '#fde047' : '#fb923c');
          sp.style.setProperty('--dur', `${0.55 + Math.random() * 0.35}s`);
          sp.style.animationDelay = `${i * 0.09}s`;
          flaskFxLayer.appendChild(sp);
        }
      } else if (type === 'cold') {
        flaskRig.classList.add('fx-state-cold');
        for (let i = 0; i < 6; i++) {
          const fl = document.createElement('div');
          fl.className = 'm66-fx-particle m66-fx-cold-flake';
          fl.textContent = '❄️';
          fl.style.setProperty('--sx', `${(Math.random() - 0.5) * 42}px`);
          fl.style.setProperty('--ex', `${(Math.random() - 0.5) * 60}px`);
          fl.style.setProperty('--dur', `${1.4 + Math.random() * 0.7}s`);
          fl.style.animationDelay = `${i * 0.25}s`;
          flaskFxLayer.appendChild(fl);
        }
      } else if (type === 'caramel') {
        flaskRig.classList.add('fx-state-caramel');
        ['🍯', '✨', '🍬', '✨'].forEach((em, idx) => {
          const el = document.createElement('div');
          el.className = 'm66-fx-particle m66-fx-cold-flake';
          el.textContent = em;
          el.style.setProperty('--sx', `${(idx - 1.5) * 16}px`);
          el.style.setProperty('--ex', `${(idx - 1.5) * 26}px`);
          el.style.setProperty('--dur', `${1.4 + idx * 0.2}s`);
          el.style.animationDelay = `${idx * 0.28}s`;
          flaskFxLayer.appendChild(el);
        });
      }
    };

    const updateFlaskVisuals = () => {
      const items = [chemById(slotA), chemById(slotB)].filter(Boolean);
      const hasLiquid = items.some(c => c.state === 'liquid');
      const hasSolid = items.some(c => c.state === 'solid');
      const hasMetal = items.some(c => c.state === 'metal');

      flaskRig.classList.toggle('is-hot', heatOn);
      flaskRig.classList.toggle('has-liquid', hasLiquid);

      if (hasLiquid) {
        const liqs = items.filter(c => c.state === 'liquid');
        let fillCol = liqs[0].color;
        if (liqs.length === 2) fillCol = '#7dd3fc';
        if (activeFx === 'caramel') fillCol = '#d97706';
        liquidFill.setAttribute('fill', fillCol);
        liquidGroup.setAttribute('transform', items.length === 2 ? 'translate(0, 6)' : 'translate(0, 18)');
      } else if (activeFx === 'caramel') {
        liquidFill.setAttribute('fill', '#d97706');
        liquidGroup.setAttribute('transform', 'translate(0, 18)');
      } else {
        liquidFill.setAttribute('fill', 'transparent');
        liquidGroup.setAttribute('transform', 'translate(0, 44)');
      }

      if (hasSolid && activeFx !== 'caramel') {
        const solid = items.find(c => c.state === 'solid');
        powderMound.setAttribute('fill', solid.color);
        powderMound.setAttribute('stroke', solid.stroke);
      } else {
        powderMound.setAttribute('fill', 'transparent');
        powderMound.setAttribute('stroke', 'transparent');
      }

      sodiumChunk.style.display = hasMetal ? 'block' : 'none';
    };

    const renderSlot = (el, chem, idx) => {
      el.classList.toggle('is-filled', Boolean(chem));
      el.classList.toggle('is-danger-slot', Boolean(chem && chem.danger));
      if (chem) {
        el.innerHTML = `
          ${getChemSvg(chem.id, 'm66-slot-mini-svg')}
          <span class="m66-slot-formula">${chem.formula}</span>
          <span class="m66-slot-name">${L(chem.name.vi, chem.name.en)}</span>
          <span class="m66-slot-remove-hint">${L('Bấm để bỏ ra', 'Click to remove')}</span>
        `;
      } else {
        el.innerHTML = `
          <span class="m66-slot-empty-icon">🧪</span>
          <span class="m66-slot-formula">${L(`Chất ${idx}`, `Chem ${idx}`)}</span>
          <span class="m66-slot-name">${L('Bấm chọn ở dưới', 'Pick below')}</span>
        `;
      }
    };

    const renderLab = () => {
      renderSlot(slotAEl, chemById(slotA), 1);
      renderSlot(slotBEl, chemById(slotB), 2);

      burnerBtn.classList.toggle('is-hot', heatOn);
      burnerBtn.innerHTML = heatOn
        ? L('🔥 Đèn Cồn: BẬT', '🔥 Burner: ON')
        : L('🕯️ Đèn Cồn: TẮT', '🕯️ Burner: OFF');

      chemCardEls.forEach(card => {
        const cid = card.dataset.chemId;
        card.classList.toggle('is-picked', cid === slotA || cid === slotB);
      });

      updateFlaskVisuals();
    };

    setLabLog(
      L('🧪 Bàn Thí Nghiệm Dã Chiến', '🧪 Field Chemistry Lab'),
      L(
        'Chọn 2 hóa chất bên dưới và thử bật/tắt 🔥 Đèn Cồn xem phản ứng gì xảy ra!',
        'Pick 2 chemicals below and toggle the 🔥 Burner to test what happens!'
      )
    );
    renderLab();

    const openLabModal = () => {
      if (busy || smokeCreated || ctx.isFinished()) return;
      if (currentScene !== 'front') {
        teo.say(
          L(
            'Ở đây vắng tanh tạo khói không ai thấy đâu! Về Cổng Trước dùng lên Thùng Rác (#trash-can) mới lừa được Thầy! 🧪',
            'Too quiet here—nobody will see the smoke! Return to Front Gate and mix at the Trash Can (#trash-can)!'
          )
        );
        return;
      }
      sfx.click();
      labModalOpen = true;
      renderLab();
      labModal.open();
    };

    ctx.on(slotAEl, 'click', () => {
      if (busy || !slotA) return;
      sfx.blip();
      slotA = null;
      clearLabFx();
      renderLab();
    });

    ctx.on(slotBEl, 'click', () => {
      if (busy || !slotB) return;
      sfx.blip();
      slotB = null;
      clearLabFx();
      renderLab();
    });

    ctx.on(burnerBtn, 'click', () => {
      if (busy) return;
      heatOn = !heatOn;
      if (heatOn) labSfx.ignite();
      else sfx.click();
      clearLabFx();
      renderLab();
    });

    ctx.on(clearBtn, 'click', () => {
      if (busy) return;
      sfx.blip();
      slotA = null;
      slotB = null;
      heatOn = false;
      clearLabFx();
      setLabLog(
        L('🧹 Đã rửa sạch ống nghiệm!', '🧹 Beakers rinsed clean!'),
        L('Thử công thức mới đi nào nhà hóa học nhí!', 'Try a new formula, mini chemist!')
      );
      renderLab();
    });

    chemCardEls.forEach(card => {
      ctx.on(card, 'click', () => {
        if (busy) return;
        const cid = card.dataset.chemId;
        sfx.blip();
        clearLabFx();
        if (slotA === cid) {
          slotA = null;
        } else if (slotB === cid) {
          slotB = null;
        } else if (!slotA) {
          slotA = cid;
        } else if (!slotB) {
          slotB = cid;
        } else {
          slotB = cid;
        }
        renderLab();
      });
    });

    ctx.on(reactBtn, 'click', () => {
      if (busy || ctx.isFinished()) return;
      if (!slotA || !slotB) {
        sfx.clock();
        labModal.cardEl.classList.remove('m66-shake-soft');
        void labModal.cardEl.offsetWidth;
        labModal.cardEl.classList.add('m66-shake-soft');
        setLabLog(
          '',
          L('Hãy chọn đủ 2 hóa chất vào Chất 1 và Chất 2 trước khi phản ứng nhé! 🧪', 'Pick both Chem 1 and Chem 2 before mixing! 🧪'),
          'warn'
        );
        return;
      }

      const result = evaluateReaction(slotA, slotB, heatOn, L);
      spawnLabFx(result.fx);
      updateFlaskVisuals();
      setLabLog(result.eq, result.msg, result.status);

      if (result.status === 'boom') {
        busy = true;
        ctx.finish();
        labSfx.boom();
        ctx.shakeStage(420);
        ctx.run(async () => {
          await ctx.wait(800);
          labModal.close();
          labModalOpen = false;
          teo.el.classList.add('m66-charred');
          teo.setMood(
            'cry',
            L(
              'Á á nổ banh mặt đen thui cả lông mày rồi huhu!! 💥😭',
              'Ow ow my face and eyebrows got blown soot-black waaah!! 💥😭'
            )
          );
          sfx.zap();
          ctx.shakeStage(300);
          await ctx.wait(1100);
          ctx.lose(result.loseTitle, result.loseDesc);
        });
        return;
      }

      if (result.status === 'success') {
        busy = true;
        smokeCreated = true;
        labSfx.smoke();
        ctx.shakeStage(240);
        ctx.run(async () => {
          await ctx.wait(1350);
          labModal.close();
          labModalOpen = false;
          inventory.remove('chem_kit');
          syncOverlays();

          principal.setMood(
            'dizzy',
            L(
              'Khụ khụ! Thùng rác bốc khói trắng nghi ngút gì thế kia?! Khoan... chẳng có lửa hay còi cứu hỏa, chắc đốt giấy vụn thôi — thầy VẪN KHÓA CỔNG!! 😤💨',
              '*Cough!* Why is the trash can spewing white smoke?! Wait—no flames, no fire siren... probably just burnt paper—gates STAY LOCKED!! 😤💨'
            )
          );
          await ctx.wait(900);
          teo.setMood(
            'troll',
            L(
              'Khói Hóa học bốc cao tận trời luôn rồi mà Thầy vẫn lì!! Phải đi KIẾM CHÚ CỨU HỎA tới hú còi báo động cho Thầy hoảng mở toang hết cửa mới được!! 🚒🤡',
              'Massive Chemistry smoke is billowing into the sky yet The Principal won’t budge!! Gotta FIND THE FIREFIGHTER to sound the alarm so he panics both gates open!! 🚒🤡'
            )
          );
          busy = false;
        });
        return;
      }

      if (result.fx === 'fizz') labSfx.fizz();
      else if (result.fx === 'cold') labSfx.cold();
      else if (result.fx === 'caramel' || result.fx === 'sparks') labSfx.sparkle();
      else sfx.blip();
    });

    // ---------------------------------------------------------------------
    // BẪY CỔNG ĐIỆN 220V, BẪY CỔNG TRƯỚC & CHIẾN THẮNG CỔNG SAU
    // ---------------------------------------------------------------------
    const triggerElectricFail = (titleVi, titleEn, descVi, descEn) => {
      if (busy || currentScene !== 'front' || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      sfx.zap();
      ctx.shakeStage(360);
      teo.el.classList.add('teo-flash');
      teo.setMood('cry', L('Á á Cổng Trước vẫn còn điện 220V!! ⚡😱', 'Ow ow the Front Gate is STILL 220V live!! ⚡😱'));
      ctx.run(async () => {
        await ctx.wait(700);
        teo.el.classList.remove('teo-flash');
        ctx.lose(L(titleVi, titleEn), L(descVi, descEn));
      });
    };

    const triggerFrontGateTrap = () => {
      if (busy || currentScene !== 'front' || !gatesOpened || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      sfx.click();

      ctx.run(async () => {
        teo.setMood(
          'troll',
          L('Cổng Trước mở toang rồi! Tèo lách vèo qua đây luôn nha hihi 🤡💨', 'Front Gate is wide open! Time to slip right through hihi 🤡💨')
        );
        await teo.moveTo({ left: '70%', duration: 550 });

        firefighter.setMood(
          'troll',
          L(
            'Khoan đã!! Thùng rác toàn mùi đường cháy với Kali Nitrat (KNO₃) chứ KHÔNG HỀ CÓ LỬA THẬT!! Nhóc này bày trò giả cháy hả?! 🧪🚒',
            'Hold everything!! Sniffing this trash can... caramelized sugar and KNO₃, ZERO REAL FIRE!! Did this kid fake it?! 🧪🚒'
          )
        );
        sfx.zap();
        ctx.shakeStage(260);
        await ctx.wait(1000);

        principal.setMood(
          'rage',
          L(
            'ĐỨNG LẠI NGAY TRÒ TÈO!! EM DÁM ĐỐT BOM KHÓI GIẢ CHÁY RỒI CHẠY THẲNG QUA CỔNG TRƯỚC TRƯỚC MẶT THẦY HẢ?! MỜI EM LÊN PHÒNG HỘI ĐỒNG UỐNG TRÀ NGAY!! 📏🤬🔥',
            'FREEZE RIGHT THERE, TÈO!! BREWING A FAKE SMOKE BOMB AND RUNNING STRAIGHT THROUGH THE FRONT GATE IN FRONT OF ME?! PRINCIPAL’S OFFICE NOW!! 📏🤬🔥'
          )
        );
        teo.setMood('cry', L('Ối thầy ơi em tưởng báo cháy là được miễn kiểm tra... huhu 😭🔥', 'Wait sir I thought fire alarms meant free entry... waaah 😭🔥'));
        ctx.shakeStage(320);
        await ctx.wait(1150);
        ctx.lose(
          L('📏 BỊ THẦY CHỬI SẤP MẶT Ở CỔNG TRƯỚC!!', '📏 SCOLDED AT THE FRONT GATE!!'),
          L(
            'Cháy giả ngay mặt tiền rồi còn liều chạy thẳng vô Cổng Trước — bị thầy chửi sấp mặt!! Trong khi Cổng Sau mở toang vắng tanh 🤡💨',
            'Faked a fire out front and still ran through the Front Gate—chewed out instantly!! Meanwhile Back Gate was wide open 🤡💨'
          )
        );
      });
    };

    const triggerBackGateWin = () => {
      if (busy || currentScene !== 'back' || !gatesOpened || ctx.isFinished()) return;
      busy = true;
      ctx.finish();
      sfx.pickup();

      ctx.run(async () => {
        teo.setMood(
          'troll',
          L(
            'Khói thì ở Cổng Trước, Thầy với Chú Cứu Hỏa cũng bu hết ở Cổng Trước... còn Cổng Sau mở toang VẮNG TANH!! Tèo vào lớp êm ru 🤡🏆',
            'Smoke’s at Front Gate, Principal & Firefighter are busy at Front Gate... while Back Gate is WIDE OPEN and EMPTY!! Smooth Chemistry escape 🤡🏆'
          )
        );
        await teo.moveTo({ left: '64%', bottom: '24%', duration: 680 });
        await teo.fadeOut(400);
        sfx.win();
        await ctx.wait(300);
        ctx.win(
          L('💨 BOM KHÓI PCCC — VÀO CỔNG SAU GỌN Ơ!', '💨 SMOKE BOMB ALARM — BACK GATE VICTORY!'),
          L(
            'Chế bom khói lừa Chú Cứu Hỏa từ dưới cống lên hú còi mở toang 2 cổng — rồi lách êm qua Cổng Sau vắng tanh!! 🧪🚒🏆',
            'Used a smoke bomb to pull the Firefighter from the sewer, panicked both gates open, and strolled through Back Gate!! 🧪🚒🏆'
          )
        );
      });
    };

    const triggerFireAlarmCutscene = () => {
      if (busy || !smokeCreated || fireAlarmTriggered || ctx.isFinished()) return;
      busy = true;
      sfx.clock();
      playSiren();

      ctx.run(async () => {
        firefighter.setMood(
          'shock',
          L(
            'ỐI GIỜI ƠI!! TRÊN CỔNG TRƯỚC BỐC KHÓI TRẮNG MÙ MỊT RỒI HẢ?! BÁO ĐỘNG ĐỎ PCCC!! LEO LÊN CỔNG TRƯỚC NGAY!! 🚒🚨',
            'WHOA!! HUGE WHITE SMOKE PLUMES AT THE FRONT GATE?! RED FIRE ALERT!! UP TO THE FRONT GATE NOW!! 🚒🚨'
          )
        );
        await firefighter.moveTo({ left: '16%', duration: 550 });
        await ctx.wait(700);

        switchToScene('front', { skipSpeech: true });
        firefighter.setVisible(true);
        firefighter.setPos({ left: '32%', bottom: '13%', zIndex: 11 });
        firefighter.setMood(
          'shock',
          L(
            'KHẨN CẤP PCCC!! KHÓI BỐC NGHI NGÚT Ở CỔNG TRƯỚC — YÊU CẦU NHÀ TRƯỜNG NGẮT ĐIỆN VÀ MỞ TOANG CẢ CỔNG TRƯỚC LẪN CỔNG SAU NGAY LẬP TỨC!! 🚒🔥',
            'FIRE EMERGENCY!! FRONT GATE IS SMOKING — SCHOOL MUST CUT POWER AND OPEN BOTH FRONT AND BACK GATES IMMEDIATELY!! 🚒🔥'
          )
        );
        playSiren();
        ctx.shakeStage(260);
        await ctx.wait(1350);

        principal.setMood(
          'dizzy',
          L(
            'Á Á CHÁY TRƯỜNG THẬT HẢ CHÚ CỨU HỎA?! BẢO VỆ ĐÂU — NGẮT ĐIỆN 220V MỞ TOANG HẾT CẢ CỔNG TRƯỚC LẪN CỔNG SAU MAU LÊN!! 😱🔑',
            'AAAH THE SCHOOL IS ON FIRE?! GUARD — CUT THE 220V AND UNLOCK BOTH FRONT AND BACK GATES RIGHT NOW!! 😱🔑'
          )
        );
        await ctx.wait(900);

        fireAlarmTriggered = true;
        gatesOpened = true;
        ctx.scene.setState('gateOpen', true);
        sfx.combine();
        syncOverlays();
        await principal.moveTo({ left: '54%', duration: 400 });

        teo.setMood(
          'troll',
          L(
            'GÉT GÔ!! Thầy hoảng quá ngắt điện bấm mở toang CẢ CỔNG TRƯỚC LẪN CỔNG SAU rồi!! Cơ mà mặt tiền đông quá... đi cổng nào bây giờ ta? 🤡👀',
            'LET’S GO!! The Principal panicked, cut power, and threw BOTH Front and Back gates wide open!! Though Front Gate looks mighty crowded... which gate should I take? 🤡👀'
          )
        );
        busy = false;
      });
    };

    // ---------------------------------------------------------------------
    // NÚT CHUYỂN CẢNH (Phố Cổng Trường <-> Cổng Trước <-> Cổng Sau <-> Cống)
    // ---------------------------------------------------------------------
    const leftBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-left',
      className: 'tk-scene-nav-btn',
      initialText: L('⬅️ Sang Phố Cổng Trường', '⬅️ Go to School Street'),
      onClick: () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'front') {
          switchToScene('street');
        } else if (currentScene === 'back') {
          switchToScene('front');
        } else if (currentScene === 'sewer_front') {
          switchToScene('back');
        }
      }
    });

    const rightBtnCtrl = createSceneSwitchBtn(ctx, {
      id: 'scene-switch-right',
      className: 'tk-scene-nav-btn',
      initialText: L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'),
      onClick: () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (currentScene === 'front') {
          switchToScene('back');
        } else if (currentScene === 'street') {
          switchToScene('front');
        }
      }
    });

    // ---------------------------------------------------------------------
    // BIND HOTSPOTS THEO TỪNG CẢNH
    // ---------------------------------------------------------------------
    const bindFrontHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', gatesOpened);

      s.hotspot('#rules-board').onClick(
        () => {
          if (busy) return;
          sfx.click();
          rulesModal.open();
        },
        { allowWithItem: true }
      );

      s.hotspot('#trash-can').onUse(
        'chem_kit',
        () => {
          openLabModal();
          return false;
        },
        { consume: false }
      );

      s.hotspot('#trash-can').onClick(() => {
        if (busy) return;
        if (smokeCreated) {
          sfx.blip();
          teo.say(
            L(
              'Thùng rác đang phì khói KNO₃ + Đường trắng xóa rồi — không lửa thật nhưng nhìn khét lẹt uy tín vãi 💨🤡',
              'Trash can is pouring KNO₃ + Sugar white smoke—zero flames, 100% drama 💨🤡'
            )
          );
          return;
        }
        if (inventory.has('chem_kit')) {
          openLabModal();
          return;
        }
        sfx.click();
        teo.setMood(
          'confused',
          L(
            'Thùng rác sắt khô cong ngay trước cổng trường... Bỏ gì vô đây thử nghiệm chắc tiện lắm đây 🗑️🤔',
            'A dry metal trash can right by the front gate... Handiest spot around to test something out 🗑️🤔'
          )
        );
      });

      s.hotspot('#warning-sign').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.setMood(
            gatesOpened ? 'troll' : 'confused',
            gatesOpened
              ? L(
                'Cảnh báo: Điện 220V Cổng Trước đã TẮT theo quy trình PCCC... nhưng Thầy vẫn đứng ngay cửa kìa ⚡🤡',
                'Notice: Front Gate 220V is OFF for emergency evacuation... though The Principal is still right there ⚡🤡'
              )
              : L(
                'Biển tam giác cảnh báo: Cổng Trước đang nối điện 220V! Đừng dại thò tay sờ vô cánh cổng hay ổ khóa nhé ⚡⚠️',
                'Warning sign: Front Gate is wired to 220V live! Do NOT touch the gate doors or padlock ⚡⚠️'
              )
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#gate-doors').onClick(
        () => {
          if (busy) return;
          if (gatesOpened) {
            triggerFrontGateTrap();
            return;
          }
          triggerElectricFail(
            '⚡ CỔNG ĐIỆN 220V!',
            '⚡ 220V ELECTRIFIED GATE!',
            'Thầy đã dặn Cổng Trước nối điện 220V rồi mà vẫn thò tay sờ thử!! Dựng hết cả tóc luôn rồi Tèo ơi 🤡⚡',
            'The Principal warned you the Front Gate is 220V live—and you still grabbed it!! Hair straight on end 🤡⚡'
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#gate-lock').onClick(
        () => {
          if (busy) return;
          if (gatesOpened) {
            triggerFrontGateTrap();
            return;
          }
          triggerElectricFail(
            '⚡ KHÓA CỔNG 220V!',
            '⚡ 220V GATE LOCK!',
            'Ổ khóa Cổng Trước đang gánh nguồn 220V, đụng tay vô là sáng như bóng đèn luôn! 🤡⚡',
            'Front Gate padlock is carrying 220V live—instant human lightbulb! 🤡⚡'
          );
        },
        { allowWithItem: true }
      );
    };

    const bindStreetHotspots = () => {
      const s = ctx.scene;

      s.hotspot('#stationery-shelves').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(
            L(
              'Kệ sách bày toàn "Hóa Học 9 Vui Nhộn", "1001 Thí Nghiệm Khói Lửa"... Bấm thẳng vào Thầy KHTN đứng ngay bên cạnh để mượn đồ thực hành kìa! 📚🧪',
              'Bookshelf has "Fun Chemistry 9" and "Smoke Experiments"... Click the Science Teacher right outside for real reagents! 📚🧪'
            )
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#net-glass-door').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Quán Net sáng nay khóa cửa bảo trì, chẳng có hóa chất gì bên trong đâu 💻', 'Cyber Cafe is closed for maintenance—no chemicals here 💻'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#photocopier').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Hôm nay nghỉ photo tiền phiếu rồi, chuyển hệ qua ôn bài Hóa nha 🤡🖨️', 'No photocopying today—today’s subject is Chemistry! 🤡🖨️'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#kumquat-tea').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Trà quất chua lè (axit citric)... nhưng uống giải khát thôi chứ không tạo bom khói được đâu 🍋', 'Sour kumquat tea (citric acid)... good for thirst, terrible for smoke bombs 🍋'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#chili-bottle').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Tương ớt cay xé lưỡi chứ không tạo khói PCCC đâu nha 🌶️🤡', 'Extra-hot chili sauce doesn’t count as smoke screen! 🌶️🤡'));
        },
        { allowWithItem: true }
      );
    };

    const bindBackHotspots = () => {
      const s = ctx.scene;
      s.setState('gateOpen', gatesOpened);
      s.hotspot('#back-manhole').setVisible(false);

      const handleBackGate = () => {
        if (busy) return;
        if (gatesOpened) {
          triggerBackGateWin();
          return;
        }
        sfx.click();
        teo.say(
          L(
            'Cổng Sau Inox khóa cứng ngắc! Nhưng theo Nội Quy PCCC, khi có báo động cháy là Thầy phải mở toang CẢ CỔNG TRƯỚC LẪN CỔNG SAU đó 🔒👀',
            'Back Gate is locked tight! Though under Fire Safety rules, a fire alarm forces BOTH gates wide open 🔒👀'
          )
        );
      };

      s.hotspot('#gate-doors').onClick(handleBackGate, { allowWithItem: true });
      s.hotspot('#gate-lock').onClick(handleBackGate, { allowWithItem: true });

      s.hotspot('#left-wall').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Biển ghi "CÓ CHÓ DỮ... CHẮC VẬY", trèo tường chi cho chó rượt! 🐕', 'Sign says "BEWARE OF DOG... PROBABLY"—no wall climbing today! 🐕'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#trash-can').onUse(
        'chem_kit',
        () => {
          if (busy) return false;
          sfx.click();
          teo.say(
            L(
              'Thùng rác hẻm sau ẩm ướt với vắng tanh, đốt khói ở đây Thầy ở mặt tiền không thấy đâu! Phải tạo khói bên Cổng Trước cơ!',
              'Back alley trash can is damp and deserted—The Principal won’t see smoke here! Brew it at the Front Gate trash can!'
            )
          );
          return false;
        },
        { consume: false }
      );

      s.hotspot('#trash-can').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(
            L(
              'Thùng rác hẻm sau ẩm ướt với vắng tanh, đốt khói ở đây Thầy ở mặt tiền không thấy đâu! Phải tạo khói bên Cổng Trước cơ!',
              'Back alley trash can is damp and deserted—The Principal won’t see smoke here! Brew it at the Front Gate trash can!'
            )
          );
        },
        { allowWithItem: true }
      );
    };

    const bindSewerFrontHotspots = () => {
      const s = ctx.scene;
      s.setState('lightOn', sewerFrontState.lightOn);
      s.setState('valveOpen', sewerFrontState.valveOpen);
      s.setState('ratPeeking', sewerFrontState.ratPeeking);
      s.setState('doorOpen', false);

      s.hotspot('#sewer-ladder').onClick(
        () => {
          if (busy) return;
          sfx.click();
          switchToScene('back');
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-lamp').onClick(
        () => {
          if (busy) return;
          sewerFrontState.lightOn = !sewerFrontState.lightOn;
          s.setState('lightOn', sewerFrontState.lightOn);
          sfx.click();
          teo.say(
            sewerFrontState.lightOn
              ? L('Bật đèn cống lên cho Chú Cứu Hỏa dễ soi đường ống 💡', 'Lights back on so the Firefighter can inspect the pipes 💡')
              : L('Tắt đèn tối thui luôn — đừng hù Chú Cứu Hỏa nha Tèo 🌑', 'Lights out—don’t spook the Firefighter down here 🌑')
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-valve').onClick(
        () => {
          if (busy) return;
          sewerFrontState.valveOpen = !sewerFrontState.valveOpen;
          s.setState('valveOpen', sewerFrontState.valveOpen);
          sfx.blip();
          if (!fireAlarmTriggered) {
            firefighter.setMood(
              'normal',
              sewerFrontState.valveOpen
                ? L('Á toàn nước thải chứ không phải ống khí gas đâu nhóc — khóa lại giùm chú kẻo ướt ủng!! 💦🚒', 'Whoa that’s wastewater, not a gas pipe—shut it back off before it floods my boots!! 💦🚒')
                : L('Ống nước đã khóa! Dưới này không có rò rỉ khí gas hay nguy cơ cháy nổ gì đâu 🔍', 'Valve shut! No gas leaks or explosion hazards down here 🔍')
            );
          } else {
            teo.say(L('Van xả nước cống — Chú Cứu Hỏa chạy lên trên rồi! 🌊', 'Sewer water valve—the Firefighter already ran upstairs! 🌊'));
          }
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-rat-hole').onClick(
        () => {
          if (busy) return;
          sewerFrontState.ratPeeking = !sewerFrontState.ratPeeking;
          s.setState('ratPeeking', sewerFrontState.ratPeeking);
          sfx.blip();
          teo.say(
            sewerFrontState.ratPeeking
              ? L('Chuột cống ngó ra: "Nay Chú Cứu Hỏa xuống kiểm tra nên tui không cắn dây điện đâu chít!" 🐀', 'Sewer rat peeks out: "Firefighter’s inspecting down here so I’m off duty today, squeak!" 🐀')
              : L('Chuột rụt vô hang rồi!', 'Rat ducked back into its hole!')
          );
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-sign').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('"Cấm bơi — có cá sấu... chắc vậy" 🐊', '"No swimming — crocodiles... probably" 🐊'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-junk-pile').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Vịt cao su vàng với lon nước bẹp — không có gì dễ cháy hết 🐥', 'Rubber duck and crushed soda can—nothing flammable here 🐥'));
        },
        { allowWithItem: true }
      );

      s.hotspot('#sewer-floating-log').onClick(
        () => {
          if (busy) return;
          sfx.click();
          teo.say(L('Hôm nay không cần nhảy khúc gỗ qua cống đâu, Chú Cứu Hỏa đang kiểm tra ngay đây rồi! 🪵', 'No log-hopping needed today—the Firefighter is right here! 🪵'));
        },
        { allowWithItem: true }
      );

      const lockedBunkerMsg = () => {
        if (busy) return;
        sfx.click();
        teo.say(L('Thầy đổi mật mã Cửa Ngầm sau vụ Màn 61 rồi — không chui đường này được đâu! 🔐', 'The Principal changed the Bunker PIN after Level 61—no sneaking this way! 🔐'));
      };
      s.hotspot('#sewer-door-keypad').onClick(lockedBunkerMsg, { allowWithItem: true });
      s.hotspot('#sewer-steel-door').onClick(lockedBunkerMsg, { allowWithItem: true });
    };

    function switchToScene(target, { skipSpeech = false } = {}) {
      leftBtnCtrl.el.classList.remove('is-sewer-nav');

      if (target === 'front') {
        currentScene = 'front';
        ctx.setScene('school_front');
        bindFrontHotspots();

        teo.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
        guard.setVisible(true);
        principal.setVisible(true);
        principal.setPos({ left: gatesOpened ? '54%' : '67%', bottom: '13%', zIndex: 11 });
        scienceTeacher.setVisible(false);
        vendor.setVisible(false);
        firefighter.setVisible(fireAlarmTriggered);
        if (fireAlarmTriggered) {
          firefighter.setPos({ left: '32%', bottom: '13%', zIndex: 11 });
        }

        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.setState(L('⬅️ Sang Phố Cổng Trường', '⬅️ Go to School Street'), { left: true });
        rightBtnCtrl.el.style.display = 'inline-flex';
        rightBtnCtrl.setState(L('➡️ Sang Cổng Sau', '➡️ Go to Back Gate'), { right: true });

        if (!skipSpeech && gatesOpened) {
          teo.setMood(
            'troll',
            L('Thầy với Chú Cứu Hỏa đang đứng ngay trước Cổng Trước... liều chui qua là bị thầy chửi no đòn chắc luôn 🤡', 'Both Principal and Firefighter are guarding Front Gate right there... risky! 🤡')
          );
        }
      } else if (target === 'street') {
        currentScene = 'street';
        ctx.setScene('school_street');
        bindStreetHotspots();

        teo.setVisible(true);
        teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });
        guard.setVisible(false);
        principal.setVisible(false);
        firefighter.setVisible(false);
        scienceTeacher.setVisible(true);
        scienceTeacher.setPos({ left: '54%', bottom: '13%', zIndex: 10 });
        vendor.setVisible(true);

        leftBtnCtrl.el.style.display = 'none';
        rightBtnCtrl.el.style.display = 'inline-flex';
        rightBtnCtrl.setState(L('➡️ Về Cổng Trước', '➡️ Back to Front Gate'), { right: true, streetReturn: true });

        if (!skipSpeech) {
          if (!hasChemKit) {
            teo.setMood(
              'confused',
              L('Ơ kìa Thầy KHTN đang đứng trước Nhà Sách Tri Thức!! Lại bắt chuyện thử xem 🤓🧪', 'Look, the Science Teacher is outside the Bookstore!! Let’s talk to him 🤓🧪')
            );
          } else {
            teo.say(L('Có 🧪 Bộ Hóa Chất rồi — giờ kiếm chỗ nào gần cổng để thử nghiệm đây ta! 🤔', 'Got the 🧪 Chemistry Kit—now where near the gate should we test this? 🤔'));
          }
        }
      } else if (target === 'back') {
        currentScene = 'back';
        ctx.setScene('school_back');
        bindBackHotspots();

        teo.setVisible(true);
        teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
        guard.setVisible(false);
        principal.setVisible(false);
        scienceTeacher.setVisible(false);
        vendor.setVisible(false);
        firefighter.setVisible(false);

        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.setState(L('⬅️ Về Cổng Trước', '⬅️ Back to Front Gate'), { left: true });
        rightBtnCtrl.el.style.display = 'none';

        if (!skipSpeech) {
          if (gatesOpened) {
            teo.setMood(
              'troll',
              L(
                'Ối giời ơi CỔNG SAU MỞ TOANG MÀ CHẲNG CÓ MA NÀO CANH!! Bấm thẳng vô Cổng Sau mở để vào lớp thôi!! 🏃💨🏆',
                'OH YEAH!! BACK GATE IS WIDE OPEN WITH ZERO GUARDS!! Click the open Back Gate to sneak in!! 🏃💨🏆'
              )
            );
          } else if (smokeCreated) {
            teo.setMood(
              'troll',
              L('Khói bốc cao qua tận mái nhà sau luôn kìa!! Mau chui xuống Nắp Cống báo Chú Cứu Hỏa đi!! 🕳️🚒', 'Smoke is rising over the back rooftop!! Climb down the Manhole to alert the Firefighter!! 🕳️🚒')
            );
          } else {
            teo.say(
              L(
                'Cổng Sau Inox khóa cứng ngắc — ơ mà sao Nắp Cống giữa hẻm lại mở sẵn thế kia?! Xuống ngó thử xem ai dưới đó! 🕳️👀',
                'Back Gate is locked tight—wait, why is the manhole wide open?! Let’s climb down and see who’s down there! 🕳️👀'
              )
            );
          }
        }
      } else if (target === 'sewer_front') {
        currentScene = 'sewer_front';
        ctx.setScene('sewer_front');
        bindSewerFrontHotspots();

        teo.setVisible(true);
        teo.setPos({ left: '20%', bottom: '25%', zIndex: 10 });
        guard.setVisible(false);
        principal.setVisible(false);
        scienceTeacher.setVisible(false);
        vendor.setVisible(false);

        firefighter.setVisible(!fireAlarmTriggered);
        if (!fireAlarmTriggered) {
          firefighter.setPos({ left: '50%', bottom: '25%', zIndex: 10 });
        }

        leftBtnCtrl.el.style.display = 'inline-flex';
        leftBtnCtrl.el.classList.add('is-sewer-nav');
        leftBtnCtrl.setState(L('⬆️ Leo Lên Cổng Sau', '⬆️ Climb up to Back Gate'), { left: true });
        rightBtnCtrl.el.style.display = 'none';

        if (!skipSpeech) {
          if (fireAlarmTriggered) {
            teo.say(L('Chú Cứu Hỏa chạy tót lên Cổng Trước hú còi rồi — mau leo lên Cổng Sau lẻn vào trường thôi! 🏃💨', 'The Firefighter already sprinted up to Front Gate—climb back up and sneak through Back Gate! 🏃💨'));
          } else if (smokeCreated) {
            firefighter.setMood('shock', '');
            teo.setMood(
              'troll',
              L('Chú Cứu Hỏa đang kiểm tra đường ống dưới này nè!! Mau bấm vô chú báo trên Cổng Trước bốc khói mù mịt rồi!! 🚒🔥', 'Found the Firefighter inspecting pipes down here!! Click him to report the massive smoke at Front Gate!! 🚒🔥')
            );
          } else {
            teo.setMood(
              'confused',
              L('Ớ Chú Cứu Hỏa?! Sao chú lại chui xuống dưới cống làm gì thế này? 🕳️🚒', 'Whoa, Firefighter?! What are you doing down here in the sewer? 🕳️🚒')
            );
          }
        }
      }

      syncOverlays();
    }

    // ---------------------------------------------------------------------
    // TƯƠNG TÁC CÁC NHÂN VẬT
    // ---------------------------------------------------------------------
    ctx.on(openManholeEl, 'click', e => {
      e.stopPropagation();
      if (busy || currentScene !== 'back' || ctx.isFinished()) return;
      sfx.click();
      switchToScene('sewer_front');
    });
    ctx.on(openFrontGateEl, 'click', e => {
      e.stopPropagation();
      triggerFrontGateTrap();
    });

    ctx.on(openBackGateEl, 'click', e => {
      e.stopPropagation();
      triggerBackGateWin();
    });

    guard.onUse(
      'chem_kit',
      () => {
        if (busy || ctx.isFinished()) return false;
        sfx.click();
        guard.say(
          L(
            '... (Vô tri) Đừng pha hóa chất trong bốt bác... Thùng Rác Xanh (#trash-can) ngay góc tường bên trái kia kìa 🧪',
            '... (Blank) Don’t mix chemicals in my booth... the Green Trash Can (#trash-can) is right over on the left 🧪'
          )
        );
        return false;
      },
      { consume: false }
    );

    guard.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (gatesOpened) {
          guard.say(L('... (Vô tri) Thầy bảo mở khẩn cấp cả 2 cổng trước sau... mà hình như không có lửa thiệt?', '... (Blank) Opened both front & back gates on orders... wait is there actually no fire?'));
        } else if (smokeCreated) {
          guard.say(L('... (Khụ khụ) Khói mù mịt thế... nãy thấy Chú Cứu Hỏa chui xuống cống sau trường kiểm tra ống đó, chạy ra kêu chú lên đi Tèo.', '... (*Cough*) So smoky... saw the Firefighter climb down the Back Gate sewer earlier—go grab him, Tèo.'));
        } else {
          guard.say(L('... (Vô tri) Không có hột quẹt đâu... đồ Hóa Học ra hỏi Thầy KHTN ngoài phố kìa.', '... (Blank) No lighter here... ask the Science Teacher out on School Street for Chemistry gear.'));
        }
      },
      { allowWithItem: true }
    );

    principal.onUse(
      'chem_kit',
      () => {
        if (busy || ctx.isFinished()) return false;
        sfx.zap();
        principal.setMood(
          'rage',
          L(
            'Á!! Em định tạt hóa chất vào người thầy hả Tèo?! Đứng cách xa thầy ra — muốn ôn Hóa thì né qua chỗ khác!! 🧪😱',
            'YIKES!! Are you trying to splash chemicals on me?! Stay back—take that lab kit elsewhere!! 🧪😱'
          )
        );
        return false;
      },
      { consume: false }
    );

    principal.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (gatesOpened) {
          principal.setMood(
            'rage',
            L('Đứng im ngoài kia cho Chú Cứu Hỏa kiểm tra đám khói!! Đứa nào bén mảng vô Cổng Trước thầy trừ sạch hạnh kiểm!! 📏🔥', 'Stay back while the Firefighter inspects the smoke!! Step through Front Gate and you’re expelled!! 📏🔥')
          );
        } else if (hasChemKit && !smokeCreated) {
          principal.setMood(
            'strict',
            L('Cầm hộp hóa chất lấm la lấm lét đi đâu đó Tèo?! Đừng có bén mảng lại gần thầy!! 😠🧪', 'What are you sneaking around with that Chemistry Kit for?! Stay back!! 😠🧪')
          );
        } else {
          principal.setMood(
            'strict',
            L('Hôm nay thầy giữ chốt Cổng Trước 220V lẫn khóa Cổng Sau Inox! Có cháy trường thật mới mở cửa nha Tèo!! 🔒⚡', 'Both the 220V Front Gate and Back Gate stay locked unless there’s a real Fire Emergency!! 🔒⚡')
          );
        }
      },
      { allowWithItem: true }
    );

    scienceTeacher.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        if (hasChemKit) {
          sfx.blip();
          scienceTeacher.setMood(
            'troll',
            L('Nhớ kỹ: Chất Oxy Hóa Mạnh + Nhiên Liệu Cacbon + Nhiệt = Khói trắng mù mịt! Còn Natri (Na) gặp Nước là BÙM đó nha em 🤡🧪', 'Remember: Strong Oxidizer + Carbon Fuel + Heat = Dense White Smoke! And NEVER mix Sodium + Water 🤡🧪')
          );
          return;
        }

        hasChemKit = true;
        sfx.pickup();
        inventory.add({
          id: 'chem_kit',
          name: L('Bộ Hóa Chất KHTN', 'Chemistry Kit'),
          icon: '🧪',
          desc: L(
            'Gồm KNO₃, Đường, Baking Soda, Giấm, Natri (Na), Nước & Đèn Cồn — tìm chỗ nào thích hợp trước cổng để thực hành nhé!',
            'Contains KNO₃, Sugar, Baking Soda, Vinegar, Sodium (Na), Water & Burner—find a good spot near the gate to test it!'
          )
        });
        scienceTeacher.setMood(
          'troll',
          L(
            'Thầy mới mua 🧪 Bộ Hóa Chất ôn bài tiết 1 nè! Em cầm tạm mà ôn (cẩn thận đừng pha bậy bốc khói um hay nổ bùm nha 🤡)!',
            'Here’s my 🧪 Chemistry Kit for 1st-period review! Hold onto it (and definitely don’t brew massive smoke or explosions 🤡)!'
          )
        );
      },
      { allowWithItem: true }
    );

    vendor.onClick(
      () => {
        if (busy || ctx.isFinished()) return;
        sfx.click();
        if (gatesOpened) {
          vendor.setMood(
            'shock',
            L('Ối giời ơi báo cháy thật hả?! Để cô dọn gánh xiên bẩn chạy lẹ kẻo kẹt xe!! 🍢🚨', 'Whoa real fire alarm?! Let me pack up my skewer cart fast!! 🍢🚨')
          );
        } else if (smokeCreated) {
          vendor.setMood(
            'shock',
            L('Khói gì bốc nghi ngút bên cổng trường thế?! Tưởng cô đốt than nướng xiên hả trời!! 💨🍢', 'What’s all that smoke by the gate?! Don’t blame my charcoal grill!! 💨🍢')
          );
        } else {
          vendor.setMood(
            'troll',
            L('Nay cô bán xiên nướng chứ không bán hóa chất đâu con... hỏi Thầy KHTN đứng kế Nhà Sách kìa 🍢🧪', 'Only selling skewers today, no lab chemicals—ask the Science Teacher by the Bookstore 🍢🧪')
          );
        }
      },
      { allowWithItem: true }
    );

    firefighter.onClick(
      () => {
        if (busy || ctx.isFinished()) return;

        if (fireAlarmTriggered) {
          sfx.blip();
          firefighter.setMood(
            'shock',
            L(
              'Để chú với Thầy Hiệu Trưởng kiểm tra hiện trường thùng rác ngay Cổng Trước! Đừng ló mặt vô Cổng Trước kẻo chú xịt bình CO₂ đó!! 🚒🧯',
              'Let me and The Principal inspect this Front Gate trash can! Stay clear of Front Gate or you get the CO₂ hose!! 🚒🧯'
            )
          );
          return;
        }

        if (!smokeCreated) {
          sfx.click();
          firefighter.setMood(
            'normal',
            L(
              'Chào nhóc! Chú đang kiểm tra đường ống dưới cống coi có rò rỉ khí gas hay mối nguy cháy nổ gì không... Dưới này ẩm ướt an toàn lắm! Có khói lửa gì trên trường thì xuống báo chú nha 🚒🔍',
              'Hey kid! Inspecting these sewer pipes for gas leaks or fire hazards... All damp and safe down here! Run down and grab me if you spot any smoke upstairs 🚒🔍'
            )
          );
          return;
        }

        triggerFireAlarmCutscene();
      },
      { allowWithItem: true }
    );

    // Khởi tạo giao diện tại Cổng Trước
    switchToScene('front', { skipSpeech: true });
    ctx.onCleanup(() => {
      smokeFxEl.classList.remove('active');
      roofSmokeEl.classList.remove('active');
      alarmFlashEl.classList.remove('active');
      boomFlashEl.classList.remove('active');
      labModal.cardEl.classList.remove('m66-shake-boom', 'm66-shake-soft');
      teo.el.classList.remove('m66-charred');
      clearLabFx();
    });
  }
};
