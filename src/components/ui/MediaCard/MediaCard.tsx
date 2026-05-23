import { MediaListItem } from '../MediaListItem';

export interface MediaCardProps {
  image?: string;
  imageAlt?: string;
  thumbnail?: string;
  thumbnailAlt?: string;
  title: string;
  subtitle?: string;
  category?: string;
  rating?: number;
  className?: string;
}

export function MediaCard({
  image,
  imageAlt = '',
  thumbnail,
  thumbnailAlt,
  title,
  subtitle,
  category,
  rating,
  className = '',
}: MediaCardProps) {
  return (
    <div className={`flex flex-col w-[416px] ${className}`} style={{ gap: 'var(--spacing-xl)' }}>
      <div
        className="h-[234px] w-full overflow-hidden"
        style={{
          borderRadius: 'var(--radius-md)',
          backgroundColor: 'var(--background-secondary)',
        }}
      >
        {image && (
          <img src={image} alt={imageAlt} className="size-full object-cover" />
        )}
      </div>
      <MediaListItem
        thumbnail={thumbnail}
        thumbnailAlt={thumbnailAlt}
        title={title}
        subtitle={subtitle}
        category={category}
        rating={rating}
      />
    </div>
  );
}
