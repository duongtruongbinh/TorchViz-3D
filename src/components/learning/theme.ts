import type { LearningDomainReadinessState, LearningLessonStatus } from '../../core/learning/types';

export type LearningRailLessonTone = 'selected' | 'past' | 'future' | 'quiet';
export type LearningSemanticTone = 'primary' | 'success' | 'warning' | 'danger' | 'accent' | 'neutral';

export function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (target.closest('[data-quiz]')) return true;
  return false;
}

const focusRing = 'focus:outline-none focus-visible:ring-2 focus-visible:ring-[#517FCB]/30';

const radius = {
  icon: 'rounded-lg',
  button: 'rounded-lg',
  card: 'rounded-xl',
  panel: 'rounded-xl',
  pill: 'rounded-full',
};

const surface = {
  card: 'learning-lab-surface-elevated border-[#205089]/14 bg-[#DCE6F1] text-[#172A43] shadow-[0_8px_18px_rgba(32,80,137,0.07)]',
  interactiveCard: 'border-[#205089]/14 bg-gradient-to-br from-[#E3EAF2] to-[#B8C8DA]/58 text-[#172A43] shadow-[0_8px_18px_rgba(32,80,137,0.07)] hover:border-[#205089]/30 hover:from-[#DCE6F1] hover:to-[#B8C8DA]/70',
  unavailable: 'border-[#205089]/10 bg-[#B8C8DA]/42 text-[#64748B]',
};

const button = {
  primary: cx(
    'font-black shadow-[0_8px_24px_rgba(32,80,137,0.24)] transition-colors',
    focusRing,
    'bg-[#205089]/95 text-[#EBEFF4] hover:bg-[#205089]',
  ),
  secondary: cx(
    'border font-black shadow-[0_8px_24px_rgba(32,80,137,0.12)] transition-colors',
    focusRing,
    'border-[#205089]/16 bg-[#B8C8DA]/58 text-[#263B5B] hover:border-[#205089]/28 hover:bg-[#DCE6F1]',
  ),
  ghost: cx(
    'font-black transition-colors',
    focusRing,
    'text-[#475569] hover:bg-[#B8C8DA]/48 hover:text-[#205089]',
  ),
  icon: cx(
    'border shadow-[0_8px_24px_rgba(32,80,137,0.10)] transition-colors',
    focusRing,
    'border-[#205089]/14 bg-[#DCE6F1] text-[#475569] hover:border-[#205089]/28 hover:bg-[#B8C8DA]/50 hover:text-[#205089]',
  ),
  nav: (isActive: boolean) => cx(
    'font-black transition-colors',
    focusRing,
    isActive
      ? 'bg-[#B8C8DA]/70 text-[#123B68]'
      : 'text-[#263B5B] hover:bg-[#9FB4CA]/70 hover:text-[#123B68]',
  ),
  card: cx(
    'border text-left shadow-sm transition-transform duration-150 hover:-translate-y-0.5',
    focusRing,
    surface.interactiveCard,
  ),
  segmented: (isActive: boolean) => cx(
    'font-black transition-colors',
    focusRing,
    isActive
      ? 'bg-white text-[#123B68] shadow-[inset_0_0_0_1px_rgba(32,80,137,0.18),0_6px_14px_rgba(32,80,137,0.10)]'
      : 'text-[#64748B] hover:text-[#123B68]',
  ),
};

const rail = {
  trackHeading: (isCurrentTrack: boolean) => (
    isCurrentTrack
      ? 'text-[#254F70] hover:text-[#173F5F]'
      : 'text-[#5F6F7F] hover:text-[#254F70]'
  ),
  trackTitle: (isCurrentTrack: boolean) => (
    isCurrentTrack
      ? 'text-[#254F70] group-hover:text-[#173F5F]'
      : 'text-[#5F6F7F] group-hover:text-[#254F70]'
  ),
  lessonRowSurface: (tone: LearningRailLessonTone) => {
    if (tone === 'selected') {
      return 'border-white/50 bg-[#2F78B7] text-white shadow-[0_4px_10px_rgba(47,120,183,0.14)]';
    }
    return 'border-transparent bg-transparent hover:border-[#205089]/10 hover:bg-white/50 hover:text-[#123B68]';
  },
  lessonNumber: (tone: LearningRailLessonTone, isCompleted: boolean) => {
    if (tone === 'selected') return 'bg-transparent text-white shadow-none';
    if (isCompleted) {
      return tone === 'quiet'
        ? 'border-[#2FBF71]/42 bg-[#DDF7EA] text-[#2FBF71]'
        : 'border-[#2FBF71] bg-[#2FBF71] text-white shadow-[0_4px_10px_rgba(47,191,113,0.24)]';
    }
    return '';
  },
  lessonConnector: (tone: LearningRailLessonTone, isCompleted: boolean) => {
    if (isCompleted) {
      return tone === 'quiet' ? 'bg-[#2FBF71]/30' : 'bg-[#2FBF71]';
    }
    return tone === 'quiet' ? 'bg-[#8A94A3]/10' : 'bg-[#8A94A3]/30';
  },
};

const sectionAccent = {
  section: '[--learning-lab-section-accent-bg:rgba(255,255,255,0.88)] [--learning-lab-section-accent-text:#172A43] shadow-none',
  heading: 'text-[#123B68]',
  note: 'bg-[#F1F8F4] text-[#334155]',
};

const semantic = {
  primary: {
    surface: 'bg-[#EAF2FA]',
    border: 'border-[#205089]/20',
    text: 'text-[#123B68]',
    strongText: 'text-[#0A3A6A]',
    indicator: 'bg-[#205089]',
  },
  success: {
    surface: 'bg-emerald-50/70',
    border: 'border-emerald-300/80',
    text: 'text-emerald-700',
    strongText: 'text-emerald-800',
    indicator: 'bg-[#2E8A5A]',
  },
  warning: {
    surface: 'bg-[#FFF8D8]',
    border: 'border-[#D5B43A]/35',
    text: 'text-[#334155]',
    strongText: 'text-[#80520D]',
    indicator: 'bg-[#D5962F]',
  },
  danger: {
    surface: 'bg-rose-50/70',
    border: 'border-rose-300/80',
    text: 'text-rose-700',
    strongText: 'text-rose-800',
    indicator: 'bg-[#C45151]',
  },
  accent: {
    surface: 'bg-[#FFF9EE]',
    border: 'border-[#D5962F]/30',
    text: 'text-[#80520D]',
    strongText: 'text-[#442800]',
    indicator: 'bg-[#D5962F]',
  },
  neutral: {
    surface: 'bg-[#F8FAFC]',
    border: 'border-[#205089]/14',
    text: 'text-[#64748B]',
    strongText: 'text-[#182A3C]',
    indicator: 'bg-[#8092A6]',
  },
};

/** The Learning Lab is light-only: one static set of class tokens for every shell surface. */
export const LEARNING_LAB_THEME = {
  radius,
  surface,
  button,
  rail,
  sectionAccent,
  semantic,
  page: 'learning-lab-light bg-[#D3DEEA] text-[#172A43]',
  content: 'learning-lab-surface-content bg-[#D3DEEA]',
  sidebar: 'border-[#9A9A9A]/16 bg-gradient-to-b from-[#DCE6F1] via-[#D3DEEA] to-[#B8C8DA] text-[#172A43] shadow-[0_12px_28px_rgba(32,80,137,0.07)]',
  sidebarHover: 'hover:bg-[#B8C8DA]/55',
  brandTile: 'border-[#205089]/16 bg-[#B8C8DA]/70 text-[#123B68]',
  accentText: 'text-[#123B68]',
  mutedText: 'text-[#64748B]',
  backLink: 'text-[#5F6B7A]',
  bodyText: 'text-[#334155]',
  titleText: 'text-[#172A43]',
  lessonTitleText: '[--learning-lab-lesson-title:#1F5F5B]',
  lessonPageViewport: 'bg-white',
  eyebrowText: 'text-[#123B68]',
  iconTile: 'bg-[#B8C8DA]/70 text-[#123B68]',
  focusRing,
  ctaPill: 'bg-[#F2C94C] text-[#444444] shadow-[0_8px_20px_rgba(242,201,76,0.24)] hover:bg-[#FFD65A]',
  unavailable: surface.unavailable,
  header: 'learning-lab-surface-elevated border-[#205089]/8 bg-white/90 text-[#172A43] shadow-[0_8px_18px_rgba(32,80,137,0.07)]',
  searchBox: 'border-[#205089]/16 bg-[#B8C8DA]/48 text-[#64748B]',
  segmented: 'border-[#205089]/14 bg-[#B8C8DA]/45',
  segmentActive: button.segmented(true),
  segmentIdle: button.segmented(false),
  iconButton: button.icon,
  plainIconButton: button.ghost,
  navItem: button.nav,
  domainStatusPill: (state: LearningDomainReadinessState) => {
    if (state === 'ready') {
      return 'border border-[#2FBF71]/34 bg-[#2FBF71]/15 text-[#2E8A5A]';
    }
    if (state === 'updating') {
      return 'border border-[#D5962F]/45 bg-[#FFF3D6] text-[#80520D]';
    }
    return 'border border-[#8A94A3]/24 bg-[#8A94A3]/10 text-[#5F6B7A]';
  },
  statusPill: (isPlaceholder: boolean) => isPlaceholder
    ? 'border border-[#8A94A3]/24 bg-[#8A94A3]/10 text-[#5F6B7A]'
    : 'border border-[#2FBF71]/34 bg-[#2FBF71]/15 text-[#2E8A5A]',
  lessonCard: (isSelected: boolean) => isSelected
    ? 'border-[#205089]/38 bg-[#B8C8DA]/72 shadow-[0_8px_18px_rgba(32,80,137,0.10)]'
    : 'border-[#205089]/14 bg-[#DCE6F1] hover:border-[#205089]/28 hover:bg-[#B8C8DA]/48',
  lessonStatus: (status: LearningLessonStatus) => {
    if (status === 'available') {
      return 'border-[#205089]/24 bg-[#205089]/12 text-[#123B68]';
    }
    if (status === 'next') {
      return 'border-[#205089]/22 bg-[#B8C8DA]/58 text-[#123B68]';
    }
    return 'border-[#205089]/12 bg-[#B8C8DA]/42 text-[#64748B]';
  },
};

export type LearningThemeClasses = typeof LEARNING_LAB_THEME;
