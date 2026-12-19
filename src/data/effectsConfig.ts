export interface CursorConfig {
  id: string;
  name: string;
  color: string;
  glow: string;
  initialStatus: string;
}

export const EFFECTS_SESSION_KEY = 'shlok_portfolio_intro_seen_v1';

export const STATUS_LABELS = [
  'wireframing',
  'adding content',
  'filling in',
  'laying out',
  'styling',
  'polishing',
] as const;

export const CURSORS_CONFIG: CursorConfig[] = [
  {
    id: 'cursor-1',
    name: '[CURSOR NAME 1]',
    color: '#22C55E',
    glow: 'rgba(34, 197, 94, 0.72)',
    initialStatus: 'wireframing',
  },
  {
    id: 'cursor-2',
    name: '[CURSOR NAME 2]',
    color: '#F97316',
    glow: 'rgba(249, 115, 22, 0.72)',
    initialStatus: 'adding content',
  },
  {
    id: 'cursor-3',
    name: '[CURSOR NAME 3]',
    color: '#A855F7',
    glow: 'rgba(168, 85, 247, 0.72)',
    initialStatus: 'filling in',
  },
  {
    id: 'cursor-4',
    name: '[CURSOR NAME 4]',
    color: '#EC4899',
    glow: 'rgba(236, 72, 153, 0.72)',
    initialStatus: 'laying out',
  },
  {
    id: 'cursor-5',
    name: '[CURSOR NAME 5]',
    color: '#3B82F6',
    glow: 'rgba(59, 130, 246, 0.72)',
    initialStatus: 'styling',
  },
  {
    id: 'cursor-6',
    name: '[CURSOR NAME 6]',
    color: '#EAB308',
    glow: 'rgba(234, 179, 8, 0.72)',
    initialStatus: 'polishing',
  },
];

export const EFFECTS_TIMINGS = {
  statusCycleMs: 2600,
  desktop: {
    cursorCount: 6,
    pulsePhaseSec: 0.55,
    flyInSec: 0.85,
    orbitSec: 1.45,
    wireframeDrawSec: 0.9,
    materializeStaggerSec: 0.18,
    materializeDurationSec: 0.75,
    boxFadeOutSec: 0.7,
  },
  mobile: {
    cursorCount: 3,
    pulsePhaseSec: 0.25,
    flyInSec: 0.45,
    orbitSec: 0.65,
    wireframeDrawSec: 0.45,
    materializeStaggerSec: 0.09,
    materializeDurationSec: 0.45,
    boxFadeOutSec: 0.35,
  },
  sectionBuild: {
    totalTargetSec: 1.9,
  },
} as const;
