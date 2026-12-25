import React from 'react';
import type {
  CardFormat,
  CardOccasion,
  HostTier,
  PaperConfig,
  ThemeId,
  ThemeOption,
} from '../types/print';
import {
  AmbientAccents,
  MiniatureCrest,
  OccasionArtwork,
  RibbonBowWithTag,
  Starburst,
  type CardIllustrationPalette,
} from './CardIllustrations';

export const THEME_OPTIONS: ThemeOption[] = [
  {
    id: 'ink-saver',
    name: 'Ink Saver',
    description: 'Crisp monochrome charcoal linework for low-ink printing',
    isPro: false,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1E293B]', 'bg-[#94A3B8]'],
  },
  {
    id: 'rosewood-berry',
    name: 'Rosewood & Berry',
    description: 'Coral-rose monogram, evergreen pine & champagne gold',
    isPro: true,
    swatchClasses: ['bg-[#D84F6D]', 'bg-[#467559]', 'bg-[#C89B54]'],
  },
  {
    id: 'sage-gold',
    name: 'Sage & Gold',
    description: 'Eucalyptus sage monogram on soft linen with antique gold',
    isPro: true,
    swatchClasses: ['bg-[#FBF9F4]', 'bg-[#567768]', 'bg-[#BE9544]'],
  },
  {
    id: 'midnight-navy',
    name: 'Midnight Navy',
    description: 'Classic navy serif monogram with brushed gold accents',
    isPro: true,
    swatchClasses: ['bg-[#FFFFFF]', 'bg-[#1D3557]', 'bg-[#B68E45]'],
  },
];

const THEME_PALETTES: Record<ThemeId, CardIllustrationPalette> = {
  'ink-saver': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    monogramFill: '#1E293B',
    monogramStroke: '#0F172A',
    headingFill: '#1E293B',
    nameFill: '#0F172A',
    mutedFill: '#64748B',
    bowBase: '#F1F5F9',
    bowStripe: '#334155',
    bowShadow: '#1E293B',
    tagFill: '#FFFFFF',
    tagStroke: '#475569',
    tagText: '#1E293B',
    foliageDark: '#334155',
    foliageMid: '#64748B',
    foliageLight: '#94A3B8',
    berryFill: '#1E293B',
    berryHighlight: '#475569',
    potFill: '#475569',
    potBand: '#FFFFFF',
    trunkFill: '#1E293B',
    bunnyFur: '#E2E8F0',
    bunnyFurDark: '#334155',
    bunnyBelly: '#F8FAFC',
    bunnyEarInner: '#CBD5E1',
    bunnyJacket: '#64748B',
    bunnyJacketShade: '#334155',
    bunnyEye: '#0F172A',
    bunnyNose: '#475569',
    goldAccent: '#475569',
    goldSoft: '#94A3B8',
    snowflakeFill: '#94A3B8',
    cakeBase: '#F8FAFC',
    cakeIcing: '#CBD5E1',
    balloonOne: '#CBD5E1',
    balloonTwo: '#64748B',
    balloonThree: '#E2E8F0',
    floralPrimary: '#94A3B8',
    floralSecondary: '#E2E8F0',
    guideStroke: '#94A3B8',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monogramFont: '"Helvetica", Arial, sans-serif',
    isInkSaver: true,
  },
  'rosewood-berry': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    monogramFill: '#D84F6D',
    monogramStroke: '#C13D5B',
    headingFill: '#333333',
    nameFill: '#2B2B2B',
    mutedFill: '#7A726A',
    bowBase: '#FCEEEF',
    bowStripe: '#D14B66',
    bowShadow: '#B53852',
    tagFill: '#F4EDE1',
    tagStroke: '#B8A890',
    tagText: '#5A4D3F',
    foliageDark: '#3C6A4E',
    foliageMid: '#568B6B',
    foliageLight: '#76A688',
    berryFill: '#C93B4B',
    berryHighlight: '#E26D7A',
    potFill: '#B94A3E',
    potBand: '#F8EFE6',
    trunkFill: '#6F4E37',
    bunnyFur: '#CEAB87',
    bunnyFurDark: '#8B684A',
    bunnyBelly: '#F6EDE2',
    bunnyEarInner: '#E7C1BC',
    bunnyJacket: '#D85A77',
    bunnyJacketShade: '#B6405B',
    bunnyEye: '#2A211B',
    bunnyNose: '#C8787D',
    goldAccent: '#C89B54',
    goldSoft: '#DEC18D',
    snowflakeFill: '#D5C7B2',
    cakeBase: '#FFF6EB',
    cakeIcing: '#F3B4C2',
    balloonOne: '#E991A4',
    balloonTwo: '#D84F6D',
    balloonThree: '#DFBE7E',
    floralPrimary: '#E38399',
    floralSecondary: '#F6C6D0',
    guideStroke: '#CBD5E1',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monogramFont: '"Helvetica", Arial, sans-serif',
    isInkSaver: false,
  },
  'sage-gold': {
    pageFill: '#FFFFFF',
    cardFill: '#FBF9F4',
    monogramFill: '#567768',
    monogramStroke: '#415E51',
    headingFill: '#25382F',
    nameFill: '#1E2F27',
    mutedFill: '#6B7A71',
    bowBase: '#F7F1E2',
    bowStripe: '#BE9544',
    bowShadow: '#9B752E',
    tagFill: '#F2EAD9',
    tagStroke: '#B8A27A',
    tagText: '#4F4228',
    foliageDark: '#365647',
    foliageMid: '#567768',
    foliageLight: '#82A394',
    berryFill: '#BE9544',
    berryHighlight: '#D4B06A',
    potFill: '#A37B56',
    potBand: '#FBF9F4',
    trunkFill: '#634C38',
    bunnyFur: '#CBB195',
    bunnyFurDark: '#877058',
    bunnyBelly: '#F6F1E9',
    bunnyEarInner: '#DFC5B4',
    bunnyJacket: '#789687',
    bunnyJacketShade: '#537062',
    bunnyEye: '#242925',
    bunnyNose: '#B6897B',
    goldAccent: '#BE9544',
    goldSoft: '#D7BC82',
    snowflakeFill: '#C9C2B2',
    cakeBase: '#FFFDF8',
    cakeIcing: '#CBDAD2',
    balloonOne: '#8FB0A0',
    balloonTwo: '#567768',
    balloonThree: '#D7B773',
    floralPrimary: '#8AA99B',
    floralSecondary: '#E7DAC0',
    guideStroke: '#CBD5E1',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monogramFont: '"Helvetica", Arial, sans-serif',
    isInkSaver: false,
  },
  'midnight-navy': {
    pageFill: '#FFFFFF',
    cardFill: '#FFFFFF',
    monogramFill: '#1D3557',
    monogramStroke: '#142640',
    headingFill: '#1D3557',
    nameFill: '#13243C',
    mutedFill: '#5A6D85',
    bowBase: '#F4F6FA',
    bowStripe: '#B68E45',
    bowShadow: '#1D3557',
    tagFill: '#F7F3EA',
    tagStroke: '#B68E45',
    tagText: '#1D3557',
    foliageDark: '#264653',
    foliageMid: '#3C6678',
    foliageLight: '#6B90A2',
    berryFill: '#B68E45',
    berryHighlight: '#D2AE6D',
    potFill: '#1D3557',
    potBand: '#E5D3AD',
    trunkFill: '#4A3C31',
    bunnyFur: '#CCB59B',
    bunnyFurDark: '#7F6C58',
    bunnyBelly: '#F6F2EB',
    bunnyEarInner: '#DEC4BC',
    bunnyJacket: '#2B4C7E',
    bunnyJacketShade: '#1D3557',
    bunnyEye: '#131D2A',
    bunnyNose: '#B48486',
    goldAccent: '#B68E45',
    goldSoft: '#D3B77E',
    snowflakeFill: '#BCC8D8',
    cakeBase: '#FAF8F4',
    cakeIcing: '#C8D6E8',
    balloonOne: '#456B9A',
    balloonTwo: '#1D3557',
    balloonThree: '#C9A35B',
    floralPrimary: '#456B9A',
    floralSecondary: '#D8C296',
    guideStroke: '#CBD5E1',
    titleFont: '"Helvetica", Arial, sans-serif',
    bodyFont: '"Helvetica", Arial, sans-serif',
    monogramFont: '"Times", Georgia, serif',
    isInkSaver: false,
  },
};

/** Splits a top greeting string into 1 or 2 balanced uppercase lines like "TO A SPECIAL" / "NIECE" */
function splitTopGreeting(raw: string): string[] {
  const cleaned = raw.trim().replace(/\s+/g, ' ').toUpperCase();
  if (!cleaned) {
    return [];
  }
  if (cleaned.includes('/')) {
    return cleaned
      .split('/')
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(0, 2);
  }
  if (cleaned.length <= 13) {
    return [cleaned];
  }
  const words = cleaned.split(' ');
  if (words.length <= 1) {
    return [cleaned];
  }
  // Prefer keeping the last word (e.g., "NIECE", "GRANDDAUGHTER", "FRIEND") on line 2 when balanced
  if (words.length >= 3 && words.slice(0, -1).join(' ').length <= 16) {
    return [words.slice(0, -1).join(' '), words[words.length - 1]];
  }
  const mid = Math.ceil(cleaned.length / 2);
  let bestSplit = 1;
  let bestDiff = Number.POSITIVE_INFINITY;
  for (let i = 1; i < words.length; i += 1) {
    const leftLen = words.slice(0, i).join(' ').length;
    const diff = Math.abs(leftLen - mid);
    if (diff < bestDiff) {
      bestDiff = diff;
      bestSplit = i;
    }
  }
  return [words.slice(0, bestSplit).join(' '), words.slice(bestSplit).join(' ')];
}

/** Deterministic SVG word wrapper for the optional Page 2 inside personal message */
function wrapMessageLines(raw: string, maxCharsPerLine: number, maxLines: number): string[] {
  const paragraphs = raw.replace(/\r\n/g, '\n').split('\n');
  const lines: string[] = [];

  for (const para of paragraphs) {
    const trimmed = para.trim();
    if (!trimmed) {
      if (lines.length > 0 && lines.length < maxLines) {
        lines.push('');
      }
      continue;
    }
    const words = trimmed.split(/\s+/);
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word.slice(0, maxCharsPerLine);
      } else if (current.length + 1 + word.length <= maxCharsPerLine) {
        current = `${current} ${word}`;
      } else {
        lines.push(current);
        current = word.slice(0, maxCharsPerLine);
        if (lines.length >= maxLines) {
          break;
        }
      }
    }
    if (current && lines.length < maxLines) {
      lines.push(current);
    }
    if (lines.length >= maxLines) {
      break;
    }
  }

  return lines.slice(0, maxLines);
}

export interface GreetingCardCanvasProps {
  occasion: CardOccasion;
  cardFormat: CardFormat;
  showCutGuides: boolean;
  includeInsidePage: boolean;
  topLine: string;
  initialLetter: string;
  recipientName: string;
  bottomLine: string;
  yearTag: string;
  insideGreeting: string;
  insideMessage: string;
  insideSignOff: string;
  paper: PaperConfig;
  themeId: ThemeId;
  hostTier?: HostTier;
  sheetWidthClass?: string;
  onRegisterSvg: (pageIndex: number, el: SVGSVGElement | null) => void;
}

const SQUARE_SIDE = 342; // 4.75 in × 4.75 in folded square card (fits 5×5 envelopes cleanly)

export function GreetingCardCanvas({
  occasion,
  cardFormat,
  showCutGuides,
  includeInsidePage,
  topLine,
  initialLetter,
  recipientName,
  bottomLine,
  yearTag,
  insideGreeting,
  insideMessage,
  insideSignOff,
  paper,
  themeId,
  hostTier = 'free',
  sheetWidthClass = 'sheet-fit-letter',
  onRegisterSvg,
}: GreetingCardCanvasProps) {
  const palette = THEME_PALETTES[themeId];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const showFreeWatermark = hostTier !== 'pro' && !activeTheme.isPro;

  const { widthPt, heightPt, marginPt } = paper;
  const centerX = widthPt / 2;
  const foldY = heightPt / 2;

  const resolvedInitial = (() => {
    const cleanInit = initialLetter.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (cleanInit) return cleanInit[0];
    const fromName = recipientName.trim().toUpperCase().replace(/[^A-Z0-9]/g, '');
    return fromName ? fromName[0] : 'A';
  })();

  const displayTopLines = splitTopGreeting(topLine);
  const displayName = recipientName.trim() || 'Aoife';
  const displayBottom = bottomLine.trim().toUpperCase();
  const displayYear = yearTag.trim();

  const nameFontSize =
    displayName.length > 22 ? 22 : displayName.length > 15 ? 26 : 32;
  const bottomFontSize =
    displayBottom.length > 34 ? 8.6 : displayBottom.length > 26 ? 9.6 : 10.5;
  const estimatedBottomHalfW = Math.min(
    144,
    (displayBottom.length * (bottomFontSize * 0.62)) / 2 + 12
  );

  // Compute physical card panel geometry for Square Folded vs Standard Half-Fold
  const isSquare = cardFormat === 'square';
  const panelW = isSquare ? SQUARE_SIDE : widthPt;
  const panelH = isSquare ? SQUARE_SIDE : foldY;
  const panelX = isSquare ? (widthPt - SQUARE_SIDE) / 2 : 0;
  const topPanelY = isSquare ? foldY - SQUARE_SIDE : 0;
  const bottomPanelY = foldY;

  // Compute uniform transform for placing the 342×342 virtual artwork inside the Front Cover
  const halfFoldSafeW = widthPt - marginPt * 2;
  const halfFoldSafeH = foldY - marginPt * 2;
  const artworkScale = isSquare
    ? 1
    : Math.min(halfFoldSafeW / SQUARE_SIDE, halfFoldSafeH / SQUARE_SIDE);
  const artworkTx = isSquare
    ? panelX
    : centerX - (SQUARE_SIDE * artworkScale) / 2;
  const artworkTy = isSquare
    ? bottomPanelY
    : bottomPanelY + (panelH - SQUARE_SIDE * artworkScale) / 2;

  const aspectClass =
    paper.id === 'a4' ? 'aspect-[595.28/841.89]' : 'aspect-[612/792]';

  const wrappedInsideLines = wrapMessageLines(
    insideMessage,
    isSquare ? 40 : 54,
    9
  );

  const renderGuides = (pageLabel: 'OUTSIDE' | 'INSIDE') => {
    if (!showCutGuides) {
      return null;
    }

    if (isSquare) {
      const x1 = panelX;
      const x2 = panelX + SQUARE_SIDE;
      const y1 = topPanelY;
      const y2 = bottomPanelY + SQUARE_SIDE;
      const gap = 4;
      const len = 12;

      return (
        <g>
          {/* Subtle hairline trim box (very light) */}
          <rect
            x={x1}
            y={y1}
            width={SQUARE_SIDE}
            height={SQUARE_SIDE * 2}
            fill="none"
            stroke={palette.guideStroke}
            strokeWidth={0.45}
            strokeDasharray="3 4"
          />

          {/* Exterior corner crop marks (stay strictly inside 36pt safe margin) */}
          {/* Top-Left */}
          <line x1={x1 - gap - len} y1={y1} x2={x1 - gap} y2={y1} stroke={palette.guideStroke} strokeWidth={0.75} />
          <line x1={x1} y1={y1 - gap - len} x2={x1} y2={y1 - gap} stroke={palette.guideStroke} strokeWidth={0.75} />
          {/* Top-Right */}
          <line x1={x2 + gap} y1={y1} x2={x2 + gap + len} y2={y1} stroke={palette.guideStroke} strokeWidth={0.75} />
          <line x1={x2} y1={y1 - gap - len} x2={x2} y2={y1 - gap} stroke={palette.guideStroke} strokeWidth={0.75} />
          {/* Bottom-Left */}
          <line x1={x1 - gap - len} y1={y2} x2={x1 - gap} y2={y2} stroke={palette.guideStroke} strokeWidth={0.75} />
          <line x1={x1} y1={y2 + gap} x2={x1} y2={y2 + gap + len} stroke={palette.guideStroke} strokeWidth={0.75} />
          {/* Bottom-Right */}
          <line x1={x2 + gap} y1={y2} x2={x2 + gap + len} y2={y2} stroke={palette.guideStroke} strokeWidth={0.75} />
          <line x1={x2} y1={y2 + gap} x2={x2} y2={y2 + gap + len} stroke={palette.guideStroke} strokeWidth={0.75} />

          {/* Exterior horizontal center fold ticks & faint fold crease line */}
          <line x1={x1 - gap - len} y1={foldY} x2={x1 - gap} y2={foldY} stroke={palette.guideStroke} strokeWidth={0.85} />
          <line x1={x2 + gap} y1={foldY} x2={x2 + gap + len} y2={foldY} stroke={palette.guideStroke} strokeWidth={0.85} />
          <line
            x1={x1}
            y1={foldY}
            x2={x2}
            y2={foldY}
            stroke={palette.guideStroke}
            strokeWidth={0.5}
            strokeDasharray="4 5"
          />

          {/* Unobtrusive exterior fold & trim hints outside cut boundary */}
          <text
            x={x1 - gap - len - 5}
            y={foldY}
            fill={palette.guideStroke}
            fontFamily={palette.bodyFont}
            fontSize={6.5}
            letterSpacing={0.9}
            textAnchor="end"
            dominantBaseline="central"
          >
            FOLD
          </text>
          <text
            x={x2 + gap + len + 5}
            y={foldY}
            fill={palette.guideStroke}
            fontFamily={palette.bodyFont}
            fontSize={6.5}
            letterSpacing={0.9}
            textAnchor="start"
            dominantBaseline="central"
          >
            FOLD
          </text>
          <text
            x={centerX}
            y={y1 - 10}
            fill={palette.guideStroke}
            fontFamily={palette.bodyFont}
            fontSize={6.5}
            letterSpacing={1.1}
            textAnchor="middle"
            dominantBaseline="alphabetic"
          >
            {pageLabel === 'OUTSIDE'
              ? 'SQUARE FOLDED CARD · 4.75 × 4.75 IN · TRIM ALONG OUTER MARKS & FOLD CENTER'
              : 'INSIDE SHEET (PAGE 2) · PRINT DOUBLE-SIDED (FLIP ON SHORT EDGE) & TRIM'}
          </text>
        </g>
      );
    }

    // Half-Fold guides: clean edge fold ticks strictly inside 36pt safe margins
    return (
      <g>
        <line x1={marginPt} y1={foldY} x2={marginPt + 14} y2={foldY} stroke={palette.guideStroke} strokeWidth={0.85} />
        <line
          x1={widthPt - marginPt - 14}
          y1={foldY}
          x2={widthPt - marginPt}
          y2={foldY}
          stroke={palette.guideStroke}
          strokeWidth={0.85}
        />
        <line
          x1={marginPt + 22}
          y1={foldY}
          x2={widthPt - marginPt - 22}
          y2={foldY}
          stroke={palette.guideStroke}
          strokeWidth={0.4}
          strokeDasharray="3 6"
        />
        <text
          x={marginPt + 2}
          y={foldY - 6}
          fill={palette.guideStroke}
          fontFamily={palette.bodyFont}
          fontSize={6.5}
          letterSpacing={0.9}
          textAnchor="start"
          dominantBaseline="alphabetic"
        >
          FOLD HERE
        </text>
      </g>
    );
  };

  return (
    <>
      {/* PAGE 1: Outside Cover (Back Panel rotated 180° on top + Front Cover upright on bottom) */}
      <div
        key={`${paper.id}-${cardFormat}-p1`}
        className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
      >
        <svg
          ref={(el) => onRegisterSvg(0, el)}
          xmlns="http://www.w3.org/2000/svg"
          width={widthPt}
          height={heightPt}
          viewBox={`0 0 ${widthPt} ${heightPt}`}
          preserveAspectRatio="xMidYMid meet"
          className="w-full h-auto block"
          role="img"
          aria-label={`Monogram greeting card outside cover for ${displayName} - Page 1 of ${includeInsidePage ? 2 : 1}`}
        >
          {/* Full-bleed white sheet background */}
          <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

          {/* Card face background tint (distinct for Sage & Gold linen theme) */}
          <rect
            x={panelX}
            y={topPanelY}
            width={panelW}
            height={panelH * 2}
            fill={palette.cardFill}
          />

          {/* UPPER HALF: Back Cover (rotated 180° so it stands upright once folded) */}
          <g transform={`rotate(180 ${centerX} ${topPanelY + panelH / 2})`}>
            <g transform={`translate(${centerX}, ${topPanelY + panelH * 0.64})`}>
              <MiniatureCrest
                x={0}
                y={0}
                initialLetter={resolvedInitial}
                palette={palette}
              />
              <text
                x={0}
                y={28}
                fill={palette.mutedFill}
                fontFamily={palette.bodyFont}
                fontSize={7.2}
                fontWeight={400}
                letterSpacing={1.8}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                MADE WITH LOVE
              </text>
              {displayYear ? (
                <text
                  x={0}
                  y={41}
                  fill={palette.mutedFill}
                  fontFamily={palette.bodyFont}
                  fontSize={7.5}
                  fontWeight={400}
                  letterSpacing={1.4}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayYear}
                </text>
              ) : null}
            </g>

            {/* Conditional Free-Tier Centered Footer Watermark on Back Cover */}
            {showFreeWatermark ? (
              <text
                x={centerX}
                y={topPanelY + panelH - (isSquare ? 16 : marginPt)}
                fill="#94A3B8"
                fontFamily={palette.bodyFont}
                fontSize={7.5}
                fontWeight={400}
                letterSpacing={0.5}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                PrintReadyTool.com
              </text>
            ) : null}
          </g>

          {/* LOWER HALF: Front Cover (normalized 342×342 composition centered cleanly) */}
          <g transform={`translate(${artworkTx}, ${artworkTy}) scale(${artworkScale})`}>
            {/* Ambient sparkles, starbursts & snowflakes */}
            <AmbientAccents occasion={occasion} palette={palette} />

            {/* Top Greeting Line (1 or 2 balanced uppercase lines) */}
            {displayTopLines.length === 2 ? (
              <g>
                <text
                  x={171}
                  y={37}
                  fill={palette.headingFill}
                  fontFamily={palette.titleFont}
                  fontSize={12}
                  fontWeight={400}
                  letterSpacing={1.5}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayTopLines[0]}
                </text>
                <text
                  x={171}
                  y={54}
                  fill={palette.headingFill}
                  fontFamily={palette.titleFont}
                  fontSize={12.5}
                  fontWeight={400}
                  letterSpacing={1.6}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayTopLines[1]}
                </text>
              </g>
            ) : displayTopLines.length === 1 ? (
              <text
                x={171}
                y={48}
                fill={palette.headingFill}
                fontFamily={palette.titleFont}
                fontSize={12.5}
                fontWeight={400}
                letterSpacing={1.6}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayTopLines[0]}
              </text>
            ) : null}

            {/* Giant Focal Monogram Initial */}
            <text
              x={171}
              y={234}
              fill={palette.monogramFill}
              stroke={palette.isInkSaver ? palette.monogramStroke : 'none'}
              strokeWidth={palette.isInkSaver ? 0.5 : 0}
              fontFamily={palette.monogramFont}
              fontSize={186}
              fontWeight={700}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {resolvedInitial}
            </text>

            {/* Striped Satin Ribbon Bow & Optional Tilted Year Tag atop Monogram */}
            <RibbonBowWithTag
              x={171}
              y={84}
              yearTag={displayYear}
              palette={palette}
            />

            {/* Occasion-Matched Overlapping Left & Right Vector Illustrations */}
            <OccasionArtwork occasion={occasion} palette={palette} />

            {/* Recipient Name in Flowing Editorial Italic Serif */}
            <text
              x={171}
              y={267}
              fill={palette.nameFill}
              fontFamily='"Times", Georgia, serif'
              fontSize={nameFontSize}
              fontStyle="italic"
              fontWeight={400}
              textAnchor="middle"
              dominantBaseline="alphabetic"
            >
              {displayName}
            </text>

            {/* Bottom Occasion / Milestone Line flanked symmetrically by gold starbursts */}
            {displayBottom ? (
              <g>
                <Starburst
                  x={171 - estimatedBottomHalfW}
                  y={289}
                  r={4.8}
                  color={palette.goldAccent}
                />
                <text
                  x={171}
                  y={292}
                  fill={palette.headingFill}
                  fontFamily={palette.bodyFont}
                  fontSize={bottomFontSize}
                  fontWeight={400}
                  letterSpacing={1.2}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {displayBottom}
                </text>
                <Starburst
                  x={171 + estimatedBottomHalfW}
                  y={289}
                  r={4.8}
                  color={palette.goldAccent}
                />
              </g>
            ) : null}

            {/* Year / Milestone Sub-line below bottom occasion */}
            {displayYear ? (
              <text
                x={171}
                y={displayBottom ? 310 : 295}
                fill={palette.headingFill}
                fontFamily={palette.bodyFont}
                fontSize={11.5}
                fontWeight={400}
                letterSpacing={1.4}
                textAnchor="middle"
                dominantBaseline="alphabetic"
              >
                {displayYear}
              </text>
            ) : null}
          </g>

          {/* Extra subtle side starbursts on Half-Fold wide cover */}
          {!isSquare ? (
            <g>
              <Starburst x={marginPt + 38} y={bottomPanelY + panelH * 0.34} r={4.5} color={palette.goldSoft} />
              <Starburst x={marginPt + 52} y={bottomPanelY + panelH * 0.68} r={3.6} color={palette.goldAccent} />
              <Starburst x={widthPt - marginPt - 38} y={bottomPanelY + panelH * 0.34} r={4.5} color={palette.goldSoft} />
              <Starburst x={widthPt - marginPt - 52} y={bottomPanelY + panelH * 0.68} r={3.6} color={palette.goldAccent} />
            </g>
          ) : null}

          {/* Trim Crop Marks & Fold Guides */}
          {renderGuides('OUTSIDE')}
        </svg>
      </div>

      {/* PAGE 2 (Optional): Matching Inside Message Page for Double-Sided Printing */}
      {includeInsidePage ? (
        <div
          key={`${paper.id}-${cardFormat}-p2`}
          className={`print-sheet-frame mx-auto shrink-0 overflow-hidden ${aspectClass} ${sheetWidthClass} bg-white shadow-[0_12px_32px_rgba(15,23,42,0.12),0_2px_6px_rgba(15,23,42,0.06)] ring-1 ring-slate-900/8`}
        >
          <svg
            ref={(el) => onRegisterSvg(1, el)}
            xmlns="http://www.w3.org/2000/svg"
            width={widthPt}
            height={heightPt}
            viewBox={`0 0 ${widthPt} ${heightPt}`}
            preserveAspectRatio="xMidYMid meet"
            className="w-full h-auto block"
            role="img"
            aria-label={`Monogram greeting card inside message for ${displayName} - Page 2 of 2`}
          >
            {/* Full-bleed white sheet background */}
            <rect x={0} y={0} width={widthPt} height={heightPt} fill={palette.pageFill} />

            {/* Card inside face background tint */}
            <rect
              x={panelX}
              y={topPanelY}
              width={panelW}
              height={panelH * 2}
              fill={palette.cardFill}
            />

            {/* INSIDE UPPER PANEL: Delicate minimal keepsake ornament leaving airy space */}
            <g transform={`translate(${centerX}, ${topPanelY + panelH * 0.54})`}>
              <MiniatureCrest
                x={0}
                y={0}
                initialLetter={resolvedInitial}
                palette={palette}
              />
            </g>

            {/* INSIDE LOWER PANEL: Upright greeting, personal message & sign-off */}
            <g>
              {/* Small starburst divider above greeting */}
              <Starburst
                x={centerX}
                y={bottomPanelY + (isSquare ? 54 : 58)}
                r={4.5}
                color={palette.goldAccent}
              />

              {/* Inside Greeting */}
              {insideGreeting.trim() ? (
                <text
                  x={centerX}
                  y={bottomPanelY + (isSquare ? 88 : 96)}
                  fill={palette.nameFill}
                  fontFamily='"Times", Georgia, serif'
                  fontSize={isSquare ? 20 : 22}
                  fontStyle="italic"
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {insideGreeting.trim()}
                </text>
              ) : null}

              {/* Wrapped Personal Message Lines */}
              {wrappedInsideLines.map((line, idx) => (
                <text
                  key={idx}
                  x={centerX}
                  y={
                    bottomPanelY +
                    (isSquare ? 124 : 134) +
                    idx * (isSquare ? 18.5 : 20)
                  }
                  fill={palette.headingFill}
                  fontFamily='"Times", Georgia, serif'
                  fontSize={isSquare ? 11.5 : 12.5}
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {line}
                </text>
              ))}

              {/* Sign-Off */}
              {insideSignOff.trim() ? (
                <text
                  x={centerX}
                  y={
                    bottomPanelY +
                    (isSquare ? 124 : 134) +
                    Math.max(wrappedInsideLines.length, 2) * (isSquare ? 18.5 : 20) +
                    24
                  }
                  fill={palette.nameFill}
                  fontFamily='"Times", Georgia, serif'
                  fontSize={isSquare ? 15 : 16}
                  fontStyle="italic"
                  fontWeight={400}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  {insideSignOff.trim()}
                </text>
              ) : null}

              {/* Subtle bottom watermark ONLY when Free tier + Free theme */}
              {showFreeWatermark ? (
                <text
                  x={centerX}
                  y={bottomPanelY + panelH - (isSquare ? 16 : marginPt)}
                  fill="#94A3B8"
                  fontFamily={palette.bodyFont}
                  fontSize={7.5}
                  fontWeight={400}
                  letterSpacing={0.5}
                  textAnchor="middle"
                  dominantBaseline="alphabetic"
                >
                  PrintReadyTool.com
                </text>
              ) : null}
            </g>

            {/* Trim Crop Marks & Fold Guides */}
            {renderGuides('INSIDE')}
          </svg>
        </div>
      ) : null}
    </>
  );
}
