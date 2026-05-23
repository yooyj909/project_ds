import type { ReactNode } from 'react';
import { TabList } from '../TabList';
import type { TabItem } from '../TabList';

export interface HeaderProps {
  breakpoint?: 'mobile' | 'web';
  logoText?: string;
  tabs?: TabItem[];
  activeTab?: string;
  onTabChange?: (value: string) => void;
  onSearch?: () => void;
  onInfo?: () => void;
  onUser?: () => void;
}

const DEFAULT_TABS: TabItem[] = [
  { label: '게임', value: 'games' },
  { label: '앱', value: 'apps' },
  { label: '영화/TV', value: 'movies' },
  { label: '도서', value: 'books' },
  { label: '키즈', value: 'kids' },
];

function IconButton({ onClick, label, children }: { onClick?: () => void; label: string; children: ReactNode }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex items-center justify-center size-12 cursor-pointer border-0 bg-transparent"
    >
      {children}
    </button>
  );
}

function SearchIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="11" cy="11" r="7" stroke="var(--text-secondary)" strokeWidth="2" />
      <path d="m20 20-3-3" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function InfoIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="9" stroke="var(--text-secondary)" strokeWidth="2" />
      <path d="M12 8v4M12 16h.01" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function UserIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="8" r="4" stroke="var(--text-secondary)" strokeWidth="2" />
      <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" stroke="var(--text-secondary)" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function Header({
  breakpoint = 'mobile',
  logoText = 'Logo 영역',
  tabs = DEFAULT_TABS,
  activeTab = DEFAULT_TABS[0].value,
  onTabChange,
  onSearch,
  onInfo,
  onUser,
}: HeaderProps) {
  const isWeb = breakpoint === 'web';

  return (
    <header
      className={`flex items-center justify-between ${isWeb ? 'w-full' : 'w-[375px]'}`}
      style={{
        paddingLeft: '28px',
        paddingTop: 'var(--spacing-sm)',
        paddingBottom: 'var(--spacing-sm)',
        backgroundColor: 'var(--text-secondary-1)',
      }}
    >
      <div className="flex items-center" style={{ gap: isWeb ? '100px' : '0' }}>
        <div className="flex items-center shrink-0">
          <span
            className="font-bold whitespace-nowrap"
            style={{
              fontFamily: 'var(--font-family-body)',
              fontSize: '15.6px',
              lineHeight: '28px',
              color: 'var(--text-secondary)',
            }}
          >
            {logoText}
          </span>
        </div>
        {isWeb && (
          <TabList items={tabs} activeValue={activeTab} onChange={onTabChange} />
        )}
      </div>

      <div className="flex items-center shrink-0">
        <IconButton onClick={onSearch} label="검색"><SearchIcon /></IconButton>
        <IconButton onClick={onInfo} label="고객센터"><InfoIcon /></IconButton>
        <IconButton onClick={onUser} label="프로필"><UserIcon /></IconButton>
      </div>
    </header>
  );
}
