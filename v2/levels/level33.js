export const level33 = {
  id: 'level_33',
  category: 'meta',
  title: { vi: 'Màn 33: Cổng Trường Đóng Kín!', en: 'Level 33: School Gate Sealed Shut!' },
  hint: {
    vi: '07:30 rồi mà Thầy chặn cứng cổng, gắn cả biển Cấm Học Sinh! Tìm cách vào trường xem sao? 🤔',
    en: "It's 7:30 AM and the Principal sealed the gate with a 'No Students Allowed' notice! Find a way into school? 🤔"
  },
  hints: [
    {
      vi: 'Khoan đã! Trước khi loay hoay nhặt đồ phá cổng hay trèo tường, bạn đã chịu ĐỌC KỸ đồng hồ góc trên bên phải và tờ thông báo trước cổng chưa?! 👀',
      en: 'Hold on! Before looting items to break the gate or climb walls, have you actually READ the clock in the top-right corner and the notice at the gate?! 👀'
    },
    {
      vi: 'Hôm nay là CHỦ NHẬT! Trường đang cho mượn địa điểm tổ chức thi chứng chỉ — học sinh được nghỉ học, cố chui vào trường làm gì cho bị Thầy bắt! Hãy sang Phố Cổng Trường tìm chỗ đúng bài Chủ Nhật.',
      en: "Today is SUNDAY! The school is rented out for a certification exam—students have the day off! Why break into school just to get busted? Head to School Street for proper Sunday vibes."
    },
    {
      text: {
        vi: '1) Bấm "⬅️ Phố Cổng Trường".\n2) Bấm vào cửa kính Quán Net "CYBERNET HỎA LONG" (#net-glass-door) để Tèo vô chơi game — Chủ Nhật đi học làm gì!! 🎮🤡',
        en: '1) Click "⬅️ School Street".\n2) Click the glass door of "CYBERNET HỎA LONG" (#net-glass-door) so Tèo can go gaming — who goes to school on a Sunday?! 🎮🤡'
      },
      getTargets: ctx => {
        const s = ctx.state.getHintState?.() || {};
        if (s.currentScene !== 'street') {
          return [{ el: '#scene-switch-left', label: ctx.L('1️⃣ Sang Phố Cổng Trường', '1️⃣ Go to School Street') }];
        }
        return [{ el: '#net-glass-door', label: ctx.L('2️⃣ Chủ Nhật ra Quán Net! 🎮', '2️⃣ Sunday = Cyber Cafe! 🎮') }];
      }
    }
  ],
  scene: 'school_front',
  showInventory: true,
  actors: {
    guard: {
      mood: 'blank',
      speech: {
        vi: 'Ủa nay Chủ Nhật trường cho mượn tổ chức thi mà... cháu vác cặp tới chi vậy? 🗿',
        en: "Wait, it's Sunday and the school's hosting an exam... why'd you show up with a backpack, kiddo? 🗿"
      }
    },
    teo: {
      left: '16%',
      bottom: '13%',
      zIndex: 10,
      mood: 'confused',
      speech: {
        vi: 'Ơ sao nay trường dán thông báo gì tùm lum mà Thầy căng thế nhỉ... 🧐',
        en: "Huh, why are there notices plastered everywhere and why's the Principal so tense today... 🧐"
      }
    },
    principal: {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      mood: 'strict',
      speech: {
        vi: 'Hôm nay CHỦ NHẬT trường cho mượn làm điểm thi! Cấm học sinh bén mảng phá phách!! 📏',
        en: 'Today is SUNDAY—the school is an exam venue! No students allowed anywhere near here!! 📏'
      }
    }
  },

  setup(ctx) {
    const { hud, sfx, inventory, L } = ctx;
    const teo = ctx.actor('teo');
    const principal = ctx.actor('principal');
    const guard = ctx.actor('guard');

    let currentScene = 'front'; // 'street' | 'front' | 'back'
    let pickedLadder = false;
    let tookTea = false;
    let tookSkewer = false;

    ctx.state.getHintState = () => ({ currentScene });

    // Cô Xiên Bẩn (trên Phố)
    const vendor = ctx.spawn('street_vendor', {
      left: '74.5%',
      bottom: '20%',
      zIndex: 9,
      width: 'clamp(124px, 12.4vw, 174px)',
      height: 'clamp(152px, 15.2vw, 214px)',
      speech: ''
    });
    vendor.setVisible(false);

    const vendorLines = [
      L(
        'Chủ Nhật mát trời ngồi bán xiên... Ủa Tèo, nay được nghỉ học mà sao mặt ngơ ngác vậy con? 🍢',
        'Lovely Sunday to sell skewers... Hey Tèo, school is off today, why the confused face? 🍢'
      ),
      L(
        'Thấy mấy anh học sinh kia nãy giờ chui tọt vô Cybernet Hỏa Long hết rồi kìa 🎮',
        'All the other students already slipped straight into Cybernet Fire Dragon 🎮'
      ),
      L(
        'Hôm nay trong trường người ta mượn phòng thi chứng chỉ, đừng có chui vô phá nha con!',
        "They're holding a certification exam inside today, don't sneak in and disrupt it!"
      )
    ];
    let vendorIdx = 0;
    vendor.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        vendor.say(vendorLines[vendorIdx]);
        vendorIdx = (vendorIdx + 1) % vendorLines.length;
      },
      { allowWithItem: true }
    );

    // Chú Công An gác điểm thi ở Cổng Sau
    const police = ctx.spawn('police', {
      left: '66%',
      bottom: '13%',
      zIndex: 11,
      width: 'clamp(108px, 10.8vw, 150px)',
      height: 'clamp(150px, 15vw, 210px)',
      mood: 'normal',
      speech: ''
    });
    police.setVisible(false);

    // Rải Nam sinh & Nữ sinh ở Phố Cổng Trường (tụ tập đi chơi Chủ Nhật)
    const male1 = ctx.spawn('male_student', {
      left: '29%',
      bottom: '12.5%',
      zIndex: 10,
      width: 'clamp(86px, 8.6vw, 120px)',
      height: 'clamp(124px, 12.4vw, 172px)',
      speech: ''
    });
    const female1 = ctx.spawn('female_student', {
      left: '52%',
      bottom: '12%',
      zIndex: 10,
      width: 'clamp(86px, 8.6vw, 120px)',
      height: 'clamp(124px, 12.4vw, 172px)',
      speech: ''
    });
    [male1, female1].forEach(st => st.setVisible(false));

    const male1Lines = [
      L(
        'Chủ Nhật ở nhà chán quá, tụi tui rủ nhau ra Cybernet Hỏa Long quẩy vài ván nè! 🎮',
        "Staying home on Sunday is boring, so we're hitting Cybernet Fire Dragon for a few rounds! 🎮"
      ),
      L(
        'Thầy Hiệu Trưởng đang coi thi trong trường á, đừng chui vô đó nha Tèo!',
        "The Principal's proctoring exams inside, don't sneak in there, Tèo!"
      )
    ];
    let male1Idx = 0;
    male1.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        male1.say(male1Lines[male1Idx]);
        male1Idx = (male1Idx + 1) % male1Lines.length;
      },
      { allowWithItem: true }
    );

    const female1Lines = [
      L(
        'Nay Chủ Nhật trường cho mượn phòng thi rồi, học sinh được nghỉ cả ngày mà Tèo 🤭',
        "It's Sunday and the school's hosting an exam—we have the whole day off, Tèo 🤭"
      ),
      L(
        'Mua truyện tranh ngoài Nhà sách xong vô Quán Net ngồi máy lạnh sướng hơn chứ!',
        'Grabbing comics at the bookstore and chilling in the A/C at the Cyber Cafe beats school any day!'
      )
    ];
    let female1Idx = 0;
    female1.onClick(
      () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        female1.say(female1Lines[female1Idx]);
        female1Idx = (female1Idx + 1) % female1Lines.length;
      },
      { allowWithItem: true }
    );

    // Tờ Thông Báo Hội Đồng Thi treo trước cổng (cố tình để người chịu đọc nhìn thấy rõ)
    const noticeEl = document.createElement('div');
    noticeEl.id = 'm33-exam-notice';
    noticeEl.innerHTML = `
      <div class="m33-notice-tag">${L('📢 THÔNG BÁO (CHỦ NHẬT)', '📢 NOTICE (SUNDAY)')}</div>
      <div class="m33-notice-body">${L('Trường cho mượn địa điểm <b>THI CHỨNG CHỈ</b>.<br>Học sinh <b>ĐƯỢC NGHỈ HỌC</b> — Cấm xâm nhập phá thi!', 'School venue booked for <b>CERTIFICATION EXAM</b>.<br>Students have <b>NO CLASSES TODAY</b> — Do not trespass!')}</div>
    `;
    ctx.overlay(noticeEl);

    // Nút điều hướng 3 cảnh: Phố <-> Cổng Trước <-> Cổng Sau
    const leftBtn = document.createElement('button');
    leftBtn.id = 'scene-switch-left';
    leftBtn.type = 'button';
    leftBtn.className = 'tk-scene-nav-btn is-left';
    ctx.overlay(leftBtn);

    const rightBtn = document.createElement('button');
    rightBtn.id = 'scene-switch-right';
    rightBtn.type = 'button';
    rightBtn.className = 'tk-scene-nav-btn is-right';
    ctx.overlay(rightBtn);

    const updateNavButtons = () => {
      if (currentScene === 'front') {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Phố Cổng Trường', '⬅️ School Street');
        rightBtn.style.display = 'block';
        rightBtn.classList.remove('is-street-return');
        rightBtn.textContent = L('➡️ Cổng Sau', '➡️ Back Gate');
        noticeEl.style.display = 'block';
      } else if (currentScene === 'street') {
        leftBtn.style.display = 'none';
        rightBtn.style.display = 'block';
        rightBtn.classList.add('is-street-return');
        rightBtn.textContent = L('➡️ Về Cổng Trường', '➡️ Back to Gate');
        noticeEl.style.display = 'none';
      } else {
        leftBtn.style.display = 'block';
        leftBtn.textContent = L('⬅️ Về Cổng Trường', '⬅️ Back to Gate');
        rightBtn.style.display = 'none';
        noticeEl.style.display = 'none';
      }
    };

    const hideNavButtons = () => {
      leftBtn.style.display = 'none';
      rightBtn.style.display = 'none';
    };

    ctx.onCleanup(() => {
      noticeEl.style.display = 'none';
    });

    hud.setBadge(L('⏰ 07:30 (SỚM!)', '⏰ 07:30 (EARLY!)'), {
      variant: 'success',
      title: L('Đọc kỹ thứ ngày tháng đi bạn ơi!', 'Read the day of the week carefully!'),
      date: L('Chủ Nhật, 22/03/20XX', 'Sun, 22/03/20XX')
    });

    // Bẫy troll cho ai thử tua ngược đồng hồ giống Màn 1
    hud.onBadgeClick(() => {
      if (ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      sfx.clock();
      hud.setBadge(L('⏰ 06:55 (SỚM!)', '⏰ 06:55 (EARLY!)'), {
        variant: 'success',
        date: L('Chủ Nhật, 22/03/20XX', 'Sun, 22/03/20XX')
      });
      teo.setMood(
        'cry',
        L('Ơ tua giờ về 6h55 mà hôm nay VẪN LÀ CHỦ NHẬT à?! 😭', "Wait, I rewound the clock to 6:55 and it's STILL SUNDAY?! 😭")
      );
      if (currentScene === 'front') {
        principal.setMood(
          'troll',
          L('Tua về 5h sáng thì Chủ Nhật vẫn không có lịch học đâu em 🤡', 'Rewind it to 5 AM if you want—there are still no classes on Sunday 🤡')
        );
      }
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(
          L('📅 KHÔNG CHỊU ĐỌC LỊCH À?!', '📅 DID YOU EVEN READ THE DATE?!'),
          L(
            'Đồng hồ ghi rành rành là CHỦ NHẬT — có tua ngược giờ thì trường vẫn đang tổ chức thi chứ không có học đâu 🤡',
            "The clock clearly says SUNDAY — rewinding the time won't cancel the exam or magically start classes 🤡"
          )
        );
      });
    });

    // Hàm thua chung khi cố phá trường ngày Chủ Nhật
    const caughtDisturbingExam = (teoLine, bossLine, title, desc) => {
      if (ctx.isFinished()) return;
      ctx.finish();
      hideNavButtons();
      sfx.zap();
      if (currentScene === 'back') {
        police.setMood('troll', bossLine);
      } else if (currentScene === 'front') {
        principal.setMood('rage', bossLine);
      }
      teo.setMood('cry', teoLine);
      ctx.run(async () => {
        await ctx.wait(900);
        ctx.lose(title, desc);
      });
    };

    // Bác Bảo Vệ (chỉ nhắc nhở cực rõ ràng cho ai chịu đọc)
    const guardLines = [
      L(
        'Nay Chủ Nhật trường cho mượn tổ chức thi chứng chỉ... học sinh được nghỉ mà cháu tới làm gì? 🗿',
        "It's Sunday and the school's hosting an exam... students are off today, why are you here? 🗿"
      ),
      L(
        'Đọc kỹ cái đồng hồ góc trên bên phải với tờ thông báo trước cổng đi kìa 👀',
        'Try reading the clock in the top-right corner and that notice on the gate 👀'
      ),
      L(
        'Chủ Nhật thì sang Phố Cổng Trường kiếm quán nào ngồi chill đi, cố vào trường là bị bắt phá thi đó 🎮',
        'On a Sunday, go chill somewhere on School Street instead—forcing your way in will get you busted for disrupting the exam 🎮'
      )
    ];
    let guardIdx = 0;
    guard.onClick(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(guardLines[guardIdx]);
      guardIdx = (guardIdx + 1) % guardLines.length;
    });
    guard.onWrongItem(() => {
      if (currentScene !== 'front' || ctx.isFinished()) return;
      guard.say(L('Chủ Nhật nghỉ học rồi, tui cũng không cần mấy món này đâu 🗿', "No school on Sunday, and I don't need any of this stuff either 🗿"));
    });

    // Bấm tờ thông báo -> Tèo đọc to lên
    ctx.on(noticeEl, 'click', e => {
      e.stopPropagation();
      if (ctx.isFinished()) return;
      sfx.blip();
      teo.say(
        L(
          'Ơ... "Hôm nay CHỦ NHẬT, trường cho mượn thi chứng chỉ — học sinh ĐƯỢC NGHỈ HỌC"?! 👀',
          'Wait... "Today is SUNDAY, school booked for certification exam — students have NO CLASSES"?! 👀'
        )
      );
    });

    // Thầy Hiệu Trưởng (bất kỳ cách nào chạm tới Thầy đều bị tóm tội phá điểm thi)
    principal.onClick(() => {
      caughtDisturbingExam(
        L('Thầy ơi cho em vào lớp học đi mà 😭', 'Sir, please let me go to class 😭'),
        L(
          'CHỦ NHẬT CÓ LỚP NÀO DẠY ĐÂU TÈO?! Trường đang tổ chức thi chứng chỉ, về ngay!! 📏',
          "THERE ARE NO CLASSES ON SUNDAY, TÈO?! We're hosting an exam—go home!! 📏"
        ),
        L('📅 KHÔNG CHỊU ĐỌC ĐỀ!', '📅 DIDN\'T READ THE PROMPT!'),
        L(
          'Hôm nay là CHỦ NHẬT — trường cho mượn làm điểm thi chứ không có dạy học! Năn nỉ vào trường là bị đuổi thẳng cổ 🤡',
          'Today is SUNDAY—the school is an exam center, not holding classes! Begging to enter gets you kicked out immediately 🤡'
        )
      );
    });

    principal.onWrongItem(item => {
      caughtDisturbingExam(
        L(`Á định dùng ${item.name} đánh lạc hướng mà quên nay Chủ Nhật 😭`, `Oops, tried to distract him with ${item.name} and forgot it's Sunday 😭`),
        L(
          `Dám mang ${item.name} tới quậy Hội đồng thi ngày Chủ Nhật hả?! GHI BIÊN BẢN!! 🤬`,
          `How dare you bring ${item.name} to disrupt a Sunday exam board?! WRITE HIM UP!! 🤬`
        ),
        L('🚨 PHÁ HOẠI ĐIỂM THI!', '🚨 DISRUPTING THE EXAM!'),
        L(
          'Mọi mưu hèn kế bẩn vào trường hôm nay đều vô nghĩa — trường đang tổ chức thi ngày Chủ Nhật mà 🤡',
          'Every sneaky trick to enter school today is pointless—they are running a Sunday exam 🤡'
        )
      );
    });

    police.onClick(() => {
      caughtDisturbingExam(
        L('Á chú Công an gác thi Cổng Sau luôn rồi 😱', 'Yikes, a Police Officer is guarding the Back Gate exam too 😱'),
        L(
          'Hôm nay Chủ Nhật trường là điểm thi nghiêm ngặt! Học sinh không phận sự miễn vào! 🚔',
          'This school is a restricted Sunday exam site! Unauthorized students stay out! 🚔'
        ),
        L('🚔 ĐIỂM THI NGHIÊM NGẶT!', '🚔 HIGH-SECURITY EXAM SITE!'),
        L(
          'Cổng Sau có Công An bảo vệ điểm thi ngày Chủ Nhật — không lọt nổi đâu, sang Phố nghỉ ngơi đi 🤡',
          'Police are guarding the Back Gate for the Sunday exam—no getting past, go relax on the Street 🤡'
        )
      );
    });

    police.onWrongItem(() => {
      caughtDisturbingExam(
        L('Á lỡ đưa đồ cho Chú Công An gác thi rồi 😭', 'Oops, I accidentally handed that to the Exam Police Officer 😭'),
        L(
          'Định hối lộ lực lượng bảo vệ điểm thi ngày Chủ Nhật hả?! Lên phường uống trà!! 🚔',
          'Trying to bribe exam security on a Sunday?! Come down to the station for tea!! 🚔'
        ),
        L('🚔 BẮT TẠI CỔNG SAU!', '🚔 BUSTED AT THE BACK GATE!'),
        L(
          'Chủ Nhật trường đang coi thi, mang đồ ra Cổng Sau là bị hốt liền 🤡',
          "They're proctoring an exam on Sunday—waving items at the Back Gate gets you arrested 🤡"
        )
      );
    });

    function wireFrontScene() {
      vendor.setVisible(false);
      police.setVisible(false);
      [male1, female1].forEach(st => st.setVisible(false));
      guard.setVisible(true);
      principal.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const signH = ctx.scene.hotspot('#sign-letter-h').el;
      if (signH) signH.style.opacity = pickedLadder ? '0' : '1';

      const triggerFrontGateTrap = () => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        ctx.shakeStage();
        caughtDisturbingExam(
          L('Á á cổng khóa điện mà hôm nay còn là Chủ Nhật!! ⚡😭', "Ow ow, the gate is electrified AND it's Sunday!! ⚡😭"),
          L('ĐẬP CỔNG ĐỊNH PHÁ PHÒNG THI NGÀY CHỦ NHẬT HẢ?! BẮT LẠI!! 🤬', 'BANGING THE GATE TO DISRUPT A SUNDAY EXAM?! SEIZE HIM!! 🤬'),
          L('⚡ PHÁ CỔNG NGÀY THI!', '⚡ GATE CRASHING ON EXAM DAY!'),
          L(
            'Cổng vừa có điện 220V vừa có Hội đồng thi bên trong — Chủ Nhật nghỉ học mà cứ đòi vào là sao 🤡',
            "The gate has 220V AND an Exam Board inside—why force your way in when Sunday is a day off 🤡"
          )
        );
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerFrontGateTrap, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerFrontGateTrap, { allowWithItem: true });

      ctx.scene.hotspot('#rules-board').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Bảng ghi: "Nghỉ học ngày Chủ Nhật — Cấm học sinh làm ồn khu vực thi!" 📜',
            'The sign says: "No School on Sunday — Students Keep Quiet Near Exam Zone!" 📜'
          )
        );
      });

      // Bẫy troll quen tay: Bóc chữ H leo tường như Màn 2 -> Bị Thầy bắt tội gián điệp đề thi!
      ctx.scene.hotspot('#sign-letter-h').onClick(
        () => {
          if (currentScene !== 'front' || ctx.isFinished() || pickedLadder) return;
          pickedLadder = true;
          if (signH) signH.style.opacity = '0';
          inventory.add({
            id: 'thang_h',
            name: L('Thang Chữ H', 'H-Letter Ladder'),
            icon: '🪜',
            desc: L(
              'Chiếc thang huyền thoại từ Màn 2 — nhưng khoan, nay thứ mấy nhỉ?',
              'The legendary ladder from Level 2 — wait a sec, what day is it today?'
            )
          });
          teo.say(
            L(
              'Lại bóc được Thang Chữ H nè! Nhưng mà trèo vô trường ngày Chủ Nhật làm gì ta... 🤔',
              'Snatched the H-Letter Ladder again! Wait... why am I climbing into school on a Sunday? 🤔'
            )
          );
        },
        { allowWithItem: true }
      );

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Tường trường đang có bảo vệ điểm thi... mà khoan, nay Chủ Nhật sao mình phải trèo?!',
            'Exam security is watching the wall... wait, why would I climb in on a Sunday anyway?!'
          )
        );
      });

      ctx.scene.hotspot('#left-wall').onUse('thang_h', () => {
        if (currentScene !== 'front' || ctx.isFinished()) return false;
        caughtDisturbingExam(
          L('Á mới leo lên nửa tường bị Thầy túm cổ luôn!! 😱🪜', 'Ack, made it halfway up the wall and got grabbed by the collar!! 😱🪜'),
          L(
            'TRÈO TƯỜNG VÀO ĐIỂM THI NGÀY CHỦ NHẬT ĐỊNH LÀM GIÁN ĐIỆP ĐỀ THI HẢ TÈO?! 🤬📏',
            'SCALING THE WALL ON A SUNDAY EXAM DAY?! ARE YOU STEALING TEST PAPERS, TÈO?! 🤬📏'
          ),
          L('🕵️ BỊ TÚM VÌ KHÔNG ĐỌC ĐỀ!', '🕵️ CAUGHT FOR NOT READING!'),
          L(
            'Thấy chữ H là quen tay bắc thang trèo tường, quên luôn hôm nay là CHỦ NHẬT trường đang coi thi 🤡',
            'Muscle memory kicked in the second you saw the H ladder, completely forgetting today is SUNDAY exam day 🤡'
          )
        );
      });

      ctx.scene.hotspot('#trash-can').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Thùng rác sạch bong — Chủ Nhật lao công cũng nghỉ, chỉ có người không đọc lịch mới tới trường thôi 🤡',
            'Trash can is spotless—even the janitor has Sunday off, only people who ignore calendars show up at school 🤡'
          )
        );
      });

      ctx.scene.hotspot('#foreground-bushes').onClick(() => {
        if (currentScene !== 'front' || ctx.isFinished()) return;
        teo.say(
          L(
            'Bụi cây có tờ rơi quảng cáo: "Cybernet Hỏa Long — Chủ Nhật giảm giá 3k/giờ!" 🎮👀',
            'Found a flyer in the bushes: "Cybernet Fire Dragon — Sunday Promo: 3k/hour!" 🎮👀'
          )
        );
      });
    }

    function wireStreetScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      police.setVisible(false);
      vendor.setVisible(true);
      [male1, female1].forEach(st => st.setVisible(true));
      teo.setPos({ left: '84%', bottom: '13%', zIndex: 10 });

      if (tookTea) ctx.scene.hotspot('#kumquat-tea').setVisible(false);
      if (tookSkewer) ctx.scene.hotspot('#skewer-tray').setVisible(false);

      ctx.scene.hotspot('#kumquat-tea').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || tookTea) return;
        tookTea = true;
        ctx.scene.hotspot('#kumquat-tea').setVisible(false);
        inventory.add({
          id: 'tra_tac',
          name: L('Trà Tắc', 'Kumquat Tea'),
          icon: '🥤',
          desc: L(
            'Trà tắc giải khát ngày Chủ Nhật — mang về trường hối lộ giám thị là toang!',
            'Refreshing Sunday kumquat tea — try bribing an exam proctor with it and you are toast!'
          )
        });
        teo.say(
          L(
            'Mua ly Trà Tắc uống cho mát! Chủ Nhật rảnh quá không biết làm gì ngoài Phố nữa 🎮',
            "Bought a cool Kumquat Tea! Free all Sunday—wonder what's fun to do on the Street 🎮"
          )
        );
      });

      ctx.scene.hotspot('#skewer-tray').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished() || tookSkewer) return;
        tookSkewer = true;
        ctx.scene.hotspot('#skewer-tray').setVisible(false);
        inventory.add({
          id: 'xien_que',
          name: L('Xiên Bẩn', 'Street Skewer'),
          icon: '🍢',
          desc: L(
            'Xiên nướng thơm lừng — đừng đem tới phòng thi kẻo bị đuổi!',
            "Tasty grilled skewer — don't bring it near the exam rooms or you'll get booted!"
          )
        });
        teo.say(L('Làm cây xiên bẩn ăn sáng Chủ Nhật! 🍢', 'Grabbed a street skewer for Sunday breakfast! 🍢'));
      });

      ctx.scene.hotspot('#chili-bottle').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Tương ớt siêu cay — nay không có ai để troll đâu, đừng quậy phá điểm thi!',
            "Extra spicy chili sauce — nobody to prank today, don't mess with the exam site!"
          )
        );
      });

      ctx.scene.hotspot('#stationery-shelves').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Nhà sách Chủ Nhật bán toàn truyện tranh, không cần mua bút đi học đâu 📚',
            "Bookstore's full of manga on Sunday—no need for school pens today 📚"
          )
        );
      });

      ctx.scene.hotspot('#photocopier').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Máy photo đang in đề thi chứng chỉ cho trường bên cạnh... đừng đụng vô kẻo lên phường!',
            "That photocopier is printing exam papers... touch it and it's straight to the police station!"
          )
        );
      });

      ctx.scene.hotspot('#net-ac-unit').onClick(() => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        teo.say(
          L(
            'Cục nóng điều hòa Cybernet Hỏa Long đang chạy phà phà mát rượi! ❄️',
            'The A/C unit for Cybernet Fire Dragon is humming nicely—must be icy cool inside! ❄️'
          )
        );
      });

      // ĐÁP ÁN TROLL CHÍNH THỨC: Chủ Nhật nghỉ học -> Vào Quán Net chơi game!
      const enterNetCafe = () => {
        if (currentScene !== 'street' || ctx.isFinished()) return;
        ctx.finish();
        hideNavButtons();
        sfx.blip();
        teo.setMood(
          'troll',
          L(
            'KHOAN ĐÃ!! Hôm nay là CHỦ NHẬT trường mượn phòng thi mà!! Nghỉ học rồi — RA QUÁN NET THÔI!! 🎮🤡',
            "HOLD ON!! Today is SUNDAY and school's closed for an exam!! No classes today — CYBER CAFE TIME!! 🎮🤡"
          )
        );

        ctx.run(async () => {
          await ctx.wait(1100);
          await teo.moveTo({ left: '13%', duration: 1150 });
          await teo.fadeOut(450);
          ctx.win(
            L('🎮 CHỦ NHẬT ĐI HỌC LÀM GÌ?!', '🎮 WHO GOES TO SCHOOL ON SUNDAY?!'),
            L(
              'Chúc mừng bạn đã chịu ĐỌC KỸ thông báo & đồng hồ! Hôm nay là Chủ Nhật (trường cho mượn tổ chức thi chứng chỉ) — Tèo được nghỉ học cả ngày, vào Cybernet Hỏa Long cày MOBA thôi 🤡🖥️',
              'Congrats on actually READING the notice & clock! Today is Sunday (exam day, no classes) — Tèo gets the whole day off to grind MOBA at Cybernet Fire Dragon 🤡🖥️'
            )
          );
        });
      };

      ctx.scene.hotspot('#net-glass-door').onClick(enterNetCafe, { allowWithItem: true });
      ctx.scene.hotspot('#net-led-sign').onClick(enterNetCafe, { allowWithItem: true });
    }

    function wireBackScene() {
      guard.setVisible(false);
      principal.setVisible(false);
      vendor.setVisible(false);
      [male1, female1].forEach(st => st.setVisible(false));
      police.setVisible(true);
      teo.setPos({ left: '16%', bottom: '13%', zIndex: 10 });
      ctx.scene.setState('gateOpen', false);

      const triggerBackCaught = () => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        caughtDisturbingExam(
          L('Á chú Công An gác Cổng Sau bắt tại trận luôn!! 😭🚔', 'Ack, the Police Officer at the Back Gate caught me red-handed!! 😭🚔'),
          L(
            'Cổng Sau khóa bảo vệ Hội Đồng Thi ngày Chủ Nhật! Đứng lại!! 🚔🚨',
            'Back Gate is locked down for the Sunday Exam Board! Freeze!! 🚔🚨'
          ),
          L('🚔 CỔNG SAU CŨNG BỊ TÓM!', '🚔 BUSTED AT THE BACK GATE TOO!'),
          L(
            'Hôm nay là CHỦ NHẬT trường cho mượn tổ chức thi — cả Cổng Trước lẫn Cổng Sau đều bị phong tỏa nghiêm ngặt 🤡',
            'Today is SUNDAY exam day—both the Front Gate and Back Gate are strictly sealed off 🤡'
          )
        );
      };

      ctx.scene.hotspot('#gate-doors').onClick(triggerBackCaught, { allowWithItem: true });
      ctx.scene.hotspot('#gate-lock').onClick(triggerBackCaught, { allowWithItem: true });
      ctx.scene.hotspot('#left-wall').onUse('thang_h', triggerBackCaught, { consume: false });

      ctx.scene.hotspot('#left-wall').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say(
          L(
            'Chú Công An đứng ngay kia canh điểm thi Chủ Nhật... không vào được đâu!',
            "The Police Officer is guarding the Sunday exam site right there... no way in!"
          )
        );
      });

      ctx.scene.hotspot('#back-trash-area').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say(
          L(
            'Không có gì trong bãi rác đâu, mà hôm nay Chủ Nhật mình tới trường làm gì nhỉ... 🤔',
            "Nothing useful in the trash—and wait, why did I even come to school on a Sunday... 🤔"
          )
        );
      });

      ctx.scene.hotspot('#back-manhole').onClick(() => {
        if (currentScene !== 'back' || ctx.isFinished()) return;
        teo.say(L('Nắp cống đóng kín bưng!', 'The manhole cover is sealed tight!'));
      });
    }

    const switchScene = target => {
      if (ctx.isFinished()) return;
      sfx.click();
      currentScene = target;
      if (target === 'street') {
        ctx.setScene('school_street');
        updateNavButtons();
        wireStreetScene();
      } else if (target === 'back') {
        ctx.setScene('school_back');
        updateNavButtons();
        wireBackScene();
      } else {
        ctx.setScene('school_front');
        updateNavButtons();
        wireFrontScene();
      }
    };

    ctx.on(leftBtn, 'click', () => {
      if (currentScene === 'front') switchScene('street');
      else if (currentScene === 'back') switchScene('front');
    });

    ctx.on(rightBtn, 'click', () => {
      if (currentScene === 'front') switchScene('back');
      else if (currentScene === 'street') switchScene('front');
    });

    updateNavButtons();
    wireFrontScene();
  }
};
