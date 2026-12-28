# SPEC: jinsongyi-ca.github.io/works

Build spec for Sonny Jin's résumé website. Everything here has been decided with Sonny; do not redesign. Where this file and a prototype disagree, this file wins. Where this file is silent, follow the prototypes, then `brand/BRAND.md`.

## 2026-12 Less text, liquid glass (overrides everything below where they differ)

Asked for by Songyi on 2026-12-23.

- **Opening.** The line breaks before "and": "I turn market data into strategies / and proposals that win." "MBA, Schulich. Toronto." is gone from the subline.
- **Round 5, 2026-12-24 (wins over every line below it).**
  - Hero subline is one line: Marketing Strategy | Consumer Insights | Product Marketing. Phones drop the word "Marketing" from the first.
  - The bridge has no second line. Case files opens with its kicker and "How I work a problem."; "That's what happened / Here's how I think" is gone. The list shows 4 cases, one per ability, in compact rows; "See all 13 cases" stays. Case numbers follow the order on the page.
  - One selector everywhere: `glide()` in `js/site.js` drives the panel steps, the case filters and the section links in the top bar. Click it, drag it or flick it; critically damped, stops inside its track. The top bar capsule follows the section on screen. Résumé stays its own button.
  - Hover light on glass is soft and wide (`--g-light`), scale 1.025.
  - Glass optics, 2026-12-28, after glisse by Kelvin Zhang (MIT, notice in `licenses/glisse.txt`; ideas and formulas rewritten in `js/site.js`, the React package is not used):
    - Glass blurs first and bends second, so the edge stays crisp. The bend covers 30% of the height, with a trace of colour split (Chromium only).
    - The rim light is drawn per size: brightest at the top left and bottom right, in every browser.
    - Clear glass (1.5px blur) over photos and in the viewer, frosted glass (6px) everywhere else.
    - A press makes a capsule swell by 5px (8px for a finger) with no bounce. It no longer shrinks.
    - All three selectors share one capsule. Held or travelling, it turns clear and shows the labels under it 12% larger (every browser), bent slightly at the rim (Chromium).
    - The top bar has no hard edge: the page blurs and fades out under it. The blur sits on `::before` and `::after`, never on `.bar`, or the glass in the bar cannot see the page.
  - Timeline entries, later on 2026-12-24: the logo carries the company name, so the headline is the role. The name shows in the grey line only where the logo is hard to read (NEO SOUL, CAOTAI, CloudGate); everywhere else it stays for screen readers. Under it one line, then indented 15px bullets, always open on desktop. NEO SOUL lists its artists without cities: tour posters and accounts are not a reliable source for which stops were ours. "The full story" is a glass capsule. On phones a card opens and closes on tap, with the capsule inside.
  - Pacific uses the university logo (`img/logos/pacific.png`), not the business school: Songyi was in the Conservatory of Music. No GPA next to "with distinction". Live Nation, in the timeline and in its panel, speaks of blue ocean markets and underserved audiences, not of South Asian audiences.
  - 2019 is gone from the timeline (it repeated 2015). SparkLease does not name the brands signed, in the panel or the timeline: it was not Songyi's work alone.
  - No pictures in the timeline: tried beside the years and the jobs on 2026-12-24, Songyi found them odd and took them out. The timeline looks as it did in round 4.
  - Toolkit is no longer a timeline row; it is "What I bring" inside Next. Google Analytics is off the list, as on the résumé.
  - Contact closes with "Open to marketing strategy, brand strategy and consumer insights roles."
- **Highlights.** The page holds while the row of cards travels left with the scroll, from the first card to the last, then goes on. No loop: the row stops with the last card on the right margin. The page scroll is the only position, so a sideways swipe, a drag and Tab all move that. Cards are 45vw wide (82vw on phones) and show 88% of their width; each lies over the one before, and at the left margin a card slows, shrinks and darkens as the next slides over it. Speed draws the row slightly closer together and stopping lets it out again, critically damped: no bounce, no tilt. Under reduced motion or without JS it is the old grid.
- **Company panels, all six.** No role and date line (the role is on the card, the years are in the timeline), no company name repeated in the description, no footnote under the big number. This replaces the rule that every big number carries a footnote; sources stay in this file.
- **The gap / The move / The result.** One capsule selector over the three columns. The chosen column is in ink, the other two in `#767676`. The capsule glides on a critically damped spring, with no overshoot or stretch; pulled past either end it narrows and never leaves the track. It can be dragged or redirected mid-way and turns into a clear lens while it moves. On phones the three texts stack.
- **How I worked it** is folded behind a button (NEO SOUL, SparkLease, CAOTAI).
- **Liquid glass.** Every capsule and round button is `.glass`, frosted with a fine grain; no ink buttons. Capsules carry no arrows. The panel shows the company photo, far out of focus, at the top right and foot, so the glass has something to show. No scrollbar on the page or in the panel; in the panel a fade at the foot says there is more. The close button sits in the margin beside "See the work", both 44px tall on one line, and stays in view while the panel scrolls. The light follows the pointer. Chromium also bends what is behind the glass (displacement map); Safari and Firefox show the blurred version. The seal in the top bar is a gold 金 on a glass tile (`seal-glyph.svg`); favicon and footer keep the gold seal.

## 2026-12 Brand refresh (overrides everything below where they differ)

Asked for by Songyi on 2026-12-23. Built on its own so it can be taken back in one step. `brand/BRAND.md` holds the full rules.

- **Type.** No serif. The device's own font on Apple (San Francisco, PingFang SC); self-hosted Inter and a Noto Sans SC subset elsewhere. 金松毅 is sans serif too. If new Chinese characters are added to the page, rebuild `fonts/NotoSansSC-sub.woff2` to include them.
- **Colour.** The gold is unchanged. The opening and Contact are black `#0B0B0C`; everything between them is white; greys are pure neutral. The fourth chapter band is `#F0F0F0`, the third `#262626`. The top bar follows the ground it is over (`.bar.dark`). Logos in "Worked with" are light grey and turn white on hover; a logo on its own plate (IKEA) carries `.box` so it is not inverted.
- **Labels.** Sentence case, 14px, never under 13px. No tracked capitals.
- **Opening.** All text is in within half a second. The brush 金 keeps its own pace. (Song-yi) reads clearly at rest.
- **Company cards.** The hook and "Open" always show. 20px corners, no colour strip. "See the work" sits beside the company name in the panel.
- **Case files.** Phones show 4 rows, 01 to 04, before "See all". On wide screens the drawing always fits above the bottom bar.
- **Timeline.** Oldest first, because it is a story (this replaces newest first, 2026-12-24). The years stand on the trunk, as the axis; years with nothing to tell are skipped. Left of the axis: one thing everybody remembers from that year, in small grey, and under it Songyi’s own turning point in gold. Right: the job or school, with its logo, role, and years when it lasted past that year. The economy (2023 rates, 2025 tariffs) appears only as a world event, never as a reason for a job change. The MBA is told as a decision made when shows stopped in 2020. 2024 and 2025 have no personal line. A year turns from grey to ink as the trunk reaches it. On phones the axis runs down the left edge: the year and the world event share a line, the gold line follows, and each job or school is a light grey card with logo, name, role and years only. Its text is folded behind a corner arrow; the whole card is the tap target, for the full story or for its details. The bridge ends "Here’s the whole road, from the start."
- **Timeline facts, checked 2026-12-24.** Adele "Hello" Oct 2015; Pokémon Go Jul 2016; Raptors Jun 2019; ChatGPT 30 Nov 2022; Bank of Canada rate 5% Jul 2023, highest in 22 years; Eras Tour, six Toronto shows, Nov 2024; Canadian youth (15 to 24) unemployment 14.7% Sep 2025, the highest since Sep 2010 outside 2020 and 2021 (Statistics Canada, The Daily, 9 Jan 2026); World Cup in Toronto Jun 2026.
- **Hero subline** is keywords split by |: Marketing Strategy, Consumer Insights, Product Marketing, then Live Entertainment, Consumer Brands, Automotive. **Case files** has no intro line under its title.
- **Touch.** Everything pressable reacts at once. In the work viewer a row follows the hand one to one, can be caught while it settles, and gives a little at either end.
- **Contact.** The 金 is whole on desktop and has its own space under the text on phones.

## 2026-12 Résumé alignment (overrides everything below where they differ)

Matched to the Dec 2026 résumé, agreed with Sonny on 2026-12-04.

- **Positioning words.** "Partnerships" is gone from the page title, og/twitter titles, the share image (og.png kicker: MARKETING STRATEGY · BRAND · CONSUMER INSIGHTS), the hero subline, the Contact line and the Next node. Use "consumer insights" instead. The Maple job title (Strategic Partnerships Manager) stays because it is the real title.
- **Timeline.** Adds 2020 Independent Consultant and 2023 CloudGate Entertainment (MBA internship); "Independent ventures" becomes 2024–2025 Outlier.ai, placed before CPS. Logos: CloudGate (Sonny's white file recoloured to ink, `img/logos/cloudgate.png`), Outlier (stacked mark and wordmark, white background removed, `img/logos/outlier.png`), and for Independent Consultant a made mark: the 金 seal with INDEPENDENT / CONSULTANT in letterspaced Caladea caps (`img/logos/independent.png`). Pacific shows the major. Toolkit adds PowerPoint. Node text is under "Nodes" in section 7.

## 2026-11 redesign (overrides everything below where they differ)

Driven by a cold HR / hiring-manager review. Positioning, structure and copy were confirmed with Sonny; do not reopen them.

- **Positioning.** A strategist who turns data into proposals and strategy, for mainstream markets. Not "a multicultural marketer". Hero line: "I turn market data into strategies and proposals that win." Subline: "Marketing strategy, consumer insights and product marketing across live entertainment, consumer brands and automotive. MBA, Schulich. Toronto." The old line "When the answer isn't there yet, I go find it." moves to the foot of Contact as an echo.
- **The site tells the same story as the résumé.** Titles, dates and number definitions match the résumé word for word. Every big number carries a footnote (period, source, or "projected"). Never imply cause (Live Nation: "Since then" states order, not cause). No negatives about past employers or colleagues. No dashes joining sentences.
- **Page:** Hero → Worked with (9 brands actually served; pitched-only brands appear as text inside the cases) → Highlights (card grid) → Bridge → Timeline → Contact. The pinned highlights, the ability summary grid ("Proven, six times") and number count-up are removed. Target: about 6 screens at 1440×900.
- **Highlights.** Six cards in a 12-column grid: Maple Diversity, Live Nation, NEO SOUL (380px, 4 columns each), then SparkLease, Complete Purchasing Services, CAOTAI Music (220px). Card: case photo under a dark veil, 3px accent bar, company, role and dates, the number and its label. Hover (0.25s): the image lifts to 1.03, the hook and "Open case →" rise in. Touch screens always show the hook. Two columns at 768–1023px, one under 768px.
- **Case panel.** A dialog (`role="dialog"`, `aria-modal`), centred, max 1120px; a full-screen sheet under 768px. Header (company, role, description, hook), THE GAP / THE MOVE / THE RESULT side by side (stacked on phones, all three readable at once), the number with its footnote, ability tags, "See the work →" (opens the Cover Flow viewer), Previous / Next case. Opening pushes `#case-<id>` to history; Esc, ×, a backdrop click and the browser Back button close it; focus moves in, Tab cycles inside, focus returns to the card. Ids: maple, live-nation, neo-soul, sparklease, cps, caotai. Old links `#maple`, `#aramark`, `#neo-soul/evidence` still work (`/evidence` or `/work` also opens the viewer).
- **Personal system everywhere.** Paper, gold, serif. Client colours appear only as the 3px card bar and the beat label markers. Maple uses the résumé wording: about 14% year-over-year revenue growth. Gold for text is darkened for contrast: `--gold-text #9A7B4C` (large type, 3.8:1) and `--gold-small #7D6236` (small type, 5.5:1).
- **Timeline.** Adds "Independent ventures" (2025, per the résumé) and fills "Next". "Told above ↑" became "Read the case: <name> →", which opens the panel. Toolkit gains "Languages · English and Mandarin (bilingual)".
- The copy itself lives in `index.html`; the case text there is the source of truth.

## 2026-11 Company logos (overrides everything below where they differ)

Agreed with Sonny on 2026-11-30, to give the page more images and less text.

- **Worked with.** Six employer logos lead the row, then the nine client brands: Aramark, Complete (CPS), Maple Diversity, NEO SOUL, SparkLease, CAOTAI Music. Aramark sits right before Complete so the parent name is seen first. The loop runs 115s so each logo keeps the old pace. Same grey at rest, colour on hover.
- **Company cards.** The company name at the top of each card is the company's white logo (`img/logos/*-white.png`, Live Nation uses `img/hero/live-nation-logo.svg`), with the name as alt text. Complete Purchasing Services adds a small caps line "An Aramark company"; CAOTAI Music adds "CAOTAI Music · Beijing", because the logo is Chinese (草台回声) and its English line is too small to read. NEO SOUL uses the "Neosoul Entertainment 新魂娱乐" lockup; never the square "NEWSOUL" version.
- **Timeline.** Each employer and school shows its logo under the year (desktop) or between the year and the name (phones). Logos are grey until the growing trunk reaches them, then turn to colour (0.6s); scrolling back up returns them to grey. Schools use the business school marks: Eberhardt School of Business (University of the Pacific) and Schulich School of Business. Toolkit and Next have no logo. The logo is decorative (`aria-hidden`); the name stays as text.
- **CPS logo.** Only the COMPLETE mark; never the 50th anniversary mark beside it.
- Logo sources: Sonny's uploads (Complete, Maple, NEO SOUL, SparkLease, CAOTAI), cleaned to transparent PNG; Schulich SVG from schulich.yorku.ca; Eberhardt lockup from Pacific's brand identity site (publications.pacific.edu); Aramark is `img/hero/aramark-logo.svg` with the wordmark in Aramark red for light backgrounds.

## 2026-11 Depth on scroll (overrides everything below where they differ)
- Opening, as layers: the 金 is farthest (moves at about 0.45 of the scroll). SONNY JIN with (Song-yi) and 金松毅 is the top sheet and lingers (about 0.2). Below it, faster each: "I turn market data into strategies and proposals that win." (0.85), the self-intro (1.0), "See how I work" (1.15). Each faster layer slides up and tucks under the one above; the part that has gone under is cut by a short soft mask edge and the layer dims slightly (to 75%), so lines never sit on top of each other. In the end all three are folded under the name.
- The logo row moves exactly with the page (no easing) and carries a solid paper band from its rule to the foot of the opening, full width: it rises like a curtain over the name and the 金, and Highlights follows.
- Further down, small offsets as each block passes the middle of the screen, wider than 767px only: section heads (Highlights, Case files) and the grey bridge line lag slightly; Case files numbers lag, the drawings lag a little and their art drifts inside its frame; company card photos drift inside their frames (photos sit oversized, 120%); the Contact 金 lags more (0.2).
- Headlines rise line by line as they come into view (Highlights, "That's what happened / Here's how I think", Case files, the bridge, Contact): each line slides up from behind an invisible edge, 1s, 0.11s between lines, once.
- Implemented with the CSS `translate` property so the entrance and the 金 write-in (which use `transform`) are untouched. Phones keep the opening layers and the headline rise. Reduced motion: none of this; the page is static as before.

## 2026-11 Case files (overrides everything below where they differ)

Agreed with Sonny on 2026-11-28. A second section that shows how he thinks, after Highlights shows what he achieved.

- **Page:** Hero → Worked with → Highlights → **Case files** → Bridge → Timeline → Contact. Top bar: Home · Highlights · Case files · Timeline · Contact · Résumé. The hero has a small "See how I work →" link to `#cases`. The bridge before the timeline reads "Same way of thinking, 11 years of trying it. Here’s the whole road."
- **Confidentiality rules (do not relax).** No employer names, no client or pitch-target names (category only), no results or outcome words, no budgets, no reasons a deal did or didn’t happen, no original deck pages. Stop at the insight. Charts are redrawn from public Statistics Canada data in the site style. The section says so in one line: "Clients aren’t named. Most of these were confidential pitches, and I keep them that way." Highlights must not list pitched brands either (the Maple card no longer names them), so readers can’t match the two sections.
- **Section:** opens with "That’s what happened. Here’s how I think.", then kicker CASE FILES, "How I work a problem." Filter chips by ability: Finding data (01), Reframing (02), Reading the audience (03), Closing and delivering (04). Eight featured cards show first, two per ability; "See all 13 cases" reveals the rest; picking an ability shows every case in it. Three columns, two at 768–1023px, one under 768px.
- **Cards:** one cover style for every case, drawn as SVG in `img/cases/<slug>.svg` (dark ground, champagne line work, one motif per case; no photos on cards). Below: chapter label, title (the problem), category, and a skill line in job-ad words (Market research · Insight; Positioning · Problem framing; Audience insight · Go-to-market; New business · Delivery).
- **Open case:** a full-screen sheet. Chapter band in the ability’s colour (01 ink, 02 champagne, 03 #1F1A14, 04 #EFE7D8) with a large outlined numeral. Left: category, title, three steps (The question / Where I looked / What I saw), one open at a time. Right: the drawing, which builds with the steps (`data-s` layers). Five cases carry real charts or diagrams (investment income and Canada Child Benefit bubble charts from the 2021 Census, the owned/earned/paid flow with moving dots and line weight for traffic, the Chinese New Year calendar, and a two-circle overlap for the anti-aging line); the others show their cover art built step by step. The two signed public cases (watches, home furnishings) add a small photo of the work at step 3. A sticky foot shows Case N of M, Next step, and an "Up next" card with the next case’s cover and title; after step 3 that card pulses so the reader goes on. Deep links `#how-<slug>`; Back, Esc and × close it. Motion only on click, none under reduced motion. Without JS every case is listed in full.
- **Overlap with Highlights:** the SparkLease (shelf space, bilingual creative), NEO SOUL (forecasting with no history) and CAOTAI (SXSW Online) method stories live in those Highlights panels under "How I worked it", not as case files.
- **Held back until Sonny fills the gaps:** the Times Square billboard vote (result missing) and the oral care newcomer campaign (research method missing). The earned-media line of the electronics case stays blank until he supplies it.
- No cross-links between Highlights and Case files for now (Sonny, 2026-11-28).
- **2026-11-28 round 2 (Sonny):** numbers as digits wherever they count something (titles included: "1 chart, 3 answers", "A week’s RFP in 2.5 days"). Highlights cards carry no dates (the panels keep them). On phones (≤767px) Case files shows only 3 cards before "See all" (`.kftop`: diaper, conversion, anti-aging); wider screens show the first 6 (Sonny, 2026-11-28: data, diaper, conversion, anti-aging, cleaning, watches); the pitch-room and RFP cases moved behind "See all". On phones the top bar drops Home and Timeline. The opening 金: the ghost and the gold light fade in only after the brush finishes, so no finished glyph shows under the drawing.
- **Wording (Sonny, 2026-11-28):** always "Chinese New Year", never "Lunar New Year" (matches the résumé).
- **Naming (Sonny, 2026-11-28):** only Case files are "cases". Highlights are companies: "6 companies, in brief.", cards say "Open", panel nav "Previous company / Next company", timeline links "The full story: <company>".
- **Case files as an index (Sonny, 2026-11-29):** so they never look like the company cards above, Case files are rows, not tiles: a big gold case number (`.kfn`, fixed 01 to 13 in page order, so phones start at 02 because they show diaper, conversion, anti-aging), then ability, title and category, then tags and "Open" (desktop only), then a small line drawing on the right (square on phones). The ability label on the row hides its chapter number (`.kfgn`) so only one number shows. Hover shades the row and nudges the number.
- The SparkLease OEM gallery shows live placements, not mockups.

## 0. Read first

| File | What it is |
| --- | --- |
| `design/opening.html` | Approved prototype of the opening screen. Self-contained. Open it in a browser and move the mouse. |
| `design/highlights.html` | Approved prototype of the highlights section, summary screen and work panel. Uses `../img`, `../fonts`, `../seal.svg`. |
| `brand/BRAND.md` | The brand book: positioning, voice, colour layers, type, interaction, logo rules. |
| `brand/tokens.json` | Frame colours, type styles, spacing. |
| `brand/site-colours.json` | `gold-metal`, the six takeover palettes, client colours for the work panel. |
| `brand/logos/` | Seal, wordmark, the 金 glyph, brush stroke (SVG). |
| `img/<case>/*.webp` | Curated, already compressed work images. |
| `fonts/` | Caladea Regular and Bold (WOFF2); `LXGWWenKai-sub.woff2` covers only 金松毅草台回声. |

The current `index.html` is an old v1 that Sonny rejected. Replace it. `stroke.svg` is no longer used.

## 1. Goal and audience

A results-driven résumé site, not a designer portfolio. Recruiters and hiring managers in marketing, brand and business strategy roles. One message carries the whole site: **When the answer isn't there yet, I go find it.** Every screen proves it with a problem, what Sonny did, and the result.

Desktop first (1280 to 1920 wide). Mobile must not break (single column, no pinning, no custom cursor), but it is not designed yet; keep it simple and readable.

## 2. Tech

- Plain static site for GitHub Pages: `index.html`, `css/site.css`, `js/site.js`. No framework, no build step, no external CDNs.
- All text must be in the HTML, so it reads without JavaScript and is indexable. JavaScript only adds behaviour.
- Fonts self-hosted from `fonts/`. Caladea lacks arrow glyphs: set → ↗ ↑ ↓ in a fallback (`Arial, Helvetica, sans-serif`), as the prototype does with `.ar`.
- Images lazy-loaded with width and height set. Keep total first load under 1 MB (fonts and opening only).
- Respect `prefers-reduced-motion` everywhere: no entrance sequence or 金 write-in, no marquee motion (the brand names sit still and wrap), no idle light drift or cursor light, no count-up, no rise-in, instant colour changes, native cursor. Beat stepping still works, with instant changes.
- Hide the custom cursor on touch (`hover: none`).
- Accessibility: real buttons and links, visible focus states, the work panel and lightbox trap focus and close on Esc, `aria-label`s as in the prototype, alt text on images.
- Meta: title "Sonny Jin · Marketing, Brand & Business Strategy", description from the positioning line, favicon `favicon.svg`, a new `og.png` (1200×630) in the new design: paper background, SONNY JIN in champagne, positioning line, seal.
- URLs: the repo is `jinsongyi-ca/works` (lowercase). Every absolute URL (og:url, og:image, canonical) uses `https://jinsongyi-ca.github.io/works/`. `<link rel="canonical" href="https://jinsongyi-ca.github.io/works/">` is in the head.

## 3. Page structure

1. **Opening** (one screen)
2. **Highlights** (pinned section, six stories) and **summary**
3. **Bridge line**, then the **timeline** ("the whole road")
4. **Close** (contact, résumé)

Sticky top bar on every part: seal + SONNY JIN (left), HOME · HIGHLIGHTS · TIMELINE · CONTACT · RÉSUMÉ ↓ (right, caps; HOME jumps back to the opening). On the opening it shows only the seal and RÉSUMÉ ↓; once the visitor scrolls past about 40% of the opening, SONNY JIN and the other links fade in (0.4s), and scrolling back to the top hides them again. RÉSUMÉ ↓ downloads `files/sonny-jin-resume.pdf` as "Sonny-Jin-Resume.pdf". Its colours follow the current background. Under 768px wide the bar hides on scroll down and returns on scroll up (and whenever it holds focus), so it never covers content; under 480px only the seal shows on the left.

## 4. Opening

Based on `design/opening.html`, lightened.

- Background `paper` `#FAFAF8`. No eyebrow line, no abilities row (they live in the highlights and the summary).
- Name: SONNY JIN, Caladea, very large, solid `champagne` `#C3A986`. It does not react to the cursor.
- (Song-yi): about 1/8 of the name size, `champagne-deep`, floating above SONNY with its right edge aligned to SONNY's right edge (`right:0; left:auto` inside the relative `.w1` span, top unchanged; outside the text flow, so the name's spacing is unaffected). Very faint grey (#DEDCD6) by default; turns `champagne-deep` (0.3s) while the pointer is over the name. On touch devices and under reduced motion it shows permanently.
- 金 松 毅: vertical, LXGW WenKai, ink, to the right of the name; the first and last characters align with the top and the baseline of the name. No seal under it.
- Positioning, two lines: "When the answer isn't there yet," in `ink-muted`; "I go find it." bold, solid `champagne`.
- Self-intro, one line on desktop (Caladea 17px, `ink-muted`): "Four years in live entertainment, marketing and automotive."
- Logo marquee at the foot. One fixed label at the left end of the row, "WORKED WITH" over "PITCHED TO" on two lines, in small caps, with the logos vertically centred on it (`ink-muted`); it never moves. Only the logos scroll, in a track to its right: the track starts about 40px after the label, fades in over its first 48px (so logos slide out from behind the label) and fades out at the right edge. Inside the track, in `img/logos/manifest.json` order: the 9 "worked" logos, a separator, the 12 "pitched" logos, and another separator at the loop seam. The separator is a 4px dot in the `line` colour with the normal logo gap on each side; no text in the track. Each logo is an `<img>` of its SVG with `alt` set to its display name and width and height from the manifest; the manifest height is the CSS height (width auto). About 56px between items, vertically centred on one line, about 70s per loop, seamless (two identical halves; the second is `aria-hidden`), paused while the row is hovered. Default `filter: grayscale(1) opacity(.6)`; a hovered logo goes to full colour and scales 1.08 (0.25s). Logo files are never recoloured, cropped, stretched or rotated. Under 768px: the label sits on its own line above the track, logos at 80% height. Under reduced motion it does not scroll: the label, then all logos wrapped on a few lines in manifest order with one dot between the two groups (and the opening chevrons are hidden).
- Scroll cue: only the two small bouncing V chevrons, centred above the marquee (126px from the bottom). No SCROLL word.
- Background 金 (`brand/logos/sj-jin-glyph.svg` path): very large, almost invisible (`#F4F4F0`), pushed right so it bleeds off the edge. Around the cursor (radius ~250px, lerped) it shows `gold-metal`, a still gradient. No sparkles, no moving glint.
- Idle light: with no pointer movement for 3s, or on touch devices, the gold light drifts over the 金 on its own along a slow Lissajous path, like a slow searchlight: about 30s per loop, amplitude about 0.18 of the glyph's width and height, follow factor 0.03. Any pointer movement hands control back to the cursor.
- Cursor: 10px `champagne-deep` dot; becomes a 44px ring over links and buttons.

### Entrance (once per visit)
Flagged in `sessionStorage` from the head (class `enter` on `<html>`), so it plays once per visit; skipped for deep links and under reduced motion.
- 0.0s: the background 金 is written stroke by stroke in correct stroke order, slowly and deliberately (about 2.9s of writing): left falling and right falling of the roof, upper horizontal, middle horizontal, centre vertical, left dot, right dot, bottom horizontal. Built as an SVG mask over the glyph path: one thick round-capped centreline per stroke (`pathLength=1`), `stroke-dashoffset` animated with cubic-bezier(.45,.05,.35,1). Durations follow stroke length: roof strokes, vertical and bottom horizontal 0.55s; upper and middle horizontals 0.4s; the dots 0.25s. Each stroke starts when the previous one is about 80% done (starts 0, 0.44, 0.88, 1.2, 1.52, 1.96, 2.16, 2.36s). The finished glyph shows in `gold-metal`, holds 0.6s, then fades to the ghost tone over 1.2s (3.51 to 4.71s) and the cursor light takes over.
- In parallel: SONNY JIN rises 24px and fades in at 0.6s; 金松毅 drops in 12px at 0.9s, like a stamp; "When the answer isn't there yet," fades in at 1.4s; "I go find it." at 1.8s; the self-intro, the marquee and the chevrons at 2.3s.

## 5. Highlights

Build as `design/highlights.html`. Copy and colours below are final.

### Behaviour
- One section, pinned (`position: sticky`) at 100vh. One beat at a time: each highlight has three steps (GAP, MOVE, RESULT), one screen of scroll each (18 steps → section height 1900vh). One scroll gesture (wheel, trackpad fling, swipe, ↓ / J / Page Down / Space) moves exactly one step: GAP, then MOVE, then RESULT, then the next highlight's GAP. Momentum from the same gesture is ignored. Scrolling down from the last RESULT goes to the summary; scrolling up from the first GAP goes back to the opening; scrolling up from the summary lands on CAOTAI's RESULT.
- The current beat is open, full size and opacity; it rises 24px and fades in (0.6s, cubic-bezier(.2,.8,.2,1)). Earlier beats collapse to their label chip only, at 50% opacity, stacked above it; clicking (or Enter on) a collapsed chip reopens that beat. Later beats wait, hidden. The number (with its count-up) and the work card appear with RESULT; the ability tags light up from MOVE.
- Rail clicks and `#<id>` deep links land on that highlight's GAP; `#<id>/evidence` lands on its RESULT and opens the work panel.
- Image panel: in the right column, full stage height. Photo panels (`img/hero/<id>.webp`: neo-soul, maple, sparklease, caotai): object-fit cover, object-position center top, shown fully and sharply. Left edge only: the field colour (opaque) fading to transparent over the first 22% of the panel width. Behind the headline number and label (which sit over the lower part): the field colour from about 90% at the bottom to transparent over the lower 40%, eased so it stays dense where the number sits. Dark photo fields: full opacity under a 25% field-colour veil. SparkLease (light field): no veil, plus a 1px hairline in the `line` colour at the panel's left edge. Gentle continuous drift on photos while the highlight is active (scale 1.03 to 1.07 with a slight pan, 16s, alternating). Logo panels (Live Nation, Aramark): the panel is filled with the field colour and shows the white logo (`img/hero/live-nation-logo.svg`, `img/hero/aramark-logo.svg`) centred horizontally at 72% of the panel width, its vertical centre at about 38% of the panel height, never cropped, no drift; the number gradient stays. Crossfade 0.6s. Only where pinning applies (never under 768px).
- The whole image panel is clickable and opens the work. On hover the image scales to 1.03 over 0.4s and the custom cursor becomes a 112px ring labelled VIEW THE WORK (small caps, 10px). Keyboard: W opens the work for the current highlight.
- Over a highlight the top bar carries a band of the field colour that fades out downward, so its links read over the photo.
- Background and text colours crossfade 0.6s between highlights.
- Left rail: employer names in their own case: NEO SOUL, Maple Diversity, Live Nation, SparkLease, Aramark, CAOTAI Music. The work panel header and the summary grid use the same short names; only the timeline uses full names. Active 32px bold at full opacity; others 17px at about 42%. Thin vertical hairline at the left. Click jumps to that highlight. No years.
- Counter: 01 / 06, small caps in `soft`, at the top of the left rail (112px from the top).
- Bottom right on every highlight: a SKIP TO TIMELINE ↓ link in `soft` (replaces KEEP SCROLLING), so keyboard and mouse users can leave the highlights from any of them.
- Two lines above each hook. Line 1, role line: small caps, `soft`, one row: ROLE · YEARS · QUALIFIER (if any). Line 2, company line: sentence case, 13px, `soft` at 70% opacity, one line at 1440 wide (wraps on narrower screens): company name · description.
- Hook: Caladea, about 50px, line-height 1.08.
- Beat body text: Caladea 22px, line-height 1.5, max width 32em (and never wider than the text column); 20px under 1400px wide; 18px under 768px.
- Beat label (THE GAP / THE MOVE / THE RESULT): caps on an **accent chip** (accent fill, `chipText` text, 2px radius).
- Number: very large (clamp 72 to 116px), counts up once (1.2s ease-out cubic) when THE RESULT appears. A currency prefix is set small and raised. An **accent marker band** runs across the lower third (62% to 92% of the line box); the part of the digits over the band switches to `chipText` (two-stop text gradient with background-clip: text; see prototype). Label under it in small caps, `soft`.
- Only the headline number sits in the number column. No supporting figures; THE RESULT text carries the other figures.
- Abilities row at the foot: the tags this story proves get full opacity and an accent underline when THE MOVE appears; the rest at about 42%.
- Work card: at the top of the story column, above the title block (role line, company line, hook); the title and the beats sit below it. Visible from the first beat. Three slightly rotated, overlapping 54px thumbnails, an accent chip "SEE THE WORK →" and a count line. It breathes gently to invite a click (scale 1 to 1.025 with a soft accent glow, 3.2s loop); on hover or keyboard focus it scales to 1.05 and stops breathing, the thumbnails fan out, the arrow moves 5px, the border takes the accent. Opens the work. Off under reduced motion (no breathing).
- Pinning needs a window at least 1200px wide and 600px tall; below that the stories stack in plain scroll. Under 1400px wide the rail narrows and the number column keeps 270 to 300px. Under 940px, 880px and 760px tall the hook and spacing tighten (beat body text keeps its size) so the work card always clears the abilities row (checked at 1200×750, 1280×720, 1280×800, 1366×768, 1440×900, 1536×864, 1600×900, 1920×1080).
- Keyboard while the section is pinned: ↓ / J next beat, ↑ / K previous beat.
- Deep links: `#neo-soul`, `#maple`, `#live-nation`, `#sparklease`, `#aramark`, `#caotai`; the hash updates as you scroll (replaceState). `#<id>/evidence` opens that highlight's work panel on load.

### Colours (`brand/site-colours.json`)

| Highlight | Field | Text | Accent | chipText |
| --- | --- | --- | --- | --- |
| NEO SOUL | #0A0A0A | #FFFFFF | #D4AF37 | #0A0A0A |
| Maple Diversity | #09090B | #FFFFFF | #FF6B2C | #09090B |
| Live Nation | #E21836 | #FFFFFF | #000000 | #FFFFFF |
| SparkLease | #FAFAFA | #1F1F1F | #FABB00 | #1F1F1F |
| Aramark | #2F3A41 | #FFFFFF | #E7212E | #FFFFFF |
| CAOTAI Music | #000000 | #FFFFFF | #C3A986 | #14161A |

The accent is always a fill (chips, marker band, underline), never a text colour. Body text never takes the accent.

### Copy

**NEO SOUL** · role: CO-FOUNDER · 2016–2020
- Company line: NEO SOUL Entertainment · A pioneer in bringing East Asian live music to North America. Los Angeles.
- Hook: The most volatile industry. The fiercest competition. I started a company there anyway.
- THE GAP: Chinese students in the US had little to go out for. Chinese indie music was booming back home. Nobody connected the two.
- THE MOVE: We brought the artists to US stages. With no market data, I built forecasting and pricing models to pick venues, size cities and price tickets.
- THE RESULT: 19 concerts, forecasts within 5%. US$600K in revenue and US$250K in angel funding, with an independent US$6.3M valuation in under two years.
- Number: US$ 6.3 M · INDEPENDENT VALUATION (note: third-party valuation, April 2018; US$250K from one angel investor, in two tranches)
- Abilities: Problem solving, Analysis, Execution

**Maple Diversity** · role: STRATEGIC PARTNERSHIPS MANAGER · 2023–2024
- Company line: Maple Diversity Communications · Canada's leading multicultural marketing agency.
- Hook: Nearly one in four Canadians was born abroad. Most brands still spoke to one Canada.
- THE GAP: Brands knew multicultural Canada mattered, but few had the data or cultural know-how to reach it. Maple had to prove the case.
- THE MOVE: I turned NielsenIQ, Vividata and Statistics Canada data into a case for each brand, pitched 11 brands, and automated prospecting to focus on proposals.
- THE RESULT: Signed IKEA and Tissot myself; won new projects from Aveeno, Listerine, Audi and Panasonic. Revenue up 14% year over year, localization costs down 25%.
- Number: +14% · REVENUE, YEAR OVER YEAR
- Abilities: Analysis, Strategy, Execution

**Live Nation** · role: TEAM LEAD, STRATEGY CONSULTANT · 2022–2023 · MBA CONSULTING ENGAGEMENT
- Company line: Live Nation Entertainment · The world's largest live entertainment company. Fortune 500.
- Hook: Seven of us. Seven reports. One roadmap the client kept.
- THE GAP: Live Nation wanted growth in markets it hadn't entered. Nobody had mapped what stood in the way.
- THE MOVE: I brought Live Nation on as a client and led seven people through the diagnosis: industry, business model, organization, execution.
- THE RESULT: A seven-year, multi-scenario roadmap projecting 36.8% CAGR in untapped markets. The client adopted it.
- Number: 36.8% · CAGR PROJECTED, UNTAPPED MARKETS
- Abilities: Problem solving, Analysis, Strategy

**SparkLease** · role: PRODUCT MARKETING MANAGER · 2026 · CONTRACT
- Company line: SparkLease · Canada's go-to Chinese-language car leasing platform, with 100,000+ annual active users.
- Hook: Carmakers didn't need another website. They needed shelf space.
- THE GAP: 100,000+ active users a year, and nothing packaged for the carmakers who wanted to reach them.
- THE MOVE: I grew organic leads with SEO and AI search, then turned the site's screen space into a tiered product for OEMs and dealers.
- THE RESULT: Leads up 19% a month, top five on Google. Seven cold pitches to BMW's agency, Mercedes‑Benz and GM brands; three shortlisted.
- Number: +19% · ORGANIC LEADS, MONTH OVER MONTH
- Abilities: Problem solving, Strategy, Execution

**Aramark** · role: PROGRAM MARKETING MANAGER · 2025
- Company line: Complete Purchasing Services, an Aramark company · Group purchasing for senior living, healthcare and education across Canada, for 50 years.
- Hook: Same events, every month. Planned from memory, every time.
- THE GAP: Our events repeated every month for 500+ client accounts, but there was no SOP. Every step lived in someone's memory.
- THE MOVE: I built an automated system in Smartsheet: enter the event date, and every action item appears with its own due date.
- THE RESULT: Project management time cut by more than half. I also helped run our 50th anniversary: clients, partner brands and a trade show in one room.
- Number: 50%+ · LESS PROJECT MANAGEMENT TIME
- Abilities: Problem solving, Execution
- Naming rule: the rail says Aramark; the company line and the timeline name the legal employer. Never a dash between the two names.

**CAOTAI Music** · role: ARTIST OPERATIONS MANAGER · 2021
- Company line: CAOTAI Music · An independent label and youth culture company in Beijing since 2006, with its own SXSW showcase.
- Hook: From a Beijing label to SXSW and The New York Times.
- THE GAP: 2021. Stages were closed, and a small Beijing label needed its artists heard outside China.
- THE MOVE: I ran content across platforms, plus festivals, distribution and brand partnerships.
- THE RESULT: One artist grew to 45,000 fans in five months. Top 5% on NetEase's indie chart, SXSW 2021, and a story in The New York Times.
- Number: 45K · FANS IN FIVE MONTHS
- Abilities: Strategy, Execution

### Summary screen (paper)
- Small caps: HIGHLIGHTS, IN SUM. Title: "Proven, six times." Sub: "Every ability on this page is backed by at least three of the stories above."
- Grid: 4 abilities (rows) × 6 highlights (columns, names in their own case, CAOTAI Music in English). Filled champagne square where proven, hollow `champagne-deep` outline where not. Squares pop in with a stagger when the screen enters. Hovering an ability row (its label or squares) lights that row's filled squares and the company names above them; hovering a company name lights that company's squares and the abilities they prove. Everything else dims.
- The same centred SCROLL cue as the opening (word plus two bouncing V chevrons) at the bottom of this screen.

## 6. The work: Cover Flow viewer

A full-screen viewer in the spirit of early iTunes Cover Flow. Opened by the work card, a click on the image panel, the W key or `#<id>/evidence`; each opening sends the GoatCounter event `work-<id>`.
- Opening: the page fades to near black (rgba(8,8,10,.94), 0.35s) with a slight blur behind. Header at the top left: employer name (caps) and THE WORK; × at the top right. Esc, × or a click on empty background closes it; focus returns to the work card. Focus stays inside the viewer while it is open.
- Layout: one work group at a time. Each group is a horizontal row a little shorter than the viewer (89% of its height), so the next row's title and the tops of its pieces peek in below, scaled to 0.92 at about a third of full opacity, as a prompt to scroll. The client chip (as before), group label and note are centred at the top of the row, in normal flow above the pieces, so a long or wrapped description is never covered or cut. One vertical wheel or trackpad gesture (or ↑ ↓) glides smoothly to the next or previous row, which scales up from 0.8 and fades in to fill the screen (0.7s, cubic-bezier(.2,.8,.2,1)) while the old one recedes; momentum from the same gesture is ignored. Rows snap one at a time.
- In a row the active item faces front, centred, at about 72% of the row height. Items to its left and right turn 55deg toward the centre (rotateY), sit back (translateZ -160px), overlap each other by about 70% of their width and are dimmed to 55% brightness. No frames or borders. Each item has a soft reflection below it (`-webkit-box-reflect`, 18% fading out over 30% of its height). Items are never wider than 86% of the row.
- Every row opens folded: its pieces fanned in one overlapping stack (each turned -28deg and set back, about 30% of each showing; flat, about 45%, under reduced motion and on phones), centred and never wider than the row, slightly dimmed. Hovering a piece lifts it 14px to full brightness. Clicking a piece (or Enter, or ← →) unfolds the row into Cover Flow with that piece in front.
- Interaction: hovering an inactive item lifts it 10px and brightens it to 80% (0.2s). Clicking an inactive item glides the row so it becomes the front item (0.45s, cubic-bezier(.2,.8,.2,1)). Clicking the front item expands it: contained, filling most of the screen, everything else fades; ← → move through that row; Esc or a click outside returns to the rows. Horizontal wheel, trackpad swipe, ← → keys and dragging move the current row; ↑ ↓ change rows. Keyboard focus rings show only for keyboard use.
- Spotify releases: the repo has no cover art matched to the five releases, so each release is a typographic tile (RELEASE, title, SPOTIFY ↗); expanded, the Spotify embed shows under it. The three local covers stay as image items. Press (NYT): a typographic tile (outlet in Caladea, year, READ ↗); expanded, it links out in a new tab.
- Expanded caption: an optional one-line story from the image's `data-caption` (serif, 17px), then "Group · n / total" (e.g. "Posters · 5 / 6"). Every NEO SOUL photo in Times Square and On tour has one.
- Reduced motion: no rotation or glide; rows are flat horizontal strips with instant switching. Under 768px: one row per screen, flat, swipe left and right.

Content:
- **NEO SOUL**, in this order: Posters: `poster-hyukoh`, `poster-dmob`, `poster-hhh`, `poster-madi`, `poster-sdy`, `poster-sunset`. Times Square · #NextNeoSoulArtist ("Our billboard poll on who to bring over next"): `timessquare-nasdaq`, `timessquare-2`. On tour ("19 concerts across the US, from load-in to curtain call"), in show order, street to stage to after: `sdy-wilbur-marquee`, `mayan`, `sunset-poster-sf`, `sunset-road`, `escapeplan-showday`, `hyukoh-sf-stage`, `me-at-console`, `sdy-irvingplaza`, `boomhuang-chicago`, `madi-live`, `hhh-boston-crowd`, `regency`, `hyukoh-seattle`, `wilbur`, `hyukoh-backstage`, `hyukoh-sf-crew`, `sdy-team-la`, `madi-team-boston`, `recruiting-indiana`. Keep categories few; a category can hold as many photos as tell a story. Releases: Spotify embeds `album/0hivH5g3UEx0sGSFIekNgn` (Wonder World), `album/3KJUv82FN4NRtWYbzW1eCf` (C.A.B Cypher), `track/2iHypimlBjipsM87Ssa2Mj` (Slurpee 思乐冰), `album/6rgJm6sg7XhwKISDlQdduT` (Zel, Vol. 1), `album/1wDFR8JIFUnkwrC5q0w2j6` (Papa!). Company card photo `escapeplan-curtaincall` (Escape Plan, curtain call, 2017); count line "32 pieces · Posters, Times Square, On tour, Releases".
- **Maple Diversity**, in this order: Aveeno chip (#4A3328 / white, "Chinese New Year campaign, Year of the Dragon"): `aveeno-1`, `aveeno-2`, `aveeno-3`. Neutrogena chip (#000000 / white, "Chinese New Year campaign, Chinese-language creative"): `neutrogena-1`. Listerine chip (#00857C / white, "New project from an existing client. Chinese and English versions"): `listerine` (Chinese version), `listerine-1`, `listerine-2`. Tissot chip (#E1251B / white, "Signed by Sonny"): `tissot-1`, `tissot-2`. IKEA chip (#0058A3 / #FFDB00, "Signed by Sonny · Online ordering for complete room sets, plus the promotion plan"): `ikea`. Work card thumbnails `aveeno-1`, `listerine`, `tissot-1`; count line "10 pieces · Aveeno, Neutrogena, Listerine, Tissot, IKEA". The hero panel image `img/hero/maple.webp` is the Aveeno Chinese New Year crop (795×1420).
- **Live Nation**: first, Final report ("Strategy Field Study, Schulich School of Business, for Live Nation Canada. Seven-year growth roadmap, adopted by the client"): `livenation/final-report.webp`, a transparent book mockup shown on the dark background with no box. Then The engagement ("Covers only; the full reports stay with the client"), text: "Seven reports across industry trends, business model, organizational structure and execution capability, ending in a seven-year growth roadmap with multiple scenarios." Images `team-1`, `team-2`. Work card: 3 pieces, thumbnails `final-report`, `team-1`, `team-2`.
- **SparkLease**: Search growth: `seo-traffic`, `seo-rankings`. The product ("Screen space, packaged and tiered"): `listing-insert`, `boost`. OEM pitches: `polestar`, `alfa-romeo`, `lotus`, `fiat`, `ford-cn`.
- **Aramark**: 50th anniversary · Vancouver ("At River Rock Casino Resort: our clients, the brands we represented and a trade show in one room"): `aramark/anniversary-50`. The count line uses "1 piece" (singular). More photos may be added later to `img/aramark/`.
- **CAOTAI Music**: SXSW 2021: `sxsw-lineup`, `sxsw-session`, `sxsw-stage`, then a press card: The New York Times, 2021, https://www.nytimes.com/2021/03/22/arts/music/sxsw-music-festival.html. Releases (note "Electric Cherry 一人电气樱桃"): covers `cover-horse` (世界上并没有马, album 0aOcDH6teyxZtncTfCwgFq), `cover-milkyway` (宝贝，我听到银河的声音, album 7FHx9KIgzG4qiSkFWz3bzr), `cover-sea` (没有海的时候我们怎么游泳, album 3HZ8QYk1HMreMgirvVN7bJ). Expanded, each cover shows its Spotify album embed under it (`data-spotify` on the img). Virtual concerts: `virtual-1`, `virtual-2`, `virtual-3`. Festivals and tour: `festival-stage`, `festival-set`, `hainan-fw`, `shanghai-fw`, `shanghai-fw-2`, `tour`, `radio`. Work card count line "17 pieces · SXSW 2021, Releases, Virtual concerts, Festivals and tour" (the Spotify embeds moved to NEO SOUL).

## 7. Bridge and timeline

Bridge (paper, generous space): "That's the highlights." in muted on one line, "Here's the whole road." on the next. Caladea ~40px.

Timeline ("the whole road"), not prototyped; build to this description in the same visual language:
- Paper background, ink text. One vertical trunk (1px, `line` colour, drawn progressively as you scroll; this is the 松, the pine trunk). Each node branches right of the trunk. Years sit left of the trunk in caps; organisation and role to the right with a one-line summary.
- Oldest to newest. Education nodes (Pacific, Schulich) start collapsed: the one-line summary stays visible, and DETAILS ↓ expands the list inline (0.4s height ease; several may be open; deep links like `#t-schulich` open it). Without JavaScript the details show.
- Highlight nodes are condensed: a small filled champagne square on the trunk, the one-line summary, and "TOLD ABOVE ↑", which scrolls back to that highlight. Education nodes: hollow dot, collapsible details.
- Just before the last node, a quiet TOOLKIT row: the small caps label TOOLKIT in the year column, no marker, and in `ink-muted`: SQL · Excel · PowerPoint · Google Analytics · Tableau · Power BI · HubSpot · Smartsheet · NielsenIQ · Vividata · Claude Code.
- Last node: "2026 · Next", which scrolls to the close.
- Deep links `#t-pacific`, `#t-neo-soul`, `#t-caotai`, `#t-schulich`, `#t-live-nation`, `#t-maple`, `#t-aramark`, `#t-sparklease`.
- No gap year node.

Nodes:
1. 2015–2019 · University of the Pacific · B.Sc., Music Industry Studies. Summary: Started building before graduating. Details: PIES (Pacific Innovation and Entrepreneurship Summit) Award winner; two-time Dean's Honor Roll; co-founded NEO SOUL in 2016.
2. 2016–2020 · NEO SOUL Entertainment · Co-founder. Highlight (condensed). Summary: Brought Chinese indie artists to US stages; 19 concerts, US$250K raised, independently valued at US$6.3M.
2b. 2020 · Independent Consultant · Music and entertainment. Summary: Advised Migu Music on copyright acquisition and B2B licensing; drafted a China entry plan for the National R&B Hall of Fame.
3. 2021 · CAOTAI Music · Artist Operations Manager. Highlight. Summary: From a Beijing label to SXSW and The New York Times.
4. 2021–2023 · Schulich School of Business, York University · MBA. Summary: Ranked No. 1 in Canada and 21st in the world by The Economist (2021). Graduated with distinction (GPA A-). Details: Joyce Zemans Award of Achievement; IMASCO Awards in Art and Administration; Dean's Honour List; Graduate Diploma in Media Management, earned concurrently.
5. 2022–2023 · Live Nation Entertainment · Team Lead, Strategy Consultant (MBA consulting engagement). Highlight. Summary: A seven-year roadmap the client adopted.
5b. 2023 · CloudGate Entertainment · Canada Business Operations Manager (MBA internship). Summary: Built an artist market sizing model from listener data to match tour proposals to Canadian and US markets.
6. 2023–2024 · Maple Diversity Communications · Strategic Partnerships Manager. Highlight. Summary: Signed IKEA and Tissot; revenue up 14%.
6b. 2024–2025 · Outlier.ai · AI model training (contract). Summary: Contract work training AI models. (Replaces the old "Independent ventures" node, Dec 2026 résumé.)
7. 2025 · Complete Purchasing Services (Aramark) · Program Marketing Manager. Highlight. Summary: An automated playbook that halved project management time.
8. 2026 · SparkLease · Product Marketing Manager. Highlight. Summary: Turned screen space into a product for carmakers.
9. 2026 · Next. Summary: A role where data has to become a decision. Marketing strategy, brand strategy and consumer insights. Based in Etobicoke, Toronto. Open to on-site, hybrid or remote. Available now.

## 8. Close

- Paper. The background 金 returns, now fully revealed in `gold-metal`, static (the answer, found).
- Headshot above the kicker: `img/hero/headshot.webp` (Sonny's own professional photo), round, 96px (76px under 768px), 1px line ring.
- Small caps: CONTACT. Line (Caladea, large): "Got a problem with no answer yet?"
- Email, large, `jinsongyi.ca@gmail.com`: click copies to the clipboard and shows "Copied" for 2s; also a `mailto:` fallback.
- LINKEDIN ↗ → https://www.linkedin.com/in/songyijin
- DOWNLOAD RÉSUMÉ ↓ → a plain link to `files/sonny-jin-resume.pdf` (phone-free version, already in the repo) with the `download` attribute, filename "Sonny-Jin-Resume.pdf". No form or gate for now. No phone number anywhere on the site.
- Footer: seal, © 2026 Sonny Jin · Toronto.

## 8a. Analytics (GoatCounter)

- `<script data-goatcounter="https://sonnyjin.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>` before `</body>`. No cookies, no consent banner.
- Click events (`data-goatcounter-click` plus a readable `data-goatcounter-title`): `resume-download` on both résumé links (top bar and close), `work-<highlight id>` on each SEE THE WORK card (e.g. `work-maple`), `email-copy` on the email, `linkedin` on the LinkedIn link.
- View events: `view-<highlight id>`, sent with `window.goatcounter.count({path: 'view-' + id, event: true})` once per highlight per visit, after it has stayed active for one second (so passing through on a rail jump does not count). Guarded: if the script is blocked or not loaded yet nothing breaks; events from before it loads are sent once it does.

## 9. Voice and text rules (from the brand book)

- No dashes as punctuation in any visible copy (hyphens inside words and year ranges like 2015–2019 are fine).
- Capitals only for: the name, navigation, the abilities, beat labels, small labels and buttons. Brand and employer names keep their own case.
- Chinese only in the 金松毅 inscription and inside the work itself.

## 10. Deploy

- GitHub Pages from `main`, folder `/ (root)`. `.nojekyll` stays.
- Every push to `main` redeploys. Check https://jinsongyi-ca.github.io/works/ after each push.
- Before the first push: test in Chrome and Safari at 1440×900 and 1920×1080, reduced motion on and off, keyboard only, and one narrow width (390px) to confirm nothing breaks.

## 11. Open items (not blockers)

- Optional later: a name and company gate before the résumé download (needs a form service such as Formspree). Parked.
- More Aramark photos, if any → `img/aramark/` (WebP, longest side 1600px).
- Mobile design pass, later.
