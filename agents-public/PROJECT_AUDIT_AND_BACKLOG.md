# 📋 Project Audit & Product Backlog — Tèo Đi Học Trễ (TrollKit v2)

> **Tài liệu nội bộ:** Unified Technical Audit, Resolved Bug Registry & Product Backlog  
> **Phiên bản hiện tại:** `P2.5.0` (Tag `v2.5.0-rc1` • Branch `develop` @ `7c061eb`)  
> **Quy mô hiện tại:** 71 màn chơi hoạt động (`level0`–`level70`) + 2 màn lưu trữ (`levelBonus`, `levelShowcase`) • 11 bối cảnh • 21 nhân vật • Web + Desktop (Electron 35)  
> **Mô hình vận hành:** Solo Dev (`Wayne`) + AI Co-pilots (`Google Gemini`, `Anthropic Claude`)

---

## 1. Executive Summary & Contributors (Hiện trạng & Phân công)

Dựa trên kết quả rà soát mã nguồn và lịch sử `git log` (59 commits trên `develop`), **Tèo Đi Học Trễ (TrollKit v2)** đã định hình kiến trúc tách lớp rõ ràng:

- **Engine Layer (`engine/`, ~216 KB / 4,032 LOC):** Zero-dependency Vanilla JS (ES Modules), tách biệt `GameEngine`, `Scene`, `Actor`, `Inventory`, `Timeline`, `TamperGuard`, `SoundSynth`, `Storage`, `EventBus`, `i18n`.
- **Content Layer (`v2/`, ~9.7 MB):** Chứa 71 màn chơi (`level0`–`level70`), 11 scene SVG/Canvas, 21 actor/NPC, song ngữ `vi`/`en` (trừ character-lock `mr_john` và `cn_vlogger`).
- **Desktop & CI/CD (`electron/` + `.github/workflows/build-desktop.yml`):** Đã đóng gói được bản offline cho Windows (`.exe` NSIS/Portable) và Linux (`.AppImage`) kèm cơ chế ghi `save.json` an toàn (`atomic write` qua file `.tmp`).
- **Bug Audit Cycle 1:** Đã đóng **26 / 26** lỗi (`[BUG-01]`–`[BUG-26]`, migrate đầy đủ ở **Mục 4** bên dưới).

### 👥 Contributors & Authorship Matrix

| Thành viên / Agent | Vai trò chính | Đóng góp đã ghi nhận |
| :--- | :--- | :--- |
| **Wayne (`CaoVinhQuang` / `QuangCao2004`)** | Game Designer, Lead Dev, Maintainer | Kiến trúc tổng thể, thiết kế màn chơi & lore, tích hợp & review code, Electron wrapper + CI (`b329f56`), docs & release. |
| **Google Gemini** | Co-writer, Level/SFX/SVG Gen, Auditor | Đồng biên kịch/thiết kế màn, Web Audio SFX & SVG gốc; fix **4/26** bug Audit Cycle 1 (`[BUG-08]`, `[BUG-09]`, `[BUG-18]`, `[BUG-26]`); **tác giả tài liệu Audit & Backlog này** *(Gemini 4 Hydrogen)*. |
| **Anthropic Claude** | Bug-fix Executor | Thực thi bản vá **22/26** bug Audit Cycle 1 (`[BUG-01]`–`[BUG-07]`, `[BUG-10]`–`[BUG-17]`, `[BUG-19]`–`[BUG-25]`) tại commit `801b8a3`. |
| **Imagen & DALL-E** | Visual Asset Gen | Tạo bộ asset cho Màn 65 (*Nhịp Đập 715*, commit `7a09ff6` / `2e31187`). |

---

## 2. Technical & Codebase Audit (Đánh giá Kỹ thuật)

> **Audited by:** `Google Gemini` (đối chiếu trực tiếp mã nguồn & `git log` tại `7c061eb`).

| ID | Mức độ | Hạng mục | Hiện trạng & Rủi ro | Đề xuất xử lý | Reported By |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AUD-01** | 🔴 High | **Monolithic `GameEngine.js`** | [`engine/core/GameEngine.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/GameEngine.js) từng dài **2,186 LOC** (~54% tổng số dòng của toàn bộ `engine/core/`). Đang tách dở (`1,245 LOC` còn lại sau khi tách `ShellTemplate.js`, `ModalRenderer.js`, `MenuController.js`, `HintManager.js`, `SaveTransfer.js`). | Tiếp tục tách phần Tamper UI / Result / Level Loader nếu cần để giữ `< 600 LOC`. | `Google Gemini` |
| **AUD-04** | 🟡 Medium | **Level Script phình to** | Một số màn mới như `level66.js` (2,064 LOC + 967 CSS), `level68.js` (1,773 LOC), `level67.js` (1,376 LOC) dồn toàn bộ minigame, dialogue và state machine vào 1 file duy nhất, khó đọc và khó debug. | Tách logic minigame/cutscene dài sang sub-module trong cùng thư mục `v2/levels/level<N>/` khi vượt > 600 LOC. | `Google Gemini` |
| **AUD-05** | 🟢 Low | **Legacy Levels chưa chốt** | `levelBonus` và `levelShowcase` vẫn nằm trong `v2/levels/` nhưng bị comment out.<br>*(Đã dọn reference chết `CSS_PRELOAD_NOTE.md` trong [`AGENT.md`](file:///home/quang/Documents/TeoDiHocTre_Develop/AGENT.md#L23) và ẩn `window.TrollKitDemo` khi `debug === false` trong [`v2/main.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/v2/main.js#L429)).* | Chốt số phận 2 legacy levels (Secret Achievement hay xóa). | `Google Gemini` |

---

## 3. Prioritized Product & Engineering Backlog

Quy ước trạng thái: `Ready` (đã có spec/concept) • `Planned` (đã chốt hướng) • `Icebox` (cân nhắc sau).

### Epic 1 — Core Player Features (P1: Nâng tầm trải nghiệm chơi)

| ID | Feature / Task | Priority | Status | Mô tả & Acceptance Criteria (Tiêu chí hoàn thành) | Spec Author |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FEAT-01** | **Hệ thống Thành Tựu (Achievements)** | **P1** | `Ready` | Hiện thực hóa concept từ [`Achievement Concept.txt`](file:///home/quang/Documents/TeoDiHocTre_Develop/agents-private/Achievement%20Concept.txt) (`mukbang_director`, `empty_repo_push`, `sunday_trespasser`, `ninja_lead_grazer`, `visual_novel_simper`, `hair_transplant_surgeon`...).<br>- Lưu danh sách đã mở khóa vào `Storage` (`localStorage` / `save.json`).<br>- Hiển thị toast popup góc màn hình khi đạt thành tựu.<br>- Thêm nút **🏆 Thành Tựu** ở Menu chính (hỗ trợ `Hidden: true` cho thành tựu ẩn).<br>*(Lưu ý: sửa lỗi typo `D: visual_novel_simper` → `ID:` trong file concept).* | `Wayne` |
| **FEAT-02** | **Màn hình End Credits (After-Credit)** | **P1** | `Ready` | Hiện thực hóa kịch bản từ [`AfterCredit.md`](file:///home/quang/Documents/TeoDiHocTre_Develop/agents-private/AfterCredit.md) (4 Hồi: Production, Diễn viên, Khách mời AI, Hậu trường).<br>- Tự động chạy sau khi phá đảo Màn 70 lần đầu và cho phép xem lại từ nút **🎬 Credit** ở Menu.<br>- Có nút Skip / tốc độ cuộn mượt, hỗ trợ song ngữ `vi`/`en`. | `Wayne` & `Google Gemini` |

### Epic 2 — UX Polish & Performance (P2: Mượt mà & Chuyên nghiệp)

| ID | Feature / Task | Priority | Status | Mô tả & Acceptance Criteria | Spec Author |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FEAT-05** | **Audio Mixer (SFX / BGM Riêng biệt)** | **P2** | `Planned` | Tách nút Mute/Unmute đơn giản thành thanh trượt âm lượng riêng cho **SFX** và **BGM** trong `SoundSynth.js` + Settings Modal, lưu cấu hình qua `Storage.js`. | `Google Gemini` |
| **FEAT-07** | **Level Search / Jump Filter** | **P3** | `Icebox` | Hiện đã có 71 màn (pagination). Thêm bộ lọc nhanh theo **Phần (Part 1–4)** hoặc trạng thái (**Chưa qua / Đã qua**) giúp người chơi tìm lại màn yêu thích nhanh hơn. | `Google Gemini` |

### Epic 3 — Engineering Excellence & DevOps (P2–P3: Bảo trì đường dài)

| ID | Task | Priority | Status | Mô tả & Acceptance Criteria | Spec Author |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TECH-02** | **Refactor `GameEngine.js`** | **P2** | `In Progress` | Tách [`GameEngine.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/GameEngine.js) (`2,186` → `1,245 LOC`): đã tách [`ShellTemplate.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/ShellTemplate.js), [`ModalRenderer.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/ModalRenderer.js), [`MenuController.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/MenuController.js), [`HintManager.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/HintManager.js). Còn phần Tamper UI / Result / Level Loader nếu muốn tách thêm. | `Google Gemini` |
| **TECH-03** | **Dọn dẹp Repo & Legacy Levels** | **P3** | `In Progress` | - ~~Xóa/cập nhật reference `CSS_PRELOAD_NOTE.md` bị thiếu trong `AGENT.md`~~ *(Done bởi `Google Gemini`)*.<br>- Chốt số phận `levelBonus` và `levelShowcase` (chuyển thành màn Secret mở khóa qua Achievement hoặc xóa khỏi `v2/levels/`). | `Google Gemini` |
| **TECH-04** | **Desktop Polish (Icon & Auto-Update)** | **P3** | `Icebox` | Bổ sung bộ icon `.ico` / `.png` chuẩn cho Electron build (Windows/Linux) và cân nhắc `electron-updater` hoặc thông báo phiên bản mới khi chơi bản offline. | `Google Gemini` |

---

## 4. Resolved Audit, Tech Debt & Bug Archive

### 4.1. Resolved Technical Audit & Backlog Items (`refactor/tech-debt-and-ui-ux`)

| ID | Mức độ gốc | Hạng mục | Tóm tắt xử lý | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AUD-02 / TECH-01** | 🔴 High / `P2` | **Automated Smoke Test & CI Gate** | Bổ sung [`scripts/check.mjs`](file:///home/quang/Documents/TeoDiHocTre_Develop/scripts/check.mjs) (`npm run check`) kiểm tra cú pháp toàn bộ `.js`/`.mjs`, khớp version `package.json` ↔ `v2/main.js`, kiểm tra trùng `id` trong `ALL_LEVELS`, kiểm tra `new URL(..., import.meta.url)` tồn tại trên đĩa; tích hợp job `check` vào [`.github/workflows/build-desktop.yml`](file:///home/quang/Documents/TeoDiHocTre_Develop/.github/workflows/build-desktop.yml) cho `develop` và `main`. | `Google Gemini` | `DONE` |
| **AUD-03** | 🟡 Medium | **Asset nặng ở Level 65** | Tối ưu [`author_fox_script.webp`](file:///home/quang/Documents/TeoDiHocTre_Develop/v2/levels/level65/author_fox_script.webp) (`3.2 MB` → `139.7 KB`, `900×1200`, giữ `RGBA` nền trong suốt) và chuyển `bg_school_front.png` (`2.5 MB`) sang [`bg_school_front.webp`](file:///home/quang/Documents/TeoDiHocTre_Develop/v2/levels/level65/bg_school_front.webp) (`274.6 KB`, `1672×941`), giảm tổng dung lượng `v2/` xuống **4.5 MB**. | `Google Gemini` | `DONE` |
| **FEAT-03** | `P1` | **Export / Import File Save** | Thêm [`SaveTransfer.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/SaveTransfer.js) + UI Xuất/Nhập `save.json` trong mục **⚙️ Cài đặt** ([`MenuController.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/MenuController.js), [`ShellTemplate.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/ShellTemplate.js)), tương thích trực tiếp schema `save.json` của Electron Desktop và có validate JSON/level IDs/volume/ngôn ngữ. | `Google Gemini` | `DONE` |
| **FEAT-04** | `P2` | **Preload CSS màn kế tiếp** | Bổ sung `_prefetchNextLevelStyles()` trong [`GameEngine.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/GameEngine.js) inject `<link rel="prefetch" as="style">` ở chế độ nền sau `350ms` cho `level<N+1>.css` (tránh FOUC và không kích hoạt `TamperGuard`). | `Google Gemini` | `DONE` |
| **AUD-06 / FEAT-06** | 🟢 Low / `P2` | **Desktop-Only Guard (Mobile/Portrait)** | Xác nhận thiết kế **By Design (chỉ hỗ trợ PC / chuột + bàn phím + màn hình ngang)**; thêm overlay cảnh báo 1 lần `.tk-desktop-blocker` trong [`ShellTemplate.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/ShellTemplate.js) & `_syncDesktopBlocker()` ở [`GameEngine.js`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/core/GameEngine.js) khi màn hình dọc, `< 820×460`, hoặc thiết bị cảm ứng màn nhỏ, kèm nút **"Đã đọc và vẫn cố chấp 🤡"** để cho qua một lần trong phiên. | `Google Gemini` | `BY DESIGN` |
| **BUG-27** | 🟠 Medium / `P1` | **BSOD & Màn 70 che mất thanh điều hướng (`.tk-nav-group`)** | Nâng thứ tự lớp trong [`engine.css`](file:///home/quang/Documents/TeoDiHocTre_Develop/engine/styles/engine.css): `.tk-nav-group` (`32` → `52`), `.tk-hint-pointers` (`46` → `53`), `.tk-main-menu` (`42` → `55`), `.tk-modal` (`50` → `60`) để nút thu phóng, Menu, Chọn màn và Chơi lại luôn nổi và bấm được trên mọi BSOD (`44`/`48`) và màn tối Màn 70 (`49`), mà vẫn giữ nguyên `.tk-hint-root` (`47`) ẩn trong bóng tối Màn 70. | `Google Gemini` | `DONE` |

### 4.2. Bug Audit Cycle 1 — Severe & Medium Issues (6 / 6 Closed)

> **Migrated from:** [`bug_audit_fix_specification(1).md`](file:///home/quang/Documents/TeoDiHocTre_Develop/agents-private/bug_audit_fix_specification%281%29.md)  
> **Trạng thái:** **ALL RESOLVED (26 / 26)** • **`Anthropic Claude`:** 22 issues (commit `801b8a3`) • **`Google Gemini`:** 4 issues (commit `243ac73`)

| ID | Severity | Scope | Tóm tắt bản vá | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **[BUG-09]** | 🔴 High | `v2/levels/level50/` | Tách bạch tiền cày miễn phí (`Xu` / `Coins`) khỏi tiền Gamepass (`T$` / `Trollbux`); chuẩn hóa đồng hồ Rebirth sang `06:00 (SỚM!)` / `06:00 (EARLY!)` màu xanh kèm dòng ngày chuẩn (`Thứ 6, 17/04/20XX`). | `Google Gemini` | `DONE` |
| **[BUG-05]** | 🟠 Medium | `v2/levels/level34/` | Sửa `transform-origin` trên đồng hồ góc trên-phải để khi lật ngược thế giới `180°` đồng hồ xoay tại chỗ đúng vị trí. | `Claude` | `DONE` |
| **[BUG-13]** | 🟠 Medium | `v2/levels/level55/` | Tách bóng thoại Thầy Hiệu Trưởng & Tèo bị đè ở cổng và ẩn sprite Tèo khi bước qua cổng. | `Claude` | `DONE` |
| **[BUG-14]** | 🟠 Medium | `v2/levels/level56/` | Đổi sprite Bác Bảo Vệ sang dáng đứng toàn thân khi lệnh `rm -rf /school` xóa mất chốt bảo vệ. | `Claude` | `DONE` |
| **[BUG-15]** | 🟠 Medium | `v2/levels/level56/` | Ẩn sprite Tèo khi qua cổng ở cả 3 nhánh thắng (macOS, Linux, Windows) và tách bóng thoại đè nhau ở Linux/Windows. | `Claude` | `DONE` |
| **[BUG-16]** | 🟠 Medium | `v2/levels/level56/` | Đổi mũi tên gợi ý cuối ở nhánh Mobile (`Chỉ chỗ`) từ nút bẫy thua sang nút `🏠 Menu` góc trên-trái. | `Claude` | `DONE` |

### 4.3. Bug Audit Cycle 1 — Minor Issues (20 / 20 Closed)

| ID | Scope | Tóm tắt bản vá | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- |
| **[BUG-01]** | `v2/levels/level07/` | Ẩn/despawn sprite Tèo ngay khi bước vào cổng trường. | `Claude` | `DONE` |
| **[BUG-02]** | `v2/levels/level13/` | Thay từ lóng `"Á đù"` trong thoại Thầy Hiệu Trưởng bằng câu cảm thán đúng chất nghiêm khắc (đồng bộ `vi`/`en`). | `Claude` | `DONE` |
| **[BUG-03]** | `v2/levels/level16/` | Chuyển toàn bộ chữ tiếng Việt trên màn hình BSOD sang không dấu cho đúng chất crash Windows cổ. | `Claude` | `DONE` |
| **[BUG-04]** | `v2/levels/level28/` | Dịch vị trí bóng thoại Tèo để không đè lên nhãn `"Vào: 07:00"` và Bảng Nội Quy. | `Claude` | `DONE` |
| **[BUG-06]** | `v2/levels/level39/` | Chỉnh `z-index` để Thầy KHTN hiển thị phía trước dây đậu đột biến đang bò ngang. | `Claude` | `DONE` |
| **[BUG-07]** | `v2/levels/level43/` | Thay từ lóng `"MẶT HỀ"` trong thoại Thầy Hiệu Trưởng bằng cách diễn đạt đúng vai (đồng bộ `vi`/`en`). | `Claude` | `DONE` |
| **[BUG-08]** | `v2/levels/level49/` | Trau chuốt thoại Cáo Tác Giả (`vi`/`en`), bỏ từ lóng mạng `"max ping"` để tập trung vào joke hết quota AI (`Lỗi 402`). | `Google Gemini` | `DONE` |
| **[BUG-10]** | `v2/levels/level52/` | Chuẩn hóa đồng hồ sang `06:55 (SỚM!)` / `06:59 (SỚM!)` (`vi`/`en`) và tách bóng thoại Thầy & Tèo tại cổng. | `Claude` | `DONE` |
| **[BUG-11]** | `v2/levels/level53/` | Ẩn/despawn sprite Tèo khi bước qua cổng bị chập điện mở khóa. | `Claude` | `DONE` |
| **[BUG-12]** | `v2/levels/level55/` + Global | Chuẩn hóa `06:45 (SỚM!)`, `06:59 (SỚM!)`, `07:03 (TRỄ!)` ở Màn 55 và quét chuẩn hóa badge `07:xx` + màu đỏ trên các màn 50, 54, 57, 58, 59, 67. | `Claude` | `DONE` |
| **[BUG-17]** | `v2/levels/level56/` | Tăng độ tương phản cho badge đồng hồ `23:59 (ĐÊM!)` / `23:59 (NIGHT!)` trên nền trời đêm nhánh Windows. | `Claude` | `DONE` |
| **[BUG-18]** | `v2/levels/level57/` | Thay chuỗi tiếng Việt `"Giấy A4"` bị lọt vào thoại A Kiệt bằng tiếng Trung chuẩn (`A4纸`) ở cả `vi` và `en`. | `Google Gemini` | `DONE` |
| **[BUG-19]** | `v2/levels/level57/` | Chuẩn hóa đồng hồ trạng thái thắng sang `07:16 (TRỄ!)` / `07:16 (LATE!)` màu đỏ. | `Claude` | `DONE` |
| **[BUG-20]** | `v2/levels/level62/` | Gỡ tooltip `title` mặc định của trình duyệt trên Cổng Sau và dịch bóng thoại Tèo để không che thông báo trên tường. | `Claude` | `DONE` |
| **[BUG-21]** | `v2/levels/level63/` | Chuẩn hóa đồng hồ ở cả 2 scene (`07:30 (TRỄ!)` ở cổng; `00:30 (TRỄ!)` tím ở Backend Void) và làm sạch dòng ngày (`vi`/`en`). | `Claude` | `DONE` |
| **[BUG-22]** | `v2/levels/level64/` | Chuẩn hóa đồng hồ sang `07:15 (TRỄ!)` / `07:15 (LATE!)` và bỏ `" • Kinh Tế"` khỏi dòng ngày. | `Claude` | `DONE` |
| **[BUG-23]** | `v2/levels/level65/` | Bỏ `" • Visual Novel"` khỏi dòng ngày trên đồng hồ nhưng vẫn giữ giao diện parody Visual Novel. | `Claude` | `DONE` |
| **[BUG-24]** | `v2/levels/level67/` | Chuẩn hóa đồng hồ cả 2 scene sang `07:05 (TRỄ!)` và `07:06 (TRỄ!)` (`vi`/`en`) với badge đỏ. | `Claude` | `DONE` |
| **[BUG-25]** | `v2/levels/level67/` | Tách vị trí bóng thoại Thầy Hiệu Trưởng và Bác Bảo Vệ tại cổng để không đè nhau. | `Claude` | `DONE` |
| **[BUG-26]** | `v2/levels/level00/` | Cập nhật mốc `< 07:00` (`06:55`) sang style xanh chuẩn `06:55 (SỚM!)` / `06:55 (EARLY!)`. | `Google Gemini` | `DONE` |

---

## 5. Suggested Sprint Plan (Lộ trình gợi ý cho Solo Dev)

| Sprint | Trọng tâm | Items | Mục tiêu đầu ra |
| :--- | :--- | :--- | :--- |
| **Sprint 1 — Hygiene & Speed** | Dọn nợ kỹ thuật + CI | `TECH-01`, `AUD-03` (nén ảnh Màn 65), `TECH-03` | Repo nhẹ hơn ~50%, có `npm run check` chặn lỗi cú pháp trước khi release. |
| **Sprint 2 — Engine Prep & Save Sync** | Tách module + Save portability | `TECH-02`, `FEAT-03` | `GameEngine.js` gọn gàng; người chơi chuyển save qua lại giữa Web ↔ Desktop mượt mà. |
| **Sprint 3 — Major Content Update (`P2.6.0`)** | Thành tựu + End Credits | `FEAT-01`, `FEAT-02`, `FEAT-05` | Bản cập nhật lớn tiếp theo: có hệ thống Trophy/Achievement săn secret + End Credits tri ân sau Màn 70. |
