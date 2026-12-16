import React, { useEffect, useRef, useState } from 'react';

const CALLIGRAPHY_STROKES = [
  { d: 'M 108 78 C 122 118, 136 160, 148 182 C 162 156, 186 102, 204 74', width: 9.5, weight: 1.0 },
  {
    d: 'M 216 134 C 213 156, 213 178, 223 179 C 234 179, 245 154, 252 135 C 249 156, 247 178, 248 179 C 254 150, 268 133, 279 135 C 289 137, 284 177, 295 179 C 308 179, 322 146, 336 135 C 344 130, 350 133, 347 139 C 338 131, 319 139, 319 160 C 319 180, 344 182, 362 164 C 378 154, 394 142, 389 133 C 380 127, 364 141, 366 162 C 368 180, 394 182, 412 158 C 418 144, 421 134, 419 179 C 425 150, 440 133, 451 135 C 461 137, 455 177, 467 179 C 481 179, 497 148, 507 110 C 512 90, 516 74, 514 76 C 508 112, 502 164, 514 179 C 524 183, 538 171, 548 158',
    width: 8.5,
    weight: 3.4,
  },
  { d: 'M 222 106 C 225 103, 229 106, 226 110', width: 10.5, weight: 0.18 },
  { d: 'M 490 113 Q 518 108, 542 111', width: 7.5, weight: 0.35 },
  {
    d: 'M 648 92 C 640 71, 604 72, 588 106 C 571 141, 582 182, 619 180 C 641 179, 657 166, 668 151',
    width: 9.5,
    weight: 1.15,
  },
  {
    d: 'M 708 140 C 700 128, 675 132, 671 156 C 667 179, 690 181, 706 155 C 708 145, 706 177, 718 179 C 731 179, 748 144, 760 102 C 769 73, 779 70, 773 96 C 765 134, 750 186, 742 214 C 736 229, 724 221, 734 201 C 744 183, 766 171, 784 161 C 800 155, 818 143, 812 133 C 802 127, 786 141, 788 162 C 790 180, 818 182, 844 163',
    width: 8.5,
    weight: 2.3,
  },
  { d: 'M 742 141 Q 764 137, 782 139', width: 7.2, weight: 0.32 },
  { d: 'M 156 208 Q 490 191, 834 205', width: 5.5, weight: 0.95, isOchre: true },
];

const SURROUND_OBJECTS = [
  { id: 'vangogh', src: '/objects/vangogh-frame.png', alt: 'Van Gogh Painting', size: 255 },
  { id: 'jazz', src: '/objects/jazz-edison.png', alt: 'Antique Edison Phonograph', size: 245 },
  { id: 'bookshelf', src: '/objects/bookshelf.png', alt: 'Cafe Bookshelf', size: 245 },
  { id: 'paintbrush', src: '/objects/paintbrush.png', alt: 'Artist Paintbrush', size: 215 },
  { id: 'vase', src: '/objects/mud-vase.png', alt: 'Thrown Clay Vase', size: 210 },
];

// 6 Living Van Gogh Celestial Star-Eddies & Crescent Moon Nebulae across the painted sky
const CELESTIAL_EDDIES = [
  { nx: 0.28, ny: -0.24, rScale: 0.16, dir: 1, isMoon: true, core: '#FFE168', rings: ['#FFD24C', '#FFF5C8', '#4F8FE8', '#1D4E9E'] },
  { nx: -0.31, ny: -0.22, rScale: 0.14, dir: -1, isMoon: false, core: '#FFF8D6', rings: ['#FFE47A', '#73B2FA', '#2964BD', '#133575'] },
  { nx: -0.14, ny: 0.19, rScale: 0.12, dir: 1, isMoon: false, core: '#FFD859', rings: ['#F2A92C', '#FFE999', '#389894', '#1A478F'] },
  { nx: 0.24, ny: 0.22, rScale: 0.13, dir: -1, isMoon: false, core: '#FFF5CC', rings: ['#FFD447', '#5CA0F2', '#2154A6', '#0E285C'] },
  { nx: 0.0, ny: -0.33, rScale: 0.10, dir: 1, isMoon: false, core: '#FFFBEA', rings: ['#FFE270', '#8CC4FF', '#2E6BC7'] },
  { nx: -0.38, ny: 0.08, rScale: 0.11, dir: -1, isMoon: false, core: '#FFE066', rings: ['#F5B038', '#429B95', '#1B4994'] },
];

// Pre-bake tiny 96x96 offscreen radial glow sprites so additive bloom costs ~0.04ms instead of CPU shadowBlur!
function createGlowSprite(innerHex, midHex, outerRgb) {
  const c = document.createElement('canvas');
  c.width = 96;
  c.height = 96;
  const gctx = c.getContext('2d');
  if (!gctx) return c;
  const grad = gctx.createRadialGradient(48, 48, 2, 48, 48, 48);
  grad.addColorStop(0, innerHex);
  grad.addColorStop(0.32, midHex);
  grad.addColorStop(0.68, `rgba(${outerRgb}, 0.22)`);
  grad.addColorStop(1, `rgba(${outerRgb}, 0)`);
  gctx.fillStyle = grad;
  gctx.fillRect(0, 0, 96, 96);
  return c;
}

// Deterministic 110 flowing *Starry Night* S-current wind ribbons across the cosmos
const WIND_STREAM_RIBBONS = Array.from({ length: 110 }, (_, i) => {
  const palette = [
    '#173D85',
    '#2155AD',
    '#3474D1',
    '#66A8F0',
    '#2F8F8B',
    '#F2B838',
    '#FFE47A',
    '#FFF6D6',
  ];
  const h1 = ((i * 37 + 11) % 97) / 97;
  const h2 = ((i * 53 + 29) % 89) / 89;
  return {
    lane: (i / 110) * 2 - 1, // -1 .. 1 vertical band
    phase: h1 * Math.PI * 2,
    speed: 0.55 + h2 * 0.85,
    len: 0.08 + h1 * 0.11,
    thick: 3.5 + h2 * 7.5,
    amp: 0.09 + (i % 5) * 0.032,
    color: palette[i % palette.length],
  };
});

// Deterministic 58 3D-drifting Painterly Relics: Golden Sunflower Blooms, Petals, 8-Ray Stars & Jazz Notes
const PAINTERLY_RELICS = Array.from({ length: 58 }, (_, i) => {
  const h1 = ((i * 41 + 7) % 101) / 101;
  const h2 = ((i * 67 + 19) % 103) / 103;
  const h3 = ((i * 29 + 3) % 79) / 79;
  const types = ['petal', 'petal', 'star', 'sunflower', 'petal', 'note'];
  const angle = (i / 58) * Math.PI * 2 + h1 * 0.5;
  const radius = 0.11 + h2 * 0.55;
  return {
    type: types[i % types.length],
    x3d: Math.cos(angle) * radius,
    y3d: Math.sin(angle) * radius,
    zOffset: h3,
    spinSpeed: (i % 2 === 0 ? 1 : -1) * (1.4 + h1 * 2.6),
    baseRot: h2 * Math.PI * 2,
    size: 11 + h1 * 18,
    hueShift: i % 3 === 0 ? '#FFB82E' : i % 3 === 1 ? '#FFE066' : '#E88B1E',
  };
});

function drawSunflowerBloom(ctx, size) {
  const petals = 12;
  for (let k = 0; k < petals; k += 1) {
    const a = (k / petals) * Math.PI * 2;
    ctx.save();
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.22);
    ctx.quadraticCurveTo(size * 0.22, -size * 0.68, 0, -size * 1.05);
    ctx.quadraticCurveTo(-size * 0.22, -size * 0.68, 0, -size * 0.22);
    ctx.fillStyle = k % 2 === 0 ? '#FFC933' : '#EAA01C';
    ctx.fill();
    ctx.restore();
  }
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.3, 0, Math.PI * 2);
  ctx.fillStyle = '#4A2508';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 0, size * 0.19, 0, Math.PI * 2);
  ctx.strokeStyle = '#C97A16';
  ctx.lineWidth = Math.max(1, size * 0.07);
  ctx.stroke();
}

function drawSunflowerPetal(ctx, size, fill) {
  ctx.beginPath();
  ctx.moveTo(0, -size);
  ctx.bezierCurveTo(size * 0.52, -size * 0.38, size * 0.44, size * 0.52, 0, size);
  ctx.bezierCurveTo(-size * 0.44, size * 0.52, -size * 0.52, -size * 0.38, 0, -size);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, -size * 0.72);
  ctx.lineTo(0, size * 0.68);
  ctx.strokeStyle = '#FFF3B0';
  ctx.lineWidth = Math.max(1, size * 0.09);
  ctx.stroke();
}

function drawEightPointStar(ctx, size) {
  ctx.fillStyle = '#FFF9DC';
  for (let r = 0; r < 2; r += 1) {
    ctx.save();
    if (r === 1) {
      ctx.rotate(Math.PI / 4);
      ctx.scale(0.62, 0.62);
    }
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.14, -size * 0.14, size, 0);
    ctx.quadraticCurveTo(size * 0.14, size * 0.14, 0, size);
    ctx.quadraticCurveTo(-size * 0.14, size * 0.14, -size, 0);
    ctx.quadraticCurveTo(-size * 0.14, -size * 0.14, 0, -size);
    ctx.fill();
    ctx.restore();
  }
}

export default function EntranceSequence({ copy, onFinish }) {
  const [stage, setStage] = useState('brush');
  const [brushTip, setBrushTip] = useState({ x: 108, y: 78, angle: -18, lift: 0, visible: false });
  const [surroundYaw, setSurroundYaw] = useState(-Math.PI * 2.55);

  const pathRefs = useRef([]);
  const portalCanvasRef = useRef(null);
  const vangoghImgRef = useRef(null);
  const sampledStrokesRef = useRef([]);
  const glowSpritesRef = useRef(null);
  const rafRef = useRef(null);
  const finishedRef = useRef(false);

  const completeIntro = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    onFinish();
  };

  // Pre-bake additive glow sprites + sample ~728 3D pigment strokes from Van Gogh's canvas ONCE at mount
  useEffect(() => {
    glowSpritesRef.current = {
      gold: createGlowSprite('#FFFDF0', 'rgba(255, 212, 77, 0.75)', '235, 158, 36'),
      star: createGlowSprite('#FFFFFF', 'rgba(255, 240, 175, 0.72)', '120, 180, 255'),
      cobalt: createGlowSprite('rgba(135, 195, 255, 0.85)', 'rgba(45, 108, 212, 0.52)', '18, 56, 138'),
    };

    const img = new Image();
    img.src = '/objects/vangogh-frame.png';
    img.onload = () => {
      vangoghImgRef.current = img;
      const cols = 26;
      const rows = 28;
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const octx = off.getContext('2d');
      if (!octx) return;
      // Sample the rich interior oil canvas (inset slightly past outer frame border for vivid blues & golds!)
      const insetX = img.naturalWidth * 0.11;
      const insetY = img.naturalHeight * 0.11;
      octx.drawImage(
        img,
        insetX,
        insetY,
        img.naturalWidth - insetX * 2,
        img.naturalHeight - insetY * 2,
        0,
        0,
        cols,
        rows
      );
      const data = octx.getImageData(0, 0, cols, rows).data;
      const strokes = [];

      for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
          const i = (r * cols + c) * 4;
          if (data[i + 3] < 80) continue;
          const nx = (c + 0.5) / cols - 0.5;
          const ny = (r + 0.5) / rows - 0.5;
          const dist = Math.max(0.05, Math.hypot(nx, ny));
          const angle = Math.atan2(ny, nx);

          // Boost saturation slightly so Van Gogh's cobalt blues, viridian teals & cadmium yellows sing in the dark cosmos!
          const rr = data[i];
          const gg = data[i + 1];
          const bb = data[i + 2];
          const isGold = rr > bb + 18;
          const swirlDir = isGold ? 1 : -1;
          const hash = ((r * 19 + c * 37) % 29) / 29;
          const depthSeed = ((r * 43 + c * 17) % 61) / 61;

          strokes.push({
            nx,
            ny,
            dist,
            angle,
            isGold,
            swirlSpin: swirlDir * (2.2 + hash * 2.1),
            zSeed: depthSeed,
            thick: 9 + hash * 19,
            arcSpan: 0.22 + hash * 0.36,
            color: isGold
              ? `rgb(${Math.min(255, rr + 24)}, ${Math.min(255, gg + 14)}, ${Math.max(0, bb - 10)})`
              : `rgb(${Math.max(0, rr - 8)}, ${Math.min(255, gg + 16)}, ${Math.min(255, bb + 34)})`,
          });
        }
      }
      sampledStrokesRef.current = strokes;
    };
  }, []);

  // Master Stage Timeline (Act 1: 0-3.55s -> Act 2: 3.55-6.75s -> Act 3 Godly Portal Dive: 6.75s-12.50s)
  useEffect(() => {
    const tDissolve = setTimeout(() => setStage('dissolve'), 3050);
    const tSpin = setTimeout(() => setStage('spin'), 3550);
    const tMorph = setTimeout(() => setStage('morph'), 6750);
    const tSafetyFinish = setTimeout(() => completeIntro(), 12650);

    return () => {
      clearTimeout(tDissolve);
      clearTimeout(tSpin);
      clearTimeout(tMorph);
      clearTimeout(tSafetyFinish);
    };
  }, []);

  // ACT 1: Pure hardware-accelerated SVG path dashoffset + brush tip tracking
  useEffect(() => {
    if (stage !== 'brush') return undefined;
    const paths = pathRefs.current.filter(Boolean);
    if (!paths.length) return undefined;

    const lengths = paths.map((p) => p.getTotalLength());
    paths.forEach((p, idx) => {
      p.style.strokeDasharray = `${lengths[idx]}`;
      p.style.strokeDashoffset = `${lengths[idx]}`;
    });

    const totalWeight = CALLIGRAPHY_STROKES.reduce((acc, s) => acc + s.weight, 0);
    const writeDuration = 2550;
    const startDelay = 140;
    const t0 = performance.now();

    const stepBrush = (now) => {
      const elapsed = now - t0 - startDelay;
      if (elapsed < 0) {
        rafRef.current = requestAnimationFrame(stepBrush);
        return;
      }

      const norm = Math.min(1, elapsed / writeDuration);
      const targetW = norm * totalWeight;
      let accumW = 0;
      let activeIdx = CALLIGRAPHY_STROKES.length - 1;
      let localFrac = 1;

      for (let i = 0; i < CALLIGRAPHY_STROKES.length; i += 1) {
        const w = CALLIGRAPHY_STROKES[i].weight;
        if (targetW <= accumW + w) {
          activeIdx = i;
          localFrac = (targetW - accumW) / w;
          break;
        }
        accumW += w;
      }

      paths.forEach((p, idx) => {
        if (idx < activeIdx) {
          p.style.strokeDashoffset = '0';
        } else if (idx === activeIdx) {
          const easedLocal =
            localFrac < 0.5 ? 2 * localFrac * localFrac : 1 - Math.pow(-2 * localFrac + 2, 2) / 2;
          const len = lengths[idx];
          const drawn = len * easedLocal;
          p.style.strokeDashoffset = `${Math.max(0, len - drawn)}`;

          const pt = p.getPointAtLength(drawn);
          const ahead = p.getPointAtLength(Math.min(len, drawn + 4));
          const strokeAngle = (Math.atan2(ahead.y - pt.y, ahead.x - pt.x) * 180) / Math.PI;
          const wristTilt = Math.max(-28, Math.min(16, strokeAngle * 0.22 - 8));
          const edgeLift = localFrac > 0.93 || localFrac < 0.05 ? -8 : 0;

          setBrushTip({
            x: pt.x,
            y: pt.y,
            angle: wristTilt,
            lift: edgeLift,
            visible: norm < 0.995,
          });
        } else {
          p.style.strokeDashoffset = `${lengths[idx]}`;
        }
      });

      if (norm < 1) {
        rafRef.current = requestAnimationFrame(stepBrush);
      } else {
        setBrushTip((prev) => ({ ...prev, visible: false }));
      }
    };

    rafRef.current = requestAnimationFrame(stepBrush);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [stage]);

  // ACT 2: Ringless First-Person 360° Surround Spin
  useEffect(() => {
    if (stage !== 'spin') return undefined;

    const spinDuration = 3100;
    const startYaw = -Math.PI * 2.55;
    const t0 = performance.now();

    const tickSpin = (now) => {
      const t = Math.min(1, (now - t0) / spinDuration);
      const eased = 1 - Math.pow(1 - t, 3.8);
      setSurroundYaw(startYaw * (1 - eased));
      if (t < 1) {
        rafRef.current = requestAnimationFrame(tickSpin);
      }
    };

    rafRef.current = requestAnimationFrame(tickSpin);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [stage]);

  // ACT 3: 5.7-SECOND GODLY MULTI-PHASE VAN GOGH COSMIC PORTAL ODYSSEY (Zero React re-renders, locked 60-120fps GPU Canvas!)
  useEffect(() => {
    if (stage !== 'morph') return undefined;

    const canvas = portalCanvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return undefined;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    const cw = window.innerWidth;
    const ch = window.innerHeight;
    canvas.width = Math.round(cw * dpr);
    canvas.height = Math.round(ch * dpr);

    const img = vangoghImgRef.current;
    const strokes = sampledStrokesRef.current;
    const glows = glowSpritesRef.current;
    const morphDuration = 5700;
    const t0 = performance.now();

    const tickPortal = (now) => {
      const p = Math.min(1, (now - t0) / morphDuration);
      const sec = (now - t0) * 0.001;

      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, cw, ch);

      const cx = cw * 0.5;
      const cy = ch * 0.5;
      const diagR = Math.hypot(cx, cy);

      // ======================================================================
      // 1. SEAMLESS GALLERY-TO-STARRY-COSMOS SKY TRANSITION
      // Starts at exact #FAF7F0 (p=0) so handoff from Act 2 has 0px/0ms seam,
      // then plunges into deep Van Gogh Midnight Prussian-Indigo (#050E24 -> #112C63)!
      // ======================================================================
      const nightPlunge = Math.min(1, Math.pow(p / 0.21, 1.15));
      ctx.fillStyle = '#FAF7F0';
      ctx.fillRect(0, 0, cw, ch);

      if (nightPlunge > 0.005) {
        ctx.save();
        ctx.globalAlpha = nightPlunge;
        const skyGrad = ctx.createRadialGradient(cx, cy, 12, cx, cy, diagR * 1.08);
        skyGrad.addColorStop(0, '#1B3F82');
        skyGrad.addColorStop(0.38, '#0D234F');
        skyGrad.addColorStop(0.75, '#071430');
        skyGrad.addColorStop(1, '#040A1A');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
      }

      // Additive Golden Portal Aura swelling behind the painting as the frame awakens
      if (glows?.gold && p < 0.85) {
        const auraR = diagR * (0.28 + Math.sin(p * Math.PI) * 0.62);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = Math.min(0.68, p * 2.4) * (p > 0.72 ? 1 - (p - 0.72) / 0.16 : 1);
        ctx.drawImage(glows.gold, cx - auraR, cy - auraR, auraR * 2, auraR * 2);
        ctx.restore();
      }

      // ======================================================================
      // 2. THE ROLLING *STARRY NIGHT* S-CURRENT WIND RIVER (p = 0.08 -> 0.94)
      // 110 undulating impasto ribbons sweeping across the deep Prussian sky!
      // ======================================================================
      if (p > 0.07) {
        const windIn = Math.min(1, (p - 0.07) / 0.18);
        const windOut = p > 0.84 ? Math.max(0, 1 - (p - 0.84) / 0.16) : 1;
        ctx.save();
        ctx.globalAlpha = windIn * windOut * 0.74;
        ctx.lineCap = 'round';

        for (let w = 0; w < WIND_STREAM_RIBBONS.length; w += 1) {
          const rb = WIND_STREAM_RIBBONS[w];
          // Flow left-to-right in a lush Van Gogh double S-wave while parting outward near climax
          const flowT = (rb.phase / (Math.PI * 2) + sec * 0.19 * rb.speed) % 1;
          const x0 = (flowT * 1.32 - 0.16) * cw;
          const xMid = x0 + rb.len * cw * 0.5;
          const x1 = x0 + rb.len * cw;

          const sWave0 =
            Math.sin((x0 / cw) * Math.PI * 2.4 + sec * 1.45 + rb.lane * 1.6) * (ch * rb.amp) +
            Math.cos((x0 / cw) * Math.PI * 1.2 - sec * 0.9) * (ch * 0.05);
          const sWaveMid =
            Math.sin((xMid / cw) * Math.PI * 2.4 + sec * 1.45 + rb.lane * 1.6) * (ch * rb.amp) +
            Math.cos((xMid / cw) * Math.PI * 1.2 - sec * 0.9) * (ch * 0.05);
          const sWave1 =
            Math.sin((x1 / cw) * Math.PI * 2.4 + sec * 1.45 + rb.lane * 1.6) * (ch * rb.amp) +
            Math.cos((x1 / cw) * Math.PI * 1.2 - sec * 0.9) * (ch * 0.05);

          const baseY = cy + rb.lane * ch * 0.48;
          ctx.strokeStyle = rb.color;
          ctx.lineWidth = rb.thick * (0.85 + p * 0.55);
          ctx.beginPath();
          ctx.moveTo(x0, baseY + sWave0);
          ctx.quadraticCurveTo(xMid, baseY + sWaveMid, x1, baseY + sWave1);
          ctx.stroke();
        }
        ctx.restore();
      }

      // ======================================================================
      // 3. SIX LIVING CELESTIAL STAR-EDDIES & SCULPTED CRESCENT MOON NEBULA
      // Expanding outward in 3D parallax as you fly deeper into the painting!
      // ======================================================================
      if (p > 0.11) {
        const eddyFade = Math.min(1, (p - 0.11) / 0.18) * (p > 0.86 ? Math.max(0, 1 - (p - 0.86) / 0.14) : 1);
        const parallaxPush = 0.72 + Math.pow(Math.max(0, p - 0.11) / 0.89, 1.45) * 1.45;

        ctx.save();
        ctx.lineCap = 'round';
        for (let e = 0; e < CELESTIAL_EDDIES.length; e += 1) {
          const ed = CELESTIAL_EDDIES[e];
          const swirlAngle = Math.atan2(ed.ny, ed.nx) + p * 0.42 * ed.dir;
          const distFromCenter = Math.hypot(ed.nx, ed.ny) * parallaxPush;
          const ex = cx + Math.cos(swirlAngle) * distFromCenter * cw;
          const ey = cy + Math.sin(swirlAngle) * distFromCenter * ch;
          const maxEddyR = Math.min(cw, ch) * ed.rScale * (0.78 + p * 0.75);

          // Additive radiant starlight halo sprite
          if (glows) {
            ctx.save();
            ctx.globalCompositeOperation = 'lighter';
            ctx.globalAlpha = eddyFade * (0.68 + Math.sin(sec * 3.4 + e) * 0.18);
            const haloSize = maxEddyR * 2.5;
            ctx.drawImage(
              ed.isMoon ? glows.gold : glows.star,
              ex - haloSize * 0.5,
              ey - haloSize * 0.5,
              haloSize,
              haloSize
            );
            ctx.restore();
          }

          // 24 Concentric Rotating Impasto Oil Dashes orbiting each Star / Moon!
          ctx.globalAlpha = eddyFade * 0.92;
          for (let ring = 0; ring < 4; ring += 1) {
            const rRad = maxEddyR * (0.28 + ring * 0.23);
            const segs = 6 + ring * 3;
            const ringRot = sec * (1.25 - ring * 0.2) * ed.dir + ring * 0.7;
            ctx.strokeStyle = ed.rings[ring % ed.rings.length];
            ctx.lineWidth = (5.5 - ring * 0.8) * (0.85 + p * 0.4);

            for (let s = 0; s < segs; s += 1) {
              const a0 = ringRot + (s / segs) * Math.PI * 2;
              const a1 = a0 + ((Math.PI * 2) / segs) * 0.58;
              ctx.beginPath();
              ctx.arc(ex, ey, rRad, a0, a1);
              ctx.stroke();
            }
          }

          // Sculpted Van Gogh Golden Crescent Moon vs Pulsing Star Core
          if (ed.isMoon) {
            const mr = maxEddyR * 0.24;
            ctx.save();
            ctx.translate(ex, ey);
            ctx.rotate(-0.35 + p * 0.3);
            ctx.beginPath();
            ctx.arc(0, 0, mr, 0.35, Math.PI * 2 - 0.35);
            ctx.arc(mr * 0.44, -mr * 0.14, mr * 0.82, Math.PI * 2 - 0.45, 0.45, true);
            ctx.closePath();
            ctx.fillStyle = '#FFE055';
            ctx.fill();
            ctx.restore();
          } else {
            ctx.beginPath();
            ctx.arc(ex, ey, maxEddyR * 0.14, 0, Math.PI * 2);
            ctx.fillStyle = ed.core;
            ctx.fill();
          }
        }
        ctx.restore();
      }

      // ======================================================================
      // 4. PHASE I THRESHOLD: LIQUID WAVE-RIPPLING VAN GOGH PAINTING & GILT FRAME
      // Starts at exact 285.6px (matching end of Act 2 spin!), swells 5x toward camera
      // while 80 oil-wave slices ripple, twist, and melt into the 3D vortex!
      // ======================================================================
      if (img && p < 0.39) {
        const mp = p / 0.39; // 0 -> 1 over first ~2.22 seconds
        const sliceCount = 80;
        const baseObjScale = cw < 640 ? Math.max(0.56, cw / 660) : 1;
        const zoom = 1.12 + Math.pow(mp, 2.05) * (cw < 640 ? 4.4 : 5.4);
        const drawW = 255 * baseObjScale * zoom;
        const drawH = drawW * (img.naturalHeight / Math.max(1, img.naturalWidth));
        const sliceSrcH = img.naturalHeight / sliceCount;
        const sliceDstH = drawH / sliceCount;

        // Smooth ramp from 0px at p=0 (seamless!) up to full liquid oil-paint waves
        const waveAmp = Math.pow(mp, 1.65) * (cw < 640 ? 128 : 220);
        const imgAlpha = mp < 0.52 ? 1 : Math.max(0, 1 - (mp - 0.52) / 0.48);

        // Expanding golden brush-ring ripples radiating from the frame as it liquefies
        ctx.save();
        for (let ring = 0; ring < 3; ring += 1) {
          const rp = (mp * 1.4 + ring * 0.33) % 1;
          const rr = drawW * (0.48 + rp * 0.85);
          ctx.globalAlpha = (1 - rp) * Math.min(1, mp * 3) * 0.55;
          ctx.strokeStyle = ring % 2 === 0 ? '#FFD44D' : '#63A8F5';
          ctx.lineWidth = 3.5 * (1 - rp * 0.5);
          ctx.setLineDash([18, 14]);
          ctx.beginPath();
          ctx.arc(cx, cy, rr, rp * 2, rp * 2 + Math.PI * 2);
          ctx.stroke();
        }
        ctx.setLineDash([]);
        ctx.restore();

        ctx.save();
        ctx.globalAlpha = imgAlpha;
        for (let s = 0; s < sliceCount; s += 1) {
          const frac = s / sliceCount;
          const distFromMid = Math.abs(frac - 0.5) * 2;
          const waveX =
            Math.sin(frac * Math.PI * 6 + sec * 6.2) * waveAmp +
            Math.cos(frac * Math.PI * 3 - sec * 4.5) * (waveAmp * 0.48);
          const breathStretch = 1 + Math.sin(frac * Math.PI * 4 + sec * 5.2) * (mp * 0.58) + distFromMid * mp * 0.25;
          const stretchW = drawW * breathStretch;

          ctx.drawImage(
            img,
            0,
            s * sliceSrcH,
            img.naturalWidth,
            sliceSrcH + 0.9,
            cx - stretchW * 0.5 + waveX,
            cy - drawH * 0.5 + s * sliceDstH,
            stretchW,
            sliceDstH + 1.4
          );
        }
        ctx.restore();
      }

      // ======================================================================
      // 5. TRUE-3D Z-DEPTH WARP TUNNEL OF SAMPLED PAINTING PIGMENTS (~720 STROKES!)
      // Streams continuously toward & past the viewer in 3D perspective (p = 0.10 -> 0.98)
      // ======================================================================
      if (strokes.length && p > 0.09) {
        const tp = Math.min(1, (p - 0.09) / 0.91);
        const tunnelFadeIn = Math.min(1, tp / 0.16);
        const tunnelFadeOut = p > 0.9 ? Math.max(0, 1 - (p - 0.9) / 0.1) : 1;
        // Warp speed accelerates smoothly through the middle of the painting flight!
        const zTravel = Math.pow(tp, 1.25) * 2.35;

        ctx.save();
        ctx.lineCap = 'round';

        for (let i = 0; i < strokes.length; i += 1) {
          const st = strokes[i];
          // Continuous 3D z coordinate wrapping from 1.0 (deep horizon) -> 0.05 (rushing past camera!)
          let z = (st.zSeed - zTravel) % 1;
          if (z < 0) z += 1;
          z = 0.055 + z * 0.945;

          const persp = 0.24 / z;
          const orbitRadius = (0.12 + st.dist * 0.88) * diagR * persp;
          if (orbitRadius > diagR * 1.42 || orbitRadius < 6) continue;

          const depthAlpha =
            (z > 0.82 ? (1 - z) / 0.18 : 1) *
            (z < 0.14 ? (z - 0.055) / 0.085 : 1);

          const theta = st.angle + (1 - z) * st.swirlSpin * 0.85 + sec * (st.isGold ? 0.55 : -0.62);
          const span = st.arcSpan * (0.45 + (1 - z) * 0.95);

          ctx.globalAlpha = tunnelFadeIn * tunnelFadeOut * depthAlpha * 0.92;
          ctx.strokeStyle = st.color;
          ctx.lineWidth = Math.min(44, st.thick * persp * 0.68);
          ctx.beginPath();
          if (st.swirlSpin >= 0) {
            ctx.arc(cx, cy, orbitRadius, theta - span * 0.5, theta + span * 0.5);
          } else {
            ctx.arc(cx, cy, orbitRadius, theta + span * 0.5, theta - span * 0.5, true);
          }
          ctx.stroke();
        }
        ctx.restore();
      }

      // ======================================================================
      // 6. DRIFTING 3D PAINTERLY RELICS: SUNFLOWERS, GOLDEN PETALS, 8-RAY STARS & JAZZ NOTES
      // ======================================================================
      if (p > 0.16 && p < 0.96) {
        const rp = (p - 0.16) / 0.8;
        const relicMasterAlpha =
          Math.min(1, rp / 0.15) * (rp > 0.82 ? Math.max(0, 1 - (rp - 0.82) / 0.18) : 1);

        ctx.save();
        for (let r = 0; r < PAINTERLY_RELICS.length; r += 1) {
          const rel = PAINTERLY_RELICS[r];
          let z = (rel.zOffset - rp * 1.75) % 1;
          if (z < 0) z += 1;
          z = 0.08 + z * 0.92;

          const persp = 0.34 / z;
          const spiralTurn = (1 - z) * 1.1 * (r % 2 === 0 ? 1 : -1);
          const cosT = Math.cos(spiralTurn);
          const sinT = Math.sin(spiralTurn);
          const rx = rel.x3d * cosT - rel.y3d * sinT;
          const ry = rel.x3d * sinT + rel.y3d * cosT;

          const sx = cx + rx * diagR * persp;
          const sy = cy + ry * diagR * persp;
          if (sx < -80 || sx > cw + 80 || sy < -80 || sy > ch + 80) continue;

          const zAlpha = (z > 0.8 ? (1 - z) / 0.2 : 1) * (z < 0.18 ? (z - 0.08) / 0.1 : 1);
          const drawScale = Math.min(2.8, persp * 0.78);

          ctx.save();
          ctx.translate(sx, sy);
          ctx.rotate(rel.baseRot + sec * rel.spinSpeed);
          ctx.scale(drawScale, drawScale);
          ctx.globalAlpha = relicMasterAlpha * zAlpha * 0.95;

          if (rel.type === 'sunflower') {
            drawSunflowerBloom(ctx, rel.size * 1.15);
          } else if (rel.type === 'petal') {
            drawSunflowerPetal(ctx, rel.size * 0.85, rel.hueShift);
          } else if (rel.type === 'star') {
            if (glows?.gold) {
              ctx.drawImage(glows.gold, -rel.size * 1.6, -rel.size * 1.6, rel.size * 3.2, rel.size * 3.2);
            }
            drawEightPointStar(ctx, rel.size * 0.78);
          } else if (rel.type === 'note') {
            ctx.font = `700 ${Math.round(rel.size * 1.45)}px Georgia, serif`;
            ctx.fillStyle = '#FFE47A';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(r % 2 === 0 ? '♪' : '♫', 0, 0);
          }
          ctx.restore();
        }
        ctx.restore();
      }

      // ======================================================================
      // 7. PHASE III CLIMAX (p = 0.68 -> 1.00): CELESTIAL GOLDEN STARBURST &
      //    FEATHERED PORTAL IRIS CARVING OPEN DIRECTLY INTO VINCENT CAFE!
      // ======================================================================
      if (p > 0.56 && p < 0.82 && glows?.gold) {
        // Warm divine starlight swell at the heart of the tunnel right before the sanctuary opens
        const swell = Math.sin(((p - 0.56) / 0.26) * Math.PI);
        const burstR = diagR * (0.22 + swell * 0.55);
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        ctx.globalAlpha = swell * 0.85;
        ctx.drawImage(glows.gold, cx - burstR, cy - burstR, burstR * 2, burstR * 2);
        ctx.restore();
      }

      if (p > 0.68) {
        const openT = (p - 0.68) / 0.32; // 0 -> 1 over final ~1.82 seconds
        const openEase = Math.pow(openT, 1.55);
        const innerClearR = openEase * diagR * 1.16;
        const outerFeatherR = innerClearR + diagR * 0.24 + 40;

        // A) Carve a buttery-soft expanding transparent window straight through the oil cosmos to the live room below!
        ctx.save();
        ctx.globalCompositeOperation = 'destination-out';
        const holeGrad = ctx.createRadialGradient(
          cx,
          cy,
          Math.max(0, innerClearR * 0.78),
          cx,
          cy,
          outerFeatherR
        );
        holeGrad.addColorStop(0, 'rgba(0, 0, 0, 1)');
        holeGrad.addColorStop(0.62, 'rgba(0, 0, 0, 0.92)');
        holeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = holeGrad;
        ctx.beginPath();
        ctx.arc(cx, cy, outerFeatherR, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();

        // B) Crown the expanding portal boundary with a spinning golden impasto corona ring!
        if (innerClearR < diagR * 1.08) {
          ctx.save();
          ctx.globalCompositeOperation = 'lighter';
          ctx.lineCap = 'round';
          const rimR = innerClearR * 0.92 + 18;
          const rimAlpha = (1 - openT) * 0.85;

          for (let k = 0; k < 28; k += 1) {
            const a0 = sec * 1.6 + (k / 28) * Math.PI * 2;
            const a1 = a0 + 0.14;
            ctx.globalAlpha = rimAlpha;
            ctx.strokeStyle = k % 2 === 0 ? '#FFE26A' : '#FFF8DC';
            ctx.lineWidth = 5 + (k % 3) * 3;
            ctx.beginPath();
            ctx.arc(cx, cy, rimR + (k % 2) * 9, a0, a1);
            ctx.stroke();
          }
          ctx.restore();
        }
      }

      ctx.restore();

      if (p < 1) {
        rafRef.current = requestAnimationFrame(tickPortal);
      } else {
        completeIntro();
      }
    };

    rafRef.current = requestAnimationFrame(tickPortal);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [stage]);

  return (
    <div
      className={`entrance-overlay stage-${stage}`}
      style={{
        backgroundColor: stage === 'morph' ? 'transparent' : undefined,
      }}
    >
      <button type="button" className="entrance-skip-btn" onClick={completeIntro}>
        {copy.skipIntro}
      </button>

      {/* ACT 1: BRUSH DRAWING "Vincent Cafe" */}
      {(stage === 'brush' || stage === 'dissolve') && (
        <div className={`act1-calligraphy-stage ${stage === 'dissolve' ? 'is-dissolving' : ''}`}>
          <div className="calligraphy-board">
            <svg
              className="calligraphy-svg"
              viewBox="0 0 920 280"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {CALLIGRAPHY_STROKES.map((s, idx) => (
                <path
                  key={idx}
                  ref={(el) => {
                    pathRefs.current[idx] = el;
                  }}
                  d={s.d}
                  stroke={s.isOchre ? '#C88A36' : '#1E3F72'}
                  strokeWidth={s.width}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  fill="none"
                />
              ))}
            </svg>

            <div
              className="tracked-brush-anchor"
              style={{
                left: `${(brushTip.x / 920) * 100}%`,
                top: `${((brushTip.y + brushTip.lift) / 280) * 100}%`,
                opacity: brushTip.visible ? 1 : 0,
                transform: `translate3d(-89%, -11%, 0) rotate(${brushTip.angle}deg)`,
              }}
              aria-hidden="true"
            >
              <img src="/objects/paintbrush.png" alt="" className="tracked-brush-img" draggable={false} />
            </div>
          </div>
        </div>
      )}

      {/* ACT 2: 1ST-PERSON SURROUND SPIN */}
      {stage === 'spin' && (
        <div className="first-person-surround-viewport">
          <div className="surround-cylinder-world">
            {SURROUND_OBJECTS.map((obj, idx) => {
              const rawAngle = surroundYaw + idx * ((Math.PI * 2) / SURROUND_OBJECTS.length);
              const relAngle = Math.atan2(Math.sin(rawAngle), Math.cos(rawAngle));
              const forwardDot = Math.cos(relAngle);
              if (forwardDot < -0.12) return null;

              const vw = typeof window !== 'undefined' ? window.innerWidth : 1280;
              const isNarrowMobile = vw < 640;
              const objScale = isNarrowMobile ? Math.max(0.56, vw / 660) : 1;
              const orbitSpread = isNarrowMobile ? vw * 0.66 : vw * 0.56;
              const screenX = Math.sin(relAngle) * orbitSpread;
              const screenY = (1 - forwardDot) * -20;
              const faceViewerRotateY = ((-relAngle * 180) / Math.PI) * 0.58;
              const perspScale = 0.78 + Math.pow(Math.max(0, forwardDot), 0.7) * 0.34;
              const periphOpacity = Math.min(1, Math.max(0, (forwardDot + 0.12) / 0.42));

              return (
                <div
                  key={obj.id}
                  className="surround-object-card"
                  style={{
                    width: `${(obj.size * objScale).toFixed(1)}px`,
                    opacity: periphOpacity,
                    zIndex: Math.round((forwardDot + 1) * 100),
                    transform: `translate3d(calc(-50% + ${screenX.toFixed(1)}px), calc(-50% + ${screenY.toFixed(1)}px), 0) perspective(900px) rotateY(${faceViewerRotateY.toFixed(1)}deg) scale(${perspScale.toFixed(3)})`,
                  }}
                >
                  <img src={obj.src} alt={obj.alt} className="surround-object-img" draggable={false} />
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ACT 3: 5.7-SECOND GODLY MULTI-PHASE VAN GOGH COSMIC PORTAL ODYSSEY */}
      {stage === 'morph' && (
        <canvas
          ref={portalCanvasRef}
          className="dismorphic-portal-canvas"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
