/**
 * Hint progression for Level 74: Real or Imaginary (Traffic Jam Edition).
 */
export function buildLevel74Hints() {
  return [
    {
      vi: 'Đường phố kẹt cứng không có khe nào để lách đâu! Hãy quan sát kỹ biển hiệu của Tiệm Sửa Xe Chú Tư bên phải đường đối diện... 👀🔧',
      en: 'There is zero gap in that gridlock! Look closely at the sign on Uncle Tư’s Repair Shop on the right side of Opposite Street... 👀🔧'
    },
    {
      vi: 'Chữ "i" trong "BƠM HƠi" trên biển hiệu Tiệm Sửa Xe đang bị in nghiêng giống hệt đơn vị số ảo i! Bấm bóc chữ "i" đó rồi dùng lên người Tèo để biến thành Số Ảo ✨',
      en: 'The "i" in "BƠM HƠi" on the Repair Shop sign is italicized just like the imaginary unit i! Peel it off and use it on Tèo to turn him imaginary ✨'
    },
    {
      text: {
        vi: '1) Ở Phố Đối Diện, bấm vào chữ "i" in nghiêng trên biển hiệu Tiệm Sửa Xe Chú Tư để nhặt Chữ i Ảo.\n2) Chọn Chữ i Ảo trong túi đồ rồi bấm vào Tèo để biến thành Số Ảo.\n3) Bấm "Băng qua đường" rồi bấm "Xuyên qua kẹt xe!" để lướt thẳng vào trường!',
        en: '1) On Opposite Street, click the italic "i" on Uncle Tư’s Repair Shop sign to pick up Imaginary i.\n2) Select Imaginary i from your bag and use it on Tèo.\n3) Cross to the traffic jam and click "Phase through!" to glide straight into school!'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (!s.pickedI) {
          if (s.currentScene !== 'opposite_street') {
            return [{ el: '#m74-jam-back-btn', label: ctx.L('1️⃣ Quay lại Phố Đối Diện!', '1️⃣ Return to Opposite Street!') }];
          }
          return [{ el: '#m74-italic-i-hotspot', label: ctx.L('1️⃣ Bóc chữ "i" in nghiêng trên biển Sửa Xe!', '1️⃣ Peel the italic "i" off the Repair Shop sign!') }];
        }
        if (!s.isImaginary) {
          if (s.currentScene !== 'opposite_street') {
            return [{ el: '#m74-jam-back-btn', label: ctx.L('2️⃣ Quay lại gặp Tèo!', '2️⃣ Back to Tèo!') }];
          }
          return [{ el: '.tk-actor-teo', label: ctx.L('2️⃣ Dùng Chữ i Ảo lên Tèo!', '2️⃣ Use Imaginary i on Tèo!') }];
        }
        if (s.currentScene === 'opposite_street') {
          return [{ el: '#m41-cross-btn', label: ctx.L('3️⃣ Bấm Băng Qua Đường Về Trường!', '3️⃣ Click Cross Back to School!') }];
        }
        return [{ el: '#m74-jam-up', label: ctx.L('3️⃣ Bấm ⬆️ để xuyên qua dòng xe kẹt!', '3️⃣ Press ⬆️ to phase through the gridlock!') }];
      }
    }
  ];
}
