/**
 * Scene hotspot binders for Level 72 across the 3 allowed scenes:
 * school_front, school_street, and school_back.
 */
export function createLevel72Hotspots(ctx, state) {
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
        'Điều 1: Cấm đi trễ. Điều 2: Phải tôn trọng cấp trên... lát Mr. John biếu quà "tôn trọng" xong chắc thầy nghỉ dạy luôn 📜🤡',
        'Rule #1: No late arrivals. Rule #2: Respect superiors... wait till Mr. John hands over that "respectful" gift 📜🤡'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#school-clock').onClick(() =>
      react(
        'panic',
        '07:15 rồi! Phải tranh thủ lúc Mr. John còn ngồi trong Tiệm Net để tráo quà lẹ lên ⏰😰',
        '07:15 already! Gotta swap Mr. John’s gift while he’s still inside the Cyber Cafe ⏰😰'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#iced-tea').onClick(() => {
      sfx.blip();
      teo.setMood('troll', L('Ly trà đá ruột của Bác Bảo Vệ! Hôm nay không cần bỏ ớt vì có Mr. John làm quả bom quà tặng rồi 🧊', 'The Guard’s beloved iced tea! No chili needed today—Mr. John’s gift will do the trick 🧊'));
      guard.setMood('stare', L('Chạm vô trà đá là bác khóa luôn cửa Tiệm Net đó nha cháu 🗿🧊', 'Touch my iced tea and I’ll lock the Cyber Cafe door on you, kid 🗿🧊'));
    }, { allowWithItem: true });

    s.hotspot('#warning-sign').onClick(() =>
      react(
        'panic',
        'Cổng điện 220V! Đừng chạm tay không kẻo thành bóng đèn, cứ để Mr. John ra mở đường giùm cho ⚡',
        '220V electric gate! Hands off—let Mr. John accidentally clear the gate for us ⚡'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#trash-can').onClick(() => {
      if (!state.getGotSpring()) {
        state.collectSpring();
        return;
      }
      react(
        'confused',
        'Thùng rác Cổng Trước lục sạch rồi, không còn lò xo nào nữa đâu 🗑️',
        'Already looted the Front Gate bin—no more springs left 🗑️'
      );
    }, { allowWithItem: true });

    s.hotspot('#foreground-bushes').onClick(() =>
      react(
        'confused',
        'Trong bụi cây chỉ có lá khô với muỗi thôi, không có hộp quà nào đâu 🌿',
        'Just dry leaves and mosquitoes in these bushes—no gift box here 🌿'
      ),
      { allowWithItem: true }
    );
  }

  function bindStreetHotspots() {
    const s = ctx.scene;

    s.hotspot('#net-glass-door').onClick(state.triggerNetCafeTrap, { allowWithItem: true });
    s.hotspot('#net-led-sign').onClick(state.triggerNetCafeTrap, { allowWithItem: true });

    s.hotspot('#net-ac-unit').onClick(() =>
      react(
        'troll',
        'Cục nóng máy lạnh Tiệm Net phả hơi nóng hừng hực — Mr. John ngồi trong đó cày Google suốt từ 6 rưỡi sáng tới giờ ❄️💻',
        'Cyber Cafe AC unit humming away—Mr. John’s been Googling gift ideas inside since 6:30 AM ❄️💻'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#photocopier').onClick(() =>
      react(
        'confused',
        'Máy photocopy đang nghỉ mệt, hôm nay không cần in giấy phép giả đâu 🖨️',
        'Photocopier is idle—no fake pass needed today 🖨️'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#paper-shelf').onClick(() =>
      react(
        'confused',
        'Toàn giấy A4 trắng tinh, gói quà bằng cái này nhìn phèn lắm 📄',
        'Stacks of plain A4 paper—not quite prank material 📄'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#paper-stack').onClick(() =>
      react(
        'confused',
        'Chồng giấy nháp kiểm tra 15 phút... nhìn là thấy áp lực rồi 📝',
        'Stacks of pop-quiz scratch paper... stressful just looking at it 📝'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#stationery-shelves').onClick(() =>
      react(
        'confused',
        'Kệ văn phòng phẩm toàn bút bi với thước kẻ, không có đồ troll đâu ✏️',
        'Stationery shelves full of pens and rulers—no prank gear here ✏️'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#skewer-tray').onClick(() =>
      react(
        'troll',
        'Mẹt xiên bẩn thơm nức mũi... mà Thầy Hiệu Trưởng cạch mặt xiên bẩn từ Phần 1 rồi, phải chơi chiêu khác! 🍢',
        'Smells amazing... too bad the Principal banned street skewers back in Part 1! 🍢'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#kumquat-tea').onClick(() =>
      react(
        'confused',
        'Bình trà tắc siêu to khổng lồ của Cô Xiên Bẩn, bấm vô cô hỏi chuyện đi! 🍹',
        'Street Vendor’s giant kumquat tea dispenser—click her to chat! 🍹'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#chili-bottle').onClick(() =>
      react(
        'troll',
        'Chai tương ớt địa ngục! Để dành nếu có hộp quà bẫy nào nhét chung vô thì hết nước chấm 🌶️',
        'Hellfire chili sauce! Would pair nicely with a nasty surprise box 🌶️'
      ),
      { allowWithItem: true }
    );
  }

  function bindBackHotspots() {
    const s = ctx.scene;
    s.setState('gateOpen', false);
    s.hotspot('#gate-doors').onClick(state.triggerElectricTrap, { allowWithItem: true });

    s.hotspot('#back-manhole').onClick(() =>
      react(
        'confused',
        'Nắp cống hàn chết rồi! Hôm nay chỉ lượn quanh 3 khu này thôi đừng chui cống nữa 🕳️',
        'Manhole is welded shut! No sewer diving today—stick to these 3 areas 🕳️'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#back-camera').onClick(() =>
      react(
        'panic',
        'Camera AI Cổng Sau đang nhìn chằm chằm! Lén lấy đồ rồi rút lẹ về Phố Cổng Trường thôi 📸😰',
        'Back Gate AI Camera is watching! Grab what we need and slip back to School Street 📸😰'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#left-wall').onClick(() =>
      react(
        'confused',
        'Tường cao quá không trèo nổi đâu, dùng Mr. John phá cổng trước cho nhàn 🧱',
        'Wall’s way too tall—let’s use Mr. John to clear the front gate instead 🧱'
      ),
      { allowWithItem: true }
    );

    s.hotspot('#back-trash-area').onClick(() => {
      if (!state.getGotEmptyBox()) {
        state.collectEmptyBox();
        return;
      }
      react(
        'confused',
        'Lục sạch bãi rác Cổng Sau rồi, lấy được hộp quà rỗng là ngon rồi 🗑️',
        'Already searched the Back Gate trash—got the empty gift box 🗑️'
      );
    }, { allowWithItem: true });

    s.hotspot('#foreground-bushes').onClick(() =>
      react(
        'confused',
        'Bụi cây rậm rạp sau trường, không có gì trong này hết 🌿',
        'Dense bushes behind school—nothing hiding in here 🌿'
      ),
      { allowWithItem: true }
    );
  }

  return {
    school_front: bindFrontHotspots,
    school_street: bindStreetHotspots,
    school_back: bindBackHotspots
  };
}
