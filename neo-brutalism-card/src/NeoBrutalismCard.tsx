import styles from './NeoBrutalismCard.module.css';

/**
 * Neo Brutalism Card Component Props
 */
export interface NeoBrutalismCardProps {
  /** Image source URL */
  imageSrc: string;
  /** Image alt text for accessibility */
  imageAlt?: string;
  /** Date string to display */
  date?: string;
  /** Card title */
  title: string;
  /** Card description */
  description: string;
  /** Link text (default: "Read More") */
  linkText?: string;
  /** Link href (default: "#") */
  linkHref?: string;
  /** Accent color variant */
  accentColor?: 'yellow' | 'pink' | 'blue' | 'green' | 'orange' | 'purple';
  /** Additional CSS classes */
  className?: string;
  /** Callback when card is clicked */
  onClick?: (event: React.MouseEvent<HTMLAnchorElement>) => void;
}

/**
 * Accent color to CSS class mapping
 */
const accentColorClasses: Record<NonNullable<NeoBrutalismCardProps['accentColor']>, string> = {
  yellow: styles.accentYellow,
  pink: styles.accentPink,
  blue: styles.accentBlue,
  green: styles.accentGreen,
  orange: styles.accentOrange,
  purple: styles.accentPurple,
};

/**
 * Neo Brutalism Card Component
 *
 * A bold, high-contrast card component featuring:
 * - Thick black borders (2px)
 * - Offset shadows (8px 8px 0px rgba(0,0,0,1))
 * - Vibrant color fills on figure background
 * - Bold typography with clear hierarchy
 * - Hover effects with shadow transition and lift
 * - Full accessibility support (focus states, semantic HTML, ARIA)
 * - Reduced motion support
 * - Dark mode and high contrast mode support
 *
 * @example
 * ```tsx
 * <NeoBrutalismCard
 *   imageSrc="https://example.com/image.jpg"
 *   imageAlt="Article thumbnail"
 *   date="May 15th, 2023"
 *   title="Neo Brutalism"
 *   description="High contrast design with bold shapes..."
 *   linkHref="/articles/neo-brutalism"
 *   accentColor="yellow"
 * />
 * ```
 */
export default function NeoBrutalismCard({
  imageSrc,
  imageAlt = 'Card thumbnail',
  date,
  title,
  description,
  linkText = 'Read More',
  linkHref = '#',
  accentColor = 'yellow',
  className = '',
  onClick,
}: NeoBrutalismCardProps) {
  const accentClass = accentColorClasses[accentColor] || styles.accentYellow;

  const cardClasses = [
    styles.card,
    accentClass,
    className,
  ].filter(Boolean).join(' ');

  const handleClick = (event: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) {
      onClick(event);
    }
  };

  return (
    <div className={cardClasses}>
      <a
        href={linkHref}
        className={styles.cardLink}
        aria-label={`Read more about ${title}`}
        onClick={handleClick}
      >
        <article className={styles.article}>
          <figure className={styles.figure}>
            <img
              src={imageSrc}
              alt={imageAlt}
              className={styles.image}
              loading="lazy"
            />
          </figure>
          <div className={styles.content}>
            {date && <p className={styles.date}>{date}</p>}
            <h1 className={styles.title}>{title}</h1>
            <p className={styles.description}>{description}</p>
            <strong className={styles.readMore}>{linkText}</strong>
          </div>
        </article>
      </a>
    </div>
  );
}

/**
 * Named export for convenience
 */
export { NeoBrutalismCard };