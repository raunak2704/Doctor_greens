import React from 'react';

export interface LeafHotspot {
  readonly id: string;
  readonly num: string;
  readonly label: string;
  readonly summary: string;
  readonly detail: string;
  readonly xPct: number;
  readonly yPct: number;
}

interface LeafletDatum {
  readonly cx: number;
  readonly cy: number;
  readonly rx: number;
  readonly ry: number;
  readonly rot: number;
  readonly shade: number;
}

/**
 * Generates opposite pairs of small oval leaflets plus a terminal leaflet along a side stalk.
 */
function buildPinnaLeaflets(
  x0: number,
  y0: number,
  x1: number,
  y1: number,
  pairs: number,
  spread: number,
  sideSign: 1 | -1
): LeafletDatum[] {
  const dx = x1 - x0;
  const dy = y1 - y0;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  // Normal perpendicular to pinna axis
  const nx = -uy;
  const ny = ux;
  const baseDeg = (Math.atan2(dy, dx) * 180) / Math.PI;

  const items: LeafletDatum[] = [];
  for (let i = 1; i <= pairs; i++) {
    const t = i / (pairs + 1.15);
    const px = x0 + dx * t;
    const py = y0 + dy * t;
    const taper = 1 - t * 0.28;
    const offset = spread * (0.85 + 0.15 * Math.sin(i * 1.3)) * taper;
    const rx = 12.5 * taper + 1.5;
    const ry = 7.6 * taper + 0.9;

    // Upper pair leaflet
    items.push({
      cx: px + nx * offset * sideSign,
      cy: py + ny * offset * sideSign - 1.5,
      rx,
      ry,
      rot: baseDeg - 52 * sideSign,
      shade: (i + 1) % 3,
    });
    // Lower pair leaflet
    items.push({
      cx: px - nx * offset * sideSign,
      cy: py - ny * offset * sideSign + 1.5,
      rx,
      ry,
      rot: baseDeg + 52 * sideSign,
      shade: i % 3,
    });
  }

  // Terminal oval leaflet at tip of pinna
  items.push({
    cx: x1 + ux * 13,
    cy: y1 + uy * 13,
    rx: 13.5,
    ry: 8.2,
    rot: baseDeg,
    shade: 0,
  });

  return items;
}

const PINNA_LEFT_LOWER = buildPinnaLeaflets(270, 412, 134, 348, 4, 15, -1);
const PINNA_RIGHT_LOWER = buildPinnaLeaflets(276, 388, 414, 326, 4, 15, 1);
const PINNA_LEFT_MID = buildPinnaLeaflets(283, 294, 118, 224, 5, 16, -1);
const PINNA_RIGHT_MID = buildPinnaLeaflets(289, 272, 456, 206, 5, 16, 1);
const PINNA_LEFT_UPPER = buildPinnaLeaflets(298, 186, 168, 128, 4, 14, -1);
const PINNA_RIGHT_UPPER = buildPinnaLeaflets(304, 168, 450, 114, 4, 14, 1);
const PINNA_CROWN = buildPinnaLeaflets(310, 116, 322, 54, 3, 12, 1);

const PINNA_PALETTE = ['#39734C', '#20533B', '#7F9F60'] as const;
const FOCAL_PALETTE = ['#173E2C', '#2E6B44', '#A9C58B'] as const;

export const InteractiveLeafDiagram: React.FC<{
  points: readonly LeafHotspot[];
  activeId: string;
  onSelect: (id: string) => void;
}> = ({ points, activeId, onSelect }) => {
  const renderLeaflets = (list: LeafletDatum[], highlighted: boolean, dimmed: boolean) =>
    list.map((l, idx) => (
      <g
        key={`${l.cx.toFixed(1)}-${l.cy.toFixed(1)}-${idx}`}
        opacity={dimmed ? 0.42 : 1}
        className="transition-opacity duration-300"
      >
        <ellipse
          cx={l.cx}
          cy={l.cy}
          rx={l.rx}
          ry={l.ry}
          transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          fill={highlighted ? FOCAL_PALETTE[l.shade] : PINNA_PALETTE[l.shade]}
          stroke={highlighted ? '#173E2C' : '#FAF7F0'}
          strokeOpacity={highlighted ? 0.55 : 0.35}
          strokeWidth={highlighted ? 1.4 : 0.7}
        />
        <line
          x1={l.cx - l.rx * 0.55}
          y1={l.cy}
          x2={l.cx + l.rx * 0.55}
          y2={l.cy}
          transform={`rotate(${l.rot} ${l.cx} ${l.cy})`}
          stroke="#FAF7F0"
          strokeOpacity={highlighted ? 0.65 : 0.38}
          strokeWidth="0.9"
        />
      </g>
    ));

  const isKitchens = activeId === 'kitchens';
  const isLeaf = activeId === 'leaf';
  const isExtract = activeId === 'extract';
  const isTablet = activeId === 'tablet';

  return (
    <div className="relative w-full max-w-[600px] mx-auto aspect-[10/9]">
      <svg viewBox="0 0 600 540" fill="none" className="w-full h-full overflow-visible" aria-hidden="true">
        {/* Soft botanical aura behind main leaf */}
        <circle cx="292" cy="255" r="205" fill="#E7EFE1" fillOpacity="0.45" />

        {/* Subtle spotlight halo for currently selected stage */}
        {isKitchens && (
          <ellipse cx="268" cy="445" rx="70" ry="56" fill="#A9C58B" fillOpacity="0.28" />
        )}
        {isLeaf && (
          <ellipse
            cx="198"
            cy="255"
            rx="105"
            ry="54"
            transform="rotate(22 198 255)"
            fill="#A9C58B"
            fillOpacity="0.32"
          />
        )}
        {isExtract && (
          <ellipse
            cx="382"
            cy="138"
            rx="98"
            ry="48"
            transform="rotate(-20 382 138)"
            fill="#A9C58B"
            fillOpacity="0.32"
          />
        )}
        {isTablet && (
          <circle cx="476" cy="408" r="56" fill="#A9C58B" fillOpacity="0.32" />
        )}

        {/* Main central compound stalk (rachis) */}
        <path
          d="M262 500 C268 425, 278 335, 290 245 C300 175, 310 112, 322 54"
          stroke={isKitchens ? '#173E2C' : '#20533B'}
          strokeWidth={isKitchens ? 5.5 : 4}
          strokeLinecap="round"
          opacity={isKitchens || isLeaf || isExtract ? 1 : 0.65}
        />
        {/* Highlighted base petiole section for Stage 01 (Kitchens / Fresh stem) */}
        {isKitchens && (
          <path
            d="M262 500 C266 462, 270 432, 272 404"
            stroke="#39734C"
            strokeWidth="8"
            strokeOpacity="0.35"
            strokeLinecap="round"
          />
        )}

        {/* Lateral side stalks (pinnae) */}
        <path
          d="M270 412 Q204 384 134 348"
          stroke="#20533B"
          strokeWidth={isKitchens ? 2.8 : 2.1}
          strokeLinecap="round"
          opacity={isLeaf || isExtract || isTablet ? 0.5 : 1}
        />
        <path
          d="M276 388 Q344 360 414 326"
          stroke="#20533B"
          strokeWidth="2.1"
          strokeLinecap="round"
          opacity={isKitchens || isLeaf || isExtract ? 0.55 : 0.45}
        />
        <path
          d="M283 294 Q202 262 118 224"
          stroke={isLeaf ? '#173E2C' : '#20533B'}
          strokeWidth={isLeaf ? 3.2 : 2.2}
          strokeLinecap="round"
          opacity={isLeaf ? 1 : 0.55}
        />
        <path
          d="M289 272 Q372 242 456 206"
          stroke="#20533B"
          strokeWidth="2.2"
          strokeLinecap="round"
          opacity={0.55}
        />
        <path
          d="M298 186 Q234 158 168 128"
          stroke="#20533B"
          strokeWidth="2"
          strokeLinecap="round"
          opacity={isLeaf ? 0.65 : 0.48}
        />
        <path
          d="M304 168 Q376 142 450 114"
          stroke={isExtract ? '#173E2C' : '#20533B'}
          strokeWidth={isExtract ? 3.2 : 2.1}
          strokeLinecap="round"
          opacity={isExtract ? 1 : 0.52}
        />

        {/* Compound oval leaflets along every pinna + crown */}
        {renderLeaflets(PINNA_LEFT_LOWER, isKitchens, !isKitchens)}
        {renderLeaflets(PINNA_RIGHT_LOWER, false, true)}
        {renderLeaflets(PINNA_LEFT_MID, isLeaf, !isLeaf)}
        {renderLeaflets(PINNA_RIGHT_MID, false, true)}
        {renderLeaflets(PINNA_LEFT_UPPER, false, !isLeaf)}
        {renderLeaflets(PINNA_RIGHT_UPPER, isExtract, !isExtract)}
        {renderLeaflets(PINNA_CROWN, isLeaf, !isLeaf)}

        {/* Stage 03 visual cue: fine botanical extract granules floating beside upper-right pinna */}
        <g opacity={isExtract ? 1 : 0.45} className="transition-opacity duration-300">
          <circle cx="476" cy="144" r="3.5" fill="#7F9F60" />
          <circle cx="486" cy="156" r="2.5" fill="#39734C" />
          <circle cx="472" cy="166" r="2.2" fill="#20533B" />
          <circle cx="490" cy="138" r="2" fill="#A9C58B" />
        </g>

        {/* Stage 04 visual cue: tablet illustration in open bottom-right quadrant */}
        <g opacity={isTablet ? 1 : 0.55} className="transition-opacity duration-300">
          <ellipse
            cx="476"
            cy="414"
            rx="42"
            ry="24"
            fill="#E7EFE1"
            stroke={isTablet ? '#173E2C' : '#20533B'}
            strokeOpacity={isTablet ? 0.45 : 0.2}
            strokeWidth={isTablet ? 2 : 1.2}
          />
          <ellipse cx="476" cy="406" rx="34" ry="18" fill={isTablet ? '#173E2C' : '#39734C'} />
          <line x1="454" y1="406" x2="498" y2="406" stroke="#FAF7F0" strokeOpacity="0.6" strokeWidth="1.8" />
        </g>

        {/* Callout leader lines connecting outer numbered points to their exact botanical target (no leaflet covered!) */}
        {/* 01 Kitchens -> base rachis stem */}
        <line
          x1="108"
          y1="454"
          x2="256"
          y2="454"
          stroke={isKitchens ? '#173E2C' : '#7E867C'}
          strokeWidth={isKitchens ? 2 : 1.2}
          strokeDasharray="4 4"
        />
        <circle cx="258" cy="454" r="4" fill={isKitchens ? '#173E2C' : '#7E867C'} />

        {/* 02 The leaf -> focal middle-left compound leaflets */}
        <line
          x1="92"
          y1="154"
          x2="156"
          y2="226"
          stroke={isLeaf ? '#173E2C' : '#7E867C'}
          strokeWidth={isLeaf ? 2 : 1.2}
          strokeDasharray="4 4"
        />
        <circle cx="158" cy="228" r="4" fill={isLeaf ? '#173E2C' : '#7E867C'} />

        {/* 03 Leaf to extract -> upper-right harvested pinna & extract */}
        <line
          x1="504"
          y1="122"
          x2="456"
          y2="132"
          stroke={isExtract ? '#173E2C' : '#7E867C'}
          strokeWidth={isExtract ? 2 : 1.2}
          strokeDasharray="4 4"
        />
        <circle cx="454" cy="132" r="4" fill={isExtract ? '#173E2C' : '#7E867C'} />

        {/* 04 The tablet -> bottom-right tablet */}
        <line
          x1="518"
          y1="444"
          x2="496"
          y2="424"
          stroke={isTablet ? '#173E2C' : '#7E867C'}
          strokeWidth={isTablet ? 2 : 1.2}
          strokeDasharray="4 4"
        />
        <circle cx="494" cy="422" r="4" fill={isTablet ? '#173E2C' : '#7E867C'} />
      </svg>

      {/* Interactive numbered hotspot buttons positioned strictly outside leaflets */}
      {points.map((pt) => {
        const isSelected = pt.id === activeId;
        return (
          <button
            key={pt.id}
            type="button"
            onClick={() => onSelect(pt.id)}
            aria-label={`${pt.num}: ${pt.label}`}
            aria-pressed={isSelected}
            style={{ left: `${pt.xPct}%`, top: `${pt.yPct}%` }}
            className={`absolute -translate-x-1/2 -translate-y-1/2 w-11 h-11 sm:w-12 sm:h-12 rounded-full border-2 font-mono text-[13px] font-bold flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 ${
              isSelected
                ? 'bg-forest text-white border-sage shadow-dropdown scale-110'
                : 'bg-cream-surface text-forest border-forest/35 hover:border-forest hover:bg-sage-light shadow-sm'
            }`}
          >
            {pt.num}
          </button>
        );
      })}
    </div>
  );
};

export const SunriseSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path d="M6 25 H30" stroke="#173E2C" strokeWidth="2" strokeLinecap="round" />
    <path d="M10 25 A8 8 0 0 1 26 25" fill="#A9C58B" stroke="#173E2C" strokeWidth="2" />
    <path
      d="M18 8 V12 M9.5 13.5 L12.3 16.3 M26.5 13.5 L23.7 16.3 M5 20 H8.5 M27.5 20 H31"
      stroke="#39734C"
      strokeWidth="2"
      strokeLinecap="round"
    />
  </svg>
);

export const MoonSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <path
      d="M25.5 22.8A10.2 10.2 0 0 1 13.2 10.5a9.6 9.6 0 0 0-5.2 8.7A9.8 9.8 0 0 0 17.8 29a9.6 9.6 0 0 0 7.7-6.2Z"
      fill="#A9C58B"
      stroke="#173E2C"
      strokeWidth="2"
      strokeLinejoin="round"
    />
    <circle cx="25" cy="11" r="1.5" fill="#39734C" />
    <circle cx="28.5" cy="15.5" r="1" fill="#39734C" />
  </svg>
);

export const TabletSvg: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
    <rect x="6" y="11" width="24" height="14" rx="7" fill="#E7EFE1" stroke="#173E2C" strokeWidth="2" />
    <path d="M18 11 V25" stroke="#173E2C" strokeWidth="1.8" />
    <circle cx="12" cy="18" r="2.2" fill="#39734C" />
    <circle cx="24" cy="18" r="2.2" fill="#A9C58B" />
  </svg>
);

export type ArticleCoverKey = 'what-is-moringa' | 'signs-of-nutrient-gaps' | 'moringa-vs-multivitamins';

export const ArticleSvgCover: React.FC<{ coverKey: ArticleCoverKey; className?: string }> = ({
  coverKey,
  className = '',
}) => {
  if (coverKey === 'what-is-moringa') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        <rect width="240" height="160" rx="16" fill="#E7EFE1" />
        <circle cx="184" cy="44" r="36" fill="#A9C58B" fillOpacity="0.45" />
        <path d="M72 132 C84 96, 108 62, 146 34" stroke="#173E2C" strokeWidth="3" strokeLinecap="round" />
        <ellipse cx="98" cy="86" rx="18" ry="10" transform="rotate(-24 98 86)" fill="#39734C" />
        <ellipse cx="134" cy="96" rx="18" ry="10" transform="rotate(20 134 96)" fill="#A9C58B" />
        <ellipse cx="120" cy="58" rx="16" ry="9" transform="rotate(-20 120 58)" fill="#173E2C" />
        <ellipse cx="152" cy="64" rx="16" ry="9" transform="rotate(22 152 64)" fill="#39734C" />
        <ellipse cx="158" cy="30" rx="11" ry="17" transform="rotate(30 158 30)" fill="#20533B" />
      </svg>
    );
  }

  if (coverKey === 'signs-of-nutrient-gaps') {
    return (
      <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
        <rect width="240" height="160" rx="16" fill="#FAF7F0" />
        <circle
          cx="120"
          cy="80"
          r="48"
          fill="#E7EFE1"
          stroke="#173E2C"
          strokeOpacity="0.2"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="120" cy="80" r="24" fill="#A9C58B" fillOpacity="0.65" />
        <circle cx="72" cy="54" r="8" fill="#39734C" />
        <circle cx="168" cy="54" r="8" fill="#173E2C" />
        <circle cx="72" cy="106" r="8" fill="#A9C58B" />
        <circle cx="168" cy="106" r="8" fill="#39734C" />
        <path d="M120 40 V120 M80 80 H160" stroke="#173E2C" strokeOpacity="0.25" strokeWidth="1.5" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 240 160" fill="none" className={className} aria-hidden="true">
      <rect width="240" height="160" rx="16" fill="#173E2C" />
      <line x1="120" y1="24" x2="120" y2="136" stroke="#A9C58B" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M46 112 C56 82, 72 58, 92 44" stroke="#A9C58B" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="66" cy="76" rx="14" ry="8" transform="rotate(-24 66 76)" fill="#A9C58B" />
      <ellipse cx="86" cy="84" rx="14" ry="8" transform="rotate(20 86 84)" fill="#39734C" />
      <ellipse cx="94" cy="44" rx="9" ry="14" transform="rotate(26 94 44)" fill="#E7EFE1" />
      <rect x="148" y="64" width="46" height="32" rx="16" fill="#FAF7F0" />
      <line x1="171" y1="64" x2="171" y2="96" stroke="#173E2C" strokeWidth="2" />
    </svg>
  );
};
