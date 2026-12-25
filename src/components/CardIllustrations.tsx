import React from 'react';
import type { CardOccasion } from '../types/print';

export interface CardIllustrationPalette {
  pageFill: string;
  cardFill: string;
  monogramFill: string;
  monogramStroke: string;
  headingFill: string;
  nameFill: string;
  mutedFill: string;
  bowBase: string;
  bowStripe: string;
  bowShadow: string;
  tagFill: string;
  tagStroke: string;
  tagText: string;
  foliageDark: string;
  foliageMid: string;
  foliageLight: string;
  berryFill: string;
  berryHighlight: string;
  potFill: string;
  potBand: string;
  trunkFill: string;
  bunnyFur: string;
  bunnyFurDark: string;
  bunnyBelly: string;
  bunnyEarInner: string;
  bunnyJacket: string;
  bunnyJacketShade: string;
  bunnyEye: string;
  bunnyNose: string;
  goldAccent: string;
  goldSoft: string;
  snowflakeFill: string;
  cakeBase: string;
  cakeIcing: string;
  balloonOne: string;
  balloonTwo: string;
  balloonThree: string;
  floralPrimary: string;
  floralSecondary: string;
  guideStroke: string;
  titleFont: string;
  bodyFont: string;
  monogramFont: string;
  isInkSaver: boolean;
}

/** Crisp 8-point starburst using flat polygons/lines only */
export function Starburst({
  x,
  y,
  r = 6,
  color,
}: {
  x: number;
  y: number;
  r?: number;
  color: string;
}) {
  const diag = r * 0.68;
  return (
    <g transform={`translate(${x}, ${y})`}>
      <line x1={0} y1={-r} x2={0} y2={r} stroke={color} strokeWidth={0.9} strokeLinecap="round" />
      <line x1={-r} y1={0} x2={r} y2={0} stroke={color} strokeWidth={0.9} strokeLinecap="round" />
      <line
        x1={-diag}
        y1={-diag}
        x2={diag}
        y2={diag}
        stroke={color}
        strokeWidth={0.75}
        strokeLinecap="round"
      />
      <line
        x1={diag}
        y1={-diag}
        x2={-diag}
        y2={diag}
        stroke={color}
        strokeWidth={0.75}
        strokeLinecap="round"
      />
      <circle cx={0} cy={0} r={r * 0.22} fill={color} />
    </g>
  );
}

/** 4-point twinkling star */
function FourPointStar({
  x,
  y,
  r = 5.5,
  color,
}: {
  x: number;
  y: number;
  r?: number;
  color: string;
}) {
  const inner = r * 0.26;
  const d = [
    `M 0 ${-r}`,
    `L ${inner} ${-inner}`,
    `L ${r} 0`,
    `L ${inner} ${inner}`,
    `L 0 ${r}`,
    `L ${-inner} ${inner}`,
    `L ${-r} 0`,
    `L ${-inner} ${-inner}`,
    'Z',
  ].join(' ');
  return <path d={d} fill={color} transform={`translate(${x}, ${y})`} />;
}

/** Geometric 6-arm vector snowflake */
function Snowflake({
  x,
  y,
  r = 6,
  color,
}: {
  x: number;
  y: number;
  r?: number;
  color: string;
}) {
  const angles = [0, 60, 120, 180, 240, 300];
  return (
    <g transform={`translate(${x}, ${y})`}>
      {angles.map((deg) => (
        <g key={deg} transform={`rotate(${deg})`}>
          <line x1={0} y1={0} x2={0} y2={-r} stroke={color} strokeWidth={0.85} strokeLinecap="round" />
          <line
            x1={0}
            y1={-r * 0.58}
            x2={-r * 0.28}
            y2={-r * 0.82}
            stroke={color}
            strokeWidth={0.7}
            strokeLinecap="round"
          />
          <line
            x1={0}
            y1={-r * 0.58}
            x2={r * 0.28}
            y2={-r * 0.82}
            stroke={color}
            strokeWidth={0.7}
            strokeLinecap="round"
          />
        </g>
      ))}
      <circle cx={0} cy={0} r={1.2} fill={color} />
    </g>
  );
}

/** Striped heirloom satin bow perched on top of the monogram + optional tilted hanging tag */
export function RibbonBowWithTag({
  x,
  y,
  yearTag,
  palette,
}: {
  x: number;
  y: number;
  yearTag: string;
  palette: CardIllustrationPalette;
}) {
  const cleanTag = yearTag.trim();
  const tagFontSize = cleanTag.length > 6 ? 6.2 : cleanTag.length > 4 ? 7.2 : 8.2;

  return (
    <g transform={`translate(${x}, ${y})`}>
      {/* Optional hanging year/date tag attached on left of knot */}
      {cleanTag ? (
        <g>
          {/* Thin string loop */}
          <path
            d="M -3 3 Q -12 8 -19 13"
            fill="none"
            stroke={palette.tagStroke}
            strokeWidth={0.85}
            strokeLinecap="round"
          />
          <g transform="translate(-26, 17) rotate(-25)">
            <path
              d="M -15 -7 L 10 -7 L 15 0 L 10 7 L -15 7 Z"
              fill={palette.tagFill}
              stroke={palette.tagStroke}
              strokeWidth={0.8}
              strokeLinejoin="round"
            />
            <circle cx={9.5} cy={0} r={1.6} fill={palette.cardFill} stroke={palette.tagStroke} strokeWidth={0.6} />
            <text
              x={-3}
              y={0.6}
              fill={palette.tagText}
              fontFamily={palette.bodyFont}
              fontSize={tagFontSize}
              fontWeight={600}
              letterSpacing={0.5}
              textAnchor="middle"
              dominantBaseline="central"
            >
              {cleanTag}
            </text>
          </g>
        </g>
      ) : null}

      {/* Flowing ribbon tails */}
      <path
        d="M -3 4 C -9 14 -13 24 -19 32 C -15 32 -11 30 -8 27 C -5 21 -3 13 0 6 Z"
        fill={palette.bowBase}
        stroke={palette.bowShadow}
        strokeWidth={0.7}
        strokeLinejoin="round"
      />
      <path
        d="M -5 10 C -9 17 -12 24 -15 29"
        fill="none"
        stroke={palette.bowStripe}
        strokeWidth={1.1}
        strokeLinecap="round"
      />
      <path
        d="M 3 4 C 9 14 13 24 19 32 C 15 32 11 30 8 27 C 5 21 3 13 0 6 Z"
        fill={palette.bowBase}
        stroke={palette.bowShadow}
        strokeWidth={0.7}
        strokeLinejoin="round"
      />
      <path
        d="M 5 10 C 9 17 12 24 15 29"
        fill="none"
        stroke={palette.bowStripe}
        strokeWidth={1.1}
        strokeLinecap="round"
      />

      {/* Left bow loop */}
      <path
        d="M -2 0 C -11 -13 -27 -16 -27 -5 C -27 4 -15 10 -2 4 Z"
        fill={palette.bowBase}
        stroke={palette.bowShadow}
        strokeWidth={0.75}
        strokeLinejoin="round"
      />
      {/* Left inner fold shadow */}
      <path
        d="M -4 1 C -11 -4 -19 -5 -21 -1 C -19 3 -12 5 -4 3 Z"
        fill={palette.bowShadow}
        fillOpacity={palette.isInkSaver ? 0.16 : 0.28}
      />
      {/* Left candy stripes */}
      <path d="M -8 -5 C -14 -8 -21 -9 -24 -6" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />
      <path d="M -8 -1 C -14 -3 -22 -3 -25 -1" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />
      <path d="M -8 3 C -14 3 -20 4 -23 2" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />

      {/* Right bow loop */}
      <path
        d="M 2 0 C 11 -13 27 -16 27 -5 C 27 4 15 10 2 4 Z"
        fill={palette.bowBase}
        stroke={palette.bowShadow}
        strokeWidth={0.75}
        strokeLinejoin="round"
      />
      {/* Right inner fold shadow */}
      <path
        d="M 4 1 C 11 -4 19 -5 21 -1 C 19 3 12 5 4 3 Z"
        fill={palette.bowShadow}
        fillOpacity={palette.isInkSaver ? 0.16 : 0.28}
      />
      {/* Right candy stripes */}
      <path d="M 8 -5 C 14 -8 21 -9 24 -6" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />
      <path d="M 8 -1 C 14 -3 22 -3 25 -1" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />
      <path d="M 8 3 C 14 3 20 4 23 2" fill="none" stroke={palette.bowStripe} strokeWidth={1.15} strokeLinecap="round" />

      {/* Center satin knot */}
      <rect
        x={-4.5}
        y={-4}
        width={9}
        height={9.5}
        rx={3.5}
        fill={palette.bowShadow}
        stroke={palette.bowShadow}
        strokeWidth={0.6}
      />
      <line x1={-2.5} y1={-1} x2={2.5} y2={-1} stroke={palette.bowStripe} strokeWidth={1} strokeLinecap="round" />
      <line x1={-2.5} y1={2.5} x2={2.5} y2={2.5} stroke={palette.bowStripe} strokeWidth={1} strokeLinecap="round" />
    </g>
  );
}

/** Shared storybook woodland bunny used in Christmas & New Baby scenes */
function WoodlandBunny({
  palette,
  propType,
}: {
  palette: CardIllustrationPalette;
  propType: 'candy-cane' | 'gold-star';
}) {
  return (
    <g>
      {/* Left tall ear */}
      <path
        d="M 34 38 C 30 25 27 11 32 7 C 37 5 40 16 40 33 Z"
        fill={palette.bunnyFur}
        stroke={palette.bunnyFurDark}
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <path
        d="M 34.5 34 C 32 24 30.5 14 33 11 C 35.5 10 37.5 18 37.8 31 Z"
        fill={palette.bunnyEarInner}
      />

      {/* Right tall ear */}
      <path
        d="M 46 38 C 46 22 49 6 54 7 C 59 9 56 25 51 39 Z"
        fill={palette.bunnyFur}
        stroke={palette.bunnyFurDark}
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <path
        d="M 47.5 34 C 48.2 21 50.2 11 53 11.5 C 55.2 12.5 53.5 24 49.8 35 Z"
        fill={palette.bunnyEarInner}
      />

      {/* Rounded lower body / seated haunches */}
      <ellipse
        cx={43}
        cy={86}
        rx={16.5}
        ry={20}
        fill={palette.bunnyFur}
        stroke={palette.bunnyFurDark}
        strokeWidth={0.85}
      />
      {/* Soft cream belly fur */}
      <ellipse cx={43} cy={87} rx={10.5} ry={15} fill={palette.bunnyBelly} />

      {/* Tailored cozy jacket (left & right open fronts) */}
      <path
        d="M 33 56 C 26 60 22 72 24 85 C 29 87 34 86 38 83 L 38 58 Z"
        fill={palette.bunnyJacket}
        stroke={palette.bunnyJacketShade}
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      <path
        d="M 53 56 C 60 60 64 72 61 86 C 56 88 51 87 48 83 L 48 58 Z"
        fill={palette.bunnyJacket}
        stroke={palette.bunnyJacketShade}
        strokeWidth={0.8}
        strokeLinejoin="round"
      />
      {/* Jacket collar lapels */}
      <path
        d="M 34 55 L 39 63 L 34 65 L 30 58 Z"
        fill={palette.bunnyJacketShade}
      />
      <path
        d="M 52 55 L 47 63 L 52 65 L 56 58 Z"
        fill={palette.bunnyJacketShade}
      />

      {/* Storybook head */}
      <ellipse
        cx={43}
        cy={45}
        rx={12.5}
        ry={13.5}
        fill={palette.bunnyFur}
        stroke={palette.bunnyFurDark}
        strokeWidth={0.85}
      />
      {/* Soft cheek muzzle */}
      <ellipse cx={43} cy={50.5} rx={8.5} ry={6.5} fill={palette.bunnyBelly} />
      {/* Expressive eyes with tiny specular highlight */}
      <ellipse cx={38} cy={43.5} rx={1.6} ry={2.1} fill={palette.bunnyEye} />
      <circle cx={38.5} cy={42.7} r={0.55} fill="#FFFFFF" />
      <ellipse cx={48} cy={43.5} rx={1.6} ry={2.1} fill={palette.bunnyEye} />
      <circle cx={48.5} cy={42.7} r={0.55} fill="#FFFFFF" />
      {/* Pink nose & gentle smile */}
      <path
        d="M 41.2 48.2 L 44.8 48.2 L 43 50.4 Z"
        fill={palette.bunnyNose}
      />
      <path
        d="M 43 50.4 L 43 52.2 M 40.5 52.2 Q 43 54 45.5 52.2"
        fill="none"
        stroke={palette.bunnyFurDark}
        strokeWidth={0.75}
        strokeLinecap="round"
      />
      {/* Delicate whiskers */}
      <line x1={34} y1={49.5} x2={26} y2={48.5} stroke={palette.bunnyFurDark} strokeWidth={0.55} strokeLinecap="round" />
      <line x1={34} y1={51.5} x2={26.5} y2={52.2} stroke={palette.bunnyFurDark} strokeWidth={0.55} strokeLinecap="round" />
      <line x1={52} y1={49.5} x2={60} y2={48.5} stroke={palette.bunnyFurDark} strokeWidth={0.55} strokeLinecap="round" />
      <line x1={52} y1={51.5} x2={59.5} y2={52.2} stroke={palette.bunnyFurDark} strokeWidth={0.55} strokeLinecap="round" />

      {/* Prop held in bunny's paws */}
      {propType === 'candy-cane' ? (
        <g transform="translate(43, 72) rotate(-22)">
          <path
            d="M -2 12 L -2 -9 C -2 -14 5 -14 5 -9 C 5 -7 3.5 -6 2 -6"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth={4}
            strokeLinecap="round"
          />
          <path
            d="M -2 12 L -2 -9 C -2 -14 5 -14 5 -9 C 5 -7 3.5 -6 2 -6"
            fill="none"
            stroke={palette.berryFill}
            strokeWidth={3.6}
            strokeDasharray="3.2 3.2"
            strokeLinecap="round"
          />
          <path
            d="M -2 12 L -2 -9 C -2 -14 5 -14 5 -9 C 5 -7 3.5 -6 2 -6"
            fill="none"
            stroke={palette.bunnyFurDark}
            strokeWidth={0.45}
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g transform="translate(43, 71)">
          <polygon
            points="0,-9 2.6,-3 9,-3 4,1 6,7.5 0,3.8 -6,7.5 -4,1 -9,-3 -2.6,-3"
            fill={palette.goldAccent}
            stroke={palette.bunnyFurDark}
            strokeWidth={0.6}
            strokeLinejoin="round"
          />
        </g>
      )}

      {/* Jacket sleeves & tiny paws holding prop */}
      <path
        d="M 27 65 C 27 72 32 76 38 75 C 39 72 38 69 34 68 Z"
        fill={palette.bunnyJacket}
        stroke={palette.bunnyJacketShade}
        strokeWidth={0.7}
      />
      <path
        d="M 59 65 C 59 72 54 76 48 75 C 47 72 48 69 52 68 Z"
        fill={palette.bunnyJacket}
        stroke={palette.bunnyJacketShade}
        strokeWidth={0.7}
      />
      <ellipse cx={38.5} cy={73.5} rx={3.3} ry={2.4} fill={palette.bunnyFur} stroke={palette.bunnyFurDark} strokeWidth={0.6} />
      <ellipse cx={47.5} cy={73.5} rx={3.3} ry={2.4} fill={palette.bunnyFur} stroke={palette.bunnyFurDark} strokeWidth={0.6} />

      {/* Seated feet resting on baseline */}
      <ellipse cx={36} cy={104.5} rx={5.8} ry={3.2} fill={palette.bunnyFur} stroke={palette.bunnyFurDark} strokeWidth={0.75} />
      <ellipse cx={50} cy={104.5} rx={5.8} ry={3.2} fill={palette.bunnyFur} stroke={palette.bunnyFurDark} strokeWidth={0.75} />
    </g>
  );
}

/** CHRISTMAS OCCASION ARTWORK: Potted Decorated Tree (left) + Woodland Bunny & Berry Wreath (right) */
function ChristmasArtwork({ palette }: { palette: CardIllustrationPalette }) {
  return (
    <g>
      {/* Left: Decorated Potted Christmas Tree */}
      <g transform="translate(56, 152)">
        {/* Wooden trunk */}
        <rect x={23} y={60} width={6} height={11} rx={1.5} fill={palette.trunkFill} />

        {/* Festive decorative pot */}
        <path
          d="M 15 69 L 37 69 L 34.2 84.5 C 33.8 86 18.2 86 17.8 84.5 Z"
          fill={palette.potFill}
          stroke={palette.trunkFill}
          strokeWidth={0.75}
          strokeLinejoin="round"
        />
        {/* Pot rim */}
        <rect
          x={13.5}
          y={67}
          width={25}
          height={4}
          rx={1.5}
          fill={palette.potFill}
          stroke={palette.trunkFill}
          strokeWidth={0.7}
        />
        {/* Pot wavy stripe accent */}
        <path
          d="M 16.5 76.5 Q 20 74.5 23 76.5 T 29.5 76.5 T 35.5 76.5"
          fill="none"
          stroke={palette.potBand}
          strokeWidth={1.25}
          strokeLinecap="round"
        />
        <circle cx={21} cy={81} r={1} fill={palette.potBand} />
        <circle cx={26} cy={81} r={1} fill={palette.potBand} />
        <circle cx={31} cy={81} r={1} fill={palette.potBand} />

        {/* Tier 4 (bottom pine bough) */}
        <path
          d="M 26 39 C 35 48 45 56 49 62 C 42 63 36 61 32 63 C 28 61 24 61 20 63 C 16 61 10 63 3 62 C 7 56 17 48 26 39 Z"
          fill={palette.foliageDark}
          stroke={palette.foliageDark}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
        {/* Tier 3 */}
        <path
          d="M 26 27 C 34 35 42 43 45 49 C 38 50 34 48 29 50 C 26 48 26 48 23 50 C 18 48 14 50 7 49 C 10 43 18 35 26 27 Z"
          fill={palette.foliageMid}
          stroke={palette.foliageDark}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
        {/* Tier 2 */}
        <path
          d="M 26 16 C 32 23 38 31 41 37 C 35 38 31 36 26 38 C 21 36 17 38 11 37 C 14 31 20 23 26 16 Z"
          fill={palette.foliageLight}
          stroke={palette.foliageDark}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
        {/* Tier 1 (treetop) */}
        <path
          d="M 26 6 C 30 13 34 19 36 25 C 31 26 29 24.5 26 26 C 23 24.5 21 26 16 25 C 18 19 22 13 26 6 Z"
          fill={palette.foliageMid}
          stroke={palette.foliageDark}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />

        {/* Subtle curved garland lines */}
        <path d="M 18 23 Q 26 27 34 22" fill="none" stroke={palette.goldSoft} strokeWidth={0.85} strokeDasharray="2 2" />
        <path d="M 14 36 Q 26 41 38 35" fill="none" stroke={palette.goldSoft} strokeWidth={0.85} strokeDasharray="2 2" />
        <path d="M 10 51 Q 26 57 42 50" fill="none" stroke={palette.goldSoft} strokeWidth={0.85} strokeDasharray="2 2" />

        {/* Festive baubles */}
        {[
          { cx: 23, cy: 20, r: 2.1, fill: palette.berryFill },
          { cx: 29.5, cy: 23.5, r: 1.8, fill: palette.goldAccent },
          { cx: 20, cy: 32, r: 2.2, fill: palette.berryFill },
          { cx: 31, cy: 33.5, r: 2.2, fill: palette.berryFill },
          { cx: 26, cy: 37.5, r: 1.9, fill: palette.goldAccent },
          { cx: 15.5, cy: 45, r: 2.3, fill: palette.berryFill },
          { cx: 27, cy: 46, r: 2.3, fill: palette.berryFill },
          { cx: 36.5, cy: 45.5, r: 2.1, fill: palette.goldAccent },
          { cx: 13, cy: 57, r: 2.3, fill: palette.goldAccent },
          { cx: 22.5, cy: 56.5, r: 2.5, fill: palette.berryFill },
          { cx: 34.5, cy: 57.5, r: 2.4, fill: palette.berryFill },
          { cx: 42, cy: 58.5, r: 1.9, fill: palette.berryHighlight },
        ].map((bauble, idx) => (
          <g key={idx}>
            <circle cx={bauble.cx} cy={bauble.cy} r={bauble.r} fill={bauble.fill} />
            <circle
              cx={bauble.cx - bauble.r * 0.32}
              cy={bauble.cy - bauble.r * 0.32}
              r={bauble.r * 0.28}
              fill="#FFFFFF"
              fillOpacity={0.75}
            />
          </g>
        ))}

        {/* Golden Star Topper */}
        <polygon
          points="26,0 27.6,3.8 31.8,4 28.5,6.5 29.6,10.5 26,8.2 22.4,10.5 23.5,6.5 20.2,4 24.4,3.8"
          fill={palette.goldAccent}
          stroke={palette.trunkFill}
          strokeWidth={0.45}
          strokeLinejoin="round"
        />
      </g>

      {/* Right: Woodland Bunny framed by Botanical Holly & Berry Wreath */}
      <g transform="translate(174, 130)">
        {/* Wreath outer botanical arc framing bunny */}
        <path
          d="M 14 90 C 2 76 4 47 21 36"
          fill="none"
          stroke={palette.foliageDark}
          strokeWidth={1.3}
          strokeLinecap="round"
        />
        <path
          d="M 66 36 C 82 48 84 76 70 92"
          fill="none"
          stroke={palette.foliageDark}
          strokeWidth={1.3}
          strokeLinecap="round"
        />

        {/* Wreath left foliage leaves & berries */}
        <ellipse cx={12} cy={46} rx={6.5} ry={3} fill={palette.foliageMid} transform="rotate(-38 12 46)" />
        <ellipse cx={8} cy={60} rx={6.5} ry={3} fill={palette.foliageLight} transform="rotate(-10 8 60)" />
        <ellipse cx={9} cy={74} rx={6.5} ry={3} fill={palette.foliageMid} transform="rotate(24 9 74)" />
        <ellipse cx={15} cy={85} rx={6} ry={2.8} fill={palette.foliageDark} transform="rotate(48 15 85)" />

        {/* Wreath right foliage leaves & berries */}
        <ellipse cx={73} cy={45} rx={6.5} ry={3} fill={palette.foliageMid} transform="rotate(36 73 45)" />
        <ellipse cx={78} cy={59} rx={6.5} ry={3} fill={palette.foliageLight} transform="rotate(10 78 59)" />
        <ellipse cx={76} cy={74} rx={6.5} ry={3} fill={palette.foliageMid} transform="rotate(-22 76 74)" />
        <ellipse cx={70} cy={86} rx={6} ry={2.8} fill={palette.foliageDark} transform="rotate(-48 70 86)" />

        {/* Hanging wreath ornaments */}
        <circle cx={14} cy={54} r={4.3} fill={palette.berryFill} />
        <circle cx={12.8} cy={52.6} r={1.2} fill="#FFFFFF" fillOpacity={0.65} />
        <circle cx={11} cy={82} r={3.6} fill={palette.berryHighlight} />
        <circle cx={75} cy={67} r={4.2} fill={palette.berryHighlight} />
        <circle cx={73.8} cy={65.6} r={1.1} fill="#FFFFFF" fillOpacity={0.65} />

        {/* Tiny holly berry clusters */}
        <circle cx={18} cy={40} r={1.8} fill={palette.berryFill} />
        <circle cx={21} cy={42} r={1.6} fill={palette.berryFill} />
        <circle cx={68} cy={40} r={1.8} fill={palette.berryFill} />
        <circle cx={71} cy={42} r={1.6} fill={palette.berryFill} />
        <circle cx={72} cy={80} r={1.7} fill={palette.berryFill} />

        {/* Woodland Bunny */}
        <WoodlandBunny palette={palette} propType="candy-cane" />
      </g>
    </g>
  );
}

/** BIRTHDAY OCCASION ARTWORK: 2-Tier Cake on Pedestal (left) + Floating Balloons & Banner (right) */
function BirthdayArtwork({ palette }: { palette: CardIllustrationPalette }) {
  return (
    <g>
      {/* Left: Two-Tier Frosted Birthday Cake */}
      <g transform="translate(56, 160)">
        {/* Pedestal stand */}
        <rect x={23} y={67} width={8} height={8} fill={palette.goldSoft} stroke={palette.trunkFill} strokeWidth={0.65} />
        <path
          d="M 14 77 C 18 73 36 73 40 77 Z"
          fill={palette.goldAccent}
          stroke={palette.trunkFill}
          strokeWidth={0.7}
          strokeLinejoin="round"
        />
        <rect x={7} y={64} width={40} height={3.5} rx={1.7} fill={palette.goldAccent} stroke={palette.trunkFill} strokeWidth={0.65} />

        {/* Bottom cake tier */}
        <rect
          x={10}
          y={44}
          width={34}
          height={20}
          rx={2.5}
          fill={palette.cakeBase}
          stroke={palette.trunkFill}
          strokeWidth={0.75}
        />
        {/* Bottom icing drip */}
        <path
          d="M 10 44 L 44 44 L 44 50 C 41 53 38 48 35 51 C 32 54 29 48 26 51 C 23 54 20 48 17 51 C 14 53 11 49 10 50 Z"
          fill={palette.cakeIcing}
          stroke={palette.trunkFill}
          strokeWidth={0.6}
          strokeLinejoin="round"
        />
        {/* Decorative pearls */}
        <circle cx={15} cy={58} r={1.4} fill={palette.goldAccent} />
        <circle cx={21} cy={58} r={1.4} fill={palette.berryFill} />
        <circle cx={27} cy={58} r={1.4} fill={palette.goldAccent} />
        <circle cx={33} cy={58} r={1.4} fill={palette.berryFill} />
        <circle cx={39} cy={58} r={1.4} fill={palette.goldAccent} />

        {/* Top cake tier */}
        <rect
          x={16}
          y={27}
          width={22}
          height={17}
          rx={2}
          fill={palette.cakeBase}
          stroke={palette.trunkFill}
          strokeWidth={0.75}
        />
        {/* Top icing drip */}
        <path
          d="M 16 27 L 38 27 L 38 33 C 35 35.5 32.5 31 30 34 C 27.5 36.5 24.5 31 22 34 C 19.5 36 17.5 32 16 33 Z"
          fill={palette.cakeIcing}
          stroke={palette.trunkFill}
          strokeWidth={0.6}
          strokeLinejoin="round"
        />

        {/* Three Candles */}
        {[20.5, 27, 33.5].map((cx, idx) => (
          <g key={idx}>
            <rect
              x={cx - 1.5}
              y={14}
              width={3}
              height={13}
              rx={0.8}
              fill={idx === 1 ? palette.berryFill : palette.goldSoft}
              stroke={palette.trunkFill}
              strokeWidth={0.55}
            />
            <path
              d={`M ${cx} 6.5 C ${cx + 2.4} 9.8 ${cx + 2.2} 13 ${cx} 13.5 C ${cx - 2.2} 13 ${cx - 2.4} 9.8 ${cx} 6.5 Z`}
              fill={palette.goldAccent}
            />
            <circle cx={cx} cy={11.5} r={0.9} fill="#FFFFFF" />
          </g>
        ))}
      </g>

      {/* Right: Festive Balloon Bouquet & Celebration Arc */}
      <g transform="translate(184, 130)">
        {/* Subtle confetti garland arc */}
        <path
          d="M 12 42 Q 40 24 68 44"
          fill="none"
          stroke={palette.goldAccent}
          strokeWidth={0.95}
          strokeDasharray="2.5 2.5"
        />

        {/* Balloon strings converging to little knot */}
        <path d="M 22 66 C 24 80 34 89 39 102" fill="none" stroke={palette.mutedFill} strokeWidth={0.85} />
        <path d="M 41 56 C 42 74 40 88 39 102" fill="none" stroke={palette.mutedFill} strokeWidth={0.85} />
        <path d="M 59 68 C 56 82 46 90 39 102" fill="none" stroke={palette.mutedFill} strokeWidth={0.85} />

        {/* Left Balloon */}
        <ellipse cx={21} cy={47} rx={12} ry={15.5} fill={palette.balloonOne} stroke={palette.trunkFill} strokeWidth={0.75} />
        <path d="M 16 39 C 14 43 14.5 47 16 50" fill="none" stroke="#FFFFFF" strokeWidth={1.3} strokeLinecap="round" strokeOpacity={0.75} />
        <polygon points="21,62.5 18.8,65.5 23.2,65.5" fill={palette.balloonOne} />

        {/* Right Balloon */}
        <ellipse cx={60} cy={49} rx={11.5} ry={15} fill={palette.balloonThree} stroke={palette.trunkFill} strokeWidth={0.75} />
        <path d="M 55 41 C 53 45 53.5 49 55 52" fill="none" stroke="#FFFFFF" strokeWidth={1.3} strokeLinecap="round" strokeOpacity={0.75} />
        <polygon points="60,64 57.8,67 62.2,67" fill={palette.balloonThree} />

        {/* Center Foreground Balloon */}
        <ellipse cx={41} cy={38} rx={13.5} ry={17.5} fill={palette.balloonTwo} stroke={palette.trunkFill} strokeWidth={0.8} />
        <path d="M 35 28 C 33 33 33.5 38 35.5 42" fill="none" stroke="#FFFFFF" strokeWidth={1.5} strokeLinecap="round" strokeOpacity={0.78} />
        <polygon points="41,55.5 38.5,58.8 43.5,58.8" fill={palette.balloonTwo} />

        {/* Tiny ribbon knot at bottom of strings */}
        <path
          d="M 39 102 C 34 99 30 100 31 103 C 32 105 36 105 39 103 C 42 105 46 105 47 103 C 48 100 44 99 39 102 Z"
          fill={palette.berryFill}
        />
      </g>
    </g>
  );
}

/** NEW BABY OCCASION ARTWORK: Heirloom Rocking Horse (left) + Bunny & Botanical Star Wreath (right) */
function NewBabyArtwork({ palette }: { palette: CardIllustrationPalette }) {
  return (
    <g>
      {/* Left: Classic Heirloom Wooden Rocking Horse */}
      <g transform="translate(52, 174)">
        {/* Hanging little crescent & star above */}
        <line x1={28} y1={-6} x2={28} y2={6} stroke={palette.goldSoft} strokeWidth={0.75} />
        <FourPointStar x={28} y={8} r={4.5} color={palette.goldAccent} />

        {/* Wooden rocker arc */}
        <path
          d="M 4 56 Q 28 66 52 56"
          fill="none"
          stroke={palette.trunkFill}
          strokeWidth={3}
          strokeLinecap="round"
        />
        {/* Legs */}
        <line x1={16} y1={42} x2={12} y2={58} stroke={palette.bunnyFurDark} strokeWidth={3.2} strokeLinecap="round" />
        <line x1={38} y1={42} x2={42} y2={58} stroke={palette.bunnyFurDark} strokeWidth={3.2} strokeLinecap="round" />
        {/* Horse body & neck */}
        <path
          d="M 13 38 C 13 31 20 29 29 29 L 36 18 C 38 15 43 15 46 18 L 50 23 C 51 25 49 27 46 27 L 42 26 L 41 38 C 41 44 36 46 27 46 C 18 46 13 44 13 38 Z"
          fill={palette.bunnyFur}
          stroke={palette.bunnyFurDark}
          strokeWidth={0.85}
          strokeLinejoin="round"
        />
        {/* Cozy saddle blanket */}
        <path
          d="M 21 29 L 34 29 L 33 41 C 29 43 24 43 21 40 Z"
          fill={palette.bunnyJacket}
          stroke={palette.bunnyJacketShade}
          strokeWidth={0.7}
        />
        {/* Flowing tail */}
        <path
          d="M 13 33 C 7 34 6 41 9 45"
          fill="none"
          stroke={palette.bunnyBelly}
          strokeWidth={3}
          strokeLinecap="round"
        />
        <path
          d="M 13 33 C 7 34 6 41 9 45"
          fill="none"
          stroke={palette.bunnyFurDark}
          strokeWidth={0.7}
          strokeLinecap="round"
        />
        {/* Tiny eye & ear */}
        <polygon points="39,16 41.5,11 43,16" fill={palette.bunnyFur} stroke={palette.bunnyFurDark} strokeWidth={0.65} />
        <circle cx={43.5} cy={20.5} r={1.1} fill={palette.bunnyEye} />
      </g>

      {/* Right: Woodland Bunny holding a Gold Star inside Eucalyptus Wreath */}
      <g transform="translate(174, 130)">
        <path
          d="M 15 90 C 3 76 5 48 21 36"
          fill="none"
          stroke={palette.foliageMid}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        <path
          d="M 66 36 C 81 48 83 76 69 90"
          fill="none"
          stroke={palette.foliageMid}
          strokeWidth={1.1}
          strokeLinecap="round"
        />
        {/* Soft eucalyptus oval leaves */}
        <circle cx={12} cy={47} r={3.8} fill={palette.foliageLight} />
        <circle cx={8} cy={61} r={4} fill={palette.foliageMid} />
        <circle cx={10} cy={75} r={3.8} fill={palette.foliageLight} />
        <circle cx={74} cy={47} r={3.8} fill={palette.foliageLight} />
        <circle cx={78} cy={61} r={4} fill={palette.foliageMid} />
        <circle cx={75} cy={75} r={3.8} fill={palette.foliageLight} />
        {/* Delicate tiny blossoms */}
        <circle cx={18} cy={40} r={2.3} fill={palette.floralSecondary} />
        <circle cx={68} cy={40} r={2.3} fill={palette.floralSecondary} />
        <circle cx={73} cy={83} r={2.2} fill={palette.goldAccent} />

        <WoodlandBunny palette={palette} propType="gold-star" />
      </g>
    </g>
  );
}

/** 5-petal flat garden blossom helper */
function GardenBloom({
  x,
  y,
  r,
  petalFill,
  centerFill,
  strokeColor,
}: {
  x: number;
  y: number;
  r: number;
  petalFill: string;
  centerFill: string;
  strokeColor: string;
}) {
  const angles = [0, 72, 144, 216, 288];
  return (
    <g transform={`translate(${x}, ${y})`}>
      {angles.map((deg) => (
        <ellipse
          key={deg}
          cx={0}
          cy={-r * 0.65}
          rx={r * 0.44}
          ry={r * 0.6}
          fill={petalFill}
          stroke={strokeColor}
          strokeWidth={0.55}
          transform={`rotate(${deg})`}
        />
      ))}
      <circle cx={0} cy={0} r={r * 0.34} fill={centerFill} />
    </g>
  );
}

/** BOTANICAL / EVERYDAY OCCASION ARTWORK: Wildflower Bouquet (left) + Floral Wreath Crescent (right) */
function BotanicalArtwork({ palette }: { palette: CardIllustrationPalette }) {
  return (
    <g>
      {/* Left: Layered Garden Floral & Eucalyptus Bouquet */}
      <g transform="translate(52, 146)">
        {/* Graceful stems */}
        <path d="M 30 90 Q 24 62 18 28" fill="none" stroke={palette.foliageDark} strokeWidth={1.3} strokeLinecap="round" />
        <path d="M 30 90 Q 32 60 36 22" fill="none" stroke={palette.foliageDark} strokeWidth={1.3} strokeLinecap="round" />
        <path d="M 30 90 Q 39 68 48 44" fill="none" stroke={palette.foliageDark} strokeWidth={1.2} strokeLinecap="round" />
        <path d="M 30 90 Q 17 72 10 52" fill="none" stroke={palette.foliageDark} strokeWidth={1.2} strokeLinecap="round" />

        {/* Eucalyptus & olive foliage */}
        <ellipse cx={16} cy={46} rx={7} ry={3.2} fill={palette.foliageLight} transform="rotate(-40 16 46)" />
        <ellipse cx={25} cy={58} rx={7.5} ry={3.3} fill={palette.foliageMid} transform="rotate(30 25 58)" />
        <ellipse cx={41} cy={56} rx={7} ry={3.2} fill={palette.foliageLight} transform="rotate(-28 41 56)" />
        <ellipse cx={14} cy={68} rx={7} ry={3.2} fill={palette.foliageMid} transform="rotate(-24 14 68)" />
        <ellipse cx={42} cy={70} rx={6.5} ry={3} fill={palette.foliageDark} transform="rotate(26 42 70)" />

        {/* Garden Blooms */}
        <GardenBloom
          x={36}
          y={24}
          r={11.5}
          petalFill={palette.floralPrimary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <GardenBloom
          x={18}
          y={34}
          r={9}
          petalFill={palette.floralSecondary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <GardenBloom
          x={47}
          y={46}
          r={8.2}
          petalFill={palette.floralSecondary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <GardenBloom
          x={11}
          y={54}
          r={6.8}
          petalFill={palette.floralPrimary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />

        {/* Delicate ribbon tie around stems */}
        <rect x={25} y={77} width={10} height={3.5} rx={1.5} fill={palette.bowShadow} />
        <path d="M 27 80 L 23 89 M 33 80 L 37 89" stroke={palette.bowShadow} strokeWidth={1.1} strokeLinecap="round" />
      </g>

      {/* Right: Botanical Floral Crescent Arc */}
      <g transform="translate(184, 134)">
        <path
          d="M 38 14 C 66 28 74 68 48 98 C 36 104 22 103 14 96"
          fill="none"
          stroke={palette.foliageDark}
          strokeWidth={1.45}
          strokeLinecap="round"
        />
        {/* Foliage pairs along arc */}
        <ellipse cx={50} cy={22} rx={7.5} ry={3.2} fill={palette.foliageMid} transform="rotate(24 50 22)" />
        <ellipse cx={64} cy={38} rx={7.5} ry={3.3} fill={palette.foliageLight} transform="rotate(46 64 38)" />
        <ellipse cx={52} cy={46} rx={7} ry={3} fill={palette.foliageMid} transform="rotate(-18 52 46)" />
        <ellipse cx={68} cy={58} rx={7.5} ry={3.3} fill={palette.foliageDark} transform="rotate(14 68 58)" />
        <ellipse cx={62} cy={76} rx={7.5} ry={3.3} fill={palette.foliageLight} transform="rotate(-24 62 76)" />
        <ellipse cx={48} cy={88} rx={7} ry={3.2} fill={palette.foliageMid} transform="rotate(-46 48 88)" />
        <ellipse cx={28} cy={98} rx={7} ry={3} fill={palette.foliageLight} transform="rotate(-12 28 98)" />

        {/* Layered flowers along right crescent */}
        <GardenBloom
          x={63}
          y={49}
          r={11.5}
          petalFill={palette.floralPrimary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <GardenBloom
          x={57}
          y={74}
          r={9.5}
          petalFill={palette.floralSecondary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <GardenBloom
          x={42}
          y={94}
          r={8}
          petalFill={palette.floralPrimary}
          centerFill={palette.goldAccent}
          strokeColor={palette.bowShadow}
        />
        <circle cx={43} cy={17} r={2.2} fill={palette.goldAccent} />
        <circle cx={59} cy={29} r={2} fill={palette.berryFill} />
        <circle cx={20} cy={97} r={2} fill={palette.goldAccent} />
      </g>
    </g>
  );
}

/** Dispatches the selected occasion illustration inside the 342x342 card front coordinate space */
export function OccasionArtwork({
  occasion,
  palette,
}: {
  occasion: CardOccasion;
  palette: CardIllustrationPalette;
}) {
  switch (occasion) {
    case 'birthday':
      return <BirthdayArtwork palette={palette} />;
    case 'new-baby':
      return <NewBabyArtwork palette={palette} />;
    case 'botanical':
      return <BotanicalArtwork palette={palette} />;
    case 'christmas':
    default:
      return <ChristmasArtwork palette={palette} />;
  }
}

/** Ambient stars, snowflakes, and fairy dust scattered around the 342x342 square cover */
export function AmbientAccents({
  occasion,
  palette,
}: {
  occasion: CardOccasion;
  palette: CardIllustrationPalette;
}) {
  return (
    <g>
      {/* Top flanking starbursts */}
      <Starburst x={106} y={44} r={5.2} color={palette.goldAccent} />
      <Starburst x={236} y={44} r={5.2} color={palette.goldAccent} />

      {/* Mid-field occasion motifs */}
      {occasion === 'christmas' ? (
        <>
          <Snowflake x={60} y={96} r={5.8} color={palette.snowflakeFill} />
          <Snowflake x={280} y={98} r={5.8} color={palette.snowflakeFill} />
          <Snowflake x={34} y={162} r={5.5} color={palette.snowflakeFill} />
          <Snowflake x={306} y={160} r={5.5} color={palette.snowflakeFill} />
          <Starburst x={104} y={128} r={4.8} color={palette.goldAccent} />
          <Starburst x={232} y={114} r={4.6} color={palette.goldAccent} />
          <Starburst x={44} y={208} r={4.6} color={palette.goldAccent} />
          <Starburst x={290} y={208} r={5} color={palette.goldAccent} />
        </>
      ) : occasion === 'birthday' ? (
        <>
          <FourPointStar x={60} y={96} r={5.8} color={palette.goldAccent} />
          <FourPointStar x={282} y={98} r={5.8} color={palette.berryHighlight} />
          <Starburst x={38} y={162} r={5.2} color={palette.goldAccent} />
          <Starburst x={302} y={160} r={5.2} color={palette.goldAccent} />
          <polygon points="104,122 108,126 104,130 100,126" fill={palette.balloonOne} />
          <polygon points="234,108 238,112 234,116 230,112" fill={palette.balloonTwo} />
          <circle cx={46} cy={210} r={2.2} fill={palette.balloonThree} />
          <circle cx={292} cy={210} r={2.2} fill={palette.berryFill} />
        </>
      ) : occasion === 'new-baby' ? (
        <>
          {/* Gentle crescent moon top-left */}
          <path
            d="M 62 90 A 7.5 7.5 0 1 0 62 104 A 5.8 5.8 0 1 1 62 90 Z"
            fill={palette.goldAccent}
          />
          <FourPointStar x={280} y={98} r={6} color={palette.goldAccent} />
          <FourPointStar x={38} y={162} r={5} color={palette.goldSoft} />
          <FourPointStar x={302} y={160} r={5.2} color={palette.goldSoft} />
          <Starburst x={104} y={128} r={4.5} color={palette.goldAccent} />
          <FourPointStar x={232} y={114} r={4.6} color={palette.goldAccent} />
          <circle cx={46} cy={208} r={2} fill={palette.goldAccent} />
          <circle cx={292} cy={208} r={2} fill={palette.goldAccent} />
        </>
      ) : (
        <>
          <FourPointStar x={62} y={98} r={5} color={palette.goldAccent} />
          <FourPointStar x={280} y={98} r={5} color={palette.goldAccent} />
          <circle cx={40} cy={162} r={2.2} fill={palette.goldSoft} />
          <circle cx={302} cy={162} r={2.2} fill={palette.goldSoft} />
          <Starburst x={106} y={126} r={4.2} color={palette.goldSoft} />
          <Starburst x={234} y={118} r={4.2} color={palette.goldSoft} />
          <FourPointStar x={46} y={208} r={4.2} color={palette.goldAccent} />
          <FourPointStar x={294} y={208} r={4.2} color={palette.goldAccent} />
        </>
      )}

      {/* Subtle golden stardust scatter near the monogram baseline */}
      {[
        { x: 118, y: 224, r: 1.0 },
        { x: 127, y: 230, r: 0.8 },
        { x: 136, y: 222, r: 1.1 },
        { x: 147, y: 228, r: 0.9 },
        { x: 158, y: 223, r: 0.8 },
        { x: 168, y: 231, r: 1.0 },
        { x: 179, y: 225, r: 0.9 },
        { x: 124, y: 236, r: 0.7 },
        { x: 152, y: 236, r: 0.8 },
        { x: 256, y: 226, r: 0.9 },
        { x: 266, y: 232, r: 0.8 },
        { x: 274, y: 224, r: 1.0 },
      ].map((dot, idx) => (
        <circle
          key={idx}
          cx={dot.x}
          cy={dot.y}
          r={dot.r}
          fill={palette.goldAccent}
          fillOpacity={0.7}
        />
      ))}
    </g>
  );
}

/** Delicate miniature emblem used on the Back Cover and Inside Page upper panel */
export function MiniatureCrest({
  x,
  y,
  initialLetter,
  palette,
}: {
  x: number;
  y: number;
  initialLetter: string;
  palette: CardIllustrationPalette;
}) {
  return (
    <g transform={`translate(${x}, ${y})`}>
      <circle
        cx={0}
        cy={0}
        r={14}
        fill="none"
        stroke={palette.goldAccent}
        strokeWidth={0.8}
      />
      <circle
        cx={0}
        cy={0}
        r={11.5}
        fill="none"
        stroke={palette.goldSoft}
        strokeWidth={0.5}
      />
      <text
        x={0}
        y={0.8}
        fill={palette.monogramFill}
        fontFamily={palette.monogramFont}
        fontSize={13}
        fontWeight={700}
        textAnchor="middle"
        dominantBaseline="central"
      >
        {initialLetter}
      </text>
      <Starburst x={-23} y={0} r={3.2} color={palette.goldAccent} />
      <Starburst x={23} y={0} r={3.2} color={palette.goldAccent} />
    </g>
  );
}
