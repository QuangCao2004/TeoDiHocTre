const MOOD_CYCLE = ['normal', 'shock', 'troll'];

const SHOWCASE_CAST = [
  // Hàng sau (5 nhân vật trường học)
  { type: 'male_student', left: '6%', bottom: '22%', zIndex: 8 },
  { type: 'female_student', left: '24%', bottom: '22%', zIndex: 8 },
  { type: 'history_geo', left: '43%', bottom: '22%', zIndex: 8 },
  { type: 'pe_teacher', left: '62%', bottom: '22%', zIndex: 8 },
  { type: 'civic_teacher', left: '80%', bottom: '22%', zIndex: 8 },
  // Hàng trước (4 nhân vật cổng trường — đứng gọn trên vỉa hè)
  { type: 'police', left: '14%', bottom: '11.5%', zIndex: 12 },
  { type: 'firefighter', left: '36%', bottom: '11.5%', zIndex: 12 },
  { type: 'canteen_aunt', left: '58%', bottom: '11.5%', zIndex: 12 },
  { type: 'street_vendor', left: '78%', bottom: '11.5%', zIndex: 12 }
];

export const levelShowcase = {
  id: 'npc-showcase',
  title: 'Màn Showcase: Dàn NPC 9 Nhân Vật 🎭',
  hint: 'Bấm vào từng NPC để đổi biểu cảm (Normal → Shock → Troll). Bấm góc phải để Troll đồng loạt!',
  scene: 'school_front',
  setup(ctx) {
    ctx.scene.setState('gateOpen', true);
    ctx.scene.setState('icedTeaVisible', false);

    ctx.state.moodIdx = {};
    ctx.state.allTroll = false;

    const spawned = SHOWCASE_CAST.map(entry => {
      const actor = ctx.spawn(entry.type, {
        left: entry.left,
        bottom: entry.bottom,
        zIndex: entry.zIndex,
        mood: 'normal'
      });
      ctx.state.moodIdx[entry.type] = 0;

      actor.onClick(() => {
        const nextIdx = (ctx.state.moodIdx[entry.type] + 1) % MOOD_CYCLE.length;
        ctx.state.moodIdx[entry.type] = nextIdx;
        const mood = MOOD_CYCLE[nextIdx];
        actor.setMood(mood);
        ctx.sfx.blip();
        actor.shake(220);
      });

      return { type: entry.type, actor };
    });

    ctx.hud.setBadge('🤡 TẤT CẢ CÙNG TROLL!', {
      variant: 'info',
      title: 'Bấm để đồng bộ biểu cảm cả 9 NPC'
    });

    ctx.hud.onBadgeClick(() => {
      ctx.state.allTroll = !ctx.state.allTroll;
      const targetMood = ctx.state.allTroll ? 'troll' : 'normal';
      const targetIdx = MOOD_CYCLE.indexOf(targetMood);
      ctx.sfx.combine();

      spawned.forEach(({ type, actor }) => {
        ctx.state.moodIdx[type] = targetIdx;
        actor.setMood(targetMood);
        actor.shake(240);
      });

      ctx.hud.setBadge(
        ctx.state.allTroll ? '😇 QUAY VỀ BÌNH THƯỜNG' : '🤡 TẤT CẢ CÙNG TROLL!',
        { variant: ctx.state.allTroll ? 'success' : 'info' }
      );
    });
  }
};
