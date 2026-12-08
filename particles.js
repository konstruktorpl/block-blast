// Dynamic Particle & Shatter Effects for Block Blast!

class FXManager {
  constructor() {
    this.particles = [];
    this.lineBeams = [];
    this.lightningBolts = [];
    this.poppingCells = [];
    this.floatingTexts = [];
    this.cellScores = [];
    this.banners = [];
    this.shakeTime = 0;
    this.shakeMagnitude = 0;

    // Periodically cycling effect modes (numbers, cubes, lightning, fireworks, bubbles, stars)
    this.effectModes = ['numbers', 'cubes', 'lightning', 'fireworks', 'bubbles', 'stars'];
    this.modeIndex = 0;
    this.clearsInCurrentMode = 0;
    this.clearsPerMode = 3; // Rotates every 3 line clear events
  }

  get currentMode() {
    return this.effectModes[this.modeIndex % this.effectModes.length];
  }

  advanceClearMode() {
    this.clearsInCurrentMode++;
    if (this.clearsInCurrentMode >= this.clearsPerMode) {
      this.clearsInCurrentMode = 0;
      this.modeIndex = (this.modeIndex + 1) % this.effectModes.length;
    }
  }

  triggerShake(magnitude = 6, duration = 0.22) {
    this.shakeMagnitude = Math.max(this.shakeMagnitude, magnitude);
    this.shakeTime = Math.max(this.shakeTime, duration);
  }

  spawnCellShatter(cx, cy, cellSize, colorObj, delay = 0) {
    this.poppingCells.push({
      cx,
      cy,
      size: cellSize,
      colorObj,
      delay,
      age: 0,
      duration: 0.22,
      spawnedDebris: false
    });
    if (typeof window !== 'undefined' && window.isHolidaySeason && window.isHolidaySeason() && Math.random() < 0.25) {
      this.particles.push({
        x: cx + (Math.random() - 0.5) * cellSize * 0.6,
        y: cy + (Math.random() - 0.5) * cellSize * 0.4,
        vx: (Math.random() - 0.5) * cellSize * 0.9,
        vy: -cellSize * (0.4 + Math.random() * 0.7),
        gravity: cellSize * 1.4,
        size: 6 + Math.random() * 5,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 3.5,
        color: '#ffffff',
        glow: '#bae6fd',
        age: 0,
        life: 0.75 + Math.random() * 0.35,
        shape: 'snowflake'
      });
    }
  }

  spawnGiftBurst(cx, cy, cellSize) {
    for (let i = 0; i < 8; i++) {
      const angle = (Math.PI * 2 * i) / 8 + (Math.random() - 0.5) * 0.35;
      const speed = cellSize * (1.5 + Math.random() * 1.8);
      const isStar = i % 2 === 0;
      this.particles.push({
        x: cx + (Math.random() - 0.5) * cellSize * 0.25,
        y: cy + (Math.random() - 0.5) * cellSize * 0.25,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - cellSize * 0.55,
        gravity: cellSize * 1.6,
        size: isStar ? (7 + Math.random() * 5) : (8 + Math.random() * 5),
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 5,
        color: isStar ? '#ffe066' : '#ffffff',
        glow: isStar ? '#f59f00' : '#a5f3fc',
        age: 0,
        life: 0.7 + Math.random() * 0.3,
        shape: isStar ? 'star' : 'snowflake'
      });
    }
  }

  spawnHeartSparkle(cx, cy, cellSize, colorObj) {
    for (let i = 0; i < 3; i++) {
      this.particles.push({
        x: cx + (Math.random() - 0.5) * (cellSize * 0.55),
        y: cy + (Math.random() - 0.5) * (cellSize * 0.55),
        vx: (Math.random() - 0.5) * (cellSize * 0.8),
        vy: -cellSize * (0.9 + Math.random() * 1.4),
        gravity: -cellSize * 0.4,
        size: cellSize * (0.14 + Math.random() * 0.12),
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 6,
        color: i === 0 ? '#ffffff' : (colorObj.glow || colorObj.top || colorObj.base),
        glow: colorObj.glow || colorObj.base,
        age: 0,
        life: 0.42 + Math.random() * 0.22,
        shape: i === 0 ? 'star' : 'pixelCube'
      });
    }
  }

  spawnLightning(x1, y1, x2, y2, color = '#00f0ff') {
    const steps = 7;
    const segments = [];
    let curX = x1;
    let curY = y1;
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const nx = -dy / len;
    const ny = dx / len;

    for (let i = 1; i <= steps; i++) {
      const progress = i / steps;
      const targetX = x1 + dx * progress;
      const targetY = y1 + dy * progress;
      const jitter = (i < steps) ? (Math.random() - 0.5) * 20 : 0;
      const jx = targetX + nx * jitter;
      const jy = targetY + ny * jitter;
      segments.push({ x1: curX, y1: curY, x2: jx, y2: jy });
      curX = jx;
      curY = jy;
    }
    this.lightningBolts.push({
      segments,
      color,
      age: 0,
      life: 0.32
    });
  }

  spawnDebrisBurst(cx, cy, cellSize, colorObj) {
    const mode = this.currentMode;

    if (mode === 'numbers') {
      // Numbers mode: subtle golden pop burst
      const count = 6;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.3;
        const speed = (cellSize * 1.5) + Math.random() * (cellSize * 2.2);
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: cellSize * 3.0,
          size: cellSize * (0.10 + Math.random() * 0.10),
          rotation: angle,
          vRot: 0,
          color: i % 2 === 0 ? '#ffd43b' : '#ffffff',
          glow: '#ffd43b',
          age: 0,
          life: 0.4 + Math.random() * 0.2,
          shape: 'spark'
        });
      }
      return;
    }

    if (mode === 'cubes') {
      // Digital dissolve: pixel cubes smoothly drifting straight up like video frame 13
      const count = 7;
      for (let i = 0; i < count; i++) {
        this.particles.push({
          x: cx + (Math.random() - 0.5) * (cellSize * 0.8),
          y: cy + (Math.random() - 0.5) * (cellSize * 0.8),
          vx: (Math.random() - 0.5) * (cellSize * 0.35),
          vy: -cellSize * (1.2 + Math.random() * 2.2),
          gravity: 0,
          size: cellSize * (0.16 + Math.random() * 0.18),
          rotation: 0,
          vRot: 0,
          color: i % 2 === 0 ? (colorObj.top || colorObj.base) : colorObj.base,
          glow: colorObj.glow || colorObj.base,
          age: 0,
          life: 0.55 + Math.random() * 0.25,
          shape: 'pixelCube'
        });
      }
      return;
    }

    if (mode === 'lightning') {
      // Electric lightning mode: crackling zaps and high-speed sparks
      const count = 10;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (cellSize * 3.0) + Math.random() * (cellSize * 4.0);
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: 0,
          size: cellSize * (0.14 + Math.random() * 0.16),
          rotation: angle,
          vRot: (Math.random() - 0.5) * 15,
          color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? '#00f0ff' : '#d946ef'),
          glow: '#00f0ff',
          age: 0,
          life: 0.35 + Math.random() * 0.2,
          shape: 'electricZap'
        });
      }
      return;
    }

    if (mode === 'fireworks') {
      const count = 16;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.2;
        const speed = (cellSize * 3.5) + Math.random() * (cellSize * 4.5);
        this.particles.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          gravity: cellSize * 4.0,
          size: cellSize * (0.12 + Math.random() * 0.14),
          rotation: angle,
          vRot: 0,
          color: i % 2 === 0 ? '#ffffff' : colorObj.base,
          glow: colorObj.glow || '#ffffff',
          age: 0,
          life: 0.5 + Math.random() * 0.25,
          shape: 'spark'
        });
      }
      return;
    }

    if (mode === 'stars') {
      const count = 12;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (cellSize * 2.0) + Math.random() * (cellSize * 3.6);
        this.particles.push({
          x: cx + (Math.random() - 0.5) * (cellSize * 0.2),
          y: cy + (Math.random() - 0.5) * (cellSize * 0.2),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - cellSize * 1.8,
          gravity: cellSize * 7.0,
          size: cellSize * (0.22 + Math.random() * 0.16),
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 12,
          color: i % 3 === 0 ? '#ffd43b' : (i % 2 === 0 ? '#fff3bf' : colorObj.base),
          glow: '#ffd43b',
          age: 0,
          life: 0.6 + Math.random() * 0.3,
          shape: 'star'
        });
      }
      return;
    }

    if (mode === 'bubbles') {
      const count = 10;
      for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = (cellSize * 1.5) + Math.random() * (cellSize * 3.0);
        this.particles.push({
          x: cx + (Math.random() - 0.5) * (cellSize * 0.3),
          y: cy + (Math.random() - 0.5) * (cellSize * 0.3),
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - cellSize * 2.2,
          gravity: cellSize * 2.5,
          size: cellSize * (0.2 + Math.random() * 0.2),
          rotation: 0,
          vRot: 0,
          color: colorObj.top || colorObj.base,
          glow: colorObj.glow,
          age: 0,
          life: 0.55 + Math.random() * 0.25,
          shape: 'bubble'
        });
      }
      return;
    }

    // Default: Classic 3D Cubes
    const count = 8;
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.45;
      const speed = (cellSize * 2.2) + Math.random() * (cellSize * 3.8);
      this.particles.push({
        x: cx + (Math.random() - 0.5) * (cellSize * 0.35),
        y: cy + (Math.random() - 0.5) * (cellSize * 0.35),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - cellSize * 1.4,
        gravity: cellSize * 11.5,
        size: cellSize * (0.16 + Math.random() * 0.16),
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 14,
        color: i % 3 === 0 ? '#ffffff' : (i % 2 === 0 ? colorObj.top : colorObj.base),
        glow: colorObj.glow || colorObj.base,
        age: 0,
        life: 0.45 + Math.random() * 0.28,
        shape: 'cube'
      });
    }
  }

  spawnLineBeam(x, y, w, h, colorHex) {
    this.lineBeams.push({
      x,
      y,
      w,
      h,
      color: colorHex || '#ffffff',
      age: 0,
      life: 0.32
    });
  }

  spawnFloatingScore(x, y, text, color = '#ffd43b', scale = 1) {
    this.floatingTexts.push({
      x,
      y,
      text,
      color,
      scale,
      age: 0,
      life: 0.95
    });
  }

  spawnCellScore(x, y, val, delay = 0) {
    this.cellScores.push({
      x,
      y,
      val,
      delay,
      age: 0,
      life: 0.65
    });
  }

  spawnBanner(title, subtitle = '', color = '#ffd43b', isCombo = false) {
    if (this.banners.length > 1) {
      this.banners.shift();
    }
    this.banners.push({
      title,
      subtitle,
      color,
      isCombo,
      age: 0,
      life: 1.25
    });
  }

  update(dt) {
    if (this.shakeTime > 0) {
      this.shakeTime = Math.max(0, this.shakeTime - dt);
      if (this.shakeTime === 0) this.shakeMagnitude = 0;
    }

    for (let i = this.poppingCells.length - 1; i >= 0; i--) {
      const pc = this.poppingCells[i];
      if (pc.delay > 0) {
        pc.delay -= dt;
        continue;
      }
      if (!pc.spawnedDebris) {
        pc.spawnedDebris = true;
        this.spawnDebrisBurst(pc.cx, pc.cy, pc.size, pc.colorObj);
      }
      pc.age += dt;
      if (pc.age >= pc.duration) {
        this.poppingCells.splice(i, 1);
      }
    }

    for (let i = this.lineBeams.length - 1; i >= 0; i--) {
      const b = this.lineBeams[i];
      b.age += dt;
      if (b.age >= b.life) {
        this.lineBeams.splice(i, 1);
      }
    }

    for (let i = this.lightningBolts.length - 1; i >= 0; i--) {
      const lb = this.lightningBolts[i];
      lb.age += dt;
      if (lb.age >= lb.life) {
        this.lightningBolts.splice(i, 1);
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.rotation += p.vRot * dt;
    }

    for (let i = this.floatingTexts.length - 1; i >= 0; i--) {
      const ft = this.floatingTexts[i];
      ft.age += dt;
      ft.y -= 48 * dt;
      if (ft.age >= ft.life) {
        this.floatingTexts.splice(i, 1);
      }
    }

    for (let i = this.cellScores.length - 1; i >= 0; i--) {
      const cs = this.cellScores[i];
      if (cs.delay > 0) {
        cs.delay -= dt;
        continue;
      }
      cs.age += dt;
      cs.y -= 38 * dt;
      if (cs.age >= cs.life) {
        this.cellScores.splice(i, 1);
      }
    }

    // Delicate ambient sparks along the combo perimeter
    if (window.game && window.game.comboStreak >= 1 && window.game.metrics) {
      const m = window.game.metrics;
      if (Math.random() < 0.20) {
        const edge = Math.floor(Math.random() * 4);
        let sx, sy;
        if (edge === 0) { sx = m.boardX + Math.random() * m.boardSize; sy = m.boardY; }
        else if (edge === 1) { sx = m.boardX + m.boardSize; sy = m.boardY + Math.random() * m.boardSize; }
        else if (edge === 2) { sx = m.boardX + Math.random() * m.boardSize; sy = m.boardY + m.boardSize; }
        else { sx = m.boardX; sy = m.boardY + Math.random() * m.boardSize; }

        const fc = window.game.currentFrameColor;
        const auraStyle = typeof window.game.getActiveComboAuraStyle === 'function'
          ? window.game.getActiveComboAuraStyle()
          : 'aurora';

        let pShape = 'auraSpark';
        const pVx = (Math.random() - 0.5) * 10;
        let pVy = -12 - Math.random() * 12;
        let pSize = 2.0 + Math.random() * 1.8;
        const pLife = 0.55 + Math.random() * 0.30;
        let pColor = Math.random() < 0.7 ? ((fc && fc.glowHex) || '#ff5cb8') : '#ffffff';
        const pGlow = (fc && fc.hex) || '#ff2b85';

        if (auraStyle === 'prism') {
          pShape = 'star';
          pSize = 2.8 + Math.random() * 2.2;
          pVy = -14 - Math.random() * 14;
          const pal = (window.game.theme && window.game.theme.palette) || [];
          if (pal.length > 0 && Math.random() < 0.85) {
            const pc = pal[Math.floor(Math.random() * pal.length)];
            pColor = pc.glow || pc.top || pc.base || pColor;
          }
        } else if (auraStyle === 'embers') {
          pShape = 'auraSpark';
          pSize = 2.2 + Math.random() * 2.2;
          pVy = -18 - Math.random() * 16;
        }

        this.particles.push({
          x: sx,
          y: sy,
          vx: pVx,
          vy: pVy,
          gravity: 0,
          size: pSize,
          rotation: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 3,
          color: pColor,
          glow: pGlow,
          age: 0,
          life: pLife,
          shape: pShape
        });
      }
    }

    for (let i = this.banners.length - 1; i >= 0; i--) {
      const bn = this.banners[i];
      bn.age += dt;
      if (bn.age >= bn.life) {
        this.banners.splice(i, 1);
      }
    }
  }

  draw(ctx, canvasWidth, boardCenterY, themeId) {
    for (const b of this.lineBeams) {
      const t = b.age / b.life;
      const alpha = Math.max(0, 1 - t);
      ctx.save();
      ctx.globalAlpha = alpha * 0.75;
      ctx.fillStyle = b.color;
      ctx.shadowColor = b.color;
      ctx.shadowBlur = 18;
      window.roundRectPath(ctx, b.x, b.y, b.w, b.h, 8);
      ctx.fill();
      ctx.restore();
    }

    for (const lb of this.lightningBolts) {
      const t = lb.age / lb.life;
      const alpha = Math.max(0, 1 - t);
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = lb.color;
      ctx.shadowColor = lb.color;
      ctx.shadowBlur = 14;
      ctx.lineWidth = 3;
      ctx.beginPath();
      for (let i = 0; i < lb.segments.length; i++) {
        const seg = lb.segments[i];
        if (i === 0) ctx.moveTo(seg.x1, seg.y1);
        ctx.lineTo(seg.x2, seg.y2);
      }
      ctx.stroke();

      // White-hot core
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.restore();
    }

    for (const pc of this.poppingCells) {
      const t = Math.max(0, pc.age / pc.duration);
      const scale = pc.delay > 0 ? 1 : (1 + Math.sin(t * Math.PI) * 0.32);
      const alpha = pc.delay > 0 ? 1 : Math.max(0, 1 - t);
      const s = pc.size * scale;
      window.drawStyledBlock(
        ctx,
        pc.cx - s / 2,
        pc.cy - s / 2,
        s,
        pc.colorObj,
        themeId,
        { alpha, pulse: 1 - t }
      );
    }

    for (const p of this.particles) {
      const t = p.age / p.life;
      const alpha = Math.max(0, 1 - t * t);
      const s = p.size * (1 - t * 0.35);
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.color;
      ctx.shadowColor = p.glow;
      ctx.shadowBlur = 6;

      if (p.shape === 'star') {
        ctx.beginPath();
        const spikes = 5;
        const outer = s * 0.6;
        const inner = s * 0.25;
        for (let k = 0; k < spikes * 2; k++) {
          const r = k % 2 === 0 ? outer : inner;
          const a = (k * Math.PI) / spikes;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
      } else if (p.shape === 'spark') {
        ctx.beginPath();
        ctx.ellipse(0, 0, s * 1.5, s * 0.4, 0, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'bubble') {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.arc(-s * 0.2, -s * 0.2, s * 0.15, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'snowflake') {
        const r = s * 0.58;
        const arm = r * 0.62;
        const branch = r * 0.26;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = Math.max(1, s * 0.11);
        ctx.lineCap = 'round';
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (k * Math.PI) / 3;
          const ca = Math.cos(a);
          const sa = Math.sin(a);
          ctx.moveTo(0, 0);
          ctx.lineTo(ca * r, sa * r);
          const bx1 = ca * arm + Math.cos(a + 0.72) * branch;
          const by1 = sa * arm + Math.sin(a + 0.72) * branch;
          const bx2 = ca * arm + Math.cos(a - 0.72) * branch;
          const by2 = sa * arm + Math.sin(a - 0.72) * branch;
          ctx.moveTo(ca * arm, sa * arm);
          ctx.lineTo(bx1, by1);
          ctx.moveTo(ca * arm, sa * arm);
          ctx.lineTo(bx2, by2);
        }
        ctx.stroke();
      } else if (p.shape === 'auraSpark') {
        ctx.beginPath();
        ctx.arc(0, 0, s * 0.55, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'pixelCube') {
        window.roundRectPath(ctx, -s / 2, -s / 2, s, s, 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.fillRect(-s * 0.35, -s * 0.35, s * 0.35, s * 0.35);
      } else if (p.shape === 'electricZap') {
        ctx.beginPath();
        ctx.moveTo(-s * 0.8, -s * 0.2);
        ctx.lineTo(0, -s * 0.4);
        ctx.lineTo(-s * 0.2, s * 0.3);
        ctx.lineTo(s * 0.8, 0);
        ctx.lineWidth = 2.4;
        ctx.strokeStyle = p.color;
        ctx.shadowColor = p.glow;
        ctx.shadowBlur = 8;
        ctx.stroke();
      } else {
        window.roundRectPath(ctx, -s / 2, -s / 2, s, s, Math.max(2, s * 0.22));
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.45)';
        ctx.fillRect(-s * 0.3, -s * 0.3, s * 0.35, s * 0.22);
      }
      ctx.restore();
    }

    for (const ft of this.floatingTexts) {
      const t = ft.age / ft.life;
      const elastic = t < 0.2 ? (t / 0.2) * 1.15 : 1.15 - (t - 0.2) * 0.2;
      const alpha = t > 0.65 ? Math.max(0, 1 - (t - 0.65) / 0.35) : 1;

      ctx.save();
      ctx.translate(ft.x, ft.y);
      ctx.scale(elastic * ft.scale, elastic * ft.scale);
      ctx.globalAlpha = alpha;
      ctx.font = '800 26px "Baloo 2", "Nunito", -apple-system, sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 5;
      ctx.strokeStyle = 'rgba(10, 14, 38, 0.85)';
      ctx.strokeText(ft.text, 0, 0);
      ctx.fillStyle = ft.color;
      ctx.fillText(ft.text, 0, 0);
      ctx.restore();
    }

    for (const cs of this.cellScores) {
      if (cs.delay > 0) continue;
      const t = cs.age / cs.life;
      const alpha = Math.max(0, 1 - t * t);
      const scale = 1 + Math.sin(t * Math.PI) * 0.25;

      ctx.save();
      ctx.translate(cs.x, cs.y);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.font = '800 20px "Baloo 2", "Nunito", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.lineWidth = 4;
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
      ctx.strokeText(`+${cs.val}`, 0, 0);
      ctx.fillStyle = '#ffffff';
      ctx.fillText(`+${cs.val}`, 0, 0);
      ctx.restore();
    }

    for (const bn of this.banners) {
      const t = bn.age / bn.life;
      let scale = 1;
      if (t < 0.16) {
        const p = t / 0.16;
        scale = 0.3 + Math.sin(p * Math.PI * 0.65) * 0.88;
      } else if (t > 0.78) {
        scale = 1 + ((t - 0.78) / 0.22) * 0.2;
      }
      const alpha = t > 0.75 ? Math.max(0, 1 - (t - 0.75) / 0.25) : 1;
      const yOffset = -t * 26;

      ctx.save();
      ctx.translate(canvasWidth / 2, boardCenterY + yOffset);
      ctx.scale(scale, scale);
      ctx.globalAlpha = alpha;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      if (bn.isCombo) {
        // Authentic Block Blast Combo 3D Italic Banner with golden burst glow behind number
        const glowGrad = ctx.createRadialGradient(28, 0, 0, 28, 0, 60);
        glowGrad.addColorStop(0, 'rgba(255, 235, 59, 0.9)');
        glowGrad.addColorStop(0.5, 'rgba(255, 214, 0, 0.5)');
        glowGrad.addColorStop(1, 'rgba(255, 214, 0, 0)');
        ctx.fillStyle = glowGrad;
        ctx.beginPath();
        ctx.arc(28, 0, 60, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = 'italic 900 48px "Baloo 2", "Nunito", -apple-system, sans-serif';
        ctx.lineWidth = 10;
        ctx.strokeStyle = '#103314';
        ctx.shadowColor = 'rgba(0, 0, 0, 0.55)';
        ctx.shadowBlur = 8;
        ctx.strokeText(bn.title, 0, 0);

        ctx.fillStyle = '#d2fba4';
        ctx.fillText(bn.title, 0, 0);

        if (bn.subtitle) {
          ctx.font = 'italic 800 20px "Baloo 2", "Nunito", sans-serif';
          ctx.lineWidth = 5;
          ctx.strokeStyle = '#103314';
          ctx.strokeText(bn.subtitle, 0, 36);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(bn.subtitle, 0, 36);
        }
      } else {
        ctx.font = '800 36px "Baloo 2", "Nunito", -apple-system, sans-serif';
        ctx.lineWidth = 8;
        ctx.strokeStyle = 'rgba(8, 12, 34, 0.92)';
        ctx.strokeText(bn.title, 0, 0);

        const grad = ctx.createLinearGradient(0, -18, 0, 18);
        grad.addColorStop(0, '#ffffff');
        grad.addColorStop(0.45, bn.color);
        grad.addColorStop(1, '#ff922b');
        ctx.fillStyle = grad;
        ctx.fillText(bn.title, 0, 0);

        if (bn.subtitle) {
          ctx.font = '800 19px "Baloo 2", "Nunito", -apple-system, sans-serif';
          ctx.lineWidth = 5;
          ctx.strokeText(bn.subtitle, 0, 32);
          ctx.fillStyle = '#ffffff';
          ctx.fillText(bn.subtitle, 0, 32);
        }
      }

      ctx.restore();
    }
  }
}

window.FXManager = FXManager;
