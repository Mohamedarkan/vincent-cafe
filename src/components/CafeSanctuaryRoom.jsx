import React, { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

const pctX = (x) => `${(x / 1600) * 100}%`;
const pctY = (y) => `${(y / 960) * 100}%`;

const MOBILE_CAMERA_ANCHORS = {
  studio: 0.16,
  gallery: 0.54,
  bistro: 0.88,
};

/**
 * Semi-3D Sculpted Vintage Café Pendant Lamp.
 * Features a stepped 3D ceiling canopy rose, braided double-line cord, turned 3D brass
 * socket neck, ribbed 3D dome shade with rolled rim thickness, recessed lit inner cavity,
 * and a warm glowing Edison filament bulb peeking out below.
 */
function PendantLamp3D({ cx, dropY, scale = 1, isNight, canopyY = 5 }) {
  const cordTop = canopyY + 12;
  return (
    <g className="semi3d-pendant-lamp">
      {/* Warm ambient light cone & radial glow */}
      <polygon
        points={`${cx - 38 * scale},${dropY + 6 * scale} ${cx + 38 * scale},${dropY + 6 * scale} ${cx + 135 * scale},${dropY + 210 * scale} ${cx - 135 * scale},${dropY + 210 * scale}`}
        fill="url(#sconceWarmPool)"
        opacity={isNight ? '0.55' : '0.28'}
        pointerEvents="none"
      />
      <circle cx={cx} cy={dropY + 14 * scale} r={105 * scale} fill="url(#sconceWarmPool)" pointerEvents="none" />

      {/* 3D Stepped Ceiling Canopy Rose */}
      <ellipse cx={cx} cy={canopyY} rx={18 * scale} ry={4.5 * scale} fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.35" />
      <path
        d={`M ${cx - 13 * scale} ${canopyY} Q ${cx} ${canopyY + 10}, ${cx + 13 * scale} ${canopyY} Z`}
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.35"
      />
      <rect
        x={cx - 3.5 * scale}
        y={canopyY + 6}
        width={7 * scale}
        height={6 * scale}
        rx="1.5"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      {/* Double-Line Braided Suspension Cord */}
      <rect
        x={cx - 1.6}
        y={cordTop}
        width="3.2"
        height={Math.max(10, dropY - 56 * scale - cordTop)}
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.15"
      />

      {/* 3D Turned Brass Socket Collar & Finial Neck */}
      <g transform={`translate(${cx}, ${dropY}) scale(${scale})`}>
        {/* Upper strain grip */}
        <rect x="-4" y="-58" width="8" height="7" rx="1.5" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.3" />
        {/* Stepped brass socket cylinder */}
        <ellipse cx="0" cy="-50" rx="8" ry="2.6" fill="var(--plane-lit)" stroke="var(--line)" strokeWidth="1.25" />
        <path d="M -8 -50 L -10 -38 Q 0 -35, 10 -38 L 8 -50 Z" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.4" />
        <line x1="-4" y1="-49" x2="-5" y2="-38" stroke="var(--plane-lit)" strokeWidth="1.3" />
        {/* Neck flange ring */}
        <ellipse cx="0" cy="-37" rx="14" ry="3.8" fill="var(--plane-lit)" stroke="var(--line)" strokeWidth="1.4" />

        {/* Sculpted 3D Dome Shade (Left lit flank, mid body, right shadow flank + curved 3D ribs!) */}
        <path
          d="M -14 -37 C -34 -33, -48 -16, -52 2 L 52 2 C 48 -16, 34 -33, 14 -37 Z"
          fill="var(--plane-mid)"
          stroke="var(--line)"
          strokeWidth="1.75"
          strokeLinejoin="round"
        />
        {/* Left highlight facet on 3D dome */}
        <path
          d="M -14 -37 C -32 -33, -45 -16, -49 1 L -18 1 C -17 -15, -13 -28, -6 -37 Z"
          fill="var(--plane-lit)"
          stroke="none"
        />
        {/* Right deep shadow facet on 3D dome */}
        <path
          d="M 8 -37 C 16 -28, 22 -15, 24 1 L 50 1 C 46 -16, 33 -33, 14 -37 Z"
          fill="var(--plane-deep)"
          stroke="none"
        />
        {/* Redraw crisp outer contour & curved 3D meridian ribs */}
        <path
          d="M -14 -37 C -34 -33, -48 -16, -52 2 L 52 2 C 48 -16, 34 -33, 14 -37"
          fill="none"
          stroke="var(--line)"
          strokeWidth="1.75"
        />
        <path d="M -9 -36 C -21 -26, -28 -13, -30 1" fill="none" stroke="var(--line-soft)" strokeWidth="1.15" />
        <path d="M 0 -36 L 0 1" fill="none" stroke="var(--line-soft)" strokeWidth="1.1" />
        <path d="M 9 -36 C 21 -26, 28 -13, 30 1" fill="none" stroke="var(--line-soft)" strokeWidth="1.15" />

        {/* Rolled 3D Shade Lip & Recessed Inner Reflector Cavity */}
        <ellipse cx="0" cy="3" rx="54" ry="10.5" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.65" />
        <ellipse
          cx="0"
          cy="3.5"
          rx="47"
          ry="7.8"
          fill={isNight ? '#2B2212' : '#F8EDD2'}
          stroke="var(--line)"
          strokeWidth="1.25"
        />

        {/* 3D Warm Glowing Glass Edison Bulb & Filament inside the Underside Cavity */}
        <path
          d="M -7 2 C -9 11, -6 17, 0 17 C 6 17, 9 11, 7 2 Z"
          fill={isNight ? '#FFE699' : '#F6C95E'}
          stroke="var(--line)"
          strokeWidth="1.35"
        />
        {/* Glowing inner V-filament */}
        <path d="M -3 5 L -1.5 11 L 0 8 L 1.5 11 L 3 5" fill="none" stroke="#C88A36" strokeWidth="1.1" />
      </g>
    </g>
  );
}

// Deterministic gentle snowflakes drifting outside the connected panoramic corner window
const WINDOW_SNOWFLAKES = Array.from({ length: 34 }, (_, i) => ({
  id: i,
  cx: 78 + ((i * 67) % 620),
  r: 1.8 + (i % 4) * 0.85,
  dur: 5.5 + (i % 6) * 1.15,
  delay: -((i * 0.83) % 7),
  drift: (i % 2 === 0 ? 1 : -1) * (8 + (i % 4) * 5),
}));

// Warm twinkling jingle-bell & fairy light points across the Christmas tree (non-interactive)
const TREE_JINGLE_LIGHTS = [
  { id: 'star', x: '50%', y: '9%', size: 12, color: '#FFF099', dur: '2.1s', delay: '-0.3s' },
  { id: 'b1', x: '45%', y: '23%', size: 9, color: '#FFD95A', dur: '1.8s', delay: '-1.1s' },
  { id: 'b2', x: '56%', y: '27%', size: 8, color: '#FF6B6B', dur: '2.5s', delay: '-0.7s' },
  { id: 'b3', x: '39%', y: '36%', size: 10, color: '#FFE066', dur: '2.0s', delay: '-1.6s' },
  { id: 'b4', x: '52%', y: '39%', size: 9, color: '#FFF3B0', dur: '1.7s', delay: '-0.2s' },
  { id: 'b5', x: '62%', y: '42%', size: 9.5, color: '#FFD147', dur: '2.4s', delay: '-1.9s' },
  { id: 'b6', x: '33%', y: '49%', size: 9, color: '#FF6B6B', dur: '2.7s', delay: '-0.9s' },
  { id: 'b7', x: '47%', y: '51%', size: 10.5, color: '#FFE066', dur: '1.9s', delay: '-1.4s' },
  { id: 'b8', x: '60%', y: '54%', size: 10, color: '#FFF099', dur: '2.2s', delay: '-0.5s' },
  { id: 'b9', x: '69%', y: '58%', size: 8.5, color: '#FFD147', dur: '1.85s', delay: '-2.1s' },
  { id: 'b10', x: '28%', y: '63%', size: 10, color: '#FFE066', dur: '2.3s', delay: '-1.2s' },
  { id: 'b11', x: '42%', y: '65%', size: 9.5, color: '#FF6B6B', dur: '2.6s', delay: '-0.4s' },
  { id: 'b12', x: '55%', y: '67%', size: 11, color: '#FFD95A', dur: '1.75s', delay: '-1.7s' },
  { id: 'b13', x: '67%', y: '71%', size: 9.5, color: '#FFF3B0', dur: '2.15s', delay: '-0.8s' },
  { id: 'b14', x: '35%', y: '74%', size: 9, color: '#FFD147', dur: '2.45s', delay: '-1.5s' },
];

/**
 * ONE Master Reusable Semi-3D Architectural Café Dining Chair.
 * Features 4 true 3D timber legs, side H-stretchers, thick 3D upholstered seat pad
 * with visible front/side depth planes, tall angled 3D backrest posts, sculpted curved
 * 3D crest rail with top thickness, and vertical back spindles.
 * Pass `flip` to mirror left/right orientation cleanly around tables.
 */
function CafeChair3D({ x, y, scale = 1, flip = false }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`} className="semi3d-cafe-chair">
      {/* Grounding floor shadow */}
      <ellipse cx="4" cy="88" rx="46" ry="11" fill="var(--floor-shadow)" />

      {/* Rear-right leg + continuous backrest stile (further in depth) */}
      <polygon
        points="-14,-82 -7,-82 -14,76 -20,76"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />

      {/* Rear-left leg + continuous backrest stile (closer in depth, 3D front + side faces) */}
      <polygon
        points="-42,-78 -35,-78 -40,86 -47,86"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <polygon
        points="-35,-78 -31,-76 -36,84 -40,86"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />

      {/* Vertical 3D Backrest Spindles */}
      <polygon
        points="-31,-58 -26,-59 -28,2 -33,2"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />
      <polygon
        points="-21,-60 -16,-61 -18,0 -23,0"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.2"
      />

      {/* Lower Curved Lumbar Rail */}
      <path
        d="M -36 -32 Q -22 -27, -11 -35 L -11 -27 Q -22 -19, -36 -24 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.35"
      />

      {/* Sculpted Curved 3D Top Crest-Rail (Top lit bevel + contoured front face) */}
      <path
        d="M -44 -80 Q -25 -90, -6 -84 L -2 -80 Q -23 -85, -40 -75 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M -40 -75 Q -23 -85, -2 -80 L -4 -61 Q -23 -66, -39 -56 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />

      {/* Far-side wooden leg stretcher bar */}
      <polygon
        points="-16,46 28,44 28,49 -16,51"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.15"
      />

      {/* Front-right 3D tapered wooden leg (further side) */}
      <polygon
        points="24,10 32,10 36,80 30,80"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.45"
      />

      {/* Near-side wooden leg stretcher bar & cross brace */}
      <polygon
        points="-39,54 11,53 11,58 -39,59"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.25"
      />
      <line x1="11" y1="55" x2="31" y2="46" stroke="var(--line)" strokeWidth="1.25" />

      {/* 3D Thick Upholstered Seat Cushion (Side depth rim + Front apron + Top lit surface) */}
      {/* Front-right seat thickness */}
      <path
        d="M 10,14 L 38,4 L 38,16 L 10,27 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Front-left seat thickness */}
      <path
        d="M -40,8 L 10,14 L 10,27 L -40,20 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      {/* Top seat cushion surface */}
      <path
        d="M -40,8 L -14,-2 L 38,4 L 10,14 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Subtle inner cushion welt seam */}
      <path
        d="M -33,8 L -13,1 L 30,5"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="0.9"
      />

      {/* Front-left 3D tapered wooden leg (closest to viewer: front + side face) */}
      <polygon
        points="4,24 11,24 14,91 8,91"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.55"
      />
      <polygon
        points="11,24 15,22 18,89 14,91"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.25"
      />
    </g>
  );
}

/**
 * Rear-3/4 Semi-3D Sculpted Single-Person Club Armchair (Foreground Bottom-Left).
 * Faces INTO the room toward the oval studio coffee table — showing a richly tailored
 * 3D upholstered back with side-thickness gussets, contoured top bolster roll, recessed
 * channel-tufted rear panel, scrolled club armrests reaching forward, glimpse of the
 * plump seat cushion + throw pillow, molded walnut plinth, and brass-tipped 3D legs.
 */
function ClubArmchairRear3D({ x, y, scale = 1 }) {
  return (
    <g transform={`translate(${x}, ${y}) scale(${scale})`} className="semi3d-club-armchair-rear">
      {/* Grounding floor shadow */}
      <ellipse cx="4" cy="78" rx="80" ry="19" fill="var(--floor-shadow)" />

      {/* Front-far 3D tapered walnut legs + warm brass ferrule tips */}
      <polygon points="-38,38 -31,38 -33,57 -39,57" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.45" />
      <polygon points="-38.6,53 -32.6,53 -33,57 -39,57" fill="var(--accent)" stroke="var(--line)" strokeWidth="1" />
      <polygon points="50,34 57,34 60,54 53,54" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.45" />
      <polygon points="52.6,50 59.4,50 60,54 53,54" fill="var(--accent)" stroke="var(--line)" strokeWidth="1" />

      {/* Rear-near 3D two-faced walnut legs + warm brass ferrule tips */}
      <g>
        <polygon points="-51,57 -43,57 -45,77 -52,77" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.55" />
        <polygon points="-43,57 -39,55 -41,75 -45,77" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.25" />
        <polygon points="-51.7,76 -44.8,76 -45.2,81 -52.2,81" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.15" />
      </g>
      <g>
        <polygon points="31,51 39,51 42,71 35,71" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.55" />
        <polygon points="39,51 43,49 46,69 42,71" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.25" />
        <polygon points="34.6,70 41.8,70 42.4,75 35.2,75" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.15" />
      </g>

      {/* Glimpse of the plump box-piped front seat cushion & corner throw pillow facing the table */}
      <path
        d="M 26,-4 L 64,-12 C 67,-7 67,5 64,12 L 36,21 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M 32,3 L 62,-4" fill="none" stroke="var(--line-soft)" strokeWidth="1.05" />
      {/* Corner throw pillow peeking above right armrest */}
      <path
        d="M 24,-33 Q 38,-37 46,-26 L 34,-15 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />

      {/* Right Rolled Club Armrest reaching forward toward the coffee table */}
      <path
        d="M 28,-22 C 38,-28 52,-32 62,-28 C 68,-25 69,-18 65,-14 L 41,-7 C 37,-12 33,-18 28,-22 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M 41,-7 L 65,-14 L 65,34 L 43,45 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <line x1="45" y1="-4" x2="62" y2="-10" stroke="var(--line-soft)" strokeWidth="1.05" />

      {/* Left Rolled Club Armrest reaching forward (curved top bolster + outer 3D cheek panel) */}
      <path
        d="M -61,-13 C -56,-21 -43,-26 -33,-24 L -23,-17 L -46,-5 C -52,-8 -57,-10 -61,-13 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M -61,-13 C -55,-11 -49,-8 -46,-5 L -46,53 L -59,44 L -59,-4 C -61,-7 -62,-10 -61,-13 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Left outer arm recessed tailoring seam */}
      <polygon
        points="-55,-2 -49,2 -49,45 -55,40"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="1"
      />

      {/* SCULPTED 3D UPHOLSTERED BACKSHELL FACING THE VIEWER */}
      {/* Left 3D side-thickness gusset of backrest */}
      <path
        d="M -52,-46 L -44,-40 L -46,52 L -53,47 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Contoured 3D Top Crest Roll (catches overhead pendant light) */}
      <path
        d="M -52,-46 C -24,-62 14,-63 40,-52 L 45,-44 C 16,-54 -20,-53 -44,-40 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Main Tailored Rear Upholstery Surface */}
      <path
        d="M -44,-40 C -18,-53 16,-54 45,-44 L 44,44 L -46,52 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      {/* Recessed Fielded Rear Panel with Double Welt Piping & Vertical Channel Tufting */}
      <path
        d="M -37,-34 C -15,-45 14,-46 37,-37 L 36,37 L -38,44 Z"
        fill="var(--plane-lit)"
        fillOpacity="0.45"
        stroke="var(--line-soft)"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      {/* 3 Vertical Channel-Tufted Welt Seams + Subtle Tension Creases */}
      <line x1="-19" y1="-41" x2="-20" y2="42" stroke="var(--line-soft)" strokeWidth="1.15" />
      <line x1="-1" y1="-44" x2="-1" y2="40" stroke="var(--line-soft)" strokeWidth="1.2" />
      <line x1="18" y1="-42" x2="17" y2="39" stroke="var(--line-soft)" strokeWidth="1.15" />
      {/* Tailored brass upholstery tack studs along bottom back trim */}
      {[-32, -16, 0, 16, 30].map((tx, idx) => (
        <circle key={tx} cx={tx} cy={43.5 - idx * 1.3} r="1.35" fill="var(--accent)" />
      ))}

      {/* Molded 3D Show-Wood Walnut Plinth Base Rail */}
      <polygon
        points="-59,44 -46,52 -46,61 -59,52"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <polygon
        points="-46,52 44,44 44,53 -46,61"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <line x1="-45" y1="55" x2="43" y2="47" stroke="var(--plane-lit)" strokeWidth="1" opacity="0.65" />
    </g>
  );
}

/**
 * Front-3/4 Semi-3D Sculpted Single-Person Club Armchair (Upper Corner Lounge).
 * Features 4 two-faced walnut legs with brass ferrule tips, show-wood plinth molding,
 * rolled 3D club armrests with front scroll spirals, diamond button-tufted plush backrest,
 * angled corner accent pillow, and a double-piped 24px bullnose seat cushion.
 */
function ClubArmchair3D({ x, y, scale = 1, flip = false }) {
  const sx = flip ? -scale : scale;
  return (
    <g transform={`translate(${x}, ${y}) scale(${sx}, ${scale})`} className="semi3d-club-armchair">
      <ellipse cx="2" cy="78" rx="78" ry="18" fill="var(--floor-shadow)" />

      {/* 4 Two-Faced Tapered 3D Walnut Legs with Warm Brass Ferrule Tips */}
      <polygon points="-55,54 -46,54 -49,76 -57,76" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.5" />
      <polygon points="-56.4,72 -48.5,72 -49,76 -57,76" fill="var(--accent)" stroke="var(--line)" strokeWidth="1" />

      <polygon points="46,52 55,52 58,73 50,73" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.5" />
      <polygon points="49.5,69 57.4,69 58,73 50,73" fill="var(--accent)" stroke="var(--line)" strokeWidth="1" />

      <g>
        <polygon points="-34,59 -26,59 -28,78 -35,78" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.55" />
        <polygon points="-26,59 -22,57 -24,76 -28,78" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.2" />
        <polygon points="-34.8,77 -27.8,77 -28.2,82 -35.2,82" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.1" />
      </g>
      <g>
        <polygon points="34,56 42,56 44,75 37,75" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.55" />
        <polygon points="42,56 46,54 48,73 44,75" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.2" />
        <polygon points="36.8,74 43.8,74 44.3,79 37.3,79" fill="var(--accent)" stroke="var(--line)" strokeWidth="1.1" />
      </g>

      {/* Far/Right 3D Rolled Club Armrest (Curved bolster top + outer depth + inner padded cheek) */}
      <path
        d="M 30,-19 C 38,-26 53,-28 63,-23 C 70,-19 71,-11 67,-7 L 44,-3 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M 44,-3 L 67,-7 L 67,46 L 44,52 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <path
        d="M 30,-19 L 44,-9 C 48,-4 48,4 44,7 L 44,52 L 30,44 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />

      {/* Sculpted 3D Winged/Club Backrest (Left side depth gusset + Top lit roll + Tufted front cushion) */}
      <path
        d="M -48,-56 L -38,-49 L -40,18 L -49,12 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path
        d="M -48,-56 C -18,-71 22,-71 45,-58 L 53,-50 C 26,-62 -12,-62 -38,-49 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M -38,-49 C -12,-62 26,-62 53,-50 L 49,17 L -40,19 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Recessed Plush Inner Back Cushion Crown */}
      <path
        d="M -30,-41 C -8,-52 22,-52 43,-42 L 40,11 L -31,13 Z"
        fill="var(--plane-lit)"
        stroke="var(--line-soft)"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Diamond Button-Tufting & Tailored Upholstery Folds */}
      <g stroke="var(--line-soft)" strokeWidth="1.05">
        <line x1="-14" y1="-22" x2="6" y2="-35" />
        <line x1="6" y1="-35" x2="25" y2="-22" />
        <line x1="-14" y1="-22" x2="6" y2="-8" />
        <line x1="25" y1="-22" x2="6" y2="-8" />
        <line x1="-14" y1="-22" x2="-26" y2="-31" />
        <line x1="25" y1="-22" x2="37" y2="-31" />
        <line x1="-14" y1="-22" x2="-22" y2="-6" />
        <line x1="25" y1="-22" x2="33" y2="-6" />
      </g>
      {[
        { cx: -14, cy: -22 },
        { cx: 6, cy: -35 },
        { cx: 25, cy: -22 },
        { cx: 6, cy: -8 },
      ].map((b, i) => (
        <circle key={i} cx={b.cx} cy={b.cy} r="2.1" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.15" />
      ))}

      {/* Plump Angled Corner Throw Pillow Resting Against Right Inner Arm */}
      <path
        d="M 12,-14 Q 29,-22 41,-12 Q 44,3 38,15 Q 22,17 10,12 Q 8,-2 12,-14 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path d="M 16,-9 Q 27,-14 36,-7" fill="none" stroke="var(--line-soft)" strokeWidth="1" />

      {/* Thick 3D Double-Piped Bullnose Seat Cushion (Crowned top plane + 24px sculpted front face) */}
      <path
        d="M -36,13 L 44,10 L 59,24 C 32,27 4,28 -22,29 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M -22,29 C 4,28 32,27 59,24 C 61,32 61,40 58,47 L -22,51 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      {/* Double welt cording along seat cushion bullnose */}
      <path d="M -20,33 C 6,32 32,31 58,28" fill="none" stroke="var(--line-soft)" strokeWidth="1.05" />
      <path d="M -20,46 L 57,42" fill="none" stroke="var(--line-soft)" strokeWidth="1.05" />

      {/* Molded 3D Show-Wood Walnut Plinth Base Rail */}
      <polygon
        points="-58,45 -22,51 -22,60 -58,54"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.55"
        strokeLinejoin="round"
      />
      <polygon
        points="-22,51 60,46 60,55 -22,60"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="-21" y1="54" x2="58" y2="49" stroke="var(--plane-lit)" strokeWidth="1" opacity="0.65" />

      {/* Near/Left 3D Rolled Club Armrest (Sweeping bolster top + Outer side cheek + Scrolled front face) */}
      <path
        d="M -62,-14 C -58,-23 -43,-26 -33,-22 L -17,-11 L -43,-4 C -51,-6 -58,-9 -62,-14 Z"
        fill="var(--plane-lit)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M -62,-14 C -57,-9 -50,-6 -44,-4 L -44,54 L -58,46 L -58,-3 C -61,-6 -63,-10 -62,-14 Z"
        fill="var(--plane-deep)"
        stroke="var(--line)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Front Armrest Scroll Face with Inner Spiral Welt & Brass Tack Accent */}
      <path
        d="M -44,-4 C -44,-11 -35,-16 -26,-15 C -18,-14 -15,-7 -18,1 L -20,4 L -20,51 L -44,54 Z"
        fill="var(--plane-mid)"
        stroke="var(--line)"
        strokeWidth="1.65"
        strokeLinejoin="round"
      />
      <path
        d="M -38,1 C -38,-6 -32,-10 -26,-9 C -21,-8 -20,-3 -24,0 C -27,2 -31,0 -30,-3"
        fill="none"
        stroke="var(--line-soft)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="-30" cy="-3" r="1.5" fill="var(--accent)" />
      <rect x="-38" y="8" width="12" height="37" rx="2" fill="none" stroke="var(--line-faint)" strokeWidth="1" />
    </g>
  );
}

export default function CafeSanctuaryRoom({
  copy,
  lang,
  theme,
  isJazzPlaying,
  onToggleJazz,
  onToggleTheme,
  onToggleLang,
  onOpenModal,
}) {
  const scrollContainerRef = useRef(null);
  const hasCenteredInitialRef = useRef(false);
  const [activeZone, setActiveZone] = useState('gallery');
  const [isTallPortrait, setIsTallPortrait] = useState(() =>
    typeof window !== 'undefined'
      ? window.innerWidth <= 860 && window.innerHeight > window.innerWidth
      : false
  );
  const isNight = theme === 'night';

  const panToZone = useCallback((zoneKey, smooth = true) => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 2) return;

    const anchor = MOBILE_CAMERA_ANCHORS[zoneKey] ?? 0.54;
    const targetLeft = Math.max(0, Math.min(maxScroll, anchor * el.scrollWidth - el.clientWidth * 0.5));
    setActiveZone(zoneKey);
    if (smooth) {
      el.scrollTo({ left: targetLeft, behavior: 'smooth' });
    } else {
      el.scrollLeft = targetLeft;
    }
  }, []);

  useEffect(() => {
    const updateViewportMode = () => {
      const tall = window.innerWidth <= 860 && window.innerHeight > window.innerWidth;
      setIsTallPortrait(tall);
      if (tall && !hasCenteredInitialRef.current) {
        requestAnimationFrame(() => {
          panToZone('gallery', false);
          hasCenteredInitialRef.current = true;
        });
      }
    };

    updateViewportMode();
    window.addEventListener('resize', updateViewportMode);
    return () => window.removeEventListener('resize', updateViewportMode);
  }, [panToZone]);

  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return undefined;

    const handleScroll = () => {
      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 6) return;
      const ratio = el.scrollLeft / maxScroll;
      if (ratio < 0.28) {
        setActiveZone('studio');
      } else if (ratio > 0.74) {
        setActiveZone('bistro');
      } else {
        setActiveZone('gallery');
      }
    };

    el.addEventListener('scroll', handleScroll, { passive: true });
    return () => el.removeEventListener('scroll', handleScroll);
  }, []);

  const lampCanopyY = isTallPortrait ? -175 : 5;

  return (
    <div className="sanctuary-viewport-shell" dir="ltr" ref={scrollContainerRef}>
      <div className="room-pan-track">
      <motion.div
        className="room-canvas-frame"
        initial={{ opacity: 0, scale: 1.02 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* ====================================================================
            LAYER 1: SEMI-3D ARCHITECTURAL PEN-AND-INK CAFE ROOM (1600 x 960)
            (+ Extended Loft Ceiling y:-520..0 & Foreground Floor y:960..1460 on Tall Mobile!)
            ==================================================================== */}
        <svg
          className="room-architecture-svg"
          viewBox="0 0 1600 960"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="windowLightShaft" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor={isNight ? '#4A6FA5' : '#E5B85C'} stopOpacity={isNight ? '0.08' : '0.13'} />
              <stop offset="100%" stopColor={isNight ? '#071124' : '#FAF7F0'} stopOpacity="0" />
            </linearGradient>
            <radialGradient id="sconceWarmPool" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F5B952" stopOpacity={isNight ? '0.24' : '0.09'} />
              <stop offset="100%" stopColor="#F5B952" stopOpacity="0" />
            </radialGradient>
            {/* Single Continuous L-Shaped Connected Corner Window Sky Clip */}
            <clipPath id="connectedCornerWindowClip">
              <polygon points="78,154 396,204 686,208 686,478 396,474 78,514" />
            </clipPath>
          </defs>

          {/* Extended Plaster Canvas Backing (Covers Tall Portrait Loft & Foreground Floor Seamlessly) */}
          <rect x="-80" y="-560" width="1760" height="2080" fill="var(--bg)" />

          {/* Architectural Overhead Studio Loft Ceiling Vault & Perspective Beams (Revealed on Tall Mobile Viewports) */}
          <g className="extended-studio-loft-ceiling" pointerEvents="none">
            <polygon
              points="-40,-520 1640,-520 1600,44 1236,146 396,134 0,24"
              fill="var(--plane-mid)"
              fillOpacity="0.18"
            />
            {/* Coffered perspective loft ceiling beams converging gently toward the crown cornice */}
            <g stroke="var(--line-faint)" strokeWidth="1.15">
              <line x1="210" y1="78" x2="-40" y2="-280" />
              <line x1="535" y1="136" x2="365" y2="-520" />
              <line x1="695" y1="138" x2="625" y2="-520" />
              <line x1="855" y1="141" x2="875" y2="-520" />
              <line x1="996" y1="143" x2="1125" y2="-520" />
              <line x1="1150" y1="145" x2="1380" y2="-520" />
              <line x1="1410" y1="96" x2="1640" y2="-265" />
              {/* Transverse loft ceiling purlins */}
              <polyline points="0,-105 385,-32 1245,-22 1600,-92" strokeOpacity="0.7" />
              <polyline points="0,-245 372,-165 1258,-155 1600,-232" strokeOpacity="0.55" />
            </g>
          </g>

          {/* Subtle Semi-3D Wall Depth Shading on Left & Right Walls */}
          <polygon points="0,24 396,134 396,634 0,814" fill="var(--plane-mid)" fillOpacity="0.32" />
          <polygon points="1236,146 1600,44 1600,854 1236,644" fill="var(--plane-deep)" fillOpacity="0.28" />

          {/* 3D Stepped Ceiling Crown Molding Cornice Across All Three Walls */}
          <polygon points="0,24 396,134 396,143 0,36" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.4" />
          <polygon points="396,134 1236,146 1236,155 396,143" fill="var(--plane-lit)" stroke="var(--line)" strokeWidth="1.4" />
          <polygon points="1236,146 1600,44 1600,56 1236,155" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.5" />
          <line x1="1236" y1="161" x2="1600" y2="64" stroke="var(--line-soft)" strokeWidth="1" />

          {/* Vertical Room Corners */}
          <line x1="396" y1="143" x2="396" y2="180" stroke="var(--line)" strokeWidth="1.6" />
          <line x1="396" y1="510" x2="396" y2="634" stroke="var(--line)" strokeWidth="1.6" />
          <line x1="1236" y1="155" x2="1236" y2="644" stroke="var(--line)" strokeWidth="1.65" />

          {/* 3D Baseboard Skirting Trim */}
          <polygon points="0,796 396,622 396,634 0,814" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.5" />
          <polygon points="396,622 1236,632 1236,644 396,634" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.5" />
          <polygon points="1236,632 1600,836 1600,854 1236,644" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.5" />

          {/* Delicate Perspective Hardwood Floorboards (Extrapolated Continuously to y=1460 for Tall Mobile Screens!) */}
          <g stroke="var(--line-faint)" strokeWidth="0.95">
            <line x1="335" y1="692" x2="-395" y2="1460" />
            <line x1="470" y1="635" x2="-279" y2="1460" />
            <line x1="600" y1="637" x2="205" y2="1460" />
            <line x1="730" y1="638" x2="666" y2="1460" />
            <line x1="860" y1="640" x2="1129" y2="1460" />
            <line x1="990" y1="641" x2="1593" y2="1460" />
            <line x1="1120" y1="643" x2="2073" y2="1460" />
            <line x1="1256" y1="656" x2="2225" y2="1460" />
            {/* Staggered Oak Cross-Plank Joints in Extended Foreground Floor */}
            <line x1="34" y1="1038" x2="288" y2="1038" strokeOpacity="0.65" />
            <line x1="686" y1="1054" x2="1002" y2="1054" strokeOpacity="0.65" />
            <line x1="1322" y1="1042" x2="1632" y2="1042" strokeOpacity="0.65" />
            <line x1="258" y1="1158" x2="676" y2="1158" strokeOpacity="0.6" />
            <line x1="1046" y1="1172" x2="1434" y2="1172" strokeOpacity="0.6" />
            <line x1="-45" y1="1276" x2="232" y2="1276" strokeOpacity="0.55" />
            <line x1="670" y1="1290" x2="1088" y2="1290" strokeOpacity="0.55" />
          </g>

          {/* Perspective Woven Lounge Rug under Left Seating Zone */}
          <polygon
            points="178,722 652,684 748,904 110,944"
            fill="var(--plane-lit)"
            stroke="var(--line-soft)"
            strokeWidth="1.4"
          />
          <polygon
            points="198,733 636,697 724,890 136,928"
            fill="none"
            stroke="var(--line-faint)"
            strokeWidth="0.95"
            strokeDasharray="7 5"
          />

          {/* ==================================================================
              CONNECTED L-SHAPED PANORAMIC CORNER WINDOW (ZERO INTERIOR LINES!)
              Left pane & Front pane join seamlessly right at corner x = 396!
              ================================================================== */}
          {/* ==================================================================
              CONNECTED L-SHAPED 3D RECESSED CORNER WINDOW
              Deep masonry wall reveals (top soffit, side jambs, 3D corner post,
              double-molded architrave trim, and projecting bullnose sill + apron)
              ================================================================== */}
          <g className="connected-panoramic-corner-window">
            {/* 1. Outer Mitered Architrave Casing Molding on Wall Surface */}
            <polygon
              points="44,114 396,174 720,179 720,502 396,496 44,546"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Inner Architrave Step Line */}
            <polygon
              points="54,125 396,182 710,187 710,494 396,489 54,536"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />

            {/* 2. Deep 3D Recessed Wall Jambs & Overhead Soffit Planes (Wall Thickness!) */}
            {/* Left-wing overhead soffit plane sloping back to glass */}
            <polygon
              points="54,125 396,182 396,204 78,154"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Front-wing overhead soffit plane sloping back to glass */}
            <polygon
              points="396,182 710,187 686,208 396,204"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.45"
              strokeLinejoin="round"
            />
            {/* Far-left vertical wall-thickness jamb reveal (24px deep!) */}
            <polygon
              points="54,125 78,154 78,514 54,536"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Far-right vertical wall-thickness jamb reveal catching window light (24px deep!) */}
            <polygon
              points="686,208 710,187 710,494 686,478"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            {/* Inner bottom sill-deck reveal */}
            <polygon
              points="54,536 78,514 396,474 686,478 710,494 396,489"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.4"
              strokeLinejoin="round"
            />

            {/* 3. Unobstructed Snowy Winter Sky Inside Recessed Glass */}
            <g clipPath="url(#connectedCornerWindowClip)">
              <rect
                x="74"
                y="150"
                width="618"
                height="370"
                fill={isNight ? '#050E21' : '#E6EEF5'}
              />

              {/* Subtle architectural glass reflection sheen streaks */}
              <polygon
                points="145,160 175,165 118,512 88,516"
                fill="#FFFFFF"
                opacity={isNight ? '0.035' : '0.22'}
              />
              <polygon
                points="612,206 636,206 584,478 560,478"
                fill="#FFFFFF"
                opacity={isNight ? '0.035' : '0.2'}
              />

              {/* Falling Snowflakes Outside Both Connected Window Panes */}
              <g className="window-snowfall-group">
                {WINDOW_SNOWFLAKES.map((sf) => (
                  <circle
                    key={sf.id}
                    cx={sf.cx}
                    cy="145"
                    r={sf.r}
                    fill="#FFFFFF"
                    opacity={isNight ? '0.88' : '0.96'}
                    className="window-snowflake"
                    style={{
                      '--snow-dur': `${sf.dur}s`,
                      '--snow-delay': `${sf.delay}s`,
                      '--snow-drift': `${sf.drift}px`,
                    }}
                  />
                ))}
              </g>

              {/* Soft Accumulated Snowbanks Resting Along Outer Window Ledge */}
              <path
                d="M 74 504 Q 145 484, 238 492 T 396 468 Q 492 458, 590 470 T 690 464 L 690 530 L 74 530 Z"
                fill={isNight ? '#DCE7F7' : '#FFFFFF'}
                stroke="var(--line-soft)"
                strokeWidth="1.1"
              />
            </g>

            {/* 4. Recessed Glass Sash Perimeter & 3D Structural Corner Mullion Post at x = 396 */}
            <polygon
              points="78,154 396,204 686,208 686,478 396,474 78,514"
              fill="none"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* 3D Two-Faced Corner Mullion Post joining Left Glass & Front Glass at 90° */}
            <polygon
              points="390,203 396,204 396,474 390,475"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.25"
            />
            <polygon
              points="396,204 402,204 402,474 396,474"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.25"
            />

            {/* 5. 3D Projecting Bullnose Windowsill + Molded Under-Sill Apron Trim */}
            {/* Top projecting sill shelf */}
            <polygon
              points="36,544 396,494 724,499 724,506 396,502 42,553"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Front thick bullnose face of windowsill */}
            <polygon
              points="42,553 396,502 724,506 724,517 396,513 42,566"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Recessed molded apron skirt & shadow under the sill */}
            <polygon
              points="54,564 396,513 712,517 712,525 396,521 54,573"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.35"
              strokeLinejoin="round"
            />
          </g>

          {/* Soft diagonal window sunlight / moonlight wash */}
          <polygon points="396,194 782,200 960,760 320,760" fill="url(#windowLightShaft)" pointerEvents="none" />

          {/* ==================================================================
              SEMI-3D SCULPTED CEILING PENDANT LAMPS & BUILT-IN 3D BOOKSHELF
              ================================================================== */}
          <PendantLamp3D cx={535} dropY={162} scale={0.96} isNight={isNight} canopyY={lampCanopyY} />
          <PendantLamp3D cx={996} dropY={170} scale={0.94} isNight={isNight} canopyY={lampCanopyY} />

          {/* Semi-3D Built-In Library Bookshelf */}
          <g className="semi3d-library-alcove" stroke="var(--line)" strokeWidth="1.35">
            <rect x="1144" y="216" width="84" height="416" fill="var(--plane-mid)" strokeWidth="1.7" />
            <polygon points="1150,224 1160,232 1160,618 1150,624" fill="var(--plane-deep)" />
            <rect x="1160" y="232" width="62" height="386" fill="var(--bg)" stroke="var(--line-soft)" strokeWidth="1" />

            {[304, 384, 464, 544].map((sy, idx) => (
              <g key={sy}>
                <polygon points={`1150,${sy} 1222,${sy} 1222,${sy + 6} 1150,${sy + 6}`} fill="var(--plane-mid)" strokeWidth="1.3" />
                <rect x="1162" y={sy - 52} width="8" height="52" fill="var(--plane-lit)" />
                <rect x="1170" y={sy - 58} width="10" height="58" fill="var(--plane-mid)" />
                <rect x="1180" y={sy - 46} width="8" height="46" fill="var(--plane-lit)" />
                <rect x="1188" y={sy - 56} width="9" height="56" fill="var(--plane-deep)" />
                {idx % 2 === 0 ? (
                  <polygon points={`1199,${sy} 1211,${sy} 1204,${sy - 50} 1194,${sy - 48}`} fill="var(--plane-lit)" />
                ) : (
                  <circle cx="1209" cy={sy - 15} r="11" fill="var(--plane-mid)" />
                )}
              </g>
            ))}
          </g>

          {/* ==================================================================
              RIGHT WALL: ARCHITECTURAL PICTURE RAIL, BOISERIE MOLDING,
              3D RECESSED WAINSCOTING PANELS & BISTRO SEATING
              ================================================================== */}
          <g className="semi3d-right-wall-zone">
            {/* Upper 3D Architectural Picture-Rail Molding + Gallery Hanging Wires */}
            <polygon
              points="1236,178 1600,84 1600,91 1236,184"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.35"
            />
            {/* Gallery hanging wires + brass rail hooks suspending Van Gogh & Mohamed's portraits */}
            <g stroke="var(--line-soft)" strokeWidth="1.15">
              <circle cx="1316" cy="160" r="2.6" fill="var(--plane-lit)" stroke="var(--line)" />
              <line x1="1316" y1="163" x2="1296" y2="225" />
              <line x1="1316" y1="163" x2="1338" y2="215" />

              <circle cx="1472" cy="120" r="3" fill="var(--plane-lit)" stroke="var(--line)" />
              <line x1="1472" y1="123" x2="1444" y2="188" />
              <line x1="1472" y1="123" x2="1502" y2="174" />
            </g>

            {/* Upper Right Wall Subtle Recessed Boiserie Molding Surround Framing the Portrait Gallery */}
            <polygon
              points="1256,204 1576,124 1576,488 1256,434"
              fill="none"
              stroke="var(--line-soft)"
              strokeWidth="1.3"
            />
            <polygon
              points="1263,211 1568,134 1568,478 1263,427"
              fill="none"
              stroke="var(--line-faint)"
              strokeWidth="0.95"
            />

            {/* 3D Projecting Dado / Chair-Rail Ledge (Top lit lip + Front face + Under-shadow bevel) */}
            <polygon
              points="1230,462 1600,566 1600,573 1236,469"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.45"
            />
            <polygon
              points="1236,469 1600,573 1600,583 1236,477"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.5"
            />
            <polygon
              points="1236,477 1600,583 1600,589 1236,482"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.2"
            />

            {/* Lower Wainscoting Zone: 3 Perspective-True 3D Recessed Architectural Wall Panels */}
            {[
              { x1: 1254, x2: 1344, yt1: 500, yt2: 526, yb1: 620, yb2: 672 },
              { x1: 1362, x2: 1468, yt1: 531, yt2: 562, yb1: 682, yb2: 744 },
              { x1: 1488, x2: 1588, yt1: 568, yt2: 598, yb1: 756, yb2: 814 },
            ].map((p, idx) => (
              <g key={idx} className="wainscot-3d-panel">
                {/* Outer recessed frame */}
                <polygon
                  points={`${p.x1},${p.yt1} ${p.x2},${p.yt2} ${p.x2},${p.yb2} ${p.x1},${p.yb1}`}
                  fill="var(--plane-mid)"
                  stroke="var(--line)"
                  strokeWidth="1.4"
                  strokeLinejoin="round"
                />
                {/* Top & Far-Left 3D Inner Shadow Bevels */}
                <polygon
                  points={`${p.x1},${p.yt1} ${p.x2},${p.yt2} ${p.x2 - 8},${p.yt2 + 7} ${p.x1 + 7},${p.yt1 + 8}`}
                  fill="var(--plane-deep)"
                  stroke="var(--line-soft)"
                  strokeWidth="1"
                />
                <polygon
                  points={`${p.x1},${p.yt1} ${p.x1 + 7},${p.yt1 + 8} ${p.x1 + 7},${p.yb1 - 6} ${p.x1},${p.yb1}`}
                  fill="var(--plane-deep)"
                  stroke="var(--line-soft)"
                  strokeWidth="1"
                />
                {/* Fielded Center Panel Face */}
                <polygon
                  points={`${p.x1 + 7},${p.yt1 + 8} ${p.x2 - 8},${p.yt2 + 7} ${p.x2 - 8},${p.yb2 - 9} ${p.x1 + 7},${p.yb1 - 6}`}
                  fill="var(--plane-lit)"
                  stroke="var(--line-soft)"
                  strokeWidth="1.15"
                  strokeLinejoin="round"
                />
              </g>
            ))}

            {/* Rear side chair facing right toward the side bistro table (cleanly spaced on floor) */}
            <CafeChair3D x={1282} y={676} scale={0.78} flip={false} />

            {/* Semi-3D Round Side Bistro Table pulled inward onto the open floor away from right wall */}
            <g className="semi3d-side-bistro-table" stroke="var(--line)">
              <ellipse cx="1358" cy="792" rx="42" ry="11" fill="var(--floor-shadow)" stroke="none" />
              <ellipse cx="1358" cy="788" rx="34" ry="9" fill="var(--plane-mid)" strokeWidth="1.5" />
              <rect x="1354" y="684" width="8" height="104" fill="var(--plane-deep)" strokeWidth="1.4" />
              {/* 3D Table Rim Thickness + Lit Top */}
              <path
                d="M 1292,676 A 66,19 0 0,0 1424,676 L 1424,685 A 66,19 0 0,1 1292,685 Z"
                fill="var(--plane-mid)"
                strokeWidth="1.5"
              />
              <ellipse cx="1358" cy="676" rx="66" ry="19" fill="var(--plane-lit)" strokeWidth="1.65" />
            </g>

            {/* Far-right chair pulled inward + forward onto open hardwood floor (~40px clear of right wall baseboard!) */}
            <CafeChair3D x={1434} y={748} scale={0.84} flip={true} />
          </g>

          {/* ==================================================================
              LEFT LOUNGE ZONE (TIDY, SEMI-3D VOLUMETRIC SEATING):
              - Club Armchair #1 (Upper lounge)
              - Large 3-Seater Plush Sofa (Along left wall under connected window)
              - Semi-3D Oval Studio Coffee Table (Mud Vase + Paintbrush + Sketchbook)
              - Literal Café Chair beside studio table
              - Club Armchair #2 (Foreground left lounge)
              ================================================================== */}

          {/* 1. Single-Person Semi-3D Club Armchair #1 (Upper Corner Lounge, facing left-forward) */}
          <ClubArmchair3D x={522} y={624} scale={0.95} flip={true} />

          {/* 2. LARGE SEMI-3D 3-SEATER LOUNGE SOFA (Under Left Window) */}
          <g className="semi3d-large-lounge-sofa">
            {/* Grounding floor shadow */}
            <polygon points="132,778 424,672 454,696 172,812" fill="var(--floor-shadow)" />

            {/* Tapered 3D Walnut Legs */}
            <polygon points="184,768 193,765 190,796 182,798" fill="var(--plane-mid)" stroke="var(--line)" strokeWidth="1.6" />
            <polygon points="424,676 432,674 434,698 426,700" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.55" />
            <polygon points="132,744 140,744 138,772 130,772" fill="var(--plane-deep)" stroke="var(--line)" strokeWidth="1.55" />

            {/* Far/Rear 3D Sofa Armrest (at x ≈ 370..436) */}
            <polygon
              points="360,574 418,582 436,594 376,586"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.55"
              strokeLinejoin="round"
            />
            <polygon
              points="376,586 436,594 436,664 376,652"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />

            {/* 3D Sofa Backrest Frame Top Bevel + 3 Volumetric Angled Back Cushions */}
            <polygon
              points="132,576 376,518 390,526 146,586"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Back Cushion 3 (far) */}
            <path
              d="M 306,546 Q 348,532 386,528 L 392,618 L 312,642 Z"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Back Cushion 2 (middle) */}
            <path
              d="M 226,566 Q 268,552 306,546 L 312,642 L 232,668 Z"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            {/* Back Cushion 1 (near) */}
            <path
              d="M 146,586 Q 188,572 226,566 L 232,668 L 152,696 Z"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />

            {/* 3 Thick Box-Piped 3D Seat Cushions (Top sitting surfaces + 26px thick front vertical bullnose!) */}
            {/* Top sitting surfaces */}
            <polygon
              points="152,696 392,616 442,642 198,730"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            {/* Cushion divider seams on top plane */}
            <line x1="232" y1="668" x2="282" y2="699" stroke="var(--line)" strokeWidth="1.4" />
            <line x1="312" y1="642" x2="364" y2="670" stroke="var(--line)" strokeWidth="1.4" />

            {/* 26px Front Bullnose Vertical Face of the 3 Seat Cushions */}
            <polygon
              points="198,730 442,642 442,668 198,760"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
            <line x1="282" y1="699" x2="282" y2="728" stroke="var(--line)" strokeWidth="1.4" />
            <line x1="364" y1="670" x2="364" y2="697" stroke="var(--line)" strokeWidth="1.4" />

            {/* 3D Wooden Plinth Base Rail */}
            <polygon
              points="194,760 442,668 442,680 194,774"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />

            {/* Foreground Left 3D Volumetric Armrest (Side face + Top lit face + Front face) */}
            <polygon
              points="122,634 148,626 206,658 180,668"
              fill="var(--plane-lit)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <polygon
              points="122,634 180,668 180,774 122,742"
              fill="var(--plane-deep)"
              stroke="var(--line)"
              strokeWidth="1.65"
              strokeLinejoin="round"
            />
            <polygon
              points="180,668 206,658 206,764 180,774"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.7"
              strokeLinejoin="round"
            />
          </g>

          {/* 3. SEMI-3D OVAL STUDIO COFFEE TABLE (Holds Mud Vase + Paintbrush + 3D Sketchbook) */}
          <g className="semi3d-studio-coffee-table" stroke="var(--line)">
            <ellipse cx="524" cy="856" rx="146" ry="26" fill="var(--floor-shadow)" stroke="none" />

            {/* 4 Tapered 3D Timber Legs */}
            <polygon points="402,764 410,764 402,858 394,858" fill="var(--plane-mid)" strokeWidth="1.55" />
            <polygon points="638,762 646,762 654,856 646,856" fill="var(--plane-deep)" strokeWidth="1.55" />
            <polygon points="454,756 461,756 458,826 451,826" fill="var(--plane-deep)" strokeWidth="1.4" />
            <polygon points="588,756 595,756 598,826 591,826" fill="var(--plane-deep)" strokeWidth="1.4" />

            {/* 3D Lower Shelf Slab */}
            <polygon points="416,818 630,816 612,832 434,834" fill="var(--plane-mid)" strokeWidth="1.4" />
            <polygon points="434,834 612,832 612,839 434,841" fill="var(--plane-deep)" strokeWidth="1.3" />

            {/* 14px 3D Tabletop Rim Slab + Top Lit Oval Surface */}
            <path
              d="M 368,744 A 156,43 0 0,0 680,744 L 680,757 A 156,43 0 0,1 368,757 Z"
              fill="var(--plane-deep)"
              strokeWidth="1.7"
            />
            <ellipse cx="524" cy="744" rx="156" ry="43" fill="var(--plane-lit)" strokeWidth="1.8" />

            {/* Semi-3D Open Hardcover Sketchbook with Page Block Thickness */}
            <polygon
              points="500,738 592,726 620,752 528,766"
              fill="var(--bg)"
              stroke="var(--line)"
              strokeWidth="1.35"
            />
            <polygon
              points="528,766 620,752 620,758 528,772"
              fill="var(--plane-mid)"
              stroke="var(--line)"
              strokeWidth="1.2"
            />
            <line x1="558" y1="731" x2="574" y2="758" stroke="var(--line-soft)" strokeWidth="1.1" />
          </g>

          {/* 4. Literal Semi-3D Café Chair beside the Studio Lounge Table (flipped facing left) */}
          <CafeChair3D x={696} y={766} scale={0.9} flip={true} />
          {/* Soft floor shadow for the Christmas tree & presents moved forward onto the hardwood floor */}
          <ellipse cx="772" cy="680" rx="96" ry="21" fill="var(--floor-shadow)" />

          {/* 5. Single-Person Semi-3D Club Armchair #2 (Bottom-Left, facing INTO the room toward the coffee table — showing its solid upholstered BACK!) */}
          <ClubArmchairRear3D x={282} y={838} scale={1.04} />

          {/* Grounding Floor Shadow for the Real Standing Antique Edison Phonograph on Far Left */}
          <ellipse cx="102" cy="892" rx="76" ry="18" fill="var(--floor-shadow)" />

          {/* ==================================================================
              FOREGROUND RIGHT-CENTER BISTRO TABLE & TWO LITERAL SEMI-3D CHAIRS
              (Holds the Real Menu Paper + Semi-3D Porcelain Latte Cup!)
              ================================================================== */}
          {/* Left Dining Chair facing right toward Menu Table */}
          <CafeChair3D x={882} y={782} scale={1.02} flip={false} />

          {/* Right Dining Chair flipped to face left toward Menu Table */}
          <CafeChair3D x={1248} y={782} scale={1.02} flip={true} />

          {/* Semi-3D Pedestal Bistro Table */}
          <g className="semi3d-main-menu-table" stroke="var(--line)">
            <ellipse cx="1065" cy="924" rx="84" ry="18" fill="var(--floor-shadow)" stroke="none" />
            {/* 3D Weighted Pedestal Base Disc */}
            <path
              d="M 995,914 A 70,15 0 0,0 1135,914 L 1135,921 A 70,15 0 0,1 995,921 Z"
              fill="var(--plane-deep)"
              strokeWidth="1.6"
            />
            <ellipse cx="1065" cy="914" rx="70" ry="15" fill="var(--plane-mid)" strokeWidth="1.7" />

            {/* 3D Cylindrical Center Column */}
            <rect x="1058" y="772" width="14" height="142" fill="var(--plane-deep)" strokeWidth="1.65" />
            <line x1="1062" y1="774" x2="1062" y2="912" stroke="var(--plane-lit)" strokeWidth="2" />

            {/* 15px 3D Tabletop Rim Thickness + Top Lit Surface */}
            <path
              d="M 915,752 A 150,42 0 0,0 1215,752 L 1215,766 A 150,42 0 0,1 915,766 Z"
              fill="var(--plane-deep)"
              strokeWidth="1.75"
            />
            <ellipse cx="1065" cy="752" rx="150" ry="42" fill="var(--plane-lit)" strokeWidth="1.85" />

            {/* Semi-3D Porcelain Cup, Saucer & Steam beside the Menu Board */}
            <g transform="translate(974, 734)">
              <ellipse cx="24" cy="24" rx="24" ry="7.5" fill="var(--plane-mid)" strokeWidth="1.35" />
              <path d="M 9 8 L 13 22 Q 24 27, 35 22 L 39 8 Z" fill="var(--plane-lit)" strokeWidth="1.45" />
              <ellipse cx="24" cy="8" rx="15" ry="5" fill="var(--plane-mid)" strokeWidth="1.35" />
              <path d="M 38 11 C 46 11, 46 20, 36 20" fill="none" strokeWidth="1.4" />
              <path d="M 19 -2 Q 15 -13, 21 -22" fill="none" stroke="var(--line-soft)" strokeWidth="1.15" />
              <path d="M 28 -4 Q 32 -15, 27 -25" fill="none" stroke="var(--line-soft)" strokeWidth="1.15" />
            </g>
          </g>
        </svg>

        {/* ====================================================================
            LAYER 2: DIEGETIC WORLD CONTROLS INSIDE THE CONNECTED WINDOWS & WALL
            ==================================================================== */}

        {/* 1. CLEAN SUN / MOON IN TOP-LEFT CORNER OF FRONT WINDOW (Zero surrounding circles, generous centered hit pad!) */}
        <button
          type="button"
          className={`diegetic-hotspot sky-celestial-btn ${isNight ? 'is-moon' : 'is-sun'}`}
          style={{ left: pctX(462), top: pctY(258) }}
          onClick={(e) => {
            e.currentTarget.blur();
            onToggleTheme();
          }}
          aria-label={isNight ? copy.hotspots.skyNight.hint : copy.hotspots.skyDay.hint}
        >
          {isNight ? (
            <svg viewBox="0 0 84 84" className="celestial-svg">
              <path
                d="M 50 16 A 26 26 0 1 0 68 58 A 20.5 20.5 0 1 1 50 16 Z"
                fill="#F7DC88"
                stroke="#F4F1EA"
                strokeWidth="1.4"
              />
            </svg>
          ) : (
            <svg viewBox="0 0 84 84" className="celestial-svg">
              <circle cx="42" cy="42" r="14.5" fill="#DDA032" />
              {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
                <line
                  key={deg}
                  x1="42"
                  y1="14"
                  x2="42"
                  y2="21"
                  stroke="#B08234"
                  strokeWidth="2"
                  strokeLinecap="round"
                  transform={`rotate(${deg} 42 42)`}
                />
              ))}
            </svg>
          )}
          <span className="hotspot-tooltip">
            <strong>{isNight ? copy.hotspots.skyNight.label : copy.hotspots.skyDay.label}</strong>
            <em>{isNight ? copy.hotspots.skyNight.hint : copy.hotspots.skyDay.hint}</em>
          </span>
        </button>

        {/* 2. FRAMED BAQUBAH ARCHITECTURAL MAP DRAWING (BOTTOM-RIGHT OF WALL TRIANGLE) */}
        <button
          type="button"
          className="diegetic-hotspot map-painting-btn"
          style={{
            left: pctX(1050),
            top: pctY(450),
            width: pctX(82),
            height: pctY(108),
          }}
          onClick={(e) => {
            e.currentTarget.blur();
            onOpenModal('location');
          }}
          aria-label={copy.hotspots.location.label}
        >
          <div className="lang-painting-frame map-drawing-frame">
            <div className="lang-painting-mat map-drawing-mat">
              <svg viewBox="0 0 80 100" className="framed-map-svg">
                <path d="M 8 76 Q 34 62, 72 72" fill="none" stroke="var(--line-soft)" strokeWidth="1.5" />
                <path d="M 18 14 L 26 90" fill="none" stroke="var(--line-faint)" strokeWidth="1.2" />
                <path d="M 8 40 L 72 32" fill="none" stroke="var(--line-faint)" strokeWidth="1.2" />
                <path d="M 56 12 L 50 88" fill="none" stroke="var(--line-faint)" strokeWidth="1.1" />
                <path
                  d="M 42 24 C 31 24, 24 32, 24 41 C 24 53, 42 66, 42 66 C 42 66, 60 53, 60 41 C 60 32, 53 24, 42 24 Z"
                  fill="rgba(200, 138, 54, 0.24)"
                  stroke="#C88A36"
                  strokeWidth="2.4"
                />
                <circle cx="42" cy="41" r="5.5" fill="#C88A36" />
              </svg>
            </div>
          </div>
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.location.label}</strong>
            <em>{copy.hotspots.location.hint}</em>
          </span>
        </button>

        {/* 3. FRAMED AR / EN BILINGUAL WALL PAINTING (BOTTOM-LEFT OF WALL TRIANGLE) */}
        <button
          type="button"
          className="diegetic-hotspot lang-painting-btn"
          style={{
            left: pctX(942),
            top: pctY(450),
            width: pctX(82),
            height: pctY(108),
          }}
          onClick={(e) => {
            e.currentTarget.blur();
            onToggleLang();
          }}
          aria-label={copy.hotspots.langFrame.hint}
        >
          <div className="lang-painting-frame">
            <div className="lang-painting-mat">
              <span className={`lang-word ar-word ${lang === 'ar' ? 'active' : ''}`} lang="ar">
                عربي
              </span>
              <span className="lang-divider-stroke" />
              <span className={`lang-word en-word ${lang === 'en' ? 'active' : ''}`}>
                EN
              </span>
            </div>
          </div>
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.langFrame.label}</strong>
            <em>{copy.hotspots.langFrame.hint}</em>
          </span>
        </button>

        {/* NON-INTERACTIVE FESTIVE DECOR: REAL COLORFUL CHRISTMAS TREE MOVED SLIGHTLY FORWARD + TWINKLING JINGLE BELLS */}
        <div
          className="static-christmas-tree-decor"
          style={{
            left: pctX(772),
            top: pctY(524),
            width: pctX(202),
          }}
          aria-hidden="true"
        >
          <img
            src="/objects/christmas-tree.png"
            alt=""
            className="christmas-tree-img"
            draggable={false}
          />
          {TREE_JINGLE_LIGHTS.map((light) => (
            <span
              key={light.id}
              className="tree-jingle-twinkle"
              style={{
                left: light.x,
                top: light.y,
                width: `${light.size}px`,
                height: `${light.size}px`,
                '--twinkle-color': light.color,
                '--twinkle-dur': light.dur,
                '--twinkle-delay': light.delay,
              }}
            />
          ))}
        </div>

        {/* ====================================================================
            LAYER 3: THE 5 REAL FULL-COLOR HERO OBJECT CUTOUTS
            ==================================================================== */}

        {/* HERO 1: REAL VAN GOGH PAINTING AT TOP CENTER APEX OF THE WALL TRIANGLE */}
        <button
          type="button"
          className="hero-object-hotspot vangogh-hotspot"
          style={{
            left: pctX(996),
            top: pctY(282),
            width: pctX(136),
          }}
          onClick={() => onOpenModal('vangogh')}
          aria-label={copy.hotspots.vangogh.label}
        >
          <img
            src="/objects/vangogh-frame.png"
            alt={copy.hotspots.vangogh.label}
            className="hero-cutout-img"
            draggable={false}
          />
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.vangogh.label}</strong>
            <em>{copy.hotspots.vangogh.hint}</em>
          </span>
        </button>

        {/* HERO 2: REAL STANDING ANTIQUE EDISON CONSOLE PHONOGRAPH ON FAR LEFT */}
        <button
          type="button"
          className={`hero-object-hotspot jazz-hotspot ${isJazzPlaying ? 'is-playing' : ''}`}
          style={{
            left: pctX(102),
            top: pctY(712),
            width: pctX(168),
          }}
          onClick={onToggleJazz}
          aria-label={copy.hotspots.jazz.label}
        >
          {isJazzPlaying && (
            <div className="floating-jazz-notes" aria-hidden="true">
              <span className="j-note n1">♪</span>
              <span className="j-note n2">♫</span>
              <span className="j-note n3">♩</span>
            </div>
          )}
          <img
            src="/objects/jazz-edison.png"
            alt={copy.hotspots.jazz.label}
            className="hero-cutout-img"
            draggable={false}
          />
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.jazz.label}</strong>
            <em>{isJazzPlaying ? copy.hotspots.jazz.playing : copy.hotspots.jazz.paused}</em>
          </span>
        </button>

        {/* HERO 3: REAL THROWN CLAY MUD VASE ON LEFT STUDIO TABLE */}
        <button
          type="button"
          className="hero-object-hotspot vase-hotspot"
          style={{
            left: pctX(462),
            top: pctY(672),
            width: pctX(82),
          }}
          onClick={() => onOpenModal('pottery')}
          aria-label={copy.hotspots.vase.label}
        >
          <img
            src="/objects/mud-vase.png"
            alt={copy.hotspots.vase.label}
            className="hero-cutout-img"
            draggable={false}
          />
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.vase.label}</strong>
            <em>{copy.hotspots.vase.hint}</em>
          </span>
        </button>

        {/* HERO 4: REAL ARTIST PAINTBRUSH ON LEFT STUDIO TABLE */}
        <button
          type="button"
          className="hero-object-hotspot paintbrush-hotspot"
          style={{
            left: pctX(570),
            top: pctY(724),
            width: pctX(108),
          }}
          onClick={() => onOpenModal('art')}
          aria-label={copy.hotspots.paintbrush.label}
        >
          <img
            src="/objects/paintbrush.png"
            alt={copy.hotspots.paintbrush.label}
            className="hero-cutout-img brush-resting-angle"
            draggable={false}
          />
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.paintbrush.label}</strong>
            <em>{copy.hotspots.paintbrush.hint}</em>
          </span>
        </button>

        {/* HERO 5: REAL ARTISANAL MENU PAPER ON FOREGROUND BISTRO TABLE */}
        <button
          type="button"
          className="hero-object-hotspot menu-hotspot"
          style={{
            left: pctX(1088),
            top: pctY(680),
            width: pctX(98),
          }}
          onClick={() => onOpenModal('cafe')}
          aria-label={copy.hotspots.menu.label}
        >
          <img
            src="/objects/menu-paper.png"
            alt={copy.hotspots.menu.label}
            className="hero-cutout-img"
            draggable={false}
          />
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.menu.label}</strong>
            <em>{copy.hotspots.menu.hint}</em>
          </span>
        </button>

        {/* WALL PORTRAIT 1 (UN-INTERACTIVE): REAL 1889 VAN GOGH SELF-PORTRAIT NEXT TO MOHAMED */}
        <div
          className="static-wall-portrait vangogh-face-static"
          style={{
            left: pctX(1318),
            top: pctY(284),
            width: pctX(104),
          }}
          aria-hidden="true"
        >
          <div className="right-wall-persp-wrap">
            <img
              src="/objects/vangogh-face.png"
              alt=""
              className="hero-cutout-img"
              draggable={false}
            />
          </div>
        </div>

        {/* WALL PORTRAIT 2 (INTERACTIVE): MOHAMED ARKAN MAJED (CODER) PORTRAIT & PROFILE */}
        <button
          type="button"
          className="hero-object-hotspot wall-portrait-hotspot creator-portrait-hotspot"
          style={{
            left: pctX(1472),
            top: pctY(258),
            width: pctX(124),
          }}
          onClick={() => onOpenModal('creator')}
          aria-label={copy.hotspots.creator.label}
        >
          <div className="right-wall-persp-wrap">
            <img
              src="/objects/mohamed-coder.png"
              alt={copy.hotspots.creator.label}
              className="hero-cutout-img"
              draggable={false}
            />
            <span className="portrait-brass-plaque">MOHAMED ARKAN MAJED</span>
          </div>
          <span className="hotspot-tooltip">
            <strong>{copy.hotspots.creator.label}</strong>
            <em>{copy.hotspots.creator.hint}</em>
          </span>
        </button>

        {/* Quiet poetic room signature etched along bottom baseboard margin (Desktop / Landscape) */}
        <div className="room-floor-signature" dir={copy.dir}>
          <span className="sig-brand">{copy.brandTitle}</span>
          <span className="sig-dot">·</span>
          <span className="sig-whisper">{copy.roomWhisper}</span>
        </div>
      </motion.div>
      </div>

      {/* Diegetic 3-Landmark Floor-Ledge Camera Bar (Mobile Portrait Only — Fixed to Bottom Margin) */}
      <nav
        className={`mobile-floor-compass ${lang === 'ar' ? 'is-ar' : ''}`}
        dir="ltr"
        aria-label="Room camera landmarks"
      >
        <button
          type="button"
          className={`floor-compass-pill ${activeZone === 'studio' ? 'active' : ''}`}
          onClick={() => panToZone('studio')}
        >
          <span className="compass-glyph" aria-hidden="true">♪</span>
          <span className="compass-label">{copy.mobileZones.studio}</span>
        </button>
        <button
          type="button"
          className={`floor-compass-pill ${activeZone === 'gallery' ? 'active' : ''}`}
          onClick={() => panToZone('gallery')}
        >
          <span className="compass-glyph" aria-hidden="true">★</span>
          <span className="compass-label">{copy.mobileZones.gallery}</span>
        </button>
        <button
          type="button"
          className={`floor-compass-pill ${activeZone === 'bistro' ? 'active' : ''}`}
          onClick={() => panToZone('bistro')}
        >
          <span className="compass-glyph" aria-hidden="true">☕</span>
          <span className="compass-label">{copy.mobileZones.bistro}</span>
        </button>
      </nav>
    </div>
  );
}
