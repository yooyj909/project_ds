export interface TabProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export function Tab({ label, active = false, onClick }: TabProps) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className="relative flex shrink-0 flex-col items-center h-16 cursor-pointer border-0 bg-transparent"
      style={{
        paddingTop: 'var(--spacing-xl)',
        paddingLeft: 'var(--spacing-lg)',
        paddingRight: 'var(--spacing-lg)',
      }}
    >
      <span
        className="whitespace-nowrap leading-[18px]"
        style={{
          fontFamily: 'var(--font-family-body)',
          fontSize: '14px',
          fontWeight: 500,
          color: active ? 'var(--text-secondary-3)' : 'var(--text-secondary)',
        }}
      >
        {label}
      </span>
      {active && (
        <span
          aria-hidden="true"
          className="absolute bottom-0 h-[3px] w-[24.5px]"
          style={{
            left: 'calc(50% - 0.25px)',
            transform: 'translateX(-50%)',
            backgroundColor: 'var(--text-secondary-3)',
            borderRadius: '3px 3px 0 0',
          }}
        />
      )}
    </button>
  );
}
