export type PaperSize = 'letter' | 'a4';

export interface PaperConfig {
  id: PaperSize;
  shortLabel: string;
  label: string;
  widthPt: number;
  heightPt: number;
  marginPt: number;
}

export type ThemeId = 'ink-saver' | 'rosewood-berry' | 'sage-gold' | 'midnight-navy';

export type CardOccasion = 'christmas' | 'birthday' | 'new-baby' | 'botanical';

export type CardFormat = 'square' | 'half-fold';

export interface ThemeOption {
  id: ThemeId;
  name: string;
  description: string;
  isPro: boolean;
  swatchClasses: [string, string, string];
}

export interface GreetingCardFormState extends Record<string, unknown> {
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
  paperSize: PaperSize;
  themeId: ThemeId;
}

export type HostTier = 'free' | 'pro';

export interface HostContext {
  tier: HostTier;
  remainingQuota: number;
}

export interface ExportMeta {
  pageSize: PaperSize;
  widthPt: number;
  heightPt: number;
  filename: string;
  isProTheme: boolean;
  requestId?: string;
}

export interface ExportPayload extends ExportMeta {
  requestId: string;
  svgs: string[];
}

export type ExportMode = 'ios' | 'android' | 'iframe' | 'standalone';

export interface ExportResult {
  mode: ExportMode;
  requestId: string;
  pageCount: number;
  totalBytes: number;
  payload: ExportPayload;
}

export type ExportCompleteStatus = 'success' | 'error' | 'cancelled';

export interface ExportCompleteEvent {
  requestId?: string;
  status: ExportCompleteStatus;
  message?: string;
}

export interface ToastNotice {
  id: number;
  title: string;
  detail: string;
  tone: 'success' | 'info' | 'error';
}
