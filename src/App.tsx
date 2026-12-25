import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Download, Loader2, Lock } from 'lucide-react';
import { WorkspaceLayout } from './components/WorkspaceLayout';
import { GreetingCardCanvas, THEME_OPTIONS } from './components/GreetingCardCanvas';
import type {
  CardFormat,
  CardOccasion,
  GreetingCardFormState,
  HostContext,
  HostTier,
  PaperSize,
  ThemeId,
  ToastNotice,
} from './types/print';
import {
  DEFAULT_HOST_CONTEXT,
  EXPORT_FALLBACK_TIMEOUT_MS,
  PAPER_CONFIGS,
  createExportRequestId,
  exportSvgStream,
  formatBytes,
  hasReceivedHostInit,
  isStandaloneWindow,
  subscribeExportComplete,
  subscribeHostInit,
} from './utils/printBridge';
import { buildStorageKey, usePersistedFormState } from './utils/formStorage';

const TOOL_SLUG = 'monogram-greeting-card-maker';
const FORM_STORAGE_KEY = buildStorageKey(TOOL_SLUG, 1);

interface OccasionPreset {
  id: CardOccasion;
  label: string;
  summary: string;
  topLine: string;
  initialLetter: string;
  recipientName: string;
  bottomLine: string;
  yearTag: string;
  insideGreeting: string;
  insideMessage: string;
  insideSignOff: string;
}

const OCCASION_PRESETS: OccasionPreset[] = [
  {
    id: 'christmas',
    label: 'Christmas',
    summary: 'Tree, bunny & holly wreath',
    topLine: 'TO A SPECIAL NIECE',
    initialLetter: 'A',
    recipientName: 'Aoife',
    bottomLine: 'ON YOUR FIRST CHRISTMAS',
    yearTag: '2026',
    insideGreeting: 'Dear Aoife,',
    insideMessage:
      'Wishing you a magical first Christmas filled with warm cuddles, twinkling lights, and joyful memories to treasure forever.',
    insideSignOff: 'With all our love,',
  },
  {
    id: 'birthday',
    label: 'Birthday',
    summary: 'Cake, candles & balloons',
    topLine: 'HAPPY BIRTHDAY TO',
    initialLetter: 'C',
    recipientName: 'Clara',
    bottomLine: 'WISHING YOU A WONDERFUL YEAR',
    yearTag: '2026',
    insideGreeting: 'Dear Clara,',
    insideMessage:
      'May your birthday be filled with laughter, sweet surprises, and all the people and moments that make you smile brightest.',
    insideSignOff: 'Warmest birthday wishes,',
  },
  {
    id: 'new-baby',
    label: 'New Baby',
    summary: 'Rocking horse & woodland bunny',
    topLine: 'WELCOME TO THE WORLD',
    initialLetter: 'O',
    recipientName: 'Oliver',
    bottomLine: 'SWEET LITTLE BLESSING',
    yearTag: '2026',
    insideGreeting: 'Welcome, Little Oliver,',
    insideMessage:
      'Sending heartfelt congratulations on your precious new arrival. Wishing your family endless love, cozy nights, and happy milestones.',
    insideSignOff: 'With so much joy,',
  },
  {
    id: 'botanical',
    label: 'Botanical',
    summary: 'Floral bouquet & leafy wreath',
    topLine: 'WITH WARMEST THANKS',
    initialLetter: 'E',
    recipientName: 'Eleanor',
    bottomLine: 'THINKING OF YOU ALWAYS',
    yearTag: '',
    insideGreeting: 'Dear Eleanor,',
    insideMessage:
      'Thank you for your kindness, warmth, and thoughtful spirit. Sending a little note to remind you how deeply you are appreciated.',
    insideSignOff: 'Warmly yours,',
  },
];

const DEFAULT_PRESET = OCCASION_PRESETS[0];

const DEFAULT_FORM_STATE: GreetingCardFormState = {
  occasion: DEFAULT_PRESET.id,
  cardFormat: 'square',
  showCutGuides: true,
  includeInsidePage: false,
  topLine: DEFAULT_PRESET.topLine,
  initialLetter: DEFAULT_PRESET.initialLetter,
  recipientName: DEFAULT_PRESET.recipientName,
  bottomLine: DEFAULT_PRESET.bottomLine,
  yearTag: DEFAULT_PRESET.yearTag,
  insideGreeting: DEFAULT_PRESET.insideGreeting,
  insideMessage: DEFAULT_PRESET.insideMessage,
  insideSignOff: DEFAULT_PRESET.insideSignOff,
  paperSize: 'letter',
  themeId: 'ink-saver',
};

const VALID_OCCASIONS = new Set<CardOccasion>(OCCASION_PRESETS.map((p) => p.id));
const VALID_THEME_IDS = new Set<ThemeId>(THEME_OPTIONS.map((option) => option.id));

function sanitizeFormState(
  raw: Record<string, unknown>,
  defaults: GreetingCardFormState
): GreetingCardFormState {
  const occasion: CardOccasion =
    typeof raw.occasion === 'string' && VALID_OCCASIONS.has(raw.occasion as CardOccasion)
      ? (raw.occasion as CardOccasion)
      : defaults.occasion;
  const cardFormat: CardFormat =
    raw.cardFormat === 'square' || raw.cardFormat === 'half-fold'
      ? raw.cardFormat
      : defaults.cardFormat;
  const showCutGuides =
    typeof raw.showCutGuides === 'boolean' ? raw.showCutGuides : defaults.showCutGuides;
  const includeInsidePage =
    typeof raw.includeInsidePage === 'boolean'
      ? raw.includeInsidePage
      : defaults.includeInsidePage;
  const topLine =
    typeof raw.topLine === 'string' ? raw.topLine.slice(0, 42) : defaults.topLine;
  const initialLetter =
    typeof raw.initialLetter === 'string'
      ? raw.initialLetter.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 1)
      : defaults.initialLetter;
  const recipientName =
    typeof raw.recipientName === 'string'
      ? raw.recipientName.slice(0, 32)
      : defaults.recipientName;
  const bottomLine =
    typeof raw.bottomLine === 'string'
      ? raw.bottomLine.slice(0, 48)
      : defaults.bottomLine;
  const yearTag =
    typeof raw.yearTag === 'string' ? raw.yearTag.slice(0, 12) : defaults.yearTag;
  const insideGreeting =
    typeof raw.insideGreeting === 'string'
      ? raw.insideGreeting.slice(0, 48)
      : defaults.insideGreeting;
  const insideMessage =
    typeof raw.insideMessage === 'string'
      ? raw.insideMessage.slice(0, 280)
      : defaults.insideMessage;
  const insideSignOff =
    typeof raw.insideSignOff === 'string'
      ? raw.insideSignOff.slice(0, 48)
      : defaults.insideSignOff;
  const paperSize: PaperSize =
    raw.paperSize === 'letter' || raw.paperSize === 'a4'
      ? raw.paperSize
      : defaults.paperSize;
  const themeId: ThemeId =
    typeof raw.themeId === 'string' && VALID_THEME_IDS.has(raw.themeId as ThemeId)
      ? (raw.themeId as ThemeId)
      : defaults.themeId;

  return {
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
    paperSize,
    themeId,
  };
}

function toSafeFilename(recipientName: string, occasion: CardOccasion): string {
  const nameSlug = recipientName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 28);
  if (!nameSlug) {
    return `${TOOL_SLUG}.pdf`;
  }
  return `${nameSlug}-${occasion}-monogram-card.pdf`;
}

function isMatchingAnyPresetCopy(state: GreetingCardFormState): boolean {
  return OCCASION_PRESETS.some(
    (preset) =>
      state.topLine === preset.topLine &&
      state.recipientName === preset.recipientName &&
      state.bottomLine === preset.bottomLine
  );
}

export default function App() {
  const [formState, setFormState] = usePersistedFormState(
    FORM_STORAGE_KEY,
    DEFAULT_FORM_STATE,
    sanitizeFormState
  );

  const {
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
    paperSize,
    themeId,
  } = formState;

  const pageCount = includeInsidePage ? 2 : 1;

  const updateFormField = useCallback(
    <K extends keyof GreetingCardFormState>(
      field: K,
      value: GreetingCardFormState[K]
    ) => {
      setFormState((prev) =>
        prev[field] === value ? prev : { ...prev, [field]: value }
      );
    },
    [setFormState]
  );

  const handleSelectOccasion = useCallback(
    (nextOccasion: CardOccasion) => {
      const preset =
        OCCASION_PRESETS.find((item) => item.id === nextOccasion) ?? DEFAULT_PRESET;
      setFormState((prev) => {
        if (prev.occasion === nextOccasion) {
          return prev;
        }
        // Automatically swap sample wording if the user hasn't customized away from presets
        if (isMatchingAnyPresetCopy(prev)) {
          return {
            ...prev,
            occasion: nextOccasion,
            topLine: preset.topLine,
            initialLetter: preset.initialLetter,
            recipientName: preset.recipientName,
            bottomLine: preset.bottomLine,
            yearTag: preset.yearTag,
            insideGreeting: preset.insideGreeting,
            insideMessage: preset.insideMessage,
            insideSignOff: preset.insideSignOff,
          };
        }
        return { ...prev, occasion: nextOccasion };
      });
    },
    [setFormState]
  );

  const handleLoadOccasionPresetCopy = useCallback(() => {
    const preset =
      OCCASION_PRESETS.find((item) => item.id === occasion) ?? DEFAULT_PRESET;
    setFormState((prev) => ({
      ...prev,
      topLine: preset.topLine,
      initialLetter: preset.initialLetter,
      recipientName: preset.recipientName,
      bottomLine: preset.bottomLine,
      yearTag: preset.yearTag,
      insideGreeting: preset.insideGreeting,
      insideMessage: preset.insideMessage,
      insideSignOff: preset.insideSignOff,
    }));
  }, [occasion, setFormState]);

  const handleRecipientNameChange = useCallback(
    (nextName: string) => {
      const clipped = nextName.slice(0, 32);
      setFormState((prev) => {
        const prevFirst = prev.recipientName.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')[0] ?? '';
        const nextFirst = clipped.trim().toUpperCase().replace(/[^A-Z0-9]/g, '')[0] ?? '';
        const shouldAutoSyncInitial =
          !prev.initialLetter || prev.initialLetter === prevFirst;
        return {
          ...prev,
          recipientName: clipped,
          initialLetter: shouldAutoSyncInitial ? nextFirst : prev.initialLetter,
        };
      });
    },
    [setFormState]
  );

  const handleInitialChange = useCallback(
    (rawVal: string) => {
      const cleaned = rawVal.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(-1);
      updateFormField('initialLetter', cleaned);
    },
    [updateFormField]
  );

  const [hostContext, setHostContext] = useState<HostContext>(DEFAULT_HOST_CONTEXT);
  const showDevTierToggle = useMemo(
    () => import.meta.env.DEV && isStandaloneWindow(),
    []
  );
  const [devTierOverride, setDevTierOverride] = useState<HostTier | null>(null);
  const [toast, setToast] = useState<ToastNotice | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const svgRefs = useRef<(SVGSVGElement | null)[]>([]);
  const toastTimerRef = useRef<number | null>(null);
  const isExportingRef = useRef(false);
  const activeExportRef = useRef<{
    requestId: string;
    filename: string;
    pageCount: number;
    paperLabel: string;
  } | null>(null);
  const exportTimerRef = useRef<number | null>(null);
  const exportRafRef = useRef<number | null>(null);
  const afterPrintCleanupRef = useRef<(() => void) | null>(null);

  const clearExportPending = useCallback(() => {
    if (exportTimerRef.current !== null) {
      window.clearTimeout(exportTimerRef.current);
      exportTimerRef.current = null;
    }
    if (exportRafRef.current !== null) {
      window.cancelAnimationFrame(exportRafRef.current);
      exportRafRef.current = null;
    }
    if (afterPrintCleanupRef.current) {
      afterPrintCleanupRef.current();
      afterPrintCleanupRef.current = null;
    }
  }, []);

  useEffect(() => {
    return subscribeHostInit((incoming) => {
      setHostContext(incoming);
    });
  }, []);

  useEffect(() => {
    svgRefs.current.length = pageCount;
  }, [pageCount]);

  useEffect(() => {
    return () => {
      clearExportPending();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, [clearExportPending]);

  const showToast = useCallback((notice: Omit<ToastNotice, 'id'>) => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    setToast({ id: Date.now(), ...notice });
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
      toastTimerRef.current = null;
    }, 5500);
  }, []);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const finishExport = useCallback(
    (notice?: Omit<ToastNotice, 'id'>) => {
      clearExportPending();
      activeExportRef.current = null;
      isExportingRef.current = false;
      setIsExporting(false);
      if (notice) {
        showToast(notice);
      }
    },
    [clearExportPending, showToast]
  );

  useEffect(() => {
    return subscribeExportComplete((event) => {
      if (!isExportingRef.current) {
        return;
      }
      const active = activeExportRef.current;
      if (event.requestId && active?.requestId && event.requestId !== active.requestId) {
        return;
      }

      if (event.status === 'error') {
        finishExport({
          tone: 'error',
          title: 'PDF export failed',
          detail:
            event.message ?? 'Unable to generate your vector PDF. Please try again.',
        });
        return;
      }

      if (event.status === 'cancelled') {
        finishExport(
          event.message
            ? {
                tone: 'info',
                title: 'Export cancelled',
                detail: event.message,
              }
            : undefined
        );
        return;
      }

      const pageWord = active?.pageCount === 1 ? 'page' : 'pages';
      finishExport({
        tone: 'success',
        title: 'Vector PDF downloaded',
        detail:
          event.message ??
          (active
            ? `${active.filename} · ${active.pageCount} ${pageWord} · ${active.paperLabel}`
            : 'Your vector PDF is ready.'),
      });
    });
  }, [finishExport]);

  const handleRegisterSvg = useCallback((pageIndex: number, el: SVGSVGElement | null) => {
    svgRefs.current[pageIndex] = el;
  }, []);

  const handleReset = useCallback(() => {
    setFormState(DEFAULT_FORM_STATE);
    showToast({
      tone: 'info',
      title: 'Card reset',
      detail: 'Restored default Christmas monogram card, US Letter paper, and Ink Saver theme.',
    });
  }, [setFormState, showToast]);

  const paper = PAPER_CONFIGS[paperSize];
  const activeTheme =
    THEME_OPTIONS.find((option) => option.id === themeId) ?? THEME_OPTIONS[0];
  const activePreset =
    OCCASION_PRESETS.find((item) => item.id === occasion) ?? DEFAULT_PRESET;
  const effectiveTier: HostTier =
    showDevTierToggle && devTierOverride !== null ? devTierOverride : hostContext.tier;
  const showProLock = activeTheme.isPro && effectiveTier === 'free';
  const showLoadSampleLink =
    topLine !== activePreset.topLine ||
    recipientName !== activePreset.recipientName ||
    bottomLine !== activePreset.bottomLine;

  const handleExport = () => {
    if (isExportingRef.current) {
      return;
    }

    const requestId = createExportRequestId();
    const filename = toSafeFilename(recipientName, occasion);
    const activePaper = paper;
    const isProTheme = activeTheme.isPro;

    isExportingRef.current = true;
    setIsExporting(true);
    activeExportRef.current = {
      requestId,
      filename,
      pageCount,
      paperLabel: activePaper.shortLabel,
    };

    exportRafRef.current = window.requestAnimationFrame(() => {
      exportRafRef.current = window.requestAnimationFrame(() => {
        exportRafRef.current = null;
        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        let result;
        try {
          const activeRefs = svgRefs.current.slice(0, pageCount);
          result = exportSvgStream(activeRefs, {
            pageSize: activePaper.id,
            widthPt: activePaper.widthPt,
            heightPt: activePaper.heightPt,
            filename,
            isProTheme,
            requestId,
          });
        } catch {
          finishExport({
            tone: 'error',
            title: 'PDF export failed',
            detail: 'Unable to serialize vector sheets for export. Please try again.',
          });
          return;
        }

        if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
          return;
        }

        if (result.pageCount === 0) {
          finishExport({
            tone: 'error',
            title: 'No printable vector sheets found',
            detail: 'Unable to serialize SVG stream from the preview stage.',
          });
          return;
        }

        const sizeLabel = formatBytes(result.totalBytes);
        const proFlag = isProTheme ? 'Pro theme' : 'Free theme';
        const pageWord = result.pageCount === 1 ? 'page' : 'pages';

        const shouldUseDevPdfDownload =
          import.meta.env.DEV &&
          (result.mode === 'standalone' ||
            (result.mode === 'iframe' && !hasReceivedHostInit()));

        if (import.meta.env.DEV && shouldUseDevPdfDownload) {
          void (async () => {
            try {
              const { exportDevVectorPdf } = await import('./utils/devPdfExport');
              const pdfResult = await exportDevVectorPdf(result.payload);
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'success',
                title: 'Vector PDF downloaded',
                detail: `${pdfResult.filename} · ${pdfResult.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${formatBytes(pdfResult.pdfBytes)}`,
              });
            } catch {
              if (!isExportingRef.current || activeExportRef.current?.requestId !== requestId) {
                return;
              }
              finishExport({
                tone: 'error',
                title: 'PDF export failed',
                detail: 'Unable to compile your vector PDF in dev mode. Please try again.',
              });
            }
          })();
          return;
        }

        if (result.mode === 'standalone') {
          const completeStandalone = () => {
            finishExport({
              tone: 'success',
              title: 'Vector SVG stream generated',
              detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${proFlag} · ${sizeLabel}`,
            });
          };

          const handleAfterPrint = () => {
            completeStandalone();
          };
          window.addEventListener('afterprint', handleAfterPrint, { once: true });
          afterPrintCleanupRef.current = () => {
            window.removeEventListener('afterprint', handleAfterPrint);
          };

          if (typeof window.print === 'function') {
            window.print();
          }

          exportTimerRef.current = window.setTimeout(() => {
            completeStandalone();
          }, 500);
          return;
        }

        const bridgeTitle =
          result.mode === 'iframe'
            ? 'Sent to PrintReady host'
            : result.mode === 'android'
              ? 'Sent to Android print bridge'
              : 'Sent to iOS print bridge';

        exportTimerRef.current = window.setTimeout(() => {
          finishExport({
            tone: 'info',
            title: bridgeTitle,
            detail: `${result.pageCount} ${pageWord} · ${activePaper.shortLabel} · ${sizeLabel}`,
          });
        }, EXPORT_FALLBACK_TIMEOUT_MS);
      });
    });
  };

  const headerActions = (
    <>
      <span className="text-xs font-medium text-slate-500 sm:hidden">Paper Size</span>

      <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
        {showDevTierToggle ? (
          <div
            role="group"
            aria-label="Simulate host tier"
            className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
          >
            {(['free', 'pro'] as const).map((tierValue) => {
              const active = effectiveTier === tierValue;
              return (
                <button
                  key={tierValue}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setDevTierOverride(tierValue)}
                  className={`min-h-[28px] sm:min-h-[30px] px-2.5 py-1 rounded-lg text-xs font-medium capitalize transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    active
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {tierValue}
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Paper Size Selector */}
        <div
          role="group"
          aria-label="Paper size"
          className="inline-flex items-center gap-0.5 p-1 bg-slate-200/70 sm:bg-slate-100 border border-slate-200/90 sm:border-slate-200/80 rounded-xl shrink-0"
        >
          {(['letter', 'a4'] as PaperSize[]).map((sizeKey) => {
            const cfg = PAPER_CONFIGS[sizeKey];
            const isSelected = paperSize === sizeKey;
            return (
              <button
                key={sizeKey}
                type="button"
                aria-pressed={isSelected}
                onClick={() => updateFormField('paperSize', sizeKey)}
                className={`min-h-[28px] sm:min-h-[30px] px-2.5 sm:px-3 py-1 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {cfg.shortLabel}
              </button>
            );
          })}
        </div>
      </div>
    </>
  );

  const primaryAction = (
    <button
      type="button"
      onClick={handleExport}
      disabled={isExporting}
      aria-busy={isExporting}
      className="w-full lg:w-auto lg:min-w-[204px] min-h-[42px] lg:min-h-[40px] px-4 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800 active:bg-slate-950 disabled:bg-slate-900/75 disabled:text-white/90 disabled:hover:bg-slate-900/75 disabled:cursor-not-allowed shadow-xs transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap touch-manipulation cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900"
    >
      {isExporting ? (
        <Loader2 className="w-4 h-4 text-slate-200 shrink-0 animate-spin" aria-hidden="true" />
      ) : showProLock ? (
        <Lock className="w-4 h-4 text-slate-300 shrink-0" aria-hidden="true" />
      ) : (
        <Download className="w-4 h-4 text-slate-200 shrink-0" aria-hidden="true" />
      )}
      <span className="truncate">
        {isExporting ? 'Generating PDF...' : 'Download Vector PDF'}
      </span>
    </button>
  );

  const themeSectionNumber = includeInsidePage ? 4 : 3;

  const controls = (
    <>
      {/* 1. Card Format & Occasion */}
      <section aria-labelledby="section-occasion" className="space-y-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-occasion" className="text-xs font-semibold text-slate-900">
            1. Occasion &amp; Fold Layout
          </h2>
          <button
            type="button"
            onClick={handleReset}
            className="text-xs font-medium text-slate-400 hover:text-slate-900 transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 rounded px-1 py-0.5"
          >
            Reset
          </button>
        </div>

        {/* Occasion Selector Grid */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium text-slate-700">Occasion Artwork</span>
            {showLoadSampleLink ? (
              <button
                type="button"
                onClick={handleLoadOccasionPresetCopy}
                className="text-[11px] font-medium text-slate-500 hover:text-slate-900 underline underline-offset-2 transition-colors whitespace-nowrap cursor-pointer"
              >
                Load {activePreset.label.toLowerCase()} text
              </button>
            ) : null}
          </div>
          <div
            role="radiogroup"
            aria-label="Card occasion"
            className="grid grid-cols-2 gap-2"
          >
            {OCCASION_PRESETS.map((preset) => {
              const isSelected = occasion === preset.id;
              return (
                <button
                  key={preset.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  onClick={() => handleSelectOccasion(preset.id)}
                  className={`px-3 py-2.5 rounded-xl border text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'border-slate-900 bg-slate-900 text-white shadow-xs'
                      : 'border-slate-200 bg-white text-slate-900 hover:border-slate-300 hover:bg-slate-50/70'
                  }`}
                >
                  <span className="block text-xs font-semibold leading-tight whitespace-nowrap">
                    {preset.label}
                  </span>
                  <span
                    className={`block text-[11px] mt-0.5 leading-snug truncate ${
                      isSelected ? 'text-slate-300' : 'text-slate-500'
                    }`}
                  >
                    {preset.summary}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Fold Format Segmented Toggle */}
        <div className="space-y-1.5">
          <span className="block text-xs font-medium text-slate-700">Card Fold Style</span>
          <div
            role="group"
            aria-label="Card fold format"
            className="grid grid-cols-2 gap-1 p-1 bg-slate-100 border border-slate-200/80 rounded-xl"
          >
            {(
              [
                { id: 'square', label: 'Square (4.75 in)' },
                { id: 'half-fold', label: 'Half-Fold (No Cut)' },
              ] as const
            ).map((opt) => {
              const isSelected = cardFormat === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => updateFormField('cardFormat', opt.id)}
                  className={`min-h-[34px] px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                    isSelected
                      ? 'bg-white text-slate-900 shadow-[0_1px_2px_rgba(15,23,42,0.08)]'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Layout Option Switches */}
        <div className="space-y-2 pt-0.5">
          <div className="flex items-center justify-between gap-3 py-1">
            <div className="min-w-0">
              <span className="block text-xs font-medium text-slate-700">
                Include Inside Message (Page 2)
              </span>
              <span className="block text-[11px] text-slate-500 leading-snug">
                Add a duplex page or keep blank inside for handwriting
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={includeInsidePage}
              onClick={() => updateFormField('includeInsidePage', !includeInsidePage)}
              className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                includeInsidePage ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  includeInsidePage ? 'translate-x-5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>

          <div className="flex items-center justify-between gap-3 py-1">
            <div className="min-w-0">
              <span className="block text-xs font-medium text-slate-700">
                Trim &amp; Fold Guides
              </span>
              <span className="block text-[11px] text-slate-500 leading-snug">
                Show subtle crop marks and center crease ticks
              </span>
            </div>
            <button
              type="button"
              role="switch"
              aria-checked={showCutGuides}
              onClick={() => updateFormField('showCutGuides', !showCutGuides)}
              className={`relative inline-flex h-6 w-10 shrink-0 items-center rounded-full transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-900 ${
                showCutGuides ? 'bg-slate-900' : 'bg-slate-200'
              }`}
            >
              <span
                className={`inline-block h-4 w-4 rounded-full bg-white shadow-xs transition-transform ${
                  showCutGuides ? 'translate-x-5' : 'translate-x-1'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      <div className="border-t border-slate-100" />

      {/* 2. Front Cover Details */}
      <section aria-labelledby="section-front" className="space-y-3.5">
        <h2 id="section-front" className="text-xs font-semibold text-slate-900">
          2. Front Cover Details
        </h2>

        {/* Initial + Recipient Name Row */}
        <div className="flex items-start gap-2.5">
          <div className="w-[78px] shrink-0 space-y-1.5">
            <label
              htmlFor="card-initial"
              className="block text-xs font-medium text-slate-700 whitespace-nowrap"
            >
              Initial
            </label>
            <input
              id="card-initial"
              type="text"
              value={initialLetter}
              maxLength={2}
              onChange={(e) => handleInitialChange(e.target.value)}
              placeholder="A"
              className="w-full min-h-[40px] px-2 py-2 text-center font-bold uppercase text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>

          <div className="flex-1 min-w-0 space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label htmlFor="recipient-name" className="text-xs font-medium text-slate-700">
                Recipient Name
              </label>
              <span className="text-[11px] text-slate-400 font-mono font-tabular">
                {recipientName.length}/32
              </span>
            </div>
            <input
              id="recipient-name"
              type="text"
              value={recipientName}
              maxLength={32}
              onChange={(e) => handleRecipientNameChange(e.target.value)}
              placeholder="Aoife"
              className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
            />
          </div>
        </div>

        {/* Top Greeting Line */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="top-line" className="text-xs font-medium text-slate-700">
              Top Greeting Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {topLine.length}/42
            </span>
          </div>
          <input
            id="top-line"
            type="text"
            value={topLine}
            maxLength={42}
            onChange={(e) => updateFormField('topLine', e.target.value)}
            placeholder="TO A SPECIAL NIECE"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Bottom Occasion Line */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="bottom-line" className="text-xs font-medium text-slate-700">
              Occasion Line
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {bottomLine.length}/48
            </span>
          </div>
          <input
            id="bottom-line"
            type="text"
            value={bottomLine}
            maxLength={48}
            onChange={(e) => updateFormField('bottomLine', e.target.value)}
            placeholder="ON YOUR FIRST CHRISTMAS"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>

        {/* Year / Ribbon Tag */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <label htmlFor="year-tag" className="text-xs font-medium text-slate-700">
              Year / Bow Tag (Optional)
            </label>
            <span className="text-[11px] text-slate-400 font-mono font-tabular">
              {yearTag.length}/12
            </span>
          </div>
          <input
            id="year-tag"
            type="text"
            value={yearTag}
            maxLength={12}
            onChange={(e) => updateFormField('yearTag', e.target.value)}
            placeholder="2026 (leave blank to hide tag)"
            className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
          />
        </div>
      </section>

      {/* 3. Optional Inside Message (Page 2) */}
      {includeInsidePage ? (
        <>
          <div className="border-t border-slate-100" />

          <section aria-labelledby="section-inside" className="space-y-3.5">
            <div className="flex items-center justify-between gap-2">
              <h2 id="section-inside" className="text-xs font-semibold text-slate-900">
                3. Inside Message (Page 2)
              </h2>
              <span className="text-[11px] text-slate-500 whitespace-nowrap">
                Double-sided
              </span>
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="inside-greeting" className="text-xs font-medium text-slate-700">
                  Inside Greeting
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {insideGreeting.length}/48
                </span>
              </div>
              <input
                id="inside-greeting"
                type="text"
                value={insideGreeting}
                maxLength={48}
                onChange={(e) => updateFormField('insideGreeting', e.target.value)}
                placeholder="Dear Aoife,"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="inside-message" className="text-xs font-medium text-slate-700">
                  Personal Message
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {insideMessage.length}/280
                </span>
              </div>
              <textarea
                id="inside-message"
                rows={4}
                value={insideMessage}
                maxLength={280}
                onChange={(e) => updateFormField('insideMessage', e.target.value)}
                placeholder="Write a warm personal note..."
                className="w-full px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors resize-y"
              />
            </div>

            <div className="space-y-1.5">
              <div className="flex items-center justify-between gap-2">
                <label htmlFor="inside-signoff" className="text-xs font-medium text-slate-700">
                  Sign-Off
                </label>
                <span className="text-[11px] text-slate-400 font-mono font-tabular">
                  {insideSignOff.length}/48
                </span>
              </div>
              <input
                id="inside-signoff"
                type="text"
                value={insideSignOff}
                maxLength={48}
                onChange={(e) => updateFormField('insideSignOff', e.target.value)}
                placeholder="With all our love,"
                className="w-full min-h-[40px] px-3 py-2 text-base lg:text-sm text-slate-900 bg-slate-50/70 border border-slate-300 rounded-xl placeholder:text-slate-400 hover:border-slate-400 focus:bg-white focus:border-slate-900 focus:ring-2 focus:ring-slate-900/10 focus:outline-none transition-colors"
              />
            </div>
          </section>
        </>
      ) : null}

      <div className="border-t border-slate-100" />

      {/* Print Themes */}
      <section aria-labelledby="section-theme" className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 id="section-theme" className="text-xs font-semibold text-slate-900">
            {themeSectionNumber}. Print Themes
          </h2>
          <span className="text-[11px] text-slate-500 whitespace-nowrap">
            Live preview
          </span>
        </div>

        <div role="radiogroup" aria-label="Print theme" className="space-y-2.5">
          {THEME_OPTIONS.map((option) => {
            const isSelected = themeId === option.id;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => updateFormField('themeId', option.id)}
                className={`w-full p-3 rounded-xl border-2 text-left transition-colors flex items-center gap-3 cursor-pointer focus-visible:outline-2 focus-visible:outline-slate-900 ${
                  isSelected
                    ? 'border-slate-900 bg-slate-50/90 shadow-[0_1px_2px_rgba(15,23,42,0.06)]'
                    : 'border-slate-200 bg-white hover:border-slate-300 hover:bg-slate-50/50'
                }`}
              >
                <div
                  className="w-10 h-10 rounded-lg border border-slate-200 bg-white flex items-center justify-center shrink-0"
                  aria-hidden="true"
                >
                  <div className="flex items-center gap-1">
                    {option.swatchClasses.map((bgClass, idx) => (
                      <span
                        key={idx}
                        className={`w-2 h-5 rounded-xs border border-slate-900/10 block ${bgClass}`}
                      />
                    ))}
                  </div>
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-semibold text-slate-900 whitespace-nowrap">
                      {option.name}
                    </span>
                    <span aria-hidden="true" className="text-slate-300">
                      ·
                    </span>
                    <span
                      className={`text-[11px] font-medium whitespace-nowrap ${
                        option.isPro ? 'text-slate-700' : 'text-slate-500'
                      }`}
                    >
                      {option.isPro ? 'Pro' : 'Free'}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] text-slate-500 leading-snug">
                    {option.description}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </>
  );

  const proNotice = showProLock ? (
    <div className="bg-amber-50/90 border-b border-amber-200/90 px-4 sm:px-6 py-2 flex items-center gap-2 text-xs text-amber-950">
      <Lock className="w-3.5 h-3.5 text-amber-700 shrink-0" aria-hidden="true" />
      <p className="leading-snug min-w-0">
        <span className="font-semibold">Pro Theme</span>
        <span aria-hidden="true" className="mx-1.5 text-amber-400">
          ·
        </span>
        <span>Free to preview, Pro required to download.</span>
      </p>
    </div>
  ) : undefined;

  const printGuide = (
    <section
      aria-labelledby="print-guide-heading"
      className="bg-white border border-slate-200 rounded-2xl p-4 sm:p-5 text-xs text-slate-600"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100">
        <h2 id="print-guide-heading" className="text-sm font-semibold text-slate-900">
          Print &amp; Cardstock Guide
        </h2>
        <span className="text-[11px] text-slate-500 font-tabular">
          Recommended · 65–110 lb (176–300 gsm) matte cardstock
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 leading-relaxed">
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            1. Print at 100% / Actual Size
          </strong>
          Disable &ldquo;Fit to Page&rdquo; or &ldquo;Shrink to Fit&rdquo; so your 4.75 × 4.75 in
          square card or half-fold proportions stay exact.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            2. Trim &amp; Score Cleanly
          </strong>
          For Square cards, trim along the outer corner crop marks, then gently score the horizontal
          center line with a ruler before folding.
        </div>
        <div>
          <strong className="text-slate-900 font-semibold block mb-0.5">
            3. Double-Sided Page 2 Tip
          </strong>
          When printing with the optional inside message page, choose{' '}
          <strong>Two-Sided · Flip on Short Edge</strong> so the inside note opens right-side up.
        </div>
      </div>
    </section>
  );

  return (
    <WorkspaceLayout
      toolTitle="Monogram Greeting Card Maker"
      toolSubtitle="Customize initials, recipient names, occasions, fold & themes"
      paper={paper}
      pageCount={pageCount}
      controls={controls}
      headerActions={headerActions}
      primaryAction={primaryAction}
      proNotice={proNotice}
      printGuide={printGuide}
      toast={toast}
      onDismissToast={dismissToast}
      renderPreview={(sheetWidthClass) => (
        <GreetingCardCanvas
          occasion={occasion}
          cardFormat={cardFormat}
          showCutGuides={showCutGuides}
          includeInsidePage={includeInsidePage}
          topLine={topLine}
          initialLetter={initialLetter}
          recipientName={recipientName}
          bottomLine={bottomLine}
          yearTag={yearTag}
          insideGreeting={insideGreeting}
          insideMessage={insideMessage}
          insideSignOff={insideSignOff}
          paper={paper}
          themeId={themeId}
          hostTier={effectiveTier}
          sheetWidthClass={sheetWidthClass}
          onRegisterSvg={handleRegisterSvg}
        />
      )}
    />
  );
}
