export interface BannerProps {
  title: string;
  subtitle?: string;
  images?: string[];
  imageAlts?: string[];
  className?: string;
}

export function Banner({
  title,
  subtitle,
  images = [],
  imageAlts = [],
  className = '',
}: BannerProps) {
  return (
    <div
      className={`flex flex-wrap items-end justify-center overflow-hidden ${className}`}
      style={{
        gap: 'var(--spacing-sm)',
        padding: 'var(--spacing-2xl) var(--spacing-3xl)',
        borderRadius: 'var(--radius-xl)',
        backgroundColor: 'var(--neutral-variant-1)',
      }}
    >
      <div
        className="flex flex-1 flex-col items-start min-w-0"
        style={{ gap: 'var(--spacing-lg)', color: 'var(--text-secondary-1)' }}
      >
        <p
          className="font-bold leading-[1.4] whitespace-pre-line"
          style={{ fontFamily: 'var(--font-family-heading)', fontSize: '32px' }}
        >
          {title}
        </p>
        {subtitle && (
          <p
            className="leading-[36px]"
            style={{ fontFamily: 'var(--font-family-heading)', fontSize: '16px' }}
          >
            {subtitle}
          </p>
        )}
      </div>

      {images.length > 0 && (
        <div className="flex shrink-0 items-center h-[85px]" style={{ gap: 'var(--spacing-md)' }}>
          {images.map((src, i) => (
            <div key={i} className="relative shrink-0 size-[85px] overflow-hidden rounded-[var(--radius-md)]">
              <img
                src={src}
                alt={imageAlts[i] ?? ''}
                className="absolute inset-0 size-full object-cover"
              />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
