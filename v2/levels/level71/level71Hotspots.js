/**
 * Scene hotspot binders for Level 71 across all 5 main scenes.
 * Every visible prop reacts with mood shifts on Tèo so the world feels alive.
 */
export function createLevel71Hotspots(ctx, state) {
  const { sfx, L } = ctx;
  const { teo, guard } = state;

  const react = (mood, lineVi, lineEn, sound = 'click') => {
    sfx[sound]?.();
    teo.setMood(mood, L(lineVi, lineEn));
  };

  function bindFrontHotspots() {
    const s = ctx.scene;
    s.setState('gateOpen', false);
    s.hotspot('#gate-doors').onClick(state.triggerElectricTrap, { allowWithItem: true });
    s.hotspot('#gate-lock').onClick(state.triggerElectricTrap, { allowWithItem: true });

    s.hotspot('#rules-board').onClick(() =>
      react(
        'confused',
        'Điều 1: Cấm đi trễ. Điều 2: Xe không động cơ không tính là xe... ủa vậy xe gắn 2 cục nam châm thì sao?! 📜🤔',
        'Rule #1: No late arrivals. Rule #2: Engine-less frames aren’t vehicles... what about a magnet-powered one?! 📜🤔'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#school-clock').onClick(() =>
      react(
        'panic',
        '07:15 rồi!! Thầy Hiệu Trưởng đang cầm thước canh từng giây luôn kìa ⏰😰',
        '07:15 already!! The Principal is guarding the gate down to the exact second ⏰😰'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#iced-tea').onClick(() => {
      sfx.blip();
      teo.setMood('troll', L('Ly trà đá ruột của Bác Bảo Vệ! Hôm nay không cần bỏ ớt, thử bấm hỏi bác coi biết chỗ tìm nam châm không 🧊', 'The Guard’s beloved iced tea! No chili needed today—just click him to ask about magnets 🧊'));
      guard.setMood('stare', L('Đụng vô ly trà đá là bác quên sạch chỗ giấu nam châm luôn đó cháu 🗿🧊', 'Touch my iced tea and I suddenly develop total amnesia about magnets, kid 🗿🧊'));
    }, { allowWithItem: true });

    s.hotspot('#warning-sign').onClick(() =>
      react(
        'panic',
        'Biển cảnh báo cổng điện 220V! Đụng tay không là thành bóng đèn liền — phải dùng xe ủi thẳng qua mới được ⚡',
        '220V electric gate warning! Touching bare-handed fries you—gotta ram through with the car ⚡'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#trash-can').onClick(() =>
      react(
        'confused',
        'Trong thùng rác toàn bài kiểm tra Vật Lý 1 điểm... không có cục nam châm nào trong này đâu 🗑️',
        'Nothing in this bin except graded 1/10 Physics quizzes... zero magnets here 🗑️'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#foreground-bushes').onClick(() =>
      react(
        'confused',
        'Sột soạt... trong bụi cây chỉ có lá khô với kiến lửa thôi! 🌿',
        'Rustle rustle... just dry leaves and fire ants in these bushes! 🌿'
      ),
      { allowWithItem: true }
    );
  }

  function bindBackHotspots() {
    const s = ctx.scene;
    s.setState('gateOpen', false);
    s.hotspot('#gate-doors').onClick(state.triggerElectricTrap, { allowWithItem: true });

    s.hotspot('#back-manhole').onClick(() => {
      if (!state.getManholeOpened()) {
        state.openManhole();
      } else {
        sfx.click();
        state.enterScene('sewer_front');
      }
    }, { allowWithItem: true });

    s.hotspot('#back-camera').onClick(() =>
      react(
        'panic',
        'Camera AI Cổng Sau đang quét 360 độ kìa! Trèo tường là dính ngay, chui xuống cống cho lành 📸😰',
        'Back Gate AI Camera is scanning! Climbing the wall is an instant bust—better go underground 📸😰'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#left-wall').onClick(() =>
      react(
        'confused',
        'Tường cao 3 mét lại còn gắn mảnh chai... Tèo không biết bay đâu 🧱',
        'A 3-meter wall topped with glass shards... Tèo can’t fly over that 🧱'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#back-trash-area').onClick(() =>
      react(
        'confused',
        'Bãi rác Cổng Sau toàn vỏ hộp sữa — Bác Bảo Vệ nói nam châm rớt dưới Cống Đối Diện cơ 🗑️',
        'Just empty milk cartons behind the school—the Guard said a magnet fell in Sewer Back 🗑️'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#foreground-bushes').onClick(() =>
      react(
        'confused',
        'Bụi cây gai góc sau trường, chui vô là rách đồng phục ngay 🌿',
        'Thorny bushes behind school—better not tear the uniform 🌿'
      ),
      { allowWithItem: true }
    );
  }

  function bindSewerFrontHotspots() {
    const s = ctx.scene;
    s.setState('lightOn', true);
    s.setState('valveOpen', false);
    s.setState('ratPeeking', false);
    s.setState('doorOpen', false);

    s.hotspot('#sewer-ladder').onClick(() => {
      sfx.click();
      state.enterScene('school_back');
    });

    s.hotspot('#sewer-lamp').onClick(() =>
      react(
        'troll',
        'Bóng đèn cống vàng khè vẫn sáng trưng, đủ soi rõ khúc gỗ để nhảy sang bên kia! 💡',
        'The industrial sewer bulb is still bright enough for log-hopping across! 💡'
      )
    );

    s.hotspot('#sewer-sign').onClick(() =>
      react(
        'panic',
        '"Cấm bơi — có cá sấu (chắc vậy)"... đọc xong hết dám bước hụt xuống nước luôn 🐊😰',
        '"No swimming — crocodiles (probably)"... definitely not missing a jump today 🐊😰'
      )
    );

    s.hotspot('#sewer-valve').onClick(() =>
      react(
        'confused',
        'Van xả nước cống to đùng! Đừng vặn kẻo nước chảy xiết khó nhảy gỗ sang Cống Đối Diện đó 🚰',
        'Giant flood valve! Better not crank it or the current will turn crazy fast 🚰'
      )
    );

    s.hotspot('#sewer-rat-hole').onClick(() =>
      react(
        'confused',
        'Chít chít... hôm nay con chuột cống trốn đâu mất tiêu rồi, chắc sợ từ trường mạnh bên kia cống 🐀',
        'Squeak... the sewer rat isn’t home today—probably spooked by the magnetic field across the canal 🐀'
      )
    );

    s.hotspot('#sewer-door-keypad').onClick(() =>
      react(
        'confused',
        'Bảng mã tắt ngóm rồi, hôm nay Tèo lái xe ủi thẳng Cổng Trước chứ không đi cửa kho đâu 🔐',
        'Keypad is completely dead—today we ram the Front Gate with physics, not the warehouse 🔐'
      )
    );

    s.hotspot('#sewer-steel-door').onClick(() =>
      react(
        'confused',
        'Cửa ngầm hàn cứng rồi — bấm nút nhảy khúc gỗ sang Cống Đối Diện tìm Nam Châm 1 đi! 🧲',
        'Bunker door is sealed—hop logs across to Sewer Back for Magnet #1! 🧲'
      )
    );

    s.hotspot('#sewer-junk-pile').onClick(() =>
      react(
        'troll',
        'Toàn dép tổ ong rách với lon nước ngọt... cục nam châm xịn dính bên Cống Đối Diện kìa! 👟',
        'Only soggy flip-flops and crushed cans here—the real magnet is across in Sewer Back! 👟'
      )
    );

    s.hotspot('#sewer-floating-log').onClick(() =>
      state.triggerTrap({
        title: L('🐊 TÕM XUỐNG KÊNH CỐNG!', '🐊 SPLASHED INTO THE SEWER!'),
        desc: L(
          'Biển "CẤM BƠI — CÓ CÁ SẤU" to đùng mà vẫn nhảy đại lên khúc gỗ trôi!! Dùng nút ⬇️ Nhảy Gỗ ở góc phải dưới nhé 🤡',
          'Ignored the "NO SWIMMING" sign and stepped on a loose log! Use the ⬇️ Hop Logs button at bottom-right 🤡'
        ),
        teoLine: L('Ối giời ơi khúc gỗ lật úp rồi — TÕM!! 🐊💦', 'Whoa the log flipped—SPLASH!! 🐊💦')
      })
    );
  }

  function bindSewerBackHotspots() {
    const s = ctx.scene;
    s.setState('lightOn', true);
    s.setState('maintenanceActive', true);

    s.hotspot('#sewer-direction-sign').onClick(() =>
      react(
        'troll',
        '"← Bến khúc gỗ (Khu A) | ↑ Phố đối diện (Kế Chú Tư)" — giá mà thang không bảo trì thì leo phát lên thẳng tiệm Chú Tư luôn rồi 🤡',
        '"← Log Pier | ↑ Opposite Street (Uncle Tư)"—if only that ladder wasn’t under maintenance 🤡'
      )
    );

    const onBlockedLadder = () =>
      react(
        'confused',
        'Thang lên Phố Đối Diện đang "🚧 ĐANG BẢO TRÌ (MAP CHƯA RA 🤡)" — nhảy gỗ về rồi băng qua đường ở Cổng Trước nhé!',
        'Ladder to Opposite Street is "🚧 UNDER MAINTENANCE"—hop back and cross from the Front Gate!'
      );

    s.hotspot('#sewer-up-ladder').onClick(onBlockedLadder);
    s.hotspot('#sewer-maintenance-block').onClick(onBlockedLadder);
  }

  function bindOppositeHotspots() {
    const s = ctx.scene;
    s.setState('oilSpillVisible', true);
    s.setState('airPumpRunning', false);

    const onBusInfo = () =>
      react(
        'confused',
        'Tuyến 08 còn 99 phút nữa mới tới! Đợi xe buýt là coi như cúp học luôn khỏi vô lớp 🚌',
        'Bus 08 arrives in 99 minutes! Waiting for the bus means skipping the whole morning 🚌'
      );

    s.hotspot('#bus-stop-pole').onClick(onBusInfo, { allowWithItem: true });
    s.hotspot('#bus-led-board').onClick(onBusInfo, { allowWithItem: true });
    s.hotspot('#bus-route-board').onClick(onBusInfo, { allowWithItem: true });

    s.hotspot('#tutor-poster').onClick(() =>
      react(
        'troll',
        'Quảng cáo "Học thêm Vật Lý Thầy Bảy"! Cần gì học thêm khi Tèo sắp bẻ cong định luật bảo toàn năng lượng 🤡📘',
        '"Extra Physics Tutoring!" Who needs tutoring when Tèo is about to break conservation of energy 🤡📘'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#bus-bench').onClick(() =>
      react(
        'panic',
        'Có tờ giấy ghi "SƠN CHƯA KHÔ!" to đùng trên ghế — suýt nữa thì dính sơn xanh lè đầy quần rồi 🖌️😅',
        'Giant "WET PAINT!" note on the bench—almost ruined my uniform pants 🖌️😅'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#utility-pole').onClick(() =>
      react(
        'confused',
        'Cột điện dán đầy tờ rơi khoan cắt bê tông... không có cục nam châm nào dính trên này đâu 📋',
        'Just concrete-drilling flyers on this pole... no magnets hiding up here 📋'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#repair-a-sign').onClick(() =>
      react(
        'troll',
        '"Vá ép 5k • Bơm hơi miễn phí"! Tiếc là chiếc xe trước cổng trường không có cả động cơ lẫn bình xăng 🔧',
        '"5k Tire Patch • Free Air!" Too bad the car across the street doesn’t even have an engine 🔧'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#air-compressor').onClick(() =>
      react(
        'troll',
        'Máy bơm hơi xịn xò của Chú Tư! Bấm thẳng vô Chú Tư đứng kế bên hỏi xin cục nam châm đi 💨',
        'Uncle Tư’s trusty air compressor! Click Uncle Tư standing right next to it to ask for a magnet 💨'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#water-basin').onClick(() =>
      react(
        'confused',
        'Thau nước thử lỗ thủng săm xe... đừng có thò tay vô nghịch văng nước tung tóe nha 🫧',
        'Leak-testing water basin... better not splash water everywhere 🫧'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#tire-stack').onClick(() =>
      react(
        'confused',
        'Chồng lốp xe nặng trịch, xe bên kia có bánh sẵn rồi — hỏi Chú Tư xin nam châm là đủ! 🛞',
        'Heavy stack of old tires—our chassis already has wheels, we just need Uncle Tư’s magnet! 🛞'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#oil-spill').onClick(() =>
      state.triggerTrap({
        title: L('🛢️ TRƯỢT VŨNG NHỚT CHÚ TƯ!', '🛢️ SLIPPED ON UNCLE TƯ’S OIL SPILL!'),
        desc: L(
          'Đi xin nam châm mà giẫm thẳng vô vũng nhớt đen thui, Tèo trượt patin thẳng vào bụi cây!! 🛢️💥',
          'Stepped straight into the black oil spill and hydroplaned into the bushes!! 🛢️💥'
        ),
        teoLine: L('Ối giời ơi trơn quá trượt vũng nhớt sấp mặt rồi!! 🛢️😱', 'Whoa way too slippery—eating pavement on the oil spill!! 🛢️😱'),
        shake: 240
      })
    );
  }

  return {
    school_front: bindFrontHotspots,
    school_back: bindBackHotspots,
    sewer_front: bindSewerFrontHotspots,
    sewer_back: bindSewerBackHotspots,
    opposite_street: bindOppositeHotspots
  };
}
