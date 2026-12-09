/**
 * Cyber Void (Chiều Không Gian Tím 0 & 1 của Cáo Dev) backdrop scene blueprint for TrollKit v2.
 */
export const cyberVoidScene = {
  template: `
<svg viewBox="0 0 1280 720" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Nền tím lịm sâu thẳm -->
    <linearGradient id="cv-bg-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f0221" />
      <stop offset="45%" stop-color="#2e0754" />
      <stop offset="82%" stop-color="#4c1d95" />
      <stop offset="100%" stop-color="#1e0438" />
    </linearGradient>

    <!-- Quầng sáng tím hồng trung tâm -->
    <radialGradient id="cv-core-glow" cx="50%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#d946ef" stop-opacity="0.45" />
      <stop offset="45%" stop-color="#9333ea" stop-opacity="0.22" />
      <stop offset="100%" stop-color="#3b0764" stop-opacity="0" />
    </radialGradient>

    <!-- Sàn lưới không gian số -->
    <linearGradient id="cv-floor-grad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#581c87" stop-opacity="0.55" />
      <stop offset="100%" stop-color="#0f0221" stop-opacity="0.96" />
    </linearGradient>
  </defs>

  <!-- 1. NỀN TÍM LỊM -->
  <rect id="cv-backdrop-bg" x="0" y="0" width="1280" height="720" fill="url(#cv-bg-grad)" />
  <ellipse cx="640" cy="340" rx="560" ry="300" fill="url(#cv-core-glow)" />

  <!-- 2. LỚP SỐ 0 & 1 PHÍA XA -->
  <g id="cv-binary-bg" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" fill="#c084fc" opacity="0.22" pointer-events="none">
    <text x="64" y="96" font-size="22">01001101</text>
    <text x="275" y="148" font-size="26">101010</text>
    <text x="485" y="88" font-size="20">00110110</text>
    <text x="720" y="130" font-size="24">1100101</text>
    <text x="955" y="92" font-size="22">01110010</text>
    <text x="1135" y="156" font-size="26">10011</text>

    <text x="115" y="255" font-size="28">0 1 0 1</text>
    <text x="360" y="290" font-size="20">11010011</text>
    <text x="615" y="230" font-size="30">010101</text>
    <text x="860" y="275" font-size="22">10110100</text>
    <text x="1080" y="245" font-size="26">00101</text>

    <text x="58" y="425" font-size="24">1001011</text>
    <text x="290" y="455" font-size="22">011001</text>
    <text x="510" y="410" font-size="24">10100101</text>
    <text x="780" y="445" font-size="28">010110</text>
    <text x="1030" y="418" font-size="22">110101</text>
  </g>

  <!-- 3. LỚP SỐ 0 & 1 RƠI CHUYỂN ĐỘNG -->
  <g id="cv-binary-rain" font-family="ui-monospace, SFMono-Regular, Menlo, monospace" font-weight="900" pointer-events="none">
    <g fill="#e879f9" opacity="0.45" font-size="24">
      <text x="96" y="170">0</text><text x="96" y="210">1</text><text x="96" y="250">1</text><text x="96" y="290">0</text>
      <text x="220" y="80">1</text><text x="220" y="120">0</text><text x="220" y="160">1</text>
      <text x="415" y="190">0</text><text x="415" y="230">0</text><text x="415" y="270">1</text>
      <text x="690" y="110">1</text><text x="690" y="150">1</text><text x="690" y="190">0</text>
      <text x="910" y="180">0</text><text x="910" y="220">1</text><text x="910" y="260">0</text>
      <text x="1180" y="95">1</text><text x="1180" y="135">0</text><text x="1180" y="175">1</text><text x="1180" y="215">1</text>
    </g>
    <g fill="#a855f7" opacity="0.52" font-size="30">
      <text x="165" y="340">1</text><text x="165" y="384">0</text>
      <text x="335" y="490">0</text><text x="335" y="534">1</text>
      <text x="580" y="310">1</text><text x="580" y="354">0</text><text x="580" y="398">1</text>
      <text x="820" y="335">0</text><text x="820" y="379">1</text>
      <text x="1025" y="315">1</text><text x="1025" y="359">0</text>
      <text x="1140" y="455">0</text><text x="1140" y="499">1</text>
    </g>
    <g fill="#38bdf8" opacity="0.34" font-size="18">
      <text x="475" y="165">{ ok: 200 }</text>
      <text x="770" y="510">01010101</text>
      <text x="145" y="520">GET /tinh</text>
      <text x="965" y="140">async () =></text>
    </g>
  </g>

  <!-- 4. ĐƯỜNG CHÂN TRỜI & SÀN LƯỚI TÍM CYBER -->
  <g id="cv-grid-floor" pointer-events="none">
    <polygon points="0,565 1280,565 1280,720 0,720" fill="url(#cv-floor-grad)" />
    <line x1="0" y1="565" x2="1280" y2="565" stroke="#e879f9" stroke-width="3" opacity="0.85" />
    <!-- Đường ngang phối cảnh -->
    <g stroke="#a855f7" stroke-width="2" opacity="0.55">
      <line x1="0" y1="590" x2="1280" y2="590" />
      <line x1="0" y1="622" x2="1280" y2="622" />
      <line x1="0" y1="664" x2="1280" y2="664" />
      <line x1="0" y1="712" x2="1280" y2="712" />
    </g>
    <!-- Đường dọc tụ về tâm -->
    <g stroke="#d946ef" stroke-width="2" opacity="0.45">
      <line x1="640" y1="565" x2="640" y2="720" />
      <line x1="540" y1="565" x2="410" y2="720" />
      <line x1="740" y1="565" x2="870" y2="720" />
      <line x1="430" y1="565" x2="170" y2="720" />
      <line x1="850" y1="565" x2="1110" y2="720" />
      <line x1="310" y1="565" x2="-60" y2="720" />
      <line x1="970" y1="565" x2="1340" y2="720" />
    </g>
  </g>

  <!-- 5. VÒNG SÁNG PORTAL PHÍA DƯỚI CHÂN -->
  <g id="cv-ambient-rings" fill="none" pointer-events="none" opacity="0.5">
    <ellipse cx="640" cy="360" rx="280" ry="180" stroke="#c084fc" stroke-width="2" stroke-dasharray="14 10" />
    <ellipse cx="640" cy="360" rx="420" ry="240" stroke="#e879f9" stroke-width="1.5" stroke-dasharray="8 12" />
  </g>
</svg>
  `,

  initialState: {},
  states: {}
};
