import { storage } from './Storage.js';

const LANG_STORAGE_KEY = 'trollkit_lang';
const SUPPORTED_LANGS = ['vi', 'en'];

const ENGINE_DICT = {
  vi: {
    'nav.collapse': 'Thu gọn',
    'nav.expand': 'Mở Menu / Chọn màn / Chơi lại',
    'nav.menuBtn': '🏠 Menu',
    'nav.menuTitle': 'Về Menu chính',
    'nav.levelsBtn': '🗺️ Chọn màn',
    'nav.levelsTitle': 'Chọn màn chơi',
    'nav.restartBtn': '🔄 Chơi lại',
    'nav.restartTitle': 'Chơi lại màn này',
    'banner.muteTitle': 'Bật/Tắt âm thanh',
    'banner.debugTitle': 'Bật/Tắt Debug',

    'hint.btnTitle': 'Gợi ý (Hint)',
    'hint.btnAria': 'Gợi ý',
    'hint.label': 'Gợi ý',
    'hint.labelPointer': 'Chỉ chỗ',
    'hint.popoverAria': 'Gợi ý màn chơi',
    'hint.popoverHeader': '💡 Gợi ý',
    'hint.closeAria': 'Đóng gợi ý',
    'hint.btnAllUnlockedTitle': 'Gợi ý cuối đã mở (Chỉ chỗ)',
    'hint.btnCooldownTitle': 'Đợi {sec}s để mở Hint {next}',
    'hint.btnReadyTitle': 'Mở Hint {next}/{total}',
    'hint.popoverTitle': '💡 Gợi ý ({unlocked}/{total})',
    'hint.popoverTitleInstant': '💡 Gợi ý ({unlocked}/{total}) ⚡',
    'hint.itemFinalTag': '🎯 Hint cuối — Chỉ chỗ luôn!',
    'hint.itemTag': '💡 Hint {num}',
    'hint.lockedTag': '⏳ Hint {num}',
    'hint.lockedFinalSuffix': ' (Chỉ chỗ luôn)',
    'hint.lockedWaitHtml': 'Đợi <b>{sec}s</b> nữa mới mở được Hint tiếp theo...',
    'hint.readyTag': '✨ Hint {num}{suffix} đã sẵn sàng',
    'hint.readyFinalSuffix': ' (Chỉ chỗ luôn!)',
    'hint.readyDesc': 'Nếu vẫn bí thì bấm nút bên dưới để xem ngay!',
    'hint.actionWait': '⏳ Chờ {sec}s để mở Hint {next}',
    'hint.actionUnlockFinal': '🎯 Mở Hint cuối (Chỉ chỗ luôn!)',
    'hint.actionUnlock': '💡 Mở Hint {next}',
    'hint.pointerHide': '🎯 Đang chỉ chỗ (Bấm để ẩn)',
    'hint.pointerShow': '🎯 Chỉ chỗ trên màn hình',
    'hint.defaultPointerLabel': '👆 Bấm vào đây!',

    'continue.prompt': '👆 Bấm vào màn hình để tiếp tục...',
    'result.levels': '🗺️ Chọn màn',
    'result.retry': '🔄 Thử lại',
    'result.retryWin': '🔄 Chơi lại',
    'result.retryLose': '🔄 Thử lại ngay',
    'result.next': '➡️ Màn tiếp',

    'menu.defaultKicker': '🤡 GAME GIẢI ĐỐ TROLL',
    'menu.defaultSubtitle': 'Vượt qua Thầy Hiệu Trưởng để vào lớp đúng giờ!',
    'menu.play': '▶ Chơi ngay',
    'menu.continue': '▶ Tiếp tục (Màn {num})',
    'menu.replayFrom': '▶ Chơi lại từ Màn {num}',
    'menu.levels': '🗺️ Chọn màn',
    'menu.characters': '👥 Nhân vật',
    'menu.settings': '⚙️ Cài đặt',
    'menu.guide': '📖 Hướng dẫn',
    'menu.update': '🔄 Bản cũ?',
    'menu.credit': '🏆 Credit',
    'menu.changelog': '📝 Changelog',
    'menu.achievements': '🏅 Thành Tựu',
    'ach.title': '🏅 Thành Tựu',
    'ach.close': '✖ Đóng',
    'ach.summary': 'Đã mở khóa: {unlocked} / {total}',
    'ach.empty': 'Chưa có thành tựu nào được đăng ký.',
    'ach.toastTitle': '🏅 MỞ KHÓA THÀNH TỰU!',
    'ach.statusUnlocked': '✅ Đã mở',
    'ach.statusLocked': '🔒 Chưa mở',
    'ach.statusHidden': '🕵️ Bí mật',
    'ach.hiddenName': '??? (Thành tựu ẩn)',
    'ach.hiddenDesc': 'Thành tựu bí mật — cứ thử đủ kiểu troll rồi sẽ gặp 🤡',
    'ach.levelTag': 'Màn {num}',
    'credit.title': '🏆 Credit',
    'credit.close': '✖ Đóng',
    'credit.authorTitle': '🦊 Tác giả',
    'credit.authorBodyHtml': 'Thiết kế, lập trình và cốt truyện: <b>Quang Cao</b> (QuangCao2004).',
    'credit.assetsTitle': '🎨 Hình ảnh & Âm thanh',
    'credit.assetsBodyHtml': 'Hình ảnh nhân vật, bối cảnh và âm thanh được tạo bằng AI và các công cụ hỗ trợ — một số có thể kèm watermark 🤡',
    'credit.contactTitle': '📬 Liên hệ',
    'credit.thanksTitle': '💖 Cảm ơn',
    'credit.thanksBody': 'Cảm ơn bạn đã chơi và góp ý cho Tèo Đi Học Trễ!',
    'credit.watchEndCredits': '🎬 Xem End Credits (After-Credit)',
    'credits.speedNormal': '⏩ Tua nhanh (1x)',
    'credits.speedFast': '⚡ Đang tua (3x)',
    'credits.skip': '⏭️ Bỏ qua',
    'credits.doneBtn': '✨ Hoàn tất',
    'result.watchCredits': '🎬 End Credits',
    'changelog.title': '📝 Changelog',
    'changelog.close': '✖ Đóng',
    'changelog.empty': 'Chưa có thông tin cập nhật.',
    'menu.versionTitle': 'Xem hướng dẫn cập nhật phiên bản mới',
    'menu.versionLabel': '🏷️ Version {ver}',
    'menu.contactLabel': '🐛 Báo lỗi:',
    'menu.discordTitle': 'Copy Discord: {val}',
    'menu.emailTitle': 'Gửi / Copy Email: {val}',
    'menu.copied': '✓ Đã copy!',
    'menu.progressDone': '🏆 Tiến độ: Đã qua {done}/{total} màn',
    'menu.progressStart': '🎒 Sẵn sàng phá đảo {total} màn chơi troll cực mạnh!',

    'levels.close': '✖ Đóng',
    'levels.tileDone': '✅ Đã qua',
    'levels.tilePlay': '▶ Chơi',

    'chars.title': '👥 Danh sách Nhân vật',
    'chars.close': '✖ Đóng',
    'chars.defaultRole': 'Nhân vật',
    'chars.moodTip': '👆 Bấm để đổi biểu cảm',

    'settings.title': '⚙️ Cài đặt',
    'settings.close': '✖ Đóng',
    'settings.langLabel': '🌐 Ngôn ngữ',
    'settings.langSub': 'Chuyển đổi Tiếng Việt / English',
    'settings.sfxLabel': '🔊 Âm thanh (SFX)',
    'settings.sfxSub': 'Hiệu ứng tiếng bấm, thắng, thua',
    'settings.sfxMuted': '🔇 Đang tắt',
    'settings.sfxActive': '🔊 Đang bật',
    'settings.volLabel': '🎚️ Âm lượng',
    'settings.volSub': 'Chỉnh độ to hiệu ứng',
    'settings.testSfx': '🎵 Nghe thử âm thanh',
    'settings.saveLabel': '💾 Dữ liệu lưu (Save)',
    'settings.saveSub': 'Chuyển tiến độ giữa Web và Desktop',
    'settings.exportSave': '⬇️ Xuất file',
    'settings.importSave': '⬆️ Nhập file',
    'settings.saveExported': '✅ Đã tải xuống file save.json!',
    'settings.saveImported': '✅ Đã nhập save ({count} màn đã qua)!',
    'settings.saveImportedSettingsOnly': '✅ Đã nhập cài đặt từ save.json!',
    'settings.saveImportError': '❌ File save.json không hợp lệ hoặc bị hỏng.',
    'settings.note': 'Chọn ngôn ngữ để đổi giao diện & thoại game (riêng thoại gốc của Mr. John & A Kiệt vẫn giữ nguyên) 🤡',

    'blocker.title': '🖥️ Chỉ hỗ trợ trên Máy tính (PC / Laptop)',
    'blocker.desc': 'Tèo Đi Học Trễ có nhiều màn chơi bắt buộc dùng chuột, bàn phím và màn hình ngang đủ rộng (tối thiểu 820×460). Vui lòng mở game trên máy tính hoặc phóng to cửa sổ trình duyệt để chơi nhé!',
    'blocker.dismiss': 'Đã đọc và vẫn cố chấp 🤡',

    'guide.title': '📖 Hướng dẫn chơi',
    'guide.close': '✖ Đóng',
    'guide.goalTitle': '🎯 Mục tiêu',
    'guide.goalBody': 'Giúp Tèo lách qua cổng trường và qua mặt Thầy Hiệu Trưởng để vào lớp. Đừng ngại thử những cách vô lý nhất — đây là game troll! 🤡',
    'guide.interactTitle': '👆 Tương tác với màn chơi',
    'guide.interactBody': 'Bấm vào đồ vật, biển báo, bụi cây, thùng rác, đồng hồ hoặc nhân vật trên sân. Một số màn có thêm nút chuyển cảnh hoặc thanh công cụ ở phía trên.',
    'guide.invTitle': '🎒 Dùng &amp; Ghép đồ trong túi',
    'guide.invBodyHtml': '<b>• Dùng đồ (2 bước):</b> Bấm chọn món trong túi → rồi bấm lên nhân vật hoặc đồ vật ngoài sân. Bấm nền trống, chuột phải hoặc <code>ESC</code> để bỏ chọn.<br><b>• Ghép đồ:</b> Khi đang cầm 1 món mà món khác phát sáng <b>viền xanh</b>, bấm vào món đó để ghép thành đồ mới!',
    'guide.hintTitle': '💡 Khi bị bí đường',
    'guide.hintBodyHtml': 'Bấm nút <b>💡 Gợi ý</b> ở góc trên bên phải để mở lần lượt 3 gợi ý (chờ 10 giây mỗi lượt; gợi ý cuối sẽ chỉ thẳng chỗ bấm trên màn hình 🎯).',
    'guide.mobileTitle': '📱 Chơi trên Điện thoại?',
    'guide.mobileBodyHtml': 'Đừng nghĩ tới chuyện chơi trên điện thoại (nhất là màn hình dọc) nha 🤡 Game được thiết kế riêng cho <b>PC / Laptop (màn hình ngang)</b> — mở điện thoại là bay mất cổng trường hoặc bấm không tới đó!',
    'guide.foxTitle': '🦊 Cảnh báo nhẹ',
    'guide.foxBody': 'Đừng mở DevTools xóa cổng hay sửa HTML/CSS ăn gian nha... có người canh đó 🤡',

    'update.title': '🔄 Cập nhật bản mới ({ver})',
    'update.close': '✖ Đóng',
    'update.webTitle': '🌐 Nếu bạn chơi trên Web (bị kẹt cache bản cũ)',
    'update.webBodyHtml': 'Hãy <b>Hard Reload</b> để trình duyệt tải lại code mới nhất:<br>• <b>Windows / Linux:</b> Nhấn <code>Ctrl + Shift + R</code> hoặc <code>Ctrl + F5</code><br>• <b>macOS:</b> Nhấn <code>Cmd + Shift + R</code><br>• <b>Điện thoại:</b> Khỏi thử luôn cho khỏe, chuyển qua máy tính chơi cho mượt nha 🤡',
    'update.localTitle': '💻 Nếu bạn chơi bản Download / Local',
    'update.localBodyHtml': '• <b>Biết dùng Git:</b> Mở terminal trong thư mục game và chạy <code>git pull</code> để lấy bản mới nhất về.<br>• <b>Không rành Git:</b> Xóa hẳn thư mục / file game cũ đi rồi tải lại bộ file mới về chơi lại cho sạch sẽ 🤡',

    'inv.title': '🎒 Túi đồ',
    'inv.mismatch': '❌ Không dùng món này ở đây được! (Bấm nền trống để bỏ chọn)',
    'inv.holdingCombine': 'Đang cầm: {name} (✨ Bấm món xanh để ghép!)',
    'inv.holding': 'Đang cầm: {name}',
    'inv.emptyHint': 'Nhặt đồ ngoài sân để bỏ vào túi',
    'inv.selectHint': 'Bấm vào món để chọn dùng',
    'inv.tipCombine': '✋ Đang cầm {name} — Bấm món viền xanh để ghép, hoặc bấm mục tiêu ngoài sân',
    'inv.tipUse': '✋ Đang cầm {name} — Bấm lên nhân vật / đồ vật để dùng (ESC để bỏ)',
    'inv.empty': 'Trống',

    'tamper.authorDefault': 'Tác Giả',
    'tamper.title': 'Bị {authorName} Troll Ngược Rồi! 🦊🤡',
    'tamper.resetMenu': '🔄 Khôi phục Menu',
    'tamper.resetLevel': '🔄 Reset màn này',
    'tamper.defaultSpeech': 'Á à! Bắt quả tang mở DevTools rồi nha bạn ơi 🦊🤡',
    'tamper.defaultDesc': 'Bạn vừa lén can thiệp vào {targetDesc} bằng DevTools! Đừng hòng qua mặt {authorName} nha 🤡',
    'tamper.retrySpeech': 'Xoá luôn cả bảng bắt quả tang của tui hả?! Khỏi trốn nha bạn ơi!! 🦊🔥',
    'tamper.retryDesc': 'Bạn vừa cố xoá hoặc giấu luôn bảng cảnh cáo của Tác Giả trong DevTools. Màn này vẫn thua nha 🤡',
    'tamper.nukeSpeech': 'TRỜI ĐẤT ƠI!! Xoá luôn cả {targetDesc} của trang web luôn hả bạn?! Gắt quá rồi đó!! 🦊🔥',
    'tamper.nukeDesc': 'Bạn vừa chơi hệ huỷ diệt xoá thẳng {targetDesc} trong DevTools! Tưởng xoá trắng trang là thoát được {authorName} hả?! Thua màn này & reset ngay!! 🤡',
    'tamper.deleteSpeech': 'Á à! Mở DevTools xoá {targetDesc} hả bạn?! Tưởng tui không biết chắc 🦊🚨',
    'tamper.deleteDesc': 'Bạn vừa mở DevTools xoá "{targetDesc}" khỏi game. Bị {authorName} troll ngược lại rồi — thua màn này và reset lại thôi! 🤡',
    'tamper.hideSpeech': 'Ê ê! Giấu {targetDesc} bằng CSS trong DevTools là ăn gậy nha bạn ơi 🦊🤡',
    'tamper.hideDesc': 'Bạn vừa cố ẩn "{targetDesc}" qua DevTools ({attr}). Tưởng giấu là qua được cổng hả? Thua màn này nha! 🤡',
    'tamper.styleSpeech': 'Chèn CSS lậu qua DevTools hả?! Bắt tại trận rồi nha 🦊🚨',
    'tamper.styleDesc': 'Phát hiện chèn stylesheet trái phép ({targetDesc}) từ DevTools. Chơi đẹp đi bạn ơi — reset màn này nhé! 🤡',
    'tamper.hintCheatSpeech': 'Á à!! Định hack bỏ qua {sec}s chờ Hint bằng DevTools hả bạn?! 🦊🔥',
    'tamper.hintCheatDesc': 'Bắt quả tang lén can thiệp {targetDesc} ({attr}) để mở Hint lậu! Đợi {sec} giây đàng hoàng đi bạn ơi 🤡',
    'tamper.editSpeech': 'Ê! Lén chỉnh sửa {targetDesc} trong DevTools làm gì đó?! 🦊🔍',
    'tamper.editDesc': 'Phát hiện chỉnh sửa trái phép "{targetDesc}" ({attr}) qua DevTools. Bị {authorName} bắt quả tang — thua màn này rồi! 🤡',

    'tamper.node.element': 'phần tử game',
    'tamper.node.principal': 'Thầy Hiệu Trưởng',
    'tamper.node.guard': 'Bác Bảo Vệ',
    'tamper.node.teo': 'Tèo',
    'tamper.node.actor': 'nhân vật trong màn',
    'tamper.node.gate': 'Cổng trường',
    'tamper.node.guardhouse': 'Chốt Bảo Vệ',
    'tamper.node.menu': 'Menu chính',
    'tamper.node.stage': 'cả màn hình game',
    'tamper.node.scene': 'khung cảnh trường học',
    'tamper.node.injectedCss': 'CSS lậu (<style>)',
    'tamper.node.warningModal': 'bảng cảnh cáo',

    'tamper.cheat.hintBtnClick': 'nút Hint (.click())',
    'tamper.cheat.prop': 'thuộc tính {prop}',
    'tamper.cheat.dateNow': 'đồng hồ hệ thống (Date.now)',
    'tamper.cheat.cooldown': 'bộ đếm {sec}s của Hint',
    'tamper.cheat.lockedBtn': 'nút mở Hint đang khóa',
    'tamper.cheat.unlockBtnClick': 'nút mở Hint (.click())',
    'tamper.cheat.pointerBtnClick': 'nút chỉ chỗ (.click())'
  },

  en: {
    'nav.collapse': 'Collapse',
    'nav.expand': 'Open Menu / Levels / Restart',
    'nav.menuBtn': '🏠 Menu',
    'nav.menuTitle': 'Back to Main Menu',
    'nav.levelsBtn': '🗺️ Levels',
    'nav.levelsTitle': 'Select Level',
    'nav.restartBtn': '🔄 Restart',
    'nav.restartTitle': 'Restart this level',
    'banner.muteTitle': 'Toggle Sound',
    'banner.debugTitle': 'Toggle Debug',

    'hint.btnTitle': 'Hint',
    'hint.btnAria': 'Hint',
    'hint.label': 'Hint',
    'hint.labelPointer': 'Pointer',
    'hint.popoverAria': 'Level Hints',
    'hint.popoverHeader': '💡 Hints',
    'hint.closeAria': 'Close hints',
    'hint.btnAllUnlockedTitle': 'Final hint unlocked (Show target)',
    'hint.btnCooldownTitle': 'Wait {sec}s to unlock Hint {next}',
    'hint.btnReadyTitle': 'Unlock Hint {next}/{total}',
    'hint.popoverTitle': '💡 Hints ({unlocked}/{total})',
    'hint.popoverTitleInstant': '💡 Hints ({unlocked}/{total}) ⚡',
    'hint.itemFinalTag': '🎯 Final Hint — Target Pointer!',
    'hint.itemTag': '💡 Hint {num}',
    'hint.lockedTag': '⏳ Hint {num}',
    'hint.lockedFinalSuffix': ' (With Pointer)',
    'hint.lockedWaitHtml': 'Wait <b>{sec}s</b> to unlock the next hint...',
    'hint.readyTag': '✨ Hint {num}{suffix} is ready',
    'hint.readyFinalSuffix': ' (With Pointer!)',
    'hint.readyDesc': 'Still stuck? Click the button below to reveal it!',
    'hint.actionWait': '⏳ Wait {sec}s for Hint {next}',
    'hint.actionUnlockFinal': '🎯 Unlock Final Hint (Show Target!)',
    'hint.actionUnlock': '💡 Unlock Hint {next}',
    'hint.pointerHide': '🎯 Showing target (Click to hide)',
    'hint.pointerShow': '🎯 Point on screen',
    'hint.defaultPointerLabel': '👆 Click here!',

    'continue.prompt': '👆 Click anywhere to continue...',
    'result.levels': '🗺️ Levels',
    'result.retry': '🔄 Retry',
    'result.retryWin': '🔄 Replay',
    'result.retryLose': '🔄 Try Again',
    'result.next': '➡️ Next Level',

    'menu.defaultKicker': '🤡 TROLL PUZZLE GAME',
    'menu.defaultSubtitle': 'Outsmart the Principal and sneak into class on time!',
    'menu.play': '▶ Play Now',
    'menu.continue': '▶ Continue (Level {num})',
    'menu.replayFrom': '▶ Replay from Level {num}',
    'menu.levels': '🗺️ Levels',
    'menu.characters': '👥 Characters',
    'menu.settings': '⚙️ Settings',
    'menu.guide': '📖 Guide',
    'menu.update': '🔄 Outdated?',
    'menu.credit': '🏆 Credit',
    'menu.changelog': '📝 Changelog',
    'menu.achievements': '🏅 Achievements',
    'ach.title': '🏅 Achievements',
    'ach.close': '✖ Close',
    'ach.summary': 'Unlocked: {unlocked} / {total}',
    'ach.empty': 'No achievements registered yet.',
    'ach.toastTitle': '🏅 ACHIEVEMENT UNLOCKED!',
    'ach.statusUnlocked': '✅ Unlocked',
    'ach.statusLocked': '🔒 Locked',
    'ach.statusHidden': '🕵️ Secret',
    'ach.hiddenName': '??? (Hidden Achievement)',
    'ach.hiddenDesc': 'Secret achievement — keep trying ridiculous things to find it 🤡',
    'ach.levelTag': 'Level {num}',
    'credit.title': '🏆 Credit',
    'credit.close': '✖ Close',
    'credit.authorTitle': '🦊 Author',
    'credit.authorBodyHtml': 'Design, programming and story: <b>Quang Cao</b> (QuangCao2004).',
    'credit.assetsTitle': '🎨 Art & Audio',
    'credit.assetsBodyHtml': 'Character art, backgrounds and audio were made with AI and assistive tools — some may carry watermarks 🤡',
    'credit.contactTitle': '📬 Contact',
    'credit.thanksTitle': '💖 Thanks',
    'credit.thanksBody': "Thank you for playing and giving feedback on Tèo's Late for School!",
    'credit.watchEndCredits': '🎬 Watch End Credits (After-Credit)',
    'credits.speedNormal': '⏩ Speed Up (1x)',
    'credits.speedFast': '⚡ Fast (3x)',
    'credits.skip': '⏭️ Skip',
    'credits.doneBtn': '✨ Finish',
    'result.watchCredits': '🎬 End Credits',
    'changelog.title': '📝 Changelog',
    'changelog.close': '✖ Close',
    'changelog.empty': 'No update notes yet.',
    'menu.versionTitle': 'View update instructions',
    'menu.versionLabel': '🏷️ Version {ver}',
    'menu.contactLabel': '🐛 Report bugs:',
    'menu.discordTitle': 'Copy Discord: {val}',
    'menu.emailTitle': 'Email / Copy: {val}',
    'menu.copied': '✓ Copied!',
    'menu.progressDone': '🏆 Progress: Cleared {done}/{total} levels',
    'menu.progressStart': '🎒 Ready to beat {total} wild troll puzzle levels!',

    'levels.close': '✖ Close',
    'levels.tileDone': '✅ Cleared',
    'levels.tilePlay': '▶ Play',

    'chars.title': '👥 Character Roster',
    'chars.close': '✖ Close',
    'chars.defaultRole': 'Character',
    'chars.moodTip': '👆 Click to switch expression',

    'settings.title': '⚙️ Settings',
    'settings.close': '✖ Close',
    'settings.langLabel': '🌐 Language',
    'settings.langSub': 'Switch between Tiếng Việt / English',
    'settings.sfxLabel': '🔊 Sound Effects (SFX)',
    'settings.sfxSub': 'Click, win, and fail sound effects',
    'settings.sfxMuted': '🔇 Muted',
    'settings.sfxActive': '🔊 Enabled',
    'settings.volLabel': '🎚️ Volume',
    'settings.volSub': 'Adjust effect loudness',
    'settings.testSfx': '🎵 Test Sound',
    'settings.saveLabel': '💾 Save Data',
    'settings.saveSub': 'Transfer progress between Web & Desktop',
    'settings.exportSave': '⬇️ Export',
    'settings.importSave': '⬆️ Import',
    'settings.saveExported': '✅ Downloaded save.json!',
    'settings.saveImported': '✅ Imported save ({count} cleared levels)!',
    'settings.saveImportedSettingsOnly': '✅ Imported settings from save.json!',
    'settings.saveImportError': '❌ Invalid or corrupted save.json file.',
    'settings.note': 'Switches UI and localized dialogs right away (Mr. John & A Jie keep their original lines) 🤡',

    'blocker.title': '🖥️ Desktop PC Required',
    'blocker.desc': "Tèo's Late for School includes levels that require a mouse, keyboard, and a wide landscape screen (at least 820×460). Please open the game on a PC/Laptop or maximize your browser window!",
    'blocker.dismiss': "Read it, I'm still stubborn 🤡",

    'guide.title': '📖 How to Play',
    'guide.close': '✖ Close',
    'guide.goalTitle': '🎯 Goal',
    'guide.goalBody': 'Help Tèo sneak past the school gate and outsmart the Principal to get into class. Don’t be afraid to try the most absurd ideas — this is a troll game! 🤡',
    'guide.interactTitle': '👆 Interacting with the Scene',
    'guide.interactBody': 'Click on objects, signs, bushes, trash cans, clocks, or characters on the scene. Some levels also have scene-switch buttons or extra toolbars at the top.',
    'guide.invTitle': '🎒 Using &amp; Combining Items',
    'guide.invBodyHtml': '<b>• Use an item (2 steps):</b> Click an item in your bag → then click a character or object on the scene. Click empty ground, right-click, or press <code>ESC</code> to deselect.<br><b>• Combine items:</b> While holding 1 item, if another item glows with a <b>green border</b>, click it to craft a new item!',
    'guide.hintTitle': '💡 When You’re Stuck',
    'guide.hintBodyHtml': 'Click the <b>💡 Hint</b> button in the top-right corner to unlock up to 3 hints (10s cooldown each; the final hint points right at the target on screen 🎯).',
    'guide.mobileTitle': '📱 Playing on Mobile?',
    'guide.mobileBodyHtml': 'Don’t even think about playing on a phone (especially portrait mode) 🤡 This game is built for <b>PC / Laptop (landscape)</b> — on mobile the school gate might fly off-screen or become unreachable!',
    'guide.foxTitle': '🦊 Friendly Warning',
    'guide.foxBody': 'Don’t open DevTools to delete the gate or edit HTML/CSS to cheat... someone is watching 🤡',

    'update.title': '🔄 Update to Latest ({ver})',
    'update.close': '✖ Close',
    'update.webTitle': '🌐 Playing on Web (Stuck on Cached Old Version)',
    'update.webBodyHtml': 'Do a <b>Hard Reload</b> so your browser fetches the latest code:<br>• <b>Windows / Linux:</b> Press <code>Ctrl + Shift + R</code> or <code>Ctrl + F5</code><br>• <b>macOS:</b> Press <code>Cmd + Shift + R</code><br>• <b>Mobile:</b> Save yourself the pain and switch to a PC/Laptop for a smooth run 🤡',
    'update.localTitle': '💻 Playing Download / Local Copy',
    'update.localBodyHtml': '• <b>If you use Git:</b> Open a terminal in the game folder and run <code>git pull</code> to get the latest build.<br>• <b>Not familiar with Git:</b> Delete the old game folder/files completely and re-download the fresh package 🤡',

    'inv.title': '🎒 Inventory',
    'inv.mismatch': '❌ Can’t use that here! (Click empty space to deselect)',
    'inv.holdingCombine': 'Holding: {name} (✨ Click green item to combine!)',
    'inv.holding': 'Holding: {name}',
    'inv.emptyHint': 'Pick up items on the scene to put in your bag',
    'inv.selectHint': 'Click an item to select it',
    'inv.tipCombine': '✋ Holding {name} — Click a green-bordered item to combine, or click a target on the scene',
    'inv.tipUse': '✋ Holding {name} — Click a character / object to use (ESC to cancel)',
    'inv.empty': 'Empty',

    'tamper.authorDefault': 'The Author',
    'tamper.title': 'Counter-Trolled by {authorName}! 🦊🤡',
    'tamper.resetMenu': '🔄 Restore Menu',
    'tamper.resetLevel': '🔄 Reset This Level',
    'tamper.defaultSpeech': 'Aha! Caught you opening DevTools red-handed 🦊🤡',
    'tamper.defaultDesc': 'You just messed with {targetDesc} in DevTools! No sneaking past {authorName} like that 🤡',
    'tamper.retrySpeech': 'Deleting my anti-cheat popup too?! Nowhere to run now!! 🦊🔥',
    'tamper.retryDesc': 'You tried to delete or hide the Author’s warning modal in DevTools. Still an instant loss 🤡',
    'tamper.nukeSpeech': 'WHOA!! You literally nuked {targetDesc} off the page?! Going full nuclear huh!! 🦊🔥',
    'tamper.nukeDesc': 'You went full destruction mode and deleted {targetDesc} in DevTools! Think a blank page lets you escape {authorName}?! Instant loss & reset!! 🤡',
    'tamper.deleteSpeech': 'Aha! Deleting {targetDesc} via DevTools?! Thought I wouldn’t notice? 🦊🚨',
    'tamper.deleteDesc': 'You removed "{targetDesc}" from the game via DevTools. Counter-trolled by {authorName} — level failed, resetting! 🤡',
    'tamper.hideSpeech': 'Hey! Hiding {targetDesc} with CSS in DevTools earns you a bonk 🦊🤡',
    'tamper.hideDesc': 'You tried to hide "{targetDesc}" in DevTools ({attr}). Think hiding it gets you past the gate? Level failed! 🤡',
    'tamper.styleSpeech': 'Injecting rogue CSS through DevTools?! Caught in the act! 🦊🚨',
    'tamper.styleDesc': 'Unauthorized stylesheet injection ({targetDesc}) detected from DevTools. Play fair — resetting this level! 🤡',
    'tamper.hintCheatSpeech': 'Aha!! Trying to bypass the {sec}s Hint cooldown via DevTools?! 🦊🔥',
    'tamper.hintCheatDesc': 'Caught tampering with {targetDesc} ({attr}) to steal hints early! Wait {sec} seconds like everyone else 🤡',
    'tamper.editSpeech': 'Hey! Sneakily editing {targetDesc} in DevTools, are we?! 🦊🔍',
    'tamper.editDesc': 'Unauthorized edit to "{targetDesc}" ({attr}) detected in DevTools. Caught by {authorName} — you lose this level! 🤡',

    'tamper.node.element': 'a game element',
    'tamper.node.principal': 'The Principal',
    'tamper.node.guard': 'The Security Guard',
    'tamper.node.teo': 'Tèo',
    'tamper.node.actor': 'a character in the level',
    'tamper.node.gate': 'the School Gate',
    'tamper.node.guardhouse': 'the Guard Booth',
    'tamper.node.menu': 'the Main Menu',
    'tamper.node.stage': 'the entire game stage',
    'tamper.node.scene': 'the school scene',
    'tamper.node.injectedCss': 'injected CSS (<style>)',
    'tamper.node.warningModal': 'the warning popup',

    'tamper.cheat.hintBtnClick': 'Hint button (.click())',
    'tamper.cheat.prop': 'property {prop}',
    'tamper.cheat.dateNow': 'system clock (Date.now)',
    'tamper.cheat.cooldown': 'Hint {sec}s cooldown timer',
    'tamper.cheat.lockedBtn': 'locked Hint button',
    'tamper.cheat.unlockBtnClick': 'unlock Hint button (.click())',
    'tamper.cheat.pointerBtnClick': 'pointer button (.click())'
  }
};

class I18nManager {
  constructor() {
    this._lang = 'vi';
    this._listeners = new Set();
    try {
      const saved = storage.getItem(LANG_STORAGE_KEY);
      if (saved && SUPPORTED_LANGS.includes(saved)) {
        this._lang = saved;
      }
    } catch {}
    this._syncHtmlLang();
  }

  _syncHtmlLang() {
    if (typeof document !== 'undefined' && document.documentElement) {
      document.documentElement.lang = this._lang;
    }
  }

  get lang() {
    return this._lang;
  }

  getLang() {
    return this._lang;
  }

  setLang(lang) {
    if (!SUPPORTED_LANGS.includes(lang) || lang === this._lang) return this._lang;
    this._lang = lang;
    try {
      storage.setItem(LANG_STORAGE_KEY, lang);
    } catch {}
    this._syncHtmlLang();
    this._listeners.forEach(fn => {
      try {
        fn(lang);
      } catch (err) {
        console.error('[TrollKit i18n listener error]', err);
      }
    });
    return this._lang;
  }

  onChange(fn) {
    if (typeof fn !== 'function') return () => {};
    this._listeners.add(fn);
    return () => this._listeners.delete(fn);
  }

  t(key, params = {}) {
    const dict = ENGINE_DICT[this._lang] || ENGINE_DICT.vi;
    let str = dict[key] ?? ENGINE_DICT.vi[key] ?? key;
    if (params && typeof params === 'object') {
      Object.entries(params).forEach(([k, v]) => {
        str = str.replaceAll(`{${k}}`, String(v));
      });
    }
    return str;
  }

  pick(value, enFallback) {
    if (enFallback !== undefined) {
      return this._lang === 'en' ? (enFallback ?? value) : value;
    }
    if (
      value &&
      typeof value === 'object' &&
      !Array.isArray(value) &&
      ('vi' in value || 'en' in value)
    ) {
      return value[this._lang] ?? value.vi ?? value.en ?? '';
    }
    return value;
  }
}

export const i18n = new I18nManager();
export const getLang = () => i18n.getLang();
export const setLang = lang => i18n.setLang(lang);
export const t = (key, params) => i18n.t(key, params);
export const pick = (value, enFallback) => i18n.pick(value, enFallback);
export const L = (vi, en) => i18n.pick(vi, en);
