/**
 * Hint progression for Level 73: Buffalo Grammar.
 */
export function buildLevel73Hints() {
  return [
    {
      vi: 'Mọi đồ vật quanh cổng trường (cổng, thùng rác, bụi cây, trà đá...) khi bấm vào đều chỉ thêm từ bẫy làm câu sai ngữ pháp hết! Hãy chú ý con trâu đứng giữa sân kìa 🐃',
      en: 'Clicking props around the gate (gate, bin, bushes, iced tea...) only adds trap words that break grammar! Focus on the buffalo standing in the middle 🐃'
    },
    {
      vi: 'Có một câu tiếng Anh siêu nổi tiếng chỉ dùng đúng MỘT từ lặp lại 8 lần: "Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo." — bấm vào con trâu để nhân bản đủ 8 con rồi nhấn Kiểm Tra!',
      en: 'There is a famous valid English sentence made of ONE word repeated 8 times: "Buffalo buffalo Buffalo buffalo buffalo buffalo Buffalo buffalo." — click the buffalo to clone exactly 8 of them, then hit Check!'
    },
    {
      text: {
        vi: '1) Nếu lỡ bấm dính từ bẫy khác, nhấn "Xóa Lại" trên bảng câu.\n2) Bấm vào con trâu đủ 8 lần để nhân bản thành 8 con trâu.\n3) Nhấn "Kiểm Tra!" để cả đàn trâu dí Thầy Hiệu Trưởng mở toang cổng!',
        en: '1) If you added trap words, click "Reset" on the sentence board.\n2) Click the buffalo 8 times to clone a herd of 8.\n3) Click "Check!" to unleash the herd on the Principal!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.hasTrap || s.buffaloCount > 8) {
          return [{ el: '#m73-reset-btn', label: ctx.L('1️⃣ Nhấn Xóa Lại câu!', '1️⃣ Click Reset!') }];
        }
        if (s.buffaloCount < 8) {
          return [{ el: '#m73-buffalo-stage', label: ctx.L(`2️⃣ Nhân bản đủ 8 con trâu (${s.buffaloCount}/8)!`, `2️⃣ Clone 8 buffaloes (${s.buffaloCount}/8)!`) }];
        }
        return [{ el: '#m73-submit-btn', label: ctx.L('3️⃣ Đủ 8 con rồi! Nhấn Kiểm Tra!', '3️⃣ 8 buffaloes ready! Click Check!') }];
      }
    }
  ];
}
