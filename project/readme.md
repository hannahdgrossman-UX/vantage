# Vantage Design System

**Vantage** is a content aggregator that solves for the 24-hour Attention Economy through **Selective Elevation**: it connects everything you follow — Instagram, YouTube, X, Facebook, Pinterest, recipe blogs, DIY sites, email, news, weather, Partiful, your calendar — and elevates only the handful of things worth your time, ranked for the moment you check it. Tagline: **"One clear view."**

This system was extracted from the approved landing-page direction `Vantage A - Editorial.dc.html` in this project (the "Editorial" direction: warm paper, Newsreader serif, terracotta accent, desert-photography vista). That file — including the user's direct edits — is the ground truth.

## Sources
- `Vantage A - Editorial.dc.html` (this project) — canonical landing page
- `Vantage Logo.dc.html` — logo explorations; variant 1a (tapered pillars) is the chosen mark
- `uploads/pasted-1783523113550-0.png` — desert pillars photograph (copied to `assets/vista.png`); origin of the palette and the "elevation" metaphor

## CONTENT FUNDAMENTALS
- **Tone: friendly and plainspoken**, quietly confident. Short declaratives. No hype, no exclamation points, no emoji.
- Second person, product as quiet agent: "Vantage watches… then quietly lifts up." "You're on the list — we'll be in touch soon."
- Concrete, domestic examples over abstractions: "dinner ideas and movie times at 5pm", "Rain starts 4:10pm — leave early or pack a shell", "Sam's rooftop thing Saturday".
- The one capitalized concept: **Selective Elevation** (title case, often italic + terracotta in display type). Headline sentence case otherwise: "Open it at 5pm, and it knows it's 5pm."
- Numbers as proof of restraint: "5 elevated · 312 held back", "Done in ten minutes — the feed literally ends."
- Em-dashes and middots (·) as separators; endings that land: "Everything else waits."
- Eyebrow labels: short uppercase phrases ("THE RIGHT THINGS, AT THE RIGHT TIME").

## VISUAL FOUNDATIONS
- **Palette:** warm paper `#f5f1e8` page, raised paper `#fbf8f1` cards, warm ink `#211d16`, terracotta accent `#b4552d`, dark umber `#2c1d12` for full-bleed dark sections. Sky blue `#5898c1` appears ONLY as translucent background wash. All grays are warm (khaki-leaning). Saturation lives in small doses: eyebrows, tags, one italic phrase.
- **Type:** Newsreader (serif) at weight 400 for all display — hero clamp(40px,6.4vw,84px), h2 clamp(30px,3.6vw,48px), tracking −0.02em, italics for emphasis. Archivo for everything else, 400–700. Signature eyebrow: 12px / 700 / uppercase / 0.22em tracking / terracotta.
- **Shape language:** pills (99px radius) for all buttons, inputs, tags; large soft radii for cards (20px), tiles (16px), feed rows (12px). Lettered source chips are small rounded squares (8–10px) in earthy per-source colors with `#fbf8f1` letters.
- **Borders:** hairline warm borders everywhere (`#e3dbc9` cards, `#e8e0cf` section dividers, `#d8cfba` inputs). Cards = raised paper + hairline border + warm shadow; never gray shadows.
- **Backgrounds:** sections alternate paper / raised-paper with 1px dividers; one dark umber section per page; translucent radial terracotta washes and a sky-blue top wash for atmosphere; one full-bleed photo "vista" band with dark scrim and light serif type.
- **Imagery:** warm desert photography (golden rock, blue sky). Photography gets a `--scrim-photo` gradient and peach `#f0c9a8` eyebrow text.
- **Motion:** entrance = rise (28px up + fade, 0.9s, cubic-bezier(.2,.7,.2,1)). Scroll parallax via `--sy` custom property (scrollY × 0.6), depths −0.34…−0.05; decorative elements drift at different rates. Hovers: tiles lift −4px with shadow (0.25s); buttons/links swap to terracotta; nav links go opacity .75→1.
- **Layout:** fixed pill-nav header over a paper fade; sections 110px vertical padding, `clamp(20px,6vw,72px)` horizontal; content max 1100px (620px for centered prose); CSS grid `auto-fit/minmax` for all card grids (responsive without media queries).

## ICONOGRAPHY
- **No icon set.** Sources are represented by lettered chips (two-letter abbreviations: Ig, Yt, Rb, Wx…) on earthy color squares — never trademarked platform logos.
- The only mark is the **Vantage pillar logo** (`assets/vantage-mark.svg`, on-dark variant available): four tapered rock pillars, third one taller in terracotta. Lockup: mark + "Vantage" in Newsreader 500, mark bottom-aligned with a 4px gap and 4px baseline nudge.
- Numbers ("01", "02"), middots and em-dashes do the work icons usually do. No emoji anywhere.

## Index
- `styles.css` — global entry (imports everything below)
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`
- `assets/` — `vantage-mark.svg`, `vantage-mark-on-dark.svg`, `vista.png`
- `guidelines/` — foundation specimen cards (Design System tab)
- `components/` — `brand/Logo`, `buttons/Button`, `forms/Input` + `EmailCapture`, `chips/Tag` + `SourceChip`, `content/SectionHeading` + `SourceTile` + `FeedItem` + `TestimonialCard` + `PricingCard`
- `ui_kits/landing/` — landing-page recreation
- `SKILL.md` — agent skill entry point

## Caveats / intentional notes
- Fonts load from Google Fonts CDN (no binaries provided).
- Component demo cards are token-accurate static HTML specimens.
- No dark-mode theme exists beyond the umber section treatment; direction B ("Dark") in this project is a separate exploration, not part of this system.
