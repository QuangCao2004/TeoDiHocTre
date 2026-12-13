/**
 * 3-tier dynamic hint definitions for Level 77: Friday Morning Funkin'.
 */

export function buildLevel77Hints() {
  return [
    {
      vi: 'Thầy Hiệu Trưởng chơi bẩn bật Mod Spam 999 nốt/giây kìa — bấm tay bình thường không lại đâu! Hãy để ý chiếc Loa Kéo của Bác Bảo Vệ trước bốt gác nhé! 🔊🤡',
      en: "The Principal is cheating with a 999-notes/sec Spam Mod—you can't beat it fairly! Check out the Security Guard's Boombox right in front of the guardhouse! 🔊🤡"
    },
    {
      vi: 'Trong lúc trận Rap đang diễn ra, nhìn sang bên phải cái Loa Kéo chỗ Bốt Bảo Vệ sẽ thấy phích cắm điện (🔌) đang cắm — bấm rút dây loa ra là Thầy Hiệu Trưởng tắt điện luôn! 🔌⚡',
      en: "During the Rap Battle, look beside the Boombox by the Guardhouse for the plugged-in power cord (🔌)—unplug it to cut the Principal's beat! 🔌⚡"
    },
    {
      text: {
        vi: '1) Bấm vào Thầy Hiệu Trưởng (hoặc nút 🎤 Bắt Đầu Rap Battle) để lên nhạc.\n2) Khi đang rap, bấm thẳng vào Phích Cắm Loa (🔌) nối với Bốt Bảo Vệ để rút nguồn — cúp điện tắt nhạc khiến Thầy mất mood mở cổng cho Tèo vào lớp!',
        en: "1) Click the Principal (or the 🎤 Start Rap Battle button) to drop the beat.\n2) During the battle, click the Speaker Power Plug (🔌) plugged beside the Guardhouse to unplug it—cutting the power ruins the Principal's flow and opens the gate!"
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};

        if (!s.battleStarted) {
          return [
            {
              el: '#m77-start-btn',
              label: ctx.L('1️⃣ Bấm để bắt đầu Rap Battle! 🎤', '1️⃣ Click to start the Rap Battle! 🎤')
            }
          ];
        }

        if (!s.unplugged) {
          return [
            {
              el: '#m77-plug-btn',
              label: ctx.L('2️⃣ RÚT LOA CỦA BẢO VỆ NGAY! 🔌⚡', '2️⃣ UNPLUG THE GUARD’S SPEAKER NOW! 🔌⚡')
            }
          ];
        }

        return [];
      }
    }
  ];
}
