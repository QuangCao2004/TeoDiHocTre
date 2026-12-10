/**
 * Localized hints and dynamic pointer targets for Level 71.
 */
export function buildLevel71Hints() {
  return [
    {
      vi: 'Nam Châm 1 nằm ở Cống Sau (cống đối diện): sang ➡️ Cổng Sau, mở Nắp Cống (#back-manhole), chui xuống Cống Trước rồi nhảy khúc gỗ sang Cống Sau để nhặt 🧲 Nam Châm Chữ U trên ống cống!',
      en: 'Magnet #1 is in Sewer Back: go ➡️ Back Gate, open the Manhole (#back-manhole), drop into Sewer Front, and hop logs across to Sewer Back to grab the 🧲 Horseshoe Magnet on the pipe!'
    },
    {
      vi: 'Nam Châm 2 ở bên kia đường: về Cổng Trước, bấm ⬇️ Sang Đối Diện Đường (né xe) rồi hỏi Chú Tư Sửa Xe (#repairman) để xin 🧲 Nam Châm Loa Siêu Trầm.',
      en: 'Magnet #2 is across the street: from Front Gate, click ⬇️ Cross the Street (dodge traffic) and talk to Uncle Tư (#repairman) to get his 🧲 Speaker Magnet.'
    },
    {
      text: {
        vi: '1) Lấy Nam Châm 1: Sang ➡️ Cổng Sau → mở & chui Nắp Cống → nhảy gỗ sang Cống Sau nhặt 🧲 Nam Châm trên ống.\n2) Lấy Nam Châm 2: Về Cổng Trước → ⬇️ Sang Đối Diện Đường → hỏi Chú Tư nhận 🧲 Nam Châm.\n3) Về Cổng Trước: bấm chiếc xe rỗng giữa đường (#m71-car-group) để gắn cả 2 nam châm, chỉnh 2 cực KHÁC NHAU (N ↔ S) để hút nhau vô tận rồi bấm 🚀 KÍCH HOẠT ĐỘNG CƠ!',
        en: '1) Magnet #1: Go ➡️ Back Gate → open & enter Manhole → hop logs to Sewer Back and grab the 🧲 Magnet on the pipe.\n2) Magnet #2: Return to Front Gate → ⬇️ Cross the Street → talk to Uncle Tư for his 🧲 Magnet.\n3) Back at Front Gate: click the empty car (#m71-car-group) to mount both magnets, set OPPOSITE poles (N ↔ S) for infinite pull, and hit 🚀 IGNITE!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.inRoadCrossing) return [{ el: '#m41-crossing-hud', label: ctx.L('⬆️⬇️ Né xe qua đường!', '⬆️⬇️ Dodge traffic!') }];
        if (s.inSewerCrossing) return [{ el: '#sewer-crossing-hud', label: ctx.L('⬆️⬇️⬅️➡️ Nhảy khúc gỗ qua cống!', '⬆️⬇️⬅️➡️ Hop logs across!') }];

        if (s.modalOpen) {
          if (s.carPole === s.boomPole) {
            return [{ el: '#m71-flip-boom', label: ctx.L('🔄 Đổi cực cho khác nhau (N ↔ S)!', '🔄 Flip pole so they attract (N ↔ S)!') }];
          }
          return [{ el: '#m71-launch-btn', label: ctx.L('🚀 Phóng xe xuyên cổng!', '🚀 Launch through the gate!') }];
        }

        if (!s.gotSewerMagnet && !s.hasCarMagnet) {
          if (s.currentScene === 'opposite_street') return [{ el: '#m41-cross-btn', label: ctx.L('1️⃣ Về Cổng Trước!', '1️⃣ Cross back to Front Gate!') }];
          if (s.currentScene === 'school_front') return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Sang Cổng Sau xuống cống!', '1️⃣ Go to Back Gate!') }];
          if (s.currentScene === 'school_back') {
            return s.manholeOpened
              ? [{ el: '#m71-open-manhole', label: ctx.L('1️⃣ Chui xuống Cống Trước!', '1️⃣ Drop into Sewer Front!') }]
              : [{ el: '#back-manhole', label: ctx.L('1️⃣ Mở Nắp Cống!', '1️⃣ Open Manhole!') }];
          }
          if (s.currentScene === 'sewer_front') return [{ el: '#scene-switch-btn', label: ctx.L('1️⃣ Nhảy gỗ sang Cống Sau!', '1️⃣ Hop logs to Sewer Back!') }];
          if (s.currentScene === 'sewer_back') return [{ el: '#m71-sewer-magnet', label: ctx.L('1️⃣ Nhặt 🧲 Nam Châm 1!', '1️⃣ Grab 🧲 Magnet #1!') }];
        }

        if (!s.gotMechanicMagnet && !s.hasBoomMagnet) {
          if (s.currentScene === 'sewer_back') return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Nhảy gỗ về Cổng Trước!', '2️⃣ Hop logs back!') }];
          if (s.currentScene === 'sewer_front' || s.currentScene === 'school_back') return [{ el: '#scene-switch-btn', label: ctx.L('2️⃣ Về Cổng Trước!', '2️⃣ Back to Front Gate!') }];
          if (s.currentScene === 'school_front') return [{ el: '#m41-cross-btn', label: ctx.L('2️⃣ Sang Đối Diện Đường gặp Chú Tư!', '2️⃣ Cross to Opposite Street!') }];
          if (s.currentScene === 'opposite_street') return [{ el: s.repairmanEl, label: ctx.L('2️⃣ Hỏi Chú Tư xin 🧲 Nam Châm 2!', '2️⃣ Ask Uncle Tư for 🧲 Magnet #2!') }];
        }

        if (s.currentScene === 'opposite_street') return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Về Cổng Trước gắn lên xe!', '3️⃣ Cross back to Front Gate!') }];
        if (s.currentScene !== 'school_front') return [{ el: '#scene-switch-btn', label: ctx.L('3️⃣ Về Cổng Trước!', '3️⃣ Back to Front Gate!') }];
        return [{ el: '#m71-car-group', label: ctx.L('3️⃣ Bấm vào Xe Rỗng gắn 2 Nam Châm!', '3️⃣ Click Empty Car to mount Magnets!') }];
      }
    }
  ];
}
