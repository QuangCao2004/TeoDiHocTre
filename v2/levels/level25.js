export const level25 = {
  id: 'level_25',
  category: 'meta',
  title: {
    vi: 'Màn 25: Hết Đường Rồi Tèo Ơi!',
    en: 'Level 25: Dead End, Tèo!'
  },
  hint: {
    vi: 'Thầy canh cổng cực gắt, đụng đâu thua đó... chẳng lẽ màn này hết cứu thật sao?! 🤡',
    en: 'The Principal is guarding like a fortress and every click loses... is this level actually impossible?! 🤡'
  },
  hints: [
    {
      vi: 'Mọi món đồ trong sân (cờ lê, lá ngụy trang, trà đá, đồ ghép) lẫn chữ H trên biển trường đều là bẫy! Đừng tìm lối vào bình thường nữa 🤡',
      en: 'Every item in the yard (wrench, leaf, iced tea, crafted gear) AND the letter H on the school sign are traps! Stop looking for a normal way in 🤡'
    },
    {
      vi: 'Nếu bản thân màn chơi bị khóa hết đường... thử để ý thanh menu hệ thống phía trên xem có nút nào giúp "bắt bọ / sửa lỗi" không!',
      en: 'When the level itself is soft-locked... check the top system menu bar to see if there\'s a button for "bug catching / debugging"!'
    },
    {
      text: {
        vi: 'Bấm vào nút "🐞" (Debug) trên thanh menu phía trên bên phải — Cáo Tác Giả sẽ tưởng có bug và xóa tạm cái cổng để test flow!',
        en: 'Click the "🐞" (Debug) button on the top-right menu bar—Author Fox will think there\'s a bug and temporarily delete the gate to test the flow!'
      },
      getTargets: ctx => [{ el: '.tk-btn-debug', label: ctx.L('🐞 Bấm nút Debug này!', '🐞 Click this Debug button!') }]
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Hôm nay thầy hiệu trưởng uống tăng lực rồi, đứng canh căng đét luôn...',
        en: 'The Principal chugged an energy drink today—he\'s guarding at maximum intensity...'
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ủa cổng điện, thầy canh gắt, không có cổng sau... lần này hết bài thật hả ta?! 😱',
        en: 'Wait—electric gate, eagle-eyed Principal, no back gate... am I actually out of moves this time?! 😱'
      }
    },
    principal: {
      left: '67%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: '24 màn trước thầy lú nhiều rồi! Màn 25 này ĐỪNG HÒNG dùng bất cứ mẹo vặt nào nữa!! 📏',
        en: 'I fell for enough tricks over the last 24 levels! In Level 25, FORGET trying any cheap stunts!! 📏'
      }
    }
  },

  setup(ctx) {
    const { scene, hud, sfx, inventory, stageEl, backdropEl, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let tookWrench = false;
    let tookLeaf = false;
    let tookTea = false;

    scene.setState('gateOpen', false);
    scene.setState('icedTeaVisible', true);
    hud.setBadge(L('⏰ 08:00 (TRỄ!)', '⏰ 08:00 (LATE!)'), {
      variant: 'danger',
      title: L('Đồng hồ đã khóa GPS', 'GPS-locked clock'),
      date: L('Thứ 6, 07/02/20XX', 'Fri, 07/02/20XX')
    });

    const loseWithDrama = (teoMood, teoLine, principalMood, principalLine, title, desc, { zap = false } = {}) => {
      if (ctx.isFinished()) return;
      ctx.finish();
      if (zap) sfx.zap();
      ctx.shakeStage();
      if (teoLine !== undefined) teo.setMood(teoMood, teoLine);
      else teo.setMood(teoMood);
      if (principalLine !== undefined) principal.setMood(principalMood, principalLine);
      else principal.setMood(principalMood);

      ctx.run(async () => {
        await ctx.wait(850);
        ctx.lose(title, desc);
      });
    };

    // Công thức ghép đồ troll: Cờ lê + Lá ngụy trang = Búa Tạ Ngụy Trang (nhưng vẫn vô dụng!)
    inventory.registerRecipe(
      'co_le_ri_set',
      'la_nguy_trang',
      {
        id: 'bua_ta_nguy_trang',
        name: L('Búa Ngụy Trang', 'Camo Hammer'),
        icon: '🪄',
        desc: L('Vũ khí tối thượng tự chế... trông uy tín nhưng chắc vẫn bị troll!', 'Ultimate DIY weapon... looks legit, probably still a troll!')
      },
      () => {
        teo.setMood('troll', L('Ghép ra Siêu Vũ Khí rồi!! Kiểu này cổng cũng nát với tui 🤡', 'Crafted a Super Weapon!! That gate doesn\'t stand a chance now 🤡'));
      }
    );

    // 1. Lục Thùng Rác xanh -> Nhặt Cờ Lê Rỉ Sét
    scene.hotspot('#trash-can').onClick(
      () => {
        if (ctx.isFinished() || tookWrench) return;
        tookWrench = true;
        inventory.add({
          id: 'co_le_ri_set',
          name: L('Cờ Lê Rỉ', 'Rusty Wrench'),
          icon: '🔧',
          desc: L('Thử tháo bản lề cổng sắt xem?', 'Maybe unscrew the iron gate hinges?')
        });
        teo.setMood('troll', L('Nhặt được cây Cờ Lê Rỉ trong thùng rác! Tháo cổng luôn chắc được? 🔧', 'Found a Rusty Wrench in the trash! Maybe I can dismantle the gate? 🔧'));
      },
      { allowWithItem: true }
    );

    // 2. Lục Bụi Cây -> Nhặt Lá Ngụy Trang
    scene.hotspot('#foreground-bushes').onClick(
      () => {
        if (ctx.isFinished() || tookLeaf) return;
        tookLeaf = true;
        inventory.add({
          id: 'la_nguy_trang',
          name: L('Lá Ngụy Trang', 'Camouflage Leaf'),
          icon: '🌿',
          desc: L('Đội lên đầu giả làm bụi cây lết qua cổng!', 'Stick it on your head and cosplay as a bush!')
        });
        teo.setMood('troll', L('Có Lá Ngụy Trang nè! Đội lên chắc thầy không thấy đâu 🌿', 'Got a Camouflage Leaf! Put this on and he\'ll never spot me 🌿'));
      },
      { allowWithItem: true }
    );

    // 3. Nhặt Ly Trà Đá trên bệ cửa sổ chốt bảo vệ
    scene.hotspot('#iced-tea').onClick(
      () => {
        if (ctx.isFinished() || tookTea) return;
        tookTea = true;
        scene.setState('icedTeaVisible', false);
        inventory.add({
          id: 'tra_da_25',
          name: L('Trà Đá Cũ', 'Old Iced Tea'),
          icon: '🧋',
          desc: L('Thử chiêu Màn 4 mời thầy uống tiếp coi?', 'Try the Level 4 iced tea trick again?')
        });
        teo.say(L('Lại là Trà Đá vô tri! Để thử mời lại thầy xem dính không 🧋', 'Good ol\' clueless Iced Tea! Let\'s see if he still falls for it 🧋'));
      },
      { allowWithItem: true }
    );

    // 4. Dùng đồ lên Cổng / Ổ khóa -> Toàn bộ đều thua!
    const handleItemOnGate = item => {
      if (item.id === 'co_le_ri_set') {
        loseWithDrama(
          'cry',
          L('Á á!! Cờ lê dẫn điện 220V tê tái tâm hồn!! ⚡🔧', 'Ow!! Metal wrench conducts 220V straight to the soul!! ⚡🔧'),
          'troll',
          L('Định tháo cổng trường hả em? Sạc pin miễn phí luôn nhé 🤡', 'Trying to unbolt the school gate? Enjoy a free recharge 🤡'),
          L('⚡ BỊ GIẬT RỒI!', '⚡ ELECTROCUTED!'),
          L('Cầm cờ lê sắt chọc vào cổng điện 220V — Tèo thành bóng đèn luôn 🤡', 'Poked a 220V gate with an iron wrench — Tèo just became a human lightbulb 🤡'),
          { zap: true }
        );
      } else if (item.id === 'la_nguy_trang') {
        loseWithDrama(
          'panic',
          L('Ối! Em chỉ là một bụi cây vô hại đang đi bộ thôi mà thầy 😱', 'Uh! I\'m just a harmless walking bush, sir 😱'),
          'rage',
          L('Bụi cây nào mà mang cặp sách đi bằng hai chân?! Đứng im!!', 'Since when do bushes wear backpacks and walk on two legs?! Freeze!!'),
          L('🌿 NGỤY TRANG PHÈN!', '🌿 PATHETIC CAMOUFLAGE!'),
          L('Thầy Hiệu Trưởng mắt 10/10, không lừa kiểu hoạt hình được đâu em 🤡', 'The Principal has 20/20 vision—cartoon disguises won\'t fly here 🤡')
        );
      } else if (item.id === 'bua_ta_nguy_trang') {
        loseWithDrama(
          'cry',
          L('Ủa?! Búa tự chế mới gõ nhẹ đã gãy đôi + giật điện rồi!! ⚡😭', 'Huh?! One tap and my DIY hammer snapped in half AND zapped me!! ⚡😭'),
          'troll',
          L('Ghép đồ cho cực rồi cũng chỉ là cái cờ lê quấn lá chuối thôi em 🤡', 'All that crafting just made a wrench wrapped in a leaf 🤡'),
          L('💥 VŨ KHÍ ĐỒ CHƠI!', '💥 TOY WEAPON!'),
          L('Tưởng ghép đồ là qua màn à? Màn 25 troll cả công thức ghép đồ luôn 🤡', 'Thought crafting would win? Level 25 trolls crafting recipes too 🤡'),
          { zap: true }
        );
      } else {
        loseWithDrama(
          'cry',
          L('Đổ trà đá lên cổng điện làm nó nổ bùm luôn rồi!! ⚡🧋', 'Poured iced tea on the electric gate and shorted it out!! ⚡🧋'),
          'rage',
          L('Phá hoại tài sản nhà trường!! Mời phụ huynh lên ngay!!', 'Destroying school property!! Calling your parents immediately!!'),
          L('⚡ CHẬP MẠCH RỒI!', '⚡ SHORT-CIRCUITED!'),
          L('Nước dẫn điện mà em mang đi tưới lên cổng 220V thì chịu rồi 🤡', 'Water conducts electricity—pouring tea on a 220V gate was pure genius 🤡'),
          { zap: true }
        );
      }
    };
    scene.hotspot('#gate-doors').onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], handleItemOnGate);
    scene.hotspot('#gate-lock').onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], handleItemOnGate);

    // 5. Dùng đồ lên Thầy Hiệu Trưởng -> Thầy bắt bài hết!
    principal.onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], item => {
      if (item.id === 'tra_da_25') {
        loseWithDrama(
          'cry',
          L('Thầy ơi uống miếng trà đá cho mát dạ nè... 🧋😭', 'Sir, have some iced tea to cool down... 🧋😭'),
          'troll',
          L('Chiêu Màn 4 thầy nhớ dai lắm! Nay thầy mang nước lọc ở nhà rồi em 🤡', 'I still remember Level 4! I brought bottled water from home today 🤡'),
          L('🧋 BỊ BẮT BÀI!', '🧋 COUNTERED!'),
          L('Thầy Hiệu Trưởng đã miễn nhiễm với Trà Đá hết hạn từ Màn 4 rồi 🤡', 'The Principal has been immune to expired Iced Tea since Level 4 🤡')
        );
      } else if (item.id === 'co_le_ri_set') {
        loseWithDrama(
          'panic',
          L('Ơ em chỉ định tặng thầy đồ sửa xe thôi mà 😱', 'Uh, I just wanted to gift you a bike repair tool 😱'),
          'rage',
          L('Mang cờ lê định hành hung giám thị hả?! Vào sổ đầu bài ngay!!', 'Bringing a wrench to threaten school staff?! Detention log, NOW!!'),
          L('🚨 MANG HUNG KHÍ!', '🚨 CONCEALED WEAPON!'),
          L('Đưa cờ lê cho Thầy Hiệu Trưởng là tự nộp mạng luôn rồi Tèo ơi 🤡', 'Handing a wrench to The Principal is basically turning yourself in 🤡')
        );
      } else if (item.id === 'bua_ta_nguy_trang') {
        loseWithDrama(
          'cry',
          L('Huhu ghép 2 món xịn thế mà thầy cũng không sợ hả 😭', 'Waaah, crafted two cool items and you aren\'t scared at all?! 😭'),
          'troll',
          L('Thước gỗ của thầy khắc chế mọi loại vũ khí tự chế nha em 🤡', 'My wooden yardstick hard-counters all DIY weapons 🤡'),
          L('📏 THƯỚC GỖ VÔ ĐỊCH!', '📏 YARDSTICK SUPREMACY!'),
          L('Màn này đừng hòng thắng bằng đồ nhặt trong sân trường 🤡', 'No winning this level with yard trash 🤡')
        );
      } else {
        loseWithDrama(
          'cry',
          L('Tặng thầy chiếc lá mùa thu... 🌿😭', 'Gifting you an autumn leaf, sir... 🌿😭'),
          'strict',
          L('Thầy không có nhu cầu ăn rau sống ngoài cổng trường! Về nhà!', 'I do not snack on raw greens at the school gate! Go home!'),
          L('🌿 TẶNG NHẦM QUÀ!', '🌿 TERRIBLE GIFT!'),
          L('Đưa lá cây cho Thầy Hiệu Trưởng thì vào lớp bằng niềm tin 🤡', 'Offering a leaf to The Principal won\'t get you anywhere 🤡')
        );
      }
    });

    // 6. Dùng đồ lên chính Tèo -> Cũng thua!
    teo.onUse(['co_le_ri_set', 'la_nguy_trang', 'tra_da_25', 'bua_ta_nguy_trang'], item => {
      if (item.id === 'la_nguy_trang') {
        loseWithDrama(
          'panic',
          L('Tàng hình thành công rồi! Lén bò qua thôi... 🌿👀', 'Stealth mode activated! Time to crawl past... 🌿👀'),
          'rage',
          L('Thầy thấy nguyên cái balo cam lè đang bò dưới đất kia kìa!!', 'I can see a bright orange backpack crawling across the pavement!!'),
          L('🎒 LỘ CÁI BALO!', '🎒 BACKPACK EXPOSED!'),
          L('Che mỗi cái đầu bằng chiếc lá thì giấu sao nổi cái cặp sách 🤡', 'Covering just your head with a leaf doesn\'t hide a bright schoolbag 🤡')
        );
      } else if (item.id === 'tra_da_25') {
        loseWithDrama(
          'cry',
          L('Uống cho đỡ khát... Á ĐAU BỤNG QUÁ!! 🤢😭', 'Just a sip to quench my thirst... OW MY STOMACH!! 🤢😭'),
          'troll',
          L('Trà đá để từ Màn 4 tới Màn 25 mới uống thì đi viện chứ đi học gì nữa 🤡', 'Drinking iced tea sitting out since Level 4 sends you to the ER, not class 🤡'),
          L('🤢 NGỘ ĐỘC RỒI!', '🤢 FOOD POISONING!'),
          L('Tèo tự uống trà đá hết hạn — nghỉ học vô thời hạn 🤡', 'Tèo drank expired iced tea himself — excused from school indefinitely 🤡')
        );
      } else {
        loseWithDrama(
          'cry',
          L('Lỡ tay tự gõ trúng chân mình rồi huhu!! 😭', 'Ow, accidentally bonked my own foot!! 😭'),
          'troll',
          L('Chưa kịp làm gì đã tự hủy... khỏi vào trường luôn em 🤡', 'Self-KO before even reaching the gate... stay home 🤡'),
          L('🤕 TỰ HỦY!', '🤕 SELF-SABOTAGE!'),
          L('Đồ tự chế không giúp Tèo qua màn này được đâu 🤡', 'DIY junk can\'t save Tèo in this level 🤡')
        );
      }
    });

    // 7. Các bẫy bấm tay không -> Toàn bộ đều thua!
    const triggerElectricGate = () => {
      loseWithDrama(
        'cry',
        L('Á á!! Cổng 220V giật dựng tóc luôn!! ⚡', 'Ow!! 220V gate made my hair stand straight up!! ⚡'),
        'rage',
        L('Vẫn còn định sờ vào cổng hả Tèo?!', 'Still trying to touch the gate, Tèo?!'),
        L('⚡ VẪN LÀ ĐIỆN 220V!', '⚡ STILL 220V!'),
        L('Cổng khóa cứng có điện, chạm vào là thua ngay lập tức 🤡', 'Locked electric gate—touch it and lose instantly 🤡'),
        { zap: true }
      );
    };
    scene.hotspot('#gate-doors').onClick(triggerElectricGate);
    scene.hotspot('#gate-lock').onClick(triggerElectricGate);

    principal.onClick(() => {
      loseWithDrama(
        'cry',
        L('Thầy ơi cho em xin vô nốt màn 25 đi mà 😭', 'Please sir, just let me pass Level 25 😭'),
        'troll',
        L('Màn 25 này tác giả khóa cứng rồi, năn nỉ vô ích em ơi 🤡', 'The author hard-locked Level 25—begging is pointless 🤡'),
        L('📏 KHÔNG XIN XỎ!', '📏 NO MERCY!'),
        L('Thầy Hiệu Trưởng lắc đầu cực mạnh — đường chính thống đã tắt ngúm 🤡', 'The Principal shakes his head furiously—every normal path is dead 🤡')
      );
    });

    scene.hotspot('#rules-board').onClick(() => {
      loseWithDrama(
        'cry',
        L('Điều 25 ghi: "Cấm thắng bằng mọi vật phẩm trong sân" 😭', 'Rule 25 says: "Winning with any yard item is prohibited" 😭'),
        'strict',
        L('Đọc nội quy rồi thì quay xe về nhà đi em!', 'You read the rules—now turn around and go home!'),
        L('📜 LUẬT RỪNG MÀN 25!', '📜 RIGGED LEVEL 25 RULES!'),
        L('Nội quy màn này chặn sạch mọi mẹo chơi thông thường rồi 🤡', 'This level\'s rules block every single conventional trick 🤡')
      );
    });

    scene.hotspot('#left-wall').onClick(() => {
      loseWithDrama(
        'panic',
        L('Thử trèo tường phát... Ối thầy nhìn thấy rồi!! 😱', 'Let\'s hop the wall... Uh oh, he saw me!! 😱'),
        'rage',
        L('Định trèo tường ngay trước mặt thầy luôn hả?! Gan to quá rồi!!', 'Climbing the wall right in front of my face?! The nerve!!'),
        L('🧱 BẮT TẠI TRẬN!', '🧱 CAUGHT RED-HANDED!'),
        L('Thầy đứng ngay đây mà em đòi trèo tường bên cạnh 🤡', 'Trying to scale the wall three feet from The Principal 🤡')
      );
    });

    scene.hotspot('#warning-sign').onClick(() => {
      loseWithDrama(
        'cry',
        L('Ối cái biển cảnh báo lỏng ốc rơi trúng đầu!! 🤕', 'Ow, the loose warning sign fell right on my head!! 🤕'),
        'troll',
        L('Cẩn thận củi lửa chứ em, chưa vào cổng đã nhập viện rồi 🤡', 'Watch your step—hospitalized before even touching the gate 🤡'),
        L('⚠️ BIỂN RƠI TRÚNG ĐẦU!', '⚠️ SIGN BONK!'),
        L('Đụng vào cái gì cũng có bẫy hết á Tèo ơi 🤡', 'Literally everything in this yard is booby-trapped 🤡')
      );
    });

    hud.onBadgeClick(() => {
      loseWithDrama(
        'cry',
        L('Hết tua ngược giờ được rồi huhu 😭', 'Can\'t rewind the clock anymore 😭'),
        'troll',
        L('Thầy check giờ vệ tinh GPS rồi em ơi, 08:00 cứng ngắc! Chiêu Màn 1 phế rồi 🤡', 'I synced it to GPS satellites, kiddo—locked at 08:00! Level 1 trick is dead 🤡'),
        L('🛰️ ĐỒNG HỒ CHỐNG TUA!', '🛰️ ANTI-REWIND CLOCK!'),
        L('Thầy Hiệu Trưởng đã nâng cấp lên đồng hồ GPS, hết đường tua ngược 🤡', 'The Principal upgraded to a GPS atomic clock—no more time travel 🤡')
      );
    });

    // Chặn luôn chiêu bóc chữ H của Màn 2 & Màn 12: Thầy đã đổ keo dán sắt 502!
    const signHSpot = scene.hotspot('#sign-letter-h');
    signHSpot.onUse(['co_le_ri_set', 'bua_ta_nguy_trang'], () => {
      loseWithDrama(
        'cry',
        L('Cạy chữ H bằng đồ nghề mà không nhúc nhích — dính cứng luôn tay rồi!! 😭🔧', 'Pried at the H with tools and it didn\'t budge—my hands are glued to it!! 😭🔧'),
        'troll',
        L('Thầy trét nguyên tuýp keo dán sắt 502 lên chữ H rồi em ơi! Cạy tới Tết cũng không ra đâu 🤡', 'I dumped an entire tube of 502 superglue on that H! You won\'t pry it off till New Year\'s 🤡'),
        L('🧴 KEO DÁN SẮT 502!', '🧴 502 SUPERGLUE!'),
        L('Thầy Hiệu Trưởng đã dán keo 502 khóa cứng chữ H — chiêu Màn 2 và Màn 12 chính thức phá sản 🤡', 'The Principal superglued the letter H shut—Level 2 and Level 12 strats are officially dead 🤡')
      );
    });
    signHSpot.onClick(
      () => {
        loseWithDrama(
          'cry',
          L('Á á!! Chữ H dính keo dán sắt — bóc không ra mà dính cứng tay luôn rồi!! 😭🖐️', 'Ow!! The letter H is superglued—won\'t peel off and now my hand is stuck!! 😭🖐️'),
          'troll',
          L('Bắt bài Màn 2 với Màn 12 nha em! Sáng nay thầy mới đổ nguyên chai keo dán sắt lên chữ H rồi 🤡', 'Countered Level 2 and Level 12! I poured superglue all over that H this morning 🤡'),
          L('🧴 CHỮ H DÍNH KEO 502!', '🧴 SUPERGLUED LETTER H!'),
          L('Thầy Hiệu Trưởng đã dán keo dán sắt chữ H trên biển trường — khỏi bóc làm thang như Màn 2 hay Màn 12 nữa nha 🤡', 'The Principal superglued the H on the school sign—no peeling it into a ladder like Levels 2 or 12 🤡')
        );
      },
      { allowWithItem: true }
    );

    // 8. Bác Bảo Vệ ngồi chốt vô tri (không spoil đáp án!)
    const guardLines = [
      L('Màn này tui thấy Tèo làm kiểu gì cũng toang... thôi về ngủ cho khỏe cháu ơi 🤡', 'Looks like anything Tèo tries here is doomed... might as well go back to sleep, kiddo 🤡'),
      L('Đừng nhìn tui, tui chỉ là bảo vệ vô tri chứ đâu có biết gì về code game...', 'Don\'t look at me, I\'m just a clueless guard—what do I know about game code...'),
      L('Nghe đồn màn này bị lỗi không có lối vào á... mà có lỗi thì bình thường người ta hay tìm cách gì ta? 🤔', 'Word is this level is bugged with no way in... when a game has a bug, what do folks usually press? 🤔')
    ];
    let guardIdx = 0;
    guard.onClick(
      () => {
        if (ctx.isFinished()) return;
        guard.say(guardLines[guardIdx]);
        guardIdx = (guardIdx + 1) % guardLines.length;
      },
      { allowWithItem: true }
    );
    guard.onWrongItem(() => {
      if (ctx.isFinished()) return;
      guard.say(L('Cất vô đi cháu, đưa tui cũng không cứu được màn này đâu...', 'Put that away, kiddo—giving it to me won\'t save this level...'));
    });

    // 9. ĐÁP ÁN TROLL ĐỈNH CAO: Bấm nút Debug (🐞) -> Lần đầu chỉ trigger Cáo (không mở Debug box), bấm lần nữa mới bật Debug bình thường!
    const bannerEl = stageEl.querySelector('.tk-banner');
    let foxTriggered = false;
    if (bannerEl) {
      ctx.on(
        bannerEl,
        'click',
        e => {
          if (!e.target.closest('.tk-btn-debug')) return;
          if (foxTriggered || ctx.isFinished()) return;

          foxTriggered = true;
          e.stopPropagation();
          ctx.finish();
          sfx.blip();

          const fox = ctx.spawn('author_fox', {
            left: '39%',
            bottom: '13%',
            zIndex: 14,
            width: 'clamp(124px, 12.4vw, 174px)',
            height: 'clamp(158px, 15.8vw, 222px)',
            mood: 'smug',
            speech: L('Ủa ai bật Debug 🐞 vậy?! Màn này có bug hả? Khoan để tui check thử...', 'Huh, who hit Debug 🐞?! Is this level bugged? Hang on, let me check...')
          });
          fox.el.style.opacity = '0';

          ctx.run(async () => {
            await fox.fadeIn(350);
            await ctx.wait(1100);

            const gateEl = backdropEl.querySelector('#gate-doors');
            let inspectEl = null;
            if (gateEl) {
              const gRect = gateEl.getBoundingClientRect();
              const sRect = stageEl.getBoundingClientRect();
              inspectEl = document.createElement('div');
              inspectEl.id = 'debug-inspect-box';
              inspectEl.style.left = `${Math.round(gRect.left - sRect.left - 6)}px`;
              inspectEl.style.top = `${Math.round(gRect.top - sRect.top - 6)}px`;
              inspectEl.style.width = `${Math.round(gRect.width + 12)}px`;
              inspectEl.style.height = `${Math.round(gRect.height + 12)}px`;
              inspectEl.innerHTML = `<span class="debug-inspect-tag">&lt;g id="gate-doors"&gt; 🗑️ Delete</span>`;
              ctx.overlay(inspectEl);
            }

            fox.setMood('caught', L('Chắc kẹt ở #gate-doors rồi... xóa tạm cái cổng ra test flow xem sao 🦊⌨️', 'Probably stuck on #gate-doors... let me delete the gate temporarily to test the flow 🦊⌨️'));
            await ctx.wait(1250);

            sfx.zap();
            ctx.shakeStage(260);
            if (inspectEl) inspectEl.classList.add('deleting');
            if (gateEl) gateEl.remove();

            if (inspectEl) {
              const poof = document.createElement('div');
              poof.className = 'debug-poof-badge';
              poof.textContent = '💨 DELETED!';
              poof.style.left = `${parseFloat(inspectEl.style.left) + parseFloat(inspectEl.style.width) / 2}px`;
              poof.style.top = `${parseFloat(inspectEl.style.top) + parseFloat(inspectEl.style.height) / 2}px`;
              ctx.overlay(poof);
            }

            await ctx.wait(350);
            principal.setMood('dizzy', L('ỦA?! CÁI CỔNG TRƯỜNG ĐÂU RỒI?! Thầy đang đứng canh mà?! 😵‍💫', 'WAIT?! WHERE DID THE SCHOOL GATE GO?! I WAS STANDING RIGHT HERE?! 😵‍💫'));
            guard.say(L('Ủa... bay mất cái cổng sắt mấy trăm ký luôn rồi hả trời?! 👀', 'Huh... a half-ton iron gate just vanished into thin air?! 👀'));
            await ctx.wait(1200);

            teo.setMood('troll', L('Hehe không có cổng thì em vô lớp luôn nhé! Cảm ơn anh dev bất cẩn 🤡💨', 'Hehe, no gate means straight to class for me! Thanks, careless dev 🤡💨'));
            await ctx.wait(500);
            fox.setMood('rage', L('KHOAN ĐÃ TÈO!! Tui mới xóa tạm để debug thôi chứ chưa kêu vô mà!! 🦊😱', 'WAIT A SEC TÈO!! I only deleted it to debug, I didn\'t say go in!! 🦊😱'));

            await teo.moveTo({ left: '78%', duration: 1300 });
            await teo.fadeOut(550);

            ctx.win(
              L('🎉 QUA MÀN 25 — DEBUG KIỂU TRUYỀN THỐNG!', '🎉 LEVEL 25 CLEARED — CLASSIC DEV DEBUGGING!'),
              L('Cáo Tác Giả tưởng có bug nên xóa tạm cái cổng để test flow — ai dè Tèo tranh thủ lủi thẳng vào trường luôn, để lại Thầy Hiệu Trưởng hoang mang cực độ 🦊🐞🤡', 'Author Fox thought there was a bug and deleted the gate to test the flow—Tèo instantly bolted inside, leaving The Principal utterly bewildered 🦊🐞🤡')
            );
          });
        },
        { capture: true }
      );
    }
  }
};
