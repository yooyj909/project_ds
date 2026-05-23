export interface MediaListItemProps {
  thumbnail?: string;
  thumbnailAlt?: string;
  title: string;
  subtitle?: string;
  category?: string;
  rating?: number;
  className?: string;
}

function StarIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z"
        fill="var(--text-secondary)"
      />
    </svg>
  );
}

export function MediaListItem({
  thumbnail,
  thumbnailAlt = '',
  title,
  subtitle,
  category,
  rating,
  className = '',
}: MediaListItemProps) {
  return (
    <div className={`flex items-start w-full ${className}`} style={{ gap: 'var(--spacing-lg)' }}>
      <div
        className="shrink-0 size-16 overflow-hidden"
        style={{
          borderRadius: 'var(--radius-lg)',
          backgroundColor: 'var(--background-secondary)',
          boxShadow: '0 1px 2px 0 rgba(60,64,67,.3), 0 1px 3px 1px rgba(60,64,67,.15)',
        }}
      >
        {thumbnail && (
          <img src={thumbnail} alt={thumbnailAlt} className="size-full object-cover" />
        )}
      </div>

      <div className="flex flex-1 min-w-0 flex-col justify-center">
        <p
          className="truncate"
          style={{
            fontFamily: 'var(--font-family-body)',
            fontSize: '16px',
            fontWeight: 400,
            lineHeight: '24px',
            color: 'var(--text-primary)',
          }}
        >
          {title}
        </p>

        {(subtitle || category) && (
          <div
            className="flex items-center h-5 overflow-hidden whitespace-nowrap"
            style={{ gap: 'var(--spacing-sm)' }}
          >
            {subtitle && (
              <span style={{ fontFamily: 'var(--font-family-body)', fontSize: '14px', color: 'var(--text-secondary)' }}>
                {subtitle}
              </span>
            )}
            {subtitle && category && (
              <span style={{ fontFamily: 'var(--font-family-body)', fontSize: '12px', lineHeight: '16px', color: 'var(--text-secondary)' }}>
                •
              </span>
            )}
            {category && (
              <span style={{ fontFamily: 'var(--font-family-body)', fontSize: '14px', color: 'var(--text-secondary)' }}>
                {category}
              </span>
            )}
          </div>
        )}

        {rating !== undefined && (
          <div className="flex items-center h-5 gap-[2px]">
            <span
              style={{
                fontFamily: 'var(--font-family-body)',
                fontSize: '14px',
                lineHeight: '20px',
                color: 'var(--text-secondary)',
              }}
            >
              {rating}
            </span>
            <StarIcon />
          </div>
        )}
      </div>
    </div>
  );
}
