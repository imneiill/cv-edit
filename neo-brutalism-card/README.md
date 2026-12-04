# Neo Brutalism Card

Bold, high-contrast card components inspired by neo-brutalist design — featuring thick black borders, offset shadows, vibrant accent colors, and dramatic hover effects.

## ✨ Features

- **Pure CSS** — No JavaScript required for the vanilla version
- **React + TypeScript** — Fully typed component with props validation
- **6 Accent Colors** — Yellow, Pink, Blue, Green, Orange, Purple
- **Accessible** — Semantic HTML, focus states, ARIA labels, reduced motion support
- **Dark Mode** — Automatic support via `prefers-color-scheme`
- **High Contrast** — Enhanced visibility via `prefers-contrast`
- **Responsive** — Adapts to container width
- **CSS Custom Properties** — Easy theming without modifying source

## 📦 Installation

### Vanilla CSS (No Framework)

```html
<link rel="stylesheet" href="dist/neo-brutalism-card.css">
```

### React (npm)

```bash
npm install @shyam/neo-brutalism-card
```

```tsx
import { NeoBrutalismCard } from '@shyam/neo-brutalism-card';
import '@shyam/neo-brutalism-card/styles.css'; // Import CSS
```

## 🚀 Quick Start

### Vanilla HTML

```html
<article class="nb-card nb-card--yellow">
  <a href="#" class="nb-card__link" aria-label="Read more about Neo Brutalism">
    <figure class="nb-card__figure">
      <img src="image.jpg" alt="Description" class="nb-card__image" loading="lazy">
    </figure>
    <div class="nb-card__content">
      <p class="nb-card__date">May 15th, 2023</p>
      <h1 class="nb-card__title">Neo Brutalism</h1>
      <p class="nb-card__description">High contrast design with bold shapes...</p>
      <strong class="nb-card__read-more">Read More</strong>
    </div>
  </a>
</article>
```

### React

```tsx
import { NeoBrutalismCard } from '@shyam/neo-brutalism-card';

<NeoBrutalismCard
  imageSrc="https://example.com/image.jpg"
  imageAlt="Article thumbnail"
  date="May 15th, 2023"
  title="Neo Brutalism"
  description="High contrast design with bold shapes and vibrant colors..."
  linkHref="/articles/neo-brutalism"
  accentColor="yellow" // yellow | pink | blue | green | orange | purple
/>
```

## 🎨 Accent Colors

| Variant | Class | Preview |
|---------|-------|---------|
| Yellow | `nb-card--yellow` / `accentColor="yellow"` | ![Yellow](https://via.placeholder.com/20/ffeb00/000000?text=+) `#ffeb00` |
| Pink | `nb-card--pink` / `accentColor="pink"` | ![Pink](https://via.placeholder.com/20/ff006e/ffffff?text=+) `#ff006e` |
| Blue | `nb-card--blue` / `accentColor="blue"` | ![Blue](https://via.placeholder.com/20/00a6fb/ffffff?text=+) `#00a6fb` |
| Green | `nb-card--green` / `accentColor="green"` | ![Green](https://via.placeholder.com/20/06d6a0/ffffff?text=+) `#06d6a0` |
| Orange | `nb-card--orange` / `accentColor="orange"` | ![Orange](https://via.placeholder.com/20/ff9f1c/ffffff?text=+) `#ff9f1c` |
| Purple | `nb-card--purple` / `accentColor="purple"` | ![Purple](https://via.placeholder.com/20/8338ec/ffffff?text=+) `#8338ec` |

## 🔧 Theming with CSS Custom Properties

Override these variables in your CSS to customize the design system:

```css
:root {
  /* Spacing & Sizing */
  --nb-border-width: 2px;
  --nb-shadow-offset: 8px;
  --nb-radius: 8px;

  /* Animation */
  --nb-transition-duration: 150ms;
  --nb-transition-easing: ease-out;

  /* Colors */
  --nb-shadow-color: rgba(0, 0, 0, 1);
  --nb-yellow: #ffeb00;
  --nb-pink: #ff006e;
  --nb-blue: #00a6fb;
  --nb-green: #06d6a0;
  --nb-orange: #ff9f1c;
  --nb-purple: #8338ec;
}
```

### Example: Custom Brand Colors

```css
:root {
  --nb-shadow-offset: 6px;
  --nb-radius: 0;           /* Sharp corners */
  --nb-yellow: #ffd700;     /* Gold */
  --nb-pink: #e91e63;       /* Material Pink */
  --nb-blue: #00bcd4;       /* Cyan */
  --nb-green: #4caf50;      /* Material Green */
  --nb-orange: #ff9800;     /* Material Orange */
  --nb-purple: #9c27b0;     /* Material Purple */
}
```

## ♿ Accessibility

- **Semantic HTML** — Uses `<article>`, `<figure>`, `<h1>`, `<strong>`
- **Focus States** — Visible 3px outline on keyboard navigation
- **ARIA Labels** — Link includes descriptive `aria-label`
- **Reduced Motion** — Respects `prefers-reduced-motion: reduce`
- **High Contrast** — Enhanced borders/shadows in `prefers-contrast: high`
- **Dark Mode** — Automatic inversion via `prefers-color-scheme: dark`
- **Alt Text** — Required `imageAlt` prop for images

## 📱 Responsive Behavior

| Breakpoint | Behavior |
|------------|----------|
| > 640px | Fixed max-width 320px, min-height 400px |
| ≤ 640px | Full width, auto height, reduced padding & title size |

## 🌙 Dark Mode

Automatically enabled when user prefers dark color scheme:

- Background: `#1a1a1a`
- Borders: `#fff`
- Shadows: White offset shadows
- Text: White

Works seamlessly with high contrast mode too.

## 📁 Project Structure

```
neo-brutalism-card/
├── src/
│   ├── NeoBrutalismCard.tsx      # React component (TypeScript)
│   ├── NeoBrutalismCard.jsx      # React component (JavaScript)
│   ├── NeoBrutalismCard.module.css  # CSS Modules styles
│   └── index.ts                   # Barrel exports
├── dist/
│   └── neo-brutalism-card.css     # Standalone CSS (vanilla)
├── demo/
│   └── index.html                 # Interactive demo page
├── package.json
└── README.md
```

## 🛠 Development

```bash
# Serve demo locally
npm run dev

# Type checking
npm run typecheck

# Build (no-op - pure CSS/TS)
npm run build
```

## 📄 License

MIT — Free for personal and commercial use.

---

**Built with neo-brutalist principles:** Bold. Unapologetic. Accessible.