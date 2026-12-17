# Architecture & Design

## Architecture
- Pure static site: HTML5, CSS3, vanilla JavaScript.
- No backend, database, authentication, CMS, Firebase, or Supabase.
- Runtime serves the project root on port 3000.
- Editable content lives in `data/site-config.json`, `data/apps.json`, and `data/translations.json`.
- `app-ads.txt`, `robots.txt`, `sitemap.xml`, `privacy-policy.html`, and `manus-routes.json` are root/public files.

## Design

### Design Movement
Neo-brutalist editorial tech studio with soft glass surfaces, dark ink backgrounds, and electric-lime signal accents.

### Core Principles
1. Make the publisher feel credible before it feels decorative.
2. Use asymmetry and oversized type to avoid a generic SaaS template.
3. Keep every interaction fast, tactile, and reversible.
4. Let content and data remain easy to replace without touching layout code.

### Color Philosophy
Deep ink and blue-black surfaces create a reliable technical foundation. Electric lime is the ownable signal color: it marks action, active state, and product energy. Violet and sky gradients add depth without competing with readable text.

### Layout Paradigm
A long editorial scroll built from offset bands, anchored section labels, and a split hero rather than a centered stack of identical cards.

### Signature Elements
- A lime vertical signal line and section index labels.
- A floating “app constellation” in the hero made from lightweight CSS/SVG surfaces.
- Rounded cards with one sharp-corner detail to keep the visual language precise.

### Interaction Philosophy
Interactions should communicate system feedback: active navigation, visible focus, soft lift on cards, and clear outbound-link affordances. Nothing should block the user or require a form backend.

### Animation
Use short opacity/translate reveals, gentle orb drift, and hover lift. Respect `prefers-reduced-motion` by removing movement and keeping state changes instantaneous.

### Typography System
Use `IBM Plex Sans Arabic`, `Inter`, and system fallbacks. Display headings are tight and heavy; body copy stays relaxed at 1.7 line height. Arabic and English share the same hierarchy and spacing rules.

### Brand Essence
A transparent publisher home for useful Android apps and playful digital experiences — clear, curious, dependable.

### Brand Voice
Headlines are direct and optimistic; CTAs are verbs, not filler.
- “Ideas that become useful, playful products.”
- “Explore what’s in the studio.”

### Wordmark & Logo
The mark is a rounded square containing a four-point spark made from two offset bars, representing an idea moving from prototype to product. It is rendered as an inline SVG so it remains crisp and editable.

### Signature Brand Color
Signal Lime: `#c8ff4d`.
