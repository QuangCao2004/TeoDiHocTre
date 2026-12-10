# 📋 Project Audit & Product Backlog — Tèo Đi Học Trễ (TrollKit v2)

> **Tài liệu nội bộ:** Unified Technical Audit, Product Backlog & Resolved Archive  
> **Phiên bản hiện tại:** `P2.5.0` (`v2.5.0-rc1` • Branch `refactor/tech-debt-and-ui-ux`)  
> **Quy mô hiện tại:** 71 màn chơi (`level0`–`level70`) + 2 màn lưu trữ (`levelBonus`, `levelShowcase`) • 11 bối cảnh • 21 nhân vật • Web + Desktop (Electron 35)  
> **Mô hình vận hành:** Solo Dev (`Wayne`) + AI Co-pilots (`Google Gemini`, `Anthropic Claude`)

---

## 1. Executive Summary & Contributors

### 1.1. Kiến trúc & Hiện trạng Mã nguồn
* **Engine Layer (`engine/`, Zero-dependency Vanilla JS ES Modules):** Đã tách các module lõi (`GameEngine`, `ShellTemplate`, `ModalRenderer`, `MenuController`, `HintManager`, `SaveTransfer`, `Scene`, `Actor`, `Inventory`, `Timeline`, `TamperGuard`, `SoundSynth`, `Storage`, `EventBus`, `i18n`). `GameEngine.js` đã giảm từ **2,186 LOC** xuống **1,245 LOC**.
* **Content Layer (`v2/`, ~4.5 MB):** Giảm > 50% dung lượng (từ ~9.7 MB) sau khi tối ưu asset Màn 65. Gồm 71 màn chơi hoạt động, 11 scene SVG/Canvas, 21 nhân vật song ngữ `vi`/`en` (trừ character-lock `mr_john` và `cn_vlogger`).
* **Desktop & CI/CD (`electron/` + GitHub Actions):** Đóng gói offline cho Windows (`.exe` NSIS/Portable) và Linux (`.AppImage`), lưu `save.json` an toàn (`atomic write` qua `.tmp`), tích hợp cổng kiểm tra tự động `npm run check` trước khi build.
* **Tổng kết tiến độ:** Đã đóng **27 / 27** lỗi (Cycle 1 + Cycle 2) và hoàn thành **6 / 8** hạng mục Tech Debt & UX cốt lõi.

### 1.2. Contributors & Authorship Matrix

| Thành viên / Agent | Vai trò chính | Đóng góp đã ghi nhận |
| :--- | :--- | :--- |
| **Wayne (`CaoVinhQuang`)** | Game Designer, Lead Dev, Maintainer | Kiến trúc tổng thể, thiết kế màn chơi & lore, Electron wrapper + CI (`b329f56`), spec Achievement/After-Credit, review & release. |
| **Google Gemini** | Co-writer, Refactor & Audit Executor | Đồng biên kịch, Web Audio SFX & SVG; fix **4/26** bug Cycle 1 + **`BUG-27`**; thực thi toàn bộ đợt refactor `tech-debt-and-ui-ux` (`AUD-02`, `AUD-03`, `AUD-06`, `FEAT-03`, `FEAT-04`, tách 5 module từ `GameEngine.js`). |
| **Anthropic Claude** | Bug-fix Executor | Thực thi bản vá **22/26** bug Audit Cycle 1 (`BUG-01`–`BUG-07`, `BUG-10`–`BUG-17`, `BUG-19`–`BUG-25`) tại commit `801b8a3`. |
| **Imagen & DALL-E** | Visual Asset Gen | Tạo bộ asset cho Màn 65 (*Nhịp Đập 715*, commit `7a09ff6` / `2e31187`). |

---

## 2. Active Technical Audit (Nợ kỹ thuật còn tồn đọng)

> **Quy ước mức độ:** `P0` (Critical) • `P1` (High) • `P2` (Medium) • `P3` (Low)  
> **Quy ước trạng thái:** `IN PROGRESS` • `READY` • `PLANNED` • `ICEBOX`

| ID | Priority | Hạng mục | Hiện trạng & Rủi ro | Đề xuất xử lý | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **AUD-01** | `P1` | **Hoàn tất tách `GameEngine.js`** | Đã giảm từ `2,186` → `1,245 LOC` (đã tách `ShellTemplate`, `ModalRenderer`, `MenuController`, `HintManager`, `SaveTransfer`). Phần còn lại gộp Tamper UI, Result Modal và Level Loader. | Tách thêm `ResultRenderer.js` / `TamperUI.js` để đưa `GameEngine.js` về `< 600 LOC` trước khi làm tính năng mới. | `Google Gemini` | `IN PROGRESS` |
| **AUD-04** | `P2` | **Level Script kích thước lớn** | Các màn mới như `level66.js` (`2,064 LOC` + `967 CSS`), `level68.js` (`1,773 LOC`), `level67.js` (`1,376 LOC`) dồn toàn bộ minigame, dialogue và state machine vào 1 file duy nhất. | Áp dụng quy tắc `< 600 LOC/file` cho các màn từ Level 71+ (tách minigame/cutscene sang sub-module cùng thư mục). | `Wayne` | `PLANNED` |
| **AUD-05** | `P3` | **Chốt hướng Legacy Levels** | `levelBonus` và `levelShowcase` vẫn nằm trong `v2/levels/` nhưng đang comment out *(đã dọn reference chết trong `AGENT.md` và ẩn `window.TrollKitDemo`)*. | Chuyển thành màn Secret mở khóa qua hệ thống Achievement (`FEAT-01`) hoặc xóa hẳn khỏi repo. | `Wayne` | `PLANNED` |

---

## 3. Active Product & Engineering Backlog

### 3.1. Player Features (Tính năng người chơi)

| ID | Priority | Hạng mục | Mô tả & Acceptance Criteria | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **FEAT-01** | `P1` | **Hệ thống Thành Tựu (Achievements)** | Hiện thực hóa concept từ `agents-private/Achievement Concept.txt` (`mukbang_director`, `empty_repo_push`, `sunday_trespasser`, `ninja_lead_grazer`, `visual_novel_simper`, `hair_transplant_surgeon`...).<br>• Lưu danh sách mở khóa vào `Storage` (`localStorage` / `save.json` qua `SaveTransfer.js`).<br>• Hiển thị toast popup góc màn hình khi đạt thành tựu.<br>• Thêm nút **🏆 Thành Tựu** ở Menu chính (hỗ trợ `Hidden: true`).<br>• Sửa typo `D: visual_novel_simper` → `ID:` trong file concept. | `Wayne` | `READY` |
| **FEAT-02** | `P1` | **Màn hình End Credits (After-Credit)** | Hiện thực hóa kịch bản 4 Hồi từ `agents-private/AfterCredit.md`.<br>• Tự động chạy sau khi phá đảo Màn 70 lần đầu và cho xem lại qua nút **🎬 Credit** ở Menu.<br>• Hỗ trợ nút Skip, tốc độ cuộn mượt và song ngữ `vi`/`en`. | `Wayne` | `READY` |
| **FEAT-05** | `P2` | **Audio Mixer (SFX / BGM Riêng biệt)** | Tách nút Mute/Unmute thành 2 thanh trượt âm lượng độc lập cho **SFX** và **BGM** trong `SoundSynth.js` + Settings Modal, lưu cấu hình vào `Storage.js`. | `Google Gemini` | `PLANNED` |
| **FEAT-07** | `P3` | **Level Search / Jump Filter** | Thêm bộ lọc nhanh ở Menu chọn màn theo **Phần (Part 1–4)** hoặc trạng thái (**Chưa qua / Đã qua**) cho danh sách 71+ màn. | `Google Gemini` | `ICEBOX` |

### 3.2. Engineering & DevOps

| ID | Priority | Hạng mục | Mô tả & Acceptance Criteria | Owner | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TECH-04** | `P3` | **Desktop Polish (Icon & Auto-Update)** | Bổ sung bộ icon `.ico` / `.png` chuẩn cho Electron build (Windows/Linux) và cơ chế thông báo phiên bản mới khi chơi bản offline. | `Wayne` | `ICEBOX` |

---

## 4. Updated Sprint Roadmap (Lộ trình tiếp theo)

| Sprint | Trọng tâm | Items | Mục tiêu đầu ra |
| :--- | :--- | :--- | :--- |
| **Sprint 1 — Core Gameplay Update (`P2.6.0`)** | Thành tựu + End Credits | `FEAT-01`, `FEAT-02`, `AUD-05` | Hoàn thiện trải nghiệm phá đảo Màn 70 với After-Credit + hệ thống săn Trophy/Secret Level. |
| **Sprint 2 — Engine Hygiene & Audio** | Tách nốt Engine + Mixer | `AUD-01`, `FEAT-05` | `GameEngine.js` dưới 600 LOC; người chơi tùy chỉnh âm lượng BGM/SFX riêng biệt. |
| **Sprint 3 — Content Expansion (`P2.7.0`)** | Mở rộng Level 71–80 | `AUD-04`, `FEAT-07` | Ra mắt cụm màn chơi mới tuân thủ cấu trúc module gọn nhẹ `< 600 LOC`. |

---

## 5. Resolved Archive (Đã hoàn thành)

### 5.1. Technical Audit, Features & UI/UX Fixes (Cycle 2)

| ID | Priority | Hạng mục | Tóm tắt xử lý | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **TECH-01** | `P1` | **Automated Smoke Test & CI Gate** *(gộp `AUD-02`)* | Tạo `scripts/check.mjs` (`npm run check`) kiểm tra cú pháp toàn bộ `.js`/`.mjs`, khớp version `package.json` ↔ `v2/main.js`, check trùng `id` trong `ALL_LEVELS`, check tồn tại asset URL; tích hợp vào `.github/workflows/build-desktop.yml`. | `Google Gemini` | `DONE` |
| **AUD-03** | `P2` | **Tối ưu Asset nặng Màn 65** | Nén `author_fox_script.webp` (`3.2 MB` → `139.7 KB`, giữ RGBA trong suốt) và chuyển `bg_school_front.png` (`2.5 MB`) sang `.webp` (`274.6 KB`), giảm tổng dung lượng `v2/` xuống **4.5 MB**. | `Google Gemini` | `DONE` |
| **FEAT-03** | `P1` | **Export / Import File Save** | Thêm `SaveTransfer.js` + UI Xuất/Nhập `save.json` trong mục **⚙️ Cài đặt**, tương thích trực tiếp schema Electron Desktop và có validate dữ liệu đầu vào. | `Google Gemini` | `DONE` |
| **FEAT-04** | `P2` | **Preload CSS màn kế tiếp** | Bổ sung `_prefetchNextLevelStyles()` trong `GameEngine.js` inject `<link rel="prefetch" as="style">` sau `350ms` cho `level<N+1>.css` (triệt tiêu FOUC, không kích hoạt `TamperGuard`). | `Google Gemini` | `DONE` |
| **FEAT-06** | `P2` | **Desktop-Only Guard** *(gộp `AUD-06`)* | Chốt thiết kế PC-only; thêm overlay cảnh báo `.tk-desktop-blocker` trong `ShellTemplate.js` & `GameEngine.js` khi màn hình dọc / `< 820×460` / thiết bị cảm ứng nhỏ, kèm nút **"Đã đọc và vẫn cố chấp 🤡"**. | `Google Gemini` | `BY DESIGN` |
| **BUG-27** | `P1` | **BSOD & Màn 70 che thanh điều hướng** | Nâng `z-index` trong `engine.css` cho `.tk-nav-group` (`52`), `.tk-hint-pointers` (`53`), `.tk-main-menu` (`55`), `.tk-modal` (`60`) để luôn thao tác được trên mọi màn BSOD và bóng tối Màn 70. | `Google Gemini` | `DONE` |

### 5.2. Bug Audit Cycle 1 — Severe & Medium Issues (6 / 6 Closed)

| ID | Priority | Scope | Tóm tắt bản vá | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-09** | `P1` | `v2/levels/level50/` | Tách bạch tiền cày miễn phí (`Xu` / `Coins`) khỏi tiền Gamepass (`T$` / `Trollbux`); chuẩn hóa đồng hồ Rebirth sang `06:00 (SỚM!)` / `06:00 (EARLY!)` màu xanh kèm dòng ngày chuẩn. | `Google Gemini` | `DONE` |
| **BUG-05** | `P2` | `v2/levels/level34/` | Sửa `transform-origin` trên đồng hồ góc trên-phải để khi lật ngược thế giới `180°` đồng hồ xoay tại chỗ đúng vị trí. | `Anthropic Claude` | `DONE` |
| **BUG-13** | `P2` | `v2/levels/level55/` | Tách bóng thoại Thầy Hiệu Trưởng & Tèo bị đè ở cổng và ẩn sprite Tèo khi bước qua cổng. | `Anthropic Claude` | `DONE` |
| **BUG-14** | `P2` | `v2/levels/level56/` | Đổi sprite Bác Bảo Vệ sang dáng đứng toàn thân khi lệnh `rm -rf /school` xóa mất chốt bảo vệ. | `Anthropic Claude` | `DONE` |
| **BUG-15** | `P2` | `v2/levels/level56/` | Ẩn sprite Tèo khi qua cổng ở cả 3 nhánh thắng (macOS, Linux, Windows) và tách bóng thoại đè nhau ở Linux/Windows. | `Anthropic Claude` | `DONE` |
| **BUG-16** | `P2` | `v2/levels/level56/` | Đổi mũi tên gợi ý cuối ở nhánh Mobile (`Chỉ chỗ`) từ nút bẫy thua sang nút `🏠 Menu` góc trên-trái. | `Anthropic Claude` | `DONE` |

### 5.3. Bug Audit Cycle 1 — Minor Issues (20 / 20 Closed)

| ID | Priority | Scope | Tóm tắt bản vá | Executed By | Status |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **BUG-01** | `P3` | `v2/levels/level07/` | Ẩn/despawn sprite Tèo ngay khi bước vào cổng trường. | `Anthropic Claude` | `DONE` |
| **BUG-02** | `P3` | `v2/levels/level13/` | Thay từ lóng `"Á đù"` trong thoại Thầy Hiệu Trưởng bằng câu cảm thán đúng chất nghiêm khắc (đồng bộ `vi`/`en`). | `Anthropic Claude` | `DONE` |
| **BUG-03** | `P3` | `v2/levels/level16/` | Chuyển toàn bộ chữ tiếng Việt trên màn hình BSOD sang không dấu cho đúng chất crash Windows cổ. | `Anthropic Claude` | `DONE` |
| **BUG-04** | `P3` | `v2/levels/level28/` | Dịch vị trí bóng thoại Tèo để không đè lên nhãn `"Vào: 07:00"` và Bảng Nội Quy. | `Anthropic Claude` | `DONE` |
| **BUG-06** | `P3` | `v2/levels/level39/` | Chỉnh `z-index` để Thầy KHTN hiển thị phía trước dây đậu đột biến đang bò ngang. | `Anthropic Claude` | `DONE` |
| **BUG-07** | `P3` | `v2/levels/level43/` | Thay từ lóng `"MẶT HỀ"` trong thoại Thầy Hiệu Trưởng bằng cách diễn đạt đúng vai (đồng bộ `vi`/`en`). | `Anthropic Claude` | `DONE` |
| **BUG-08** | `P3` | `v2/levels/level49/` | Trau chuốt thoại Cáo Tác Giả (`vi`/`en`), bỏ từ lóng mạng `"max ping"` để tập trung vào joke hết quota AI (`Lỗi 402`). | `Google Gemini` | `DONE` |
| **BUG-10** | `P3` | `v2/levels/level52/` | Chuẩn hóa đồng hồ sang `06:55 (SỚM!)` / `06:59 (SỚM!)` (`vi`/`en`) và tách bóng thoại Thầy & Tèo tại cổng. | `Anthropic Claude` | `DONE` |
| **BUG-11** | `P3` | `v2/levels/level53/` | Ẩn/despawn sprite Tèo khi bước qua cổng bị chập điện mở khóa. | `Anthropic Claude` | `DONE` |
| **BUG-12** | `P3` | `v2/levels/level55/` + Global | Chuẩn hóa `06:45 (SỚM!)`, `06:59 (SỚM!)`, `07:03 (TRỄ!)` ở Màn 55 và quét chuẩn hóa badge `07:xx` + màu đỏ trên các màn 50, 54, 57, 58, 59, 67. | `Anthropic Claude` | `DONE` |
| **BUG-17** | `P3` | `v2/levels/level56/` | Tăng độ tương phản cho badge đồng hồ `23:59 (ĐÊM!)` / `23:59 (NIGHT!)` trên nền trời đêm nhánh Windows. | `Anthropic Claude` | `DONE` |
| **BUG-18** | `P3` | `v2/levels/level57/` | Thay chuỗi tiếng Việt `"Giấy A4"` bị lọt vào thoại A Kiệt bằng tiếng Trung chuẩn (`A4纸`) ở cả `vi` và `en`. | `Google Gemini` | `DONE` |
| **BUG-19** | `P3` | `v2/levels/level57/` | Chuẩn hóa đồng hồ trạng thái thắng sang `07:16 (TRỄ!)` / `07:16 (LATE!)` màu đỏ. | `Anthropic Claude` | `DONE` |
| **BUG-20** | `P3` | `v2/levels/level62/` | Gỡ tooltip `title` mặc định của trình duyệt trên Cổng Sau và dịch bóng thoại Tèo để không che thông báo trên tường. | `Anthropic Claude` | `DONE` |
| **BUG-21** | `P3` | `v2/levels/level63/` | Chuẩn hóa đồng hồ ở cả 2 scene (`07:30 (TRỄ!)` ở cổng; `00:30 (TRỄ!)` tím ở Backend Void) và làm sạch dòng ngày (`vi`/`en`). | `Anthropic Claude` | `DONE` |
| **BUG-22** | `P3` | `v2/levels/level64/` | Chuẩn hóa đồng hồ sang `07:15 (TRỄ!)` / `07:15 (LATE!)` và bỏ `" • Kinh Tế"` khỏi dòng ngày. | `Anthropic Claude` | `DONE` |
| **BUG-23** | `P3` | `v2/levels/level65/` | Bỏ `" • Visual Novel"` khỏi dòng ngày trên đồng hồ nhưng vẫn giữ giao diện parody Visual Novel. | `Anthropic Claude` | `DONE` |
| **BUG-24** | `P3` | `v2/levels/level67/` | Chuẩn hóa đồng hồ cả 2 scene sang `07:05 (TRỄ!)` và `07:06 (TRỄ!)` (`vi`/`en`) với badge đỏ. | `Anthropic Claude` | `DONE` |
| **BUG-25** | `P3` | `v2/levels/level67/` | Tách vị trí bóng thoại Thầy Hiệu Trưởng và Bác Bảo Vệ tại cổng để không đè nhau. | `Anthropic Claude` | `DONE` |
| **BUG-26** | `P3` | `v2/levels/level00/` | Cập nhật mốc `< 07:00` (`06:55`) sang style xanh chuẩn `06:55 (SỚM!)` / `06:55 (EARLY!)`. | `Google Gemini` | `DONE` |