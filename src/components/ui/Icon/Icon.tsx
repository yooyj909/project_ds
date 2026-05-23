import type { SVGAttributes } from 'react';

export type IconName =
  | 'search' | 'info' | 'user' | 'star'
  | '01' | '02' | '03' | '04' | '05' | '06' | '07';

export interface IconProps extends SVGAttributes<SVGSVGElement> {
  name: IconName;
}

type IconDef = { viewBox: string; defaultSize: number; children: React.ReactNode };

const ICONS: Record<IconName, IconDef> = {
  search: {
    viewBox: '0 0 24 24',
    defaultSize: 24,
    children: (
      <>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
        <path d="m20 20-3-3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  info: {
    viewBox: '0 0 24 24',
    defaultSize: 24,
    children: (
      <>
        <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="2" />
        <path d="M12 8v4M12 16h.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  user: {
    viewBox: '0 0 24 24',
    defaultSize: 24,
    children: (
      <>
        <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
        <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  star: {
    viewBox: '0 0 24 24',
    defaultSize: 12,
    children: (
      <path
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill="currentColor"
      />
    ),
  },
  '01': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <path d="M2 4h12M2 8h12M2 12h8" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    ),
  },
  '02': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="4" y="1" width="8" height="14" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8" cy="12.5" r="0.8" fill="currentColor" />
      </>
    ),
  },
  '03': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="1" y="4" width="14" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="12.5" cy="8" r="0.8" fill="currentColor" />
      </>
    ),
  },
  '04': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="1" y="2" width="14" height="10" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M5 14h6M8 12v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  '05': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="1" y="3" width="12" height="8" rx="1" stroke="currentColor" strokeWidth="1.5" />
        <path d="M0 13h16" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <rect x="13" y="9" width="2" height="4" rx="0.5" stroke="currentColor" strokeWidth="1" />
      </>
    ),
  },
  '06': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="5" y="1" width="6" height="14" rx="3" stroke="currentColor" strokeWidth="1.5" />
        <path d="M7 4h2M7 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      </>
    ),
  },
  '07': {
    viewBox: '0 0 16 16',
    defaultSize: 16,
    children: (
      <>
        <rect x="2" y="3" width="12" height="9" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
        <path d="M6 14h4M8 12v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        <circle cx="8" cy="7.5" r="1.5" stroke="currentColor" strokeWidth="1.2" />
      </>
    ),
  },
};

export function Icon({ name, width, height, ...rest }: IconProps) {
  const { viewBox, defaultSize, children } = ICONS[name];
  const size = width ?? height ?? defaultSize;
  return (
    <svg viewBox={viewBox} width={size} height={size} fill="none" aria-hidden="true" {...rest}>
      {children}
    </svg>
  );
}
