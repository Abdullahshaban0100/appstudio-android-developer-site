# Requirements

- Build a public, single-page official website for an independent Android developer using the public identity verified on Google Play.
- Use static HTML, CSS, and JavaScript only; no backend, database, login, CMS, Firebase, Supabase, or fake contact form.
- Keep developer identity, colors, typography, hero visual, contact details, social links, and platform links editable from centralized data.
- Keep application records in `data/apps.json`; the initial record is فِطنة: تحدي الرياضيات / `com.fitnah.mathbrain` with its supplied Google Play URL and official icon asset sourced from the public listing.
- Support Arabic and English, including complete RTL/LTR switching, translated copy, persisted language selection, and an editable default language.
- Include sticky navigation, active section state, smooth scrolling, mobile menu, scroll reveal, hover/focus states, back-to-top, and reduced-motion support.
- Include About, Applications, Development Areas, Developer Information, Official Links, Contact, Footer, and a bilingual privacy policy page.
- Show only public developer details verified from Google Play: public name, public support email, public phone, country, and developer page. Hide unavailable fields entirely.
- Keep `app-ads.txt` in the project root with the exact supplied AdMob line.
- Include SEO metadata, Open Graph tags, favicon, `robots.txt`, `sitemap.xml`, and `manus-routes.json`.
- Prepare the project for free static hosting with HTTPS and a free subdomain; document deployment and AdMob re-check steps in README.
