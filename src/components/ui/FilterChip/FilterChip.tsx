import type { ReactNode } from 'react';

export interface FilterChipProps {
  label: string;
  icon?: ReactNode;
  active?: boolean;
  onClick?: () => void;
}

export function FilterChip({ label, icon, active = false, onClick }: FilterChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex items-center gap-1 cursor-pointer"
      style={{
        padding: '7px var(--spacing-lg)',
        borderRadius: 'var(--radius-full)',
        fontFamily: 'var(--font-family-body)',
        fontSize: '14px',
        fontWeight: 500,
        lineHeight: '18px',
        backgroundColor: active ? 'var(--background-primary)' : 'var(--text-secondary-1)',
        color: active ? 'var(--text-secondary-2)' : 'var(--text-secondary)',
        border: active ? 'none' : '1px solid var(--border-default-1)',
      }}
    >
      {icon && (
        <span className="flex items-center justify-center shrink-0 size-4" aria-hidden="true">
          {icon}
        </span>
      )}
      {label}
    </button>
  );
}
