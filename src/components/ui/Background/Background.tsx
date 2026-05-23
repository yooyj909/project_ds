import { Icon } from '../Icon';

export interface BackgroundProps {
  image?: string;
  imageAlt?: string;
  title: string;
  rating?: number;
  className?: string;
}

export function Background({ image, imageAlt = '', title, rating, className = '' }: BackgroundProps) {
  return (
    <div
      className={`flex flex-col ${className}`}
      style={{ width: '143px', borderRadius: 'var(--radius-md)' }}
    >
      <div
        className="shrink-0 overflow-hidden"
        style={{
          width: '143px',
          height: '143px',
          borderRadius: 'var(--radius-2xl)',
          backgroundColor: 'var(--border-default)',
          boxShadow:
            '0px 1.021px 2.043px rgba(60,64,67,.3), 0px 1.021px 3.064px 1.021px rgba(60,64,67,.15)',
        }}
      >
        {image && <img src={image} alt={imageAlt} className="w-full h-full object-cover" />}
      </div>

      <div className="flex flex-col" style={{ paddingTop: 'var(--spacing-sm)', gap: '2px' }}>
        <p
          className="truncate m-0"
          style={{
            fontFamily: 'var(--font-family-body)',
            fontSize: '14px',
            fontWeight: 400,
            lineHeight: '20px',
            color: 'var(--text-primary)',
          }}
        >
          {title}
        </p>
        {rating !== undefined && (
          <div className="flex items-center gap-[2px]">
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
            <Icon name="star" style={{ color: 'var(--text-secondary)' }} />
          </div>
        )}
      </div>
    </div>
  );
}
