/**
 * Shared top-down road crossing minigame & coordinate helpers for TrollKit v2.
 * Used by levels connecting school_front <-> opposite_street via road_crossing.
 */

import { getBackdropMetrics, worldToStage } from '../shared/layout.js';

export { getBackdropMetrics, worldToStage };

export const LANE_Y = [68, 178, 288, 360, 432, 544, 662];

const TRAFFIC_LANES = [
  { y: 178, dir: -1, baseSpeed: 295, types: ['moto', 'car', 'moto'] },
  { y: 288, dir: -1, baseSpeed: 230, types: ['car', 'truck', 'taxi'] },
  { y: 432, dir: 1, baseSpeed: 245, types: ['bus', 'taxi', 'car'] },
  { y: 544, dir: 1, baseSpeed: 310, types: ['moto', 'car', 'moto'] }
];

const VEHICLE_SPECS = {
  moto: { w: 66, h: 32, hitW: 52, hitH: 22, colors: ['#ef4444', '#0ea5e9', '#22c55e', '#f97316'] },
  car: { w: 116, h: 52, hitW: 100, hitH: 38, colors: ['#3b82f6', '#e11d48', '#10b981', '#8b5cf6'] },
  taxi: { w: 118, h: 52, hitW: 102, hitH: 38, colors: ['#facc15'] },
  truck: { w: 158, h: 60, hitW: 140, hitH: 46, colors: ['#f8fafc', '#cbd5e1'] },
  bus: { w: 208, h: 64, hitW: 190, hitH: 50, colors: ['#0284c7'] }
};

function drawTopDownVehicle(c2d, v) {
  const spec = VEHICLE_SPECS[v.type];
  const hw = spec.w / 2;
  const hh = spec.h / 2;

  c2d.save();
  c2d.translate(v.x, v.y);
  if (v.dir < 0) c2d.scale(-1, 1);

  // Bóng đổ mềm dưới mặt đường
  c2d.fillStyle = 'rgba(15, 23, 42, 0.36)';
  c2d.beginPath();
  c2d.roundRect(-hw + 4, -hh + 6, spec.w, spec.h, 11);
  c2d.fill();

  c2d.lineWidth = 3;
  c2d.strokeStyle = '#0f172a';

  if (v.type === 'moto') {
    // Bánh trước/sau & ống bô inox
    c2d.fillStyle = '#0f172a';
    c2d.beginPath();
    c2d.roundRect(-hw + 1, -5, 16, 10, 4);
    c2d.roundRect(hw - 17, -5, 16, 10, 4);
    c2d.fill();

    c2d.fillStyle = '#94a3b8';
    c2d.fillRect(-hw + 4, 8, 22, 5);

    // Thân xe máy
    c2d.fillStyle = v.color;
    c2d.beginPath();
    c2d.roundRect(-hw + 7, -11, spec.w - 15, 22, 9);
    c2d.fill();
    c2d.stroke();

    // Ghi đông + 2 gương chiếu hậu
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 3.2;
    c2d.beginPath();
    c2d.moveTo(hw - 19, -15);
    c2d.lineTo(hw - 15, 15);
    c2d.stroke();
    c2d.fillStyle = '#cbd5e1';
    c2d.beginPath();
    c2d.arc(hw - 17, -16, 3.2, 0, Math.PI * 2);
    c2d.arc(hw - 17, 16, 3.2, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#fef08a';
    c2d.beginPath();
    c2d.arc(hw - 7, 0, 4.5, 0, Math.PI * 2);
    c2d.fill();

    // Vai áo & Mũ bảo hiểm có kính chắn gió
    c2d.fillStyle = '#334155';
    c2d.beginPath();
    c2d.ellipse(-5, 0, 12, 13, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#facc15';
    c2d.beginPath();
    c2d.arc(1, 0, 10, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#38bdf8';
    c2d.beginPath();
    c2d.arc(5, 0, 6, -0.8, 0.8);
    c2d.fill();
  } else if (v.type === 'truck') {
    // 4 bánh lộ nhẹ ở mép thùng
    c2d.fillStyle = '#0f172a';
    c2d.fillRect(-hw + 14, -hh - 3, 22, 6);
    c2d.fillRect(-hw + 14, hh - 3, 22, 6);
    c2d.fillRect(hw - 34, -hh - 3, 20, 6);
    c2d.fillRect(hw - 34, hh - 3, 20, 6);

    // Thùng hàng
    c2d.fillStyle = v.color;
    c2d.beginPath();
    c2d.roundRect(-hw, -hh, spec.w - 36, spec.h, 7);
    c2d.fill();
    c2d.stroke();

    c2d.strokeStyle = '#94a3b8';
    c2d.lineWidth = 2;
    for (let gx = -hw + 20; gx < hw - 44; gx += 22) {
      c2d.beginPath();
      c2d.moveTo(gx, -hh + 5);
      c2d.lineTo(gx, hh - 5);
      c2d.stroke();
    }

    // Cabin + Gương + Kính lái bóng
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 3;
    c2d.fillStyle = '#ef4444';
    c2d.beginPath();
    c2d.roundRect(hw - 39, -hh + 3, 39, spec.h - 6, 9);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#bae6fd';
    c2d.beginPath();
    c2d.roundRect(hw - 19, -hh + 8, 13, spec.h - 16, 4);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#fef08a';
    c2d.fillRect(hw - 4, -hh + 8, 5, 10);
    c2d.fillRect(hw - 4, hh - 18, 5, 10);
  } else if (v.type === 'bus') {
    c2d.fillStyle = '#0284c7';
    c2d.beginPath();
    c2d.roundRect(-hw, -hh, spec.w, spec.h, 13);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#f8fafc';
    c2d.beginPath();
    c2d.roundRect(-hw + 12, -hh + 7, spec.w - 34, spec.h - 14, 8);
    c2d.fill();
    c2d.stroke();

    // Cụm điều hòa nóc xe buýt + dải vàng
    c2d.fillStyle = '#cbd5e1';
    c2d.beginPath();
    c2d.roundRect(-hw + 28, -14, 34, 28, 5);
    c2d.roundRect(22, -14, 34, 28, 5);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#facc15';
    c2d.fillRect(-hw + 20, -4, spec.w - 52, 8);

    c2d.fillStyle = '#bae6fd';
    c2d.beginPath();
    c2d.roundRect(hw - 20, -hh + 7, 14, spec.h - 14, 5);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = '#0f172a';
    c2d.font = '900 15px "Segoe UI", sans-serif';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText('08', -8, 0);

    c2d.fillStyle = '#fef08a';
    c2d.fillRect(hw - 4, -hh + 9, 5, 10);
    c2d.fillRect(hw - 4, hh - 19, 5, 10);
  } else {
    // 4 bánh lộ nhẹ + gương chiếu hậu 2 bên
    c2d.fillStyle = '#0f172a';
    c2d.fillRect(-hw + 14, -hh - 3, 20, 5);
    c2d.fillRect(-hw + 14, hh - 2, 20, 5);
    c2d.fillRect(hw - 34, -hh - 3, 20, 5);
    c2d.fillRect(hw - 34, hh - 2, 20, 5);

    c2d.fillStyle = v.color;
    c2d.beginPath();
    c2d.roundRect(-hw, -hh, spec.w, spec.h, 14);
    c2d.fill();
    c2d.stroke();

    // Đường gân nắp capo
    c2d.strokeStyle = 'rgba(15, 23, 42, 0.28)';
    c2d.lineWidth = 2;
    c2d.beginPath();
    c2d.moveTo(hw - 26, -hh + 12);
    c2d.lineTo(hw - 6, -hh + 14);
    c2d.moveTo(hw - 26, hh - 12);
    c2d.lineTo(hw - 6, hh - 14);
    c2d.stroke();

    // Kính lái trước-sau xanh sáng có vệt phản chiếu
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2.6;
    c2d.fillStyle = '#38bdf8';
    c2d.beginPath();
    c2d.roundRect(-hw + 15, -hh + 8, spec.w - 33, spec.h - 16, 8);
    c2d.fill();
    c2d.stroke();

    c2d.fillStyle = v.color;
    c2d.beginPath();
    c2d.roundRect(-hw + 30, -hh + 9, spec.w - 64, spec.h - 18, 6);
    c2d.fill();
    c2d.stroke();

    // Gương chiếu hậu
    c2d.fillStyle = v.color;
    c2d.beginPath();
    c2d.roundRect(12, -hh - 4, 8, 6, 2);
    c2d.roundRect(12, hh - 2, 8, 6, 2);
    c2d.fill();
    c2d.stroke();

    if (v.type === 'taxi') {
      c2d.fillStyle = '#0f172a';
      c2d.fillRect(-8, -10, 16, 20);
      c2d.fillStyle = '#fef08a';
      c2d.font = '900 8px "Segoe UI", sans-serif';
      c2d.textAlign = 'center';
      c2d.textBaseline = 'middle';
      c2d.fillText('TAXI', 0, 0);
    }

    c2d.fillStyle = '#fef08a';
    c2d.fillRect(hw - 4, -hh + 7, 5, 9);
    c2d.fillRect(hw - 4, hh - 16, 5, 9);
    c2d.fillStyle = '#ef4444';
    c2d.fillRect(-hw - 1, -hh + 7, 4, 9);
    c2d.fillRect(-hw - 1, hh - 16, 4, 9);
  }

  c2d.restore();
}

export function drawTopDownTeo(
  c2d,
  x,
  y,
  dirY,
  hopScale,
  {
    carryingSpray = false,
    carryingVlogger = false,
    carryingUmbrella = false,
    umbrellaOpen = false,
    flyHeight = 0,
    crashed = false,
    rot = 0
  } = {}
) {
  if (flyHeight > 0.01) {
    c2d.save();
    c2d.fillStyle = `rgba(15, 23, 42, ${Math.max(0.14, 0.3 - flyHeight * 0.14).toFixed(2)})`;
    c2d.beginPath();
    c2d.ellipse(x + flyHeight * 34, y + 6 + flyHeight * 34, 22, 18, 0, 0, Math.PI * 2);
    c2d.fill();
    c2d.restore();
  }

  c2d.save();
  c2d.translate(x, y);
  if (rot) c2d.rotate(rot);
  const finalScale = hopScale * (1 + flyHeight * 1.15);
  c2d.scale(finalScale, finalScale);
  if (dirY < 0) c2d.rotate(Math.PI);

  if (flyHeight <= 0.01) {
    c2d.fillStyle = 'rgba(15, 23, 42, 0.3)';
    c2d.beginPath();
    c2d.ellipse(0, 4, 21, 18, 0, 0, Math.PI * 2);
    c2d.fill();
  }

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;

  c2d.fillStyle = '#ea580c';
  c2d.beginPath();
  c2d.roundRect(-15, -24, 30, 13, 5);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#ffffff';
  c2d.beginPath();
  c2d.ellipse(0, -4, 21, 13, 0, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#dc2626';
  c2d.beginPath();
  c2d.moveTo(-7, 2);
  c2d.lineTo(7, 2);
  c2d.lineTo(0, 13);
  c2d.closePath();
  c2d.fill();
  c2d.stroke();

  if (carryingSpray) {
    c2d.fillStyle = '#1e293b';
    c2d.beginPath();
    c2d.roundRect(15, -2, 10, 15, 3);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#facc15';
    c2d.fillRect(17, 3, 6, 6);
  }

  if (carryingVlogger) {
    // Biểu tượng gậy ring-light mini của A Kiệt cầm theo bên hông
    c2d.strokeStyle = '#fef08a';
    c2d.lineWidth = 3;
    c2d.beginPath();
    c2d.arc(20, 8, 6.5, 0, Math.PI * 2);
    c2d.stroke();
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 3;
  }

  c2d.fillStyle = '#fdba74';
  c2d.beginPath();
  c2d.arc(-15, 0, 4.5, 0, Math.PI * 2);
  c2d.arc(15, 0, 4.5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#fed7aa';
  c2d.beginPath();
  c2d.arc(0, 3, 14, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#1e293b';
  c2d.beginPath();
  c2d.arc(0, -1, 14.5, Math.PI * 0.92, Math.PI * 2.08);
  c2d.quadraticCurveTo(6, 5, 0, 2);
  c2d.quadraticCurveTo(-6, 5, -14.5, 1);
  c2d.fill();
  c2d.stroke();

  if (crashed) {
    c2d.fillStyle = '#fde047';
    c2d.font = '900 18px "Segoe UI", sans-serif';
    c2d.textAlign = 'center';
    c2d.fillText('💫💥', 0, -28);
  }

  if (umbrellaOpen) {
    c2d.save();
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 3;
    c2d.fillStyle = '#1e3a8a';
    c2d.beginPath();
    c2d.arc(0, 0, 29, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();

    // Múi đỏ-trắng kiểu dù Anh Quốc
    c2d.fillStyle = '#dc2626';
    for (let i = 0; i < 4; i++) {
      c2d.beginPath();
      c2d.moveTo(0, 0);
      c2d.arc(0, 0, 28, (i * Math.PI) / 2 - 0.3, (i * Math.PI) / 2 + 0.3);
      c2d.closePath();
      c2d.fill();
    }
    c2d.strokeStyle = '#f8fafc';
    c2d.lineWidth = 2;
    for (let i = 0; i < 8; i++) {
      const ang = (i * Math.PI) / 4;
      c2d.beginPath();
      c2d.moveTo(0, 0);
      c2d.lineTo(Math.cos(ang) * 28, Math.sin(ang) * 28);
      c2d.stroke();
    }
    c2d.fillStyle = '#facc15';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2.2;
    c2d.beginPath();
    c2d.arc(0, 0, 4.5, 0, Math.PI * 2);
    c2d.fill();
    c2d.stroke();
    c2d.restore();
  } else if (carryingUmbrella) {
    c2d.fillStyle = '#1e3a8a';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2.4;
    c2d.beginPath();
    c2d.roundRect(14, -10, 8, 22, 4);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#facc15';
    c2d.beginPath();
    c2d.arc(18, -11, 3, 0, Math.PI * 2);
    c2d.fill();
  }

  c2d.restore();
}

export function drawTopDownNinjaLead(c2d, v, nowMs = performance.now()) {
  const blinkOn = Math.floor(nowMs / 95) % 2 === 0;
  const cloakColor = v.cloakColor || '#f9a8d4';
  const helmetColor = v.helmetColor || '#ec4899';
  const dotColor = v.dotColor || '#ffffff';
  const frontColor = v.frontColor || '#9f1239';

  c2d.save();
  c2d.translate(v.x, v.y);

  c2d.save();
  if (v.tilt && v.vx) {
    const tiltAngle = Math.atan2(v.vy || 0, Math.abs(v.vx));
    c2d.rotate(v.dir < 0 ? -tiltAngle : tiltAngle);
  }
  if (v.dir < 0) c2d.scale(-1, 1);

  if (v.speed !== 0) {
    c2d.strokeStyle = 'rgba(255, 255, 255, 0.78)';
    c2d.lineWidth = 3.2;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.moveTo(-48, -16);
    c2d.lineTo(-145, -16);
    c2d.moveTo(-54, 0);
    c2d.lineTo(-175, 0);
    c2d.moveTo(-48, 16);
    c2d.lineTo(-138, 16);
    c2d.stroke();

    const beamGrad = c2d.createLinearGradient(36, 0, 140, 0);
    beamGrad.addColorStop(0, 'rgba(254, 240, 138, 0.7)');
    beamGrad.addColorStop(1, 'rgba(254, 240, 138, 0)');
    c2d.fillStyle = beamGrad;
    c2d.beginPath();
    c2d.moveTo(36, -7);
    c2d.lineTo(140, -34);
    c2d.lineTo(140, 34);
    c2d.lineTo(36, 7);
    c2d.closePath();
    c2d.fill();
  }

  c2d.fillStyle = 'rgba(15, 23, 42, 0.38)';
  c2d.beginPath();
  c2d.roundRect(-42, -16, 86, 40, 16);
  c2d.fill();

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;

  c2d.fillStyle = '#0f172a';
  c2d.beginPath();
  c2d.roundRect(-44, -6, 18, 12, 5);
  c2d.roundRect(26, -6, 18, 12, 5);
  c2d.fill();

  c2d.fillStyle = '#fef3c7';
  c2d.beginPath();
  c2d.roundRect(-40, -18, 76, 36, 15);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = frontColor;
  c2d.beginPath();
  c2d.roundRect(14, -15, 22, 30, 10);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#cbd5e1';
  c2d.beginPath();
  c2d.ellipse(20, -17, 5, 3, 0.4, 0, Math.PI * 2);
  c2d.ellipse(20, 17, 5, 3, -0.4, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#fef08a';
  c2d.beginPath();
  c2d.arc(36, 0, 5.5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  if (blinkOn) {
    c2d.fillStyle = 'rgba(249, 115, 22, 0.45)';
    c2d.beginPath();
    c2d.arc(30, -15, 13, 0, Math.PI * 2);
    c2d.fill();
  }
  c2d.fillStyle = blinkOn ? '#fb923c' : '#7c2d12';
  c2d.beginPath();
  c2d.arc(30, -14, 4.5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = cloakColor;
  c2d.beginPath();
  c2d.ellipse(-8, 0, 22, 17, 0, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = dotColor;
  [
    [-18, -7],
    [-12, 8],
    [-4, -10],
    [2, 7],
    [-22, 2],
    [-2, 1]
  ].forEach(([px, py]) => {
    c2d.beginPath();
    c2d.arc(px, py, 2.2, 0, Math.PI * 2);
    c2d.fill();
  });

  c2d.fillStyle = helmetColor;
  c2d.beginPath();
  c2d.arc(2, 0, 11.5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#0f172a';
  c2d.beginPath();
  c2d.arc(6, 0, 7.5, -0.85, 0.85);
  c2d.fill();
  c2d.restore();

  if (v.speech) {
    c2d.font = '900 13px "Segoe UI", sans-serif';
    const boxW = c2d.measureText(v.speech).width + 22;
    c2d.fillStyle = '#fef08a';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2.8;
    c2d.beginPath();
    c2d.roundRect(-boxW / 2, -56, boxW, 28, 9);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#dc2626';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(v.speech, 0, -41.5);
  }
  c2d.restore();
}

export function drawTopDownExciter(c2d, v, nowMs = performance.now()) {
  const flamePulse = 0.75 + 0.45 * Math.abs(Math.sin(nowMs / 45));
  c2d.save();
  c2d.translate(v.x, v.y);

  c2d.save();
  if (v.tilt && v.vx) {
    const tiltAngle = Math.atan2(v.vy || 0, Math.abs(v.vx));
    c2d.rotate(v.dir < 0 ? -tiltAngle : tiltAngle);
  }
  if (v.dir < 0) c2d.scale(-1, 1);

  // Vệt tốc độ xé gió + luồng đèn LED xanh trắng
  if (v.speed !== 0) {
    c2d.strokeStyle = 'rgba(250, 204, 21, 0.85)';
    c2d.lineWidth = 3.2;
    c2d.lineCap = 'round';
    c2d.beginPath();
    c2d.moveTo(-50, -14);
    c2d.lineTo(-165, -14);
    c2d.moveTo(-58, 0);
    c2d.lineTo(-195, 0);
    c2d.moveTo(-50, 14);
    c2d.lineTo(-155, 14);
    c2d.stroke();

    const beamGrad = c2d.createLinearGradient(38, 0, 165, 0);
    beamGrad.addColorStop(0, 'rgba(125, 211, 252, 0.78)');
    beamGrad.addColorStop(1, 'rgba(125, 211, 252, 0)');
    c2d.fillStyle = beamGrad;
    c2d.beginPath();
    c2d.moveTo(38, -6);
    c2d.lineTo(165, -36);
    c2d.lineTo(165, 36);
    c2d.lineTo(38, 6);
    c2d.closePath();
    c2d.fill();
  }

  // Bóng xe dưới mặt đường
  c2d.fillStyle = 'rgba(15, 23, 42, 0.4)';
  c2d.beginPath();
  c2d.roundRect(-44, -14, 90, 34, 12);
  c2d.fill();

  // Pô độ bên phải + tia lửa nẹt pô
  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 2.6;
  c2d.fillStyle = '#94a3b8';
  c2d.beginPath();
  c2d.roundRect(-46, 8, 30, 7, 3);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#f97316';
  c2d.beginPath();
  c2d.moveTo(-46, 11.5);
  c2d.lineTo(-46 - 18 * flamePulse, 5);
  c2d.lineTo(-46 - 26 * flamePulse, 11.5);
  c2d.lineTo(-46 - 18 * flamePulse, 18);
  c2d.closePath();
  c2d.fill();
  c2d.fillStyle = '#fef08a';
  c2d.beginPath();
  c2d.moveTo(-46, 11.5);
  c2d.lineTo(-46 - 12 * flamePulse, 8);
  c2d.lineTo(-46 - 15 * flamePulse, 11.5);
  c2d.lineTo(-46 - 12 * flamePulse, 15);
  c2d.closePath();
  c2d.fill();

  // Hai bánh xe đua bản to
  c2d.fillStyle = '#0f172a';
  c2d.beginPath();
  c2d.roundRect(-46, -6, 20, 12, 5);
  c2d.roundRect(26, -6, 20, 12, 5);
  c2d.fill();

  // Thân xe Exciter xanh GP thể thao góc cạnh
  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;
  c2d.fillStyle = '#1e293b';
  c2d.beginPath();
  c2d.moveTo(-40, -10);
  c2d.lineTo(18, -14);
  c2d.lineTo(40, -6);
  c2d.lineTo(40, 6);
  c2d.lineTo(18, 14);
  c2d.lineTo(-40, 10);
  c2d.closePath();
  c2d.fill();
  c2d.stroke();

  // Dàn áo xanh dương GP + tem vàng neon
  c2d.fillStyle = '#2563eb';
  c2d.beginPath();
  c2d.moveTo(-34, -8);
  c2d.lineTo(24, -12);
  c2d.lineTo(36, 0);
  c2d.lineTo(24, 12);
  c2d.lineTo(-34, 8);
  c2d.closePath();
  c2d.fill();
  c2d.stroke();

  c2d.strokeStyle = '#fde047';
  c2d.lineWidth = 2.4;
  c2d.beginPath();
  c2d.moveTo(-18, -7);
  c2d.lineTo(18, -9);
  c2d.moveTo(-18, 7);
  c2d.lineTo(18, 9);
  c2d.stroke();

  // Ghi đông thể thao + đèn LED xanh trắng
  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3.2;
  c2d.beginPath();
  c2d.moveTo(16, -16);
  c2d.lineTo(20, 16);
  c2d.stroke();

  c2d.fillStyle = '#e0f2fe';
  c2d.beginPath();
  c2d.arc(38, 0, 5, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  // Báo thủ núp gió nằm rạp trên yên xe (áo hoodie đen đỏ + mũ nửa đầu/nón ngược)
  c2d.fillStyle = '#18181b';
  c2d.beginPath();
  c2d.ellipse(-10, 0, 21, 12, 0, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#dc2626';
  c2d.beginPath();
  c2d.roundRect(-24, -7, 14, 14, 4);
  c2d.fill();

  c2d.fillStyle = '#0f172a';
  c2d.beginPath();
  c2d.arc(6, 0, 10, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#ef4444';
  c2d.beginPath();
  c2d.arc(8, 0, 6.5, -0.75, 0.75);
  c2d.fill();
  c2d.restore();

  if (v.speech) {
    c2d.font = '900 13px "Segoe UI", sans-serif';
    const boxW = c2d.measureText(v.speech).width + 22;
    c2d.fillStyle = '#0f172a';
    c2d.strokeStyle = '#38bdf8';
    c2d.lineWidth = 2.6;
    c2d.beginPath();
    c2d.roundRect(-boxW / 2, -56, boxW, 28, 9);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#fde047';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(v.speech, 0, -41.5);
  }
  c2d.restore();
}

export function drawTopDownPolice(c2d, p) {
  c2d.save();
  c2d.translate(p.x, p.y);

  c2d.fillStyle = 'rgba(15, 23, 42, 0.32)';
  c2d.beginPath();
  c2d.ellipse(0, 4, 22, 18, 0, 0, Math.PI * 2);
  c2d.fill();

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;

  // Quân phục xanh lá Công an + cầu vai đỏ
  c2d.fillStyle = '#15803d';
  c2d.beginPath();
  c2d.ellipse(0, 0, 22, 14, 0, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#dc2626';
  c2d.fillRect(-18, -5, 8, 10);
  c2d.fillRect(10, -5, 8, 10);

  // Dùi cui chỉ huy
  c2d.fillStyle = '#1e293b';
  c2d.beginPath();
  c2d.roundRect(14, -22, 6, 20, 3);
  c2d.fill();
  c2d.stroke();

  // Mũ kê-pi xanh đậm + vành đỏ + sao vàng
  c2d.fillStyle = '#166534';
  c2d.beginPath();
  c2d.arc(0, -1, 14, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#dc2626';
  c2d.beginPath();
  c2d.arc(0, -1, 5.5, 0, Math.PI * 2);
  c2d.fill();

  c2d.fillStyle = '#facc15';
  c2d.beginPath();
  c2d.arc(0, -1, 2.4, 0, Math.PI * 2);
  c2d.fill();

  if (p.speech) {
    c2d.font = '900 12px "Segoe UI", sans-serif';
    const boxW = c2d.measureText(p.speech).width + 20;
    c2d.fillStyle = '#dcfce7';
    c2d.strokeStyle = '#0f172a';
    c2d.lineWidth = 2.6;
    c2d.beginPath();
    c2d.roundRect(-boxW / 2, -52, boxW, 26, 8);
    c2d.fill();
    c2d.stroke();
    c2d.fillStyle = '#14532d';
    c2d.textAlign = 'center';
    c2d.textBaseline = 'middle';
    c2d.fillText(p.speech, 0, -38.5);
  }
  c2d.restore();
}

function drawTopDownDecoy(c2d, d) {
  c2d.save();
  c2d.translate(d.x, d.y);
  if (d.rot) c2d.rotate(d.rot);

  c2d.fillStyle = 'rgba(15, 23, 42, 0.3)';
  c2d.beginPath();
  c2d.ellipse(0, 4, 22, 18, 0, 0, Math.PI * 2);
  c2d.fill();

  c2d.strokeStyle = '#0f172a';
  c2d.lineWidth = 3;
  c2d.fillStyle = '#1e293b';
  c2d.beginPath();
  c2d.arc(0, 0, 18, 0, Math.PI * 2);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#facc15';
  c2d.beginPath();
  c2d.roundRect(-14, -12, 28, 24, 5);
  c2d.fill();
  c2d.stroke();

  c2d.fillStyle = '#dc2626';
  c2d.font = '900 13px "Segoe UI", sans-serif';
  c2d.textAlign = 'center';
  c2d.textBaseline = 'middle';
  c2d.fillText('🎎', 0, 1);

  c2d.restore();
}

/**
 * Mounts the shared crossing canvas + HUD onto ctx.overlay and returns { start, stop, isActive, hudEl }.
 */
export function createRoadCrossingController(ctx) {
  const { stageEl, sfx, L } = ctx;

  let active = false;
  let rafId = null;
  let crossingAbort = null;

  const canvas = document.createElement('canvas');
  canvas.id = 'm41-crossing-canvas';
  ctx.overlay(canvas);

  const hudEl = document.createElement('div');
  hudEl.id = 'm41-crossing-hud';
  hudEl.innerHTML = `
    <button type="button" class="m41-back-btn" id="m41-btn-back"></button>
    <div class="m41-cross-info">
      <div class="m41-cross-title" id="m41-cross-dir"></div>
      <div class="m41-cross-sub" id="m41-cross-sub">${L('Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để né xe!', 'Use ⬆️ / ⬇️ keys (or buttons) to dodge traffic!')}</div>
    </div>
    <div class="m41-cross-pad">
      <button type="button" class="m41-pad-btn m41-decoy-btn" id="m41-btn-decoy" style="display:none;"></button>
      <button type="button" class="m41-pad-btn" id="m41-btn-up" aria-label="${L('Đi lên', 'Move up')}">⬆️</button>
      <button type="button" class="m41-pad-btn" id="m41-btn-down" aria-label="${L('Đi xuống', 'Move down')}">⬇️</button>
    </div>
  `;
  ctx.overlay(hudEl);

  const crossDirEl = hudEl.querySelector('#m41-cross-dir');
  const crossSubEl = hudEl.querySelector('#m41-cross-sub');
  const btnBack = hudEl.querySelector('#m41-btn-back');
  const btnDecoy = hudEl.querySelector('#m41-btn-decoy');
  const btnUp = hudEl.querySelector('#m41-btn-up');
  const btnDown = hudEl.querySelector('#m41-btn-down');

  const stop = () => {
    active = false;
    if (rafId !== null) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
    if (crossingAbort) {
      crossingAbort.abort();
      crossingAbort = null;
    }
  };

  ctx.onCleanup(() => {
    stop();
    canvas.style.display = 'none';
    hudEl.classList.remove('show');
  });

  const hideUI = () => {
    canvas.style.display = 'none';
    hudEl.classList.remove('show');
  };

  const start = ({
    direction,
    carryingSpray = false,
    carryingVlogger = false,
    carryingUmbrella = false,
    speedMultiplier = 1.0,
    scriptedNinjaLead = null,
    onBeforeStart = null,
    onSuccess = null,
    onBack = null,
    onCrash = null
  }) => {
    if (active || ctx.isFinished()) return;
    active = true;
    onBeforeStart?.();

    ctx.setScene('road_crossing');
    ctx.scene.setState('crosswalkVisible', true);
    ctx.scene.setState('wetRoad', direction === 'to_front');

    canvas.style.display = 'block';
    hudEl.classList.add('show');
    crossDirEl.textContent =
      direction === 'to_opposite'
        ? L('🚧 Băng qua Vỉa Hè Bên Đường (⬇️)', '🚧 Cross to Opposite Sidewalk (⬇️)')
        : L('🚧 Băng qua về Cổng Trường (⬆️)', '🚧 Cross Back to School Gate (⬆️)');
    btnBack.textContent =
      direction === 'to_opposite'
        ? L('↩️ Về Cổng Trường', '↩️ Back to Gate')
        : L('↩️ Về Bên Đường', '↩️ Back to Sidewalk');

    const defaultSubText = L(
      'Dùng phím ⬆️ / ⬇️ (hoặc bấm nút) để né xe!',
      'Use ⬆️ / ⬇️ keys (or buttons) to dodge traffic!'
    );
    crossSubEl.textContent = defaultSubText;

    const startStep = direction === 'to_opposite' ? 0 : LANE_Y.length - 1;
    const goalStep = direction === 'to_opposite' ? LANE_Y.length - 1 : 0;
    const speedMult = (direction === 'to_front' ? 1.16 : 1.0) * speedMultiplier;

    let teoStep = startStep;
    const teoX = 640;
    let teoY = LANE_Y[startStep];
    let hopTimer = 0;
    let crashed = false;
    let reachedGoal = false;
    let crashTextPos = null;

    const nlCfg = scriptedNinjaLead || null;
    const isYellowLineAmbush = nlCfg?.mode === 'yellow_line';
    const triggerStep = nlCfg?.triggerStep ?? (isYellowLineAmbush ? 3 : 5);
    const ambushY = nlCfg?.laneY ?? (isYellowLineAmbush ? LANE_Y[3] : 544);
    const activeLanes = nlCfg
      ? nlCfg.mode === 'all_empty'
        ? []
        : isYellowLineAmbush
          ? TRAFFIC_LANES
          : TRAFFIC_LANES.slice(0, 3)
      : TRAFFIC_LANES;
    const isAlreadyCleared = Boolean(
      nlCfg && (typeof nlCfg.alreadyCleared === 'function' ? nlCfg.alreadyCleared() : nlCfg.alreadyCleared)
    );
    const isPoliceAmbush = Boolean(
      nlCfg && (typeof nlCfg.policeAmbush === 'function' ? nlCfg.policeAmbush() : nlCfg.policeAmbush)
    );
    const isFlyOverAmbush = Boolean(
      nlCfg && (typeof nlCfg.flyOverAmbush === 'function' ? nlCfg.flyOverAmbush() : nlCfg.flyOverAmbush)
    );

    let ambushState = nlCfg ? (isAlreadyCleared ? 'cleared' : 'idle') : 'none'; // 'none' | 'idle' | 'charging' | 'flying' | 'busted' | 'cleared'
    let flyProgress = 0;
    let ninjaLead = null;
    let decoy = null;
    let policeObj =
      nlCfg && isPoliceAmbush && !isAlreadyCleared
        ? { x: 865, y: 656, speech: L('Nấp sẵn rồi! 👮', 'Ready to bust! 👮') }
        : null;
    let teoLaunch = { x: teoX, y: 544, vx: 0, vy: 0, rot: 0, vrot: 0 };
    let impactFx = null;

    const syncDecoyBtn = () => {
      if (!nlCfg || !nlCfg.hasDecoy) {
        btnDecoy.style.display = 'none';
        return;
      }
      const canShow =
        Boolean(nlCfg.hasDecoy()) &&
        ambushState === 'idle' &&
        !decoy &&
        teoStep === startStep &&
        !crashed &&
        !reachedGoal;
      btnDecoy.style.display = canShow ? 'inline-flex' : 'none';
      btnDecoy.textContent = nlCfg.decoyLabel || L('🎎 Đặt Bù Nhìn', '🎎 Drop Decoy');
    };

    const syncBackBtnState = () => {
      const onRoad = teoStep !== startStep;
      btnBack.classList.toggle('is-locked', onRoad);
      btnBack.title = onRoad
        ? L(
            'Đang giữa đường! Quay lại vỉa hè xuất phát mới đổi ý được 🚦',
            'Already on the road! Step back onto the starting sidewalk to return 🚦'
          )
        : '';
      syncDecoyBtn();
    };
    syncBackBtnState();

    const vehicles = [];
    let nextSpawnId = 1;
    const pickVehicleType = laneCfg => laneCfg.types[Math.floor(Math.random() * laneCfg.types.length)];
    const makeVehicle = (laneIdx, x) => {
      const laneCfg = activeLanes[laneIdx];
      const type = pickVehicleType(laneCfg);
      const spec = VEHICLE_SPECS[type];
      const color = spec.colors[Math.floor(Math.random() * spec.colors.length)];
      return {
        id: nextSpawnId++,
        laneIdx,
        y: laneCfg.y,
        dir: laneCfg.dir,
        speed: (laneCfg.baseSpeed + Math.random() * 55) * speedMult,
        type,
        color,
        x
      };
    };

    activeLanes.forEach((laneCfg, laneIdx) => {
      let cursor = laneCfg.dir > 0 ? 120 : 1160;
      for (let i = 0; i < 3; i++) {
        vehicles.push(makeVehicle(laneIdx, cursor));
        const gap = 330 + Math.random() * 140;
        cursor += laneCfg.dir > 0 ? -gap : gap;
      }
    });

    const laneSpawnTimers = activeLanes.map(() => 0.4 + Math.random() * 0.8);

    const startNinjaCharge = () => {
      if (!nlCfg || ambushState !== 'idle') return;
      ambushState = 'charging';
      const reverseDir = nlCfg.reverseDir !== false;
      const dir = reverseDir ? -1 : 1;
      ninjaLead = {
        x: reverseDir ? 1380 : -100,
        y: ambushY,
        dir,
        speed: nlCfg.speed || (isYellowLineAmbush ? 1520 : 1220),
        speech:
          nlCfg.speech ||
          (isYellowLineAmbush
            ? L('ĐUA TRÊN VẠCH VÀNG LUÔN NÈ!! 🛵💨', 'RACING ON THE YELLOW LINE!! 🛵💨')
            : reverseDir
              ? L('XI-NHAN RỒI NHÁ!!', 'BLINKER IS ON!!')
              : L('TRÁNH RA CÔ ĐI CHỢ!!', 'OUTTA MY WAY!!'))
      };
      crossSubEl.textContent =
        nlCfg.chargeText ||
        L('⚠️ ỦA CÁI GÌ ĐANG LAO TỚI VẬY?! 🛵💨', '⚠️ WAIT WHAT IS FLYING AT ME?! 🛵💨');
      sfx.blip();
      syncDecoyBtn();
    };

    const triggerPoliceBust = () => {
      if (ambushState !== 'charging' || !ninjaLead) return;
      ambushState = 'busted';
      ninjaLead.speed = 0;
      ninjaLead.speech = L('Á công an ở đâu chui ra vậy?! 🛵💦', 'Whoa where did the Police pop out from?! 🛵💦');
      policeObj = {
        x: teoX + (ninjaLead.dir < 0 ? -95 : 95),
        y: 544,
        speech: L('🚨 TUÝT TUÝT!! ĐỨNG LẠI!!', '🚨 STOP!! WRONG-WAY SPEEDING!!')
      };
      sfx.pickup();
      nlCfg?.onPoliceBust?.();
      crossSubEl.textContent = L(
        '🚨 Chú Công An đã tóm gọn Ninja Lead! Đợi lập biên bản chút...',
        '🚨 Police intercepted the Ninja Lead! Writing up the ticket...'
      );
      ctx.run(async () => {
        await ctx.wait(1250);
        if (!active || ctx.isFinished() || signal.aborted) return;
        ambushState = 'cleared';
        ninjaLead = null;
        decoy = null;
        policeObj = { x: 1020, y: 656, speech: L('Qua đi cháu! 👮👍', 'All clear, go ahead! 👮👍') };
        crossSubEl.textContent = L(
          '✅ Đường an toàn rồi! Né xe 3 làn trên để qua Cổng Trường thôi! ⬆️',
          '✅ Lane 4 is safe! Dodge the upper 3 lanes to reach School! ⬆️'
        );
        syncDecoyBtn();
      });
    };

    const moveStep = delta => {
      if (!active || crashed || reachedGoal || ctx.isFinished() || ambushState === 'flying') return;
      if (ambushState === 'charging' && isYellowLineAmbush) {
        sfx.click();
        crossSubEl.textContent = L(
          '😱 Á ĐÙ!! Đua trên vạch vàng luôn kìa — đứng hình không kịp chạy!! 🛵💨',
          '😱 WHAT?! Racing ON the yellow line — frozen in shock!! 🛵💨'
        );
        return;
      }
      if (ambushState === 'charging' && delta < 0) {
        sfx.click();
        crossSubEl.textContent = L(
          '⚠️ Xe đang lao tới trước mặt — lùi lại ⬇️ mau!!',
          '⚠️ Incoming scooter ahead — step BACK ⬇️ NOW!!'
        );
        return;
      }
      const next = Math.max(0, Math.min(LANE_Y.length - 1, teoStep + delta));
      if (next === teoStep) return;
      teoStep = next;
      hopTimer = 0.14;
      sfx.blip();
      syncBackBtnState();
      if (ambushState === 'idle' && teoStep === triggerStep) {
        startNinjaCharge();
      } else if (teoStep === startStep && ambushState !== 'charging' && ambushState !== 'busted') {
        crossSubEl.textContent = defaultSubText;
      }
    };

    const onKeyDown = e => {
      if (!active || crashed || reachedGoal || ctx.isFinished()) return;
      if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        if (!e.repeat) moveStep(-1);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        if (!e.repeat) moveStep(1);
      }
    };

    const onUpBtn = e => {
      e.stopPropagation();
      moveStep(-1);
    };
    const onDownBtn = e => {
      e.stopPropagation();
      moveStep(1);
    };
    const onBackBtn = e => {
      e.stopPropagation();
      if (!active || crashed || reachedGoal || ctx.isFinished()) return;
      if (teoStep !== startStep) {
        sfx.click();
        crossSubEl.textContent = L(
          '⚠️ Đang giữa đường không quay về được đâu — leo lại vỉa hè xuất phát đã! 🚦',
          '⚠️ Can\'t turn back mid-road — step back onto the starting sidewalk first! 🚦'
        );
        return;
      }
      sfx.click();
      stop();
      ctx.run(async () => {
        if (ctx.isFinished()) return;
        onBack?.(direction);
        await ctx.wait(60);
      });
    };

    const onDecoyBtn = e => {
      e.stopPropagation();
      if (!active || crashed || reachedGoal || ctx.isFinished()) return;
      if (!nlCfg || ambushState !== 'idle' || decoy || teoStep !== startStep) return;
      if (!isPoliceAmbush) {
        sfx.click();
        crossSubEl.textContent = L(
          '⚠️ Chưa rủ Chú Công An ra nấp sẵn! Quay lại bấm vào Chú Công An trước đã! 👮',
          '⚠️ Ask the Police Officer to hide first before dropping the decoy! 👮'
        );
        return;
      }
      sfx.click();
      decoy = { x: teoX, y: 544, hit: false, vx: 0, vy: 0, rot: 0, vrot: 0 };
      nlCfg.onPlaceDecoy?.();
      startNinjaCharge();
    };

    crossingAbort = new AbortController();
    const { signal } = crossingAbort;

    window.addEventListener('keydown', onKeyDown, { signal });
    btnDecoy.addEventListener('click', onDecoyBtn, { signal });
    btnUp.addEventListener('click', onUpBtn, { signal });
    btnDown.addEventListener('click', onDownBtn, { signal });
    btnBack.addEventListener('click', onBackBtn, { signal });

    ctx.run(
      () =>
        new Promise(resolve => {
          let lastTs = performance.now();
          signal.addEventListener('abort', () => resolve(), { once: true });
          const c2d = canvas.getContext('2d');

          const tick = now => {
            if (!active || ctx.isFinished() || signal.aborted) {
              resolve();
              return;
            }

            const dt = Math.min(0.05, (now - lastTs) / 1000);
            lastTs = now;

            const targetY = LANE_Y[teoStep];
            if (ambushState !== 'flying') {
              teoY += (targetY - teoY) * Math.min(1, dt * 20);
              if (Math.abs(targetY - teoY) < 0.8) teoY = targetY;
            }
            if (hopTimer > 0) hopTimer = Math.max(0, hopTimer - dt);

            if (crashed && ninjaLead) {
              teoLaunch.x += teoLaunch.vx * dt;
              teoLaunch.y += teoLaunch.vy * dt;
              teoLaunch.rot += teoLaunch.vrot * dt;
              ninjaLead.x += ninjaLead.dir * ninjaLead.speed * dt;
            }
            if (decoy?.hit) {
              decoy.x += decoy.vx * dt;
              decoy.y += decoy.vy * dt;
              decoy.rot += decoy.vrot * dt;
            }
            if (impactFx) {
              impactFx.timer -= dt;
              if (impactFx.timer <= 0) impactFx = null;
            }

            if (!crashed && !reachedGoal) {
              for (let li = 0; li < activeLanes.length; li++) {
                const cfg = activeLanes[li];
                laneSpawnTimers[li] -= dt;
                if (laneSpawnTimers[li] <= 0) {
                  const spawnX = cfg.dir > 0 ? -150 : 1430;
                  const laneVehicles = vehicles.filter(v => v.laneIdx === li);
                  const minDist = laneVehicles.reduce(
                    (min, v) => Math.min(min, Math.abs(v.x - spawnX)),
                    Infinity
                  );
                  if (minDist > 310) {
                    vehicles.push(makeVehicle(li, spawnX));
                    laneSpawnTimers[li] = (1.35 + Math.random() * 1.15) / speedMult;
                  } else {
                    laneSpawnTimers[li] = 0.25;
                  }
                }
              }

              for (let i = vehicles.length - 1; i >= 0; i--) {
                const v = vehicles[i];
                v.x += v.dir * v.speed * dt;
                if (v.x < -280 || v.x > 1560) {
                  vehicles.splice(i, 1);
                }
              }

              if (ambushState === 'flying') {
                flyProgress = Math.min(1, flyProgress + dt / 1.15);
                const ease =
                  flyProgress < 0.5
                    ? 2 * flyProgress * flyProgress
                    : 1 - Math.pow(-2 * flyProgress + 2, 2) / 2;
                teoY = 544 + (LANE_Y[goalStep] - 544) * ease;
                if (ninjaLead) {
                  ninjaLead.x += ninjaLead.dir * ninjaLead.speed * dt;
                }
                if (flyProgress >= 1) {
                  teoStep = goalStep;
                  teoY = LANE_Y[goalStep];
                  reachedGoal = true;
                }
              } else if (ambushState === 'charging' && ninjaLead) {
                ninjaLead.x += ninjaLead.dir * ninjaLead.speed * dt;

                if (isFlyOverAmbush && teoStep === 5 && Math.abs(ninjaLead.x - teoX) < 220) {
                  ambushState = 'flying';
                  flyProgress = 0;
                  sfx.pickup();
                  ninjaLead.speech = L(
                    'Ủa ai mới bay trên đầu vậy?! 🛵😱',
                    'Wait who just flew over my head?! 🛵😱'
                  );
                  crossSubEl.textContent = L(
                    '🌬️☂️ BUNG DÙ PHẢN LỰC MARY POPPINS!! BAY QUA ĐẦU LUÔN!!',
                    '🌬️☂️ MARY POPPINS JET UMBRELLA!! SOARING RIGHT OVER HER!!'
                  );
                } else if (decoy && !decoy.hit && Math.abs(ninjaLead.x - decoy.x) < 52) {
                  decoy.hit = true;
                  decoy.vx = ninjaLead.dir * 520;
                  decoy.vy = -360;
                  decoy.vrot = ninjaLead.dir * 12;
                  impactFx = { x: decoy.x, y: 514, timer: 0.7 };
                  sfx.zap();
                  ctx.shakeStage(260);
                  if (isPoliceAmbush) {
                    triggerPoliceBust();
                  } else {
                    ninjaLead.speech = L('Cái gì vướng đường vậy?! 🛵💨', 'What was that?! 🛵💨');
                  }
                } else if (teoStep === triggerStep && Math.abs(ninjaLead.x - teoX) < 52) {
                  crashed = true;
                  ninjaLead.speech = isYellowLineAmbush
                    ? L('Vạch vàng cũng là làn của cô nha!! 🛵💨', 'Yellow line is MY lane too!! 🛵💨')
                    : L('Ủa ai đứng đó vậy? 🛵💨', 'Huh, someone was there? 🛵💨');
                  teoLaunch = {
                    x: teoX + ninjaLead.dir * 32,
                    y: teoY - 14,
                    vx: ninjaLead.dir * 720,
                    vy: -420,
                    rot: ninjaLead.dir * 0.65,
                    vrot: ninjaLead.dir * 14
                  };
                  crashTextPos = { x: teoX, y: teoY - 36 };
                  impactFx = { x: teoX, y: teoY - 30, timer: 0.9 };
                } else if (
                  !decoy &&
                  teoStep === 6 &&
                  ((ninjaLead.dir < 0 && ninjaLead.x < teoX - 75) ||
                    (ninjaLead.dir > 0 && ninjaLead.x > teoX + 75))
                ) {
                  if (isPoliceAmbush) {
                    triggerPoliceBust();
                  } else if (ninjaLead.x < -280 || ninjaLead.x > 1560) {
                    ninjaLead = null;
                    ambushState = 'idle';
                    syncDecoyBtn();
                    crossSubEl.textContent = L(
                      '😰 Hú hồn!! Bà Ninja Lead lao sượt qua luôn! Phải nhờ Chú Công An mai phục mới bắt được!',
                      '😰 Close call!! Gotta get the Police Officer to ambush her!'
                    );
                  }
                } else if (ninjaLead.x < -280 || ninjaLead.x > 1560) {
                  ninjaLead = null;
                  decoy = null;
                  ambushState = 'idle';
                  syncDecoyBtn();
                }
              }

              if (ambushState !== 'flying') {
                for (const v of vehicles) {
                  const spec = VEHICLE_SPECS[v.type];
                  const hitX = Math.abs(teoX - v.x) < spec.hitW / 2 + 13;
                  const hitY = Math.abs(teoY - v.y) < spec.hitH / 2 + 13;
                  if (hitX && hitY) {
                    crashed = true;
                    crashTextPos = { x: teoX, y: teoY - 36 };
                    break;
                  }
                }
              }

              if (!crashed && teoStep === goalStep && Math.abs(teoY - targetY) < 3) {
                reachedGoal = true;
              }
            }

            if (c2d) {
              const m = getBackdropMetrics(stageEl);
              const dpr = Math.min(window.devicePixelRatio || 1, 2);
              const targetW = Math.round(m.w * dpr);
              const targetH = Math.round(m.h * dpr);
              if (canvas.width !== targetW || canvas.height !== targetH) {
                canvas.width = targetW;
                canvas.height = targetH;
              }

              c2d.setTransform(1, 0, 0, 1, 0, 0);
              c2d.clearRect(0, 0, targetW, targetH);
              c2d.setTransform(dpr * m.scale, 0, 0, dpr * m.scale, dpr * m.offsetX, dpr * m.offsetY);

              LANE_Y.forEach((ly, idx) => {
                const isGoal = idx === goalStep;
                c2d.save();
                c2d.strokeStyle = isGoal ? '#22c55e' : 'rgba(15, 23, 42, 0.25)';
                c2d.fillStyle = isGoal ? 'rgba(34, 197, 94, 0.25)' : 'rgba(255, 255, 255, 0.16)';
                c2d.lineWidth = isGoal ? 3 : 1.5;
                c2d.beginPath();
                c2d.arc(teoX, ly, isGoal ? 22 : 9, 0, Math.PI * 2);
                c2d.fill();
                c2d.stroke();
                c2d.restore();
              });

              vehicles.forEach(v => drawTopDownVehicle(c2d, v));

              if (decoy) {
                drawTopDownDecoy(c2d, decoy);
              }
              if (policeObj) {
                drawTopDownPolice(c2d, policeObj);
              }

              const hopScale = hopTimer > 0 ? 1 + Math.sin((hopTimer / 0.14) * Math.PI) * 0.18 : 1;
              const isFlying = ambushState === 'flying';
              const flyHeight = isFlying ? Math.sin(flyProgress * Math.PI) : 0;

              if (isFlying && ninjaLead && ninjaLead.x > -300 && ninjaLead.x < 1600) {
                drawTopDownNinjaLead(c2d, ninjaLead, now);
              }

              if (crashed && ninjaLead) {
                drawTopDownTeo(c2d, teoLaunch.x, teoLaunch.y, direction === 'to_opposite' ? 1 : -1, 1.05, {
                  carryingSpray,
                  carryingVlogger,
                  carryingUmbrella,
                  crashed: true,
                  rot: teoLaunch.rot
                });
              } else {
                drawTopDownTeo(c2d, teoX, teoY, direction === 'to_opposite' ? 1 : -1, hopScale, {
                  carryingSpray,
                  carryingVlogger,
                  carryingUmbrella,
                  umbrellaOpen: isFlying || (Boolean(carryingUmbrella) && teoStep === 5),
                  flyHeight,
                  crashed
                });
              }

              if (!isFlying && ninjaLead && ninjaLead.x > -300 && ninjaLead.x < 1600) {
                drawTopDownNinjaLead(c2d, ninjaLead, now);
              }

              if (crashed && crashTextPos) {
                c2d.save();
                c2d.fillStyle = '#ef4444';
                c2d.strokeStyle = '#0f172a';
                c2d.lineWidth = 4;
                c2d.font = '900 28px "Segoe UI", sans-serif';
                c2d.textAlign = 'center';
                c2d.strokeText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                c2d.fillText('💥 RẦM!!', crashTextPos.x, crashTextPos.y);
                c2d.restore();
              } else if (impactFx) {
                c2d.save();
                c2d.fillStyle = '#fde047';
                c2d.strokeStyle = '#0f172a';
                c2d.lineWidth = 4;
                c2d.font = '900 28px "Segoe UI", sans-serif';
                c2d.textAlign = 'center';
                c2d.strokeText('💥 RẦM!!', impactFx.x, impactFx.y);
                c2d.fillText('💥 RẦM!!', impactFx.x, impactFx.y);
                c2d.restore();
              }
            }

            if (crashed) {
              stop();
              ctx.finish();
              sfx.zap();
              ctx.shakeStage(380);
              ctx.run(async () => {
                await ctx.wait(720);
                if (onCrash) {
                  onCrash(Boolean(ninjaLead));
                } else {
                  ctx.lose(
                    L('💥 ĐỤNG XE GIỮA ĐƯỜNG!', '💥 HIT BY TRAFFIC!'),
                    L(
                      'Đi học trễ mà còn lao ra đường không nhìn xe — bị húc bay thẳng lên nóc tủ luôn rồi Tèo ơi 🤡🚗',
                      'Running late and sprinting into oncoming traffic—Tèo got launched straight into orbit 🤡🚗'
                    )
                  );
                }
              });
              resolve();
              return;
            }

            if (reachedGoal) {
              stop();
              sfx.pickup();
              ctx.run(async () => {
                await ctx.wait(260);
                if (ctx.isFinished()) return;
                onSuccess?.(direction);
                await ctx.wait(60);
              });
              resolve();
              return;
            }

            rafId = requestAnimationFrame(tick);
          };

          rafId = requestAnimationFrame(tick);
          if (ctx.isFinished()) stop();
        })
    );
  };

  return {
    start,
    stop,
    hideUI,
    isActive: () => active,
    hudEl
  };
}
