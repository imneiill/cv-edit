import styles from './NeoBrutalismCard.module.css';

/**
 * Neo Brutalism Card Component
 *
 * A bold, high-contrast card component featuring:
 * - Thick black borders
 * - Offset shadows (8px 8px 0px rgba(0,0,0,1))
 * - Vibrant color fills
 * - Bold typography
 * - Hover effects with shadow transition
 */
export default function NeoBrutalismCard({
  imageSrc,
  imageAlt = 'Card thumbnail',
  date,
  title,
  description,
  linkText = 'Read More',
  linkHref = '#',
  accentColor = 'yellow', // yellow, pink, blue, green, orange, purple
  className = '',
}) {
  const accentClasses = {
    yellow: styles.accentYellow,
    pink: styles.accentPink,
    blue: styles.accentBlue,
    green: styles.accentGreen,
    orange: styles.accentOrange,
    purple: styles.accentPurple,
  };

  const cardClasses = [
    styles.card,
    accentClasses[accentColor] || styles.accentYellow,
    className,
  ].filter(Boolean).join(' ');

  return (
    <div className={cardClasses}>
      <a href={linkHref} className={styles.cardLink} aria-label={`Read more about ${title}`}>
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