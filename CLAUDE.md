# audiospatials.com

Audiospatials' site, rebuilt 2026-09-27 from the Squarespace
version to mirror visuospatials.com. Static HTML, no dependencies, no
analytics. `README.md` is the public face; this is the working document.

**Content lives in `content/`, and a build writes it into the pages.** Greg does
most of the editing (with Claude); Hunter can edit too, on GitHub's web
editor. `content/site.js` (who Audiospatials is), `content/artists.js` and
`content/music.js` are the source; `node tools/build.mjs` writes them into the
HTML. New content goes in a content file, never hand-written into a built
block. **After changing anything in `content/`, run the build and commit its
output with the change.**

## The build (and why)

Added 2026-09-27 for search and AI visibility. The pages used to fill
themselves in with JavaScript in the browser; AI crawlers (GPTBot, ClaudeBot,
PerplexityBot…) read the raw HTML without running scripts, so they saw only
the menu. Now every page carries its full text in its own HTML. Plain Node, no
packages. `tools/build.mjs`:

- writes each artist's page, `<slug>.html`, whole — adding an entry to
  `artists.js` creates the page; removing it deletes the page. Built pages say
  so in a comment on line 2; don't hand-edit them.
- fills the blocks between `<!-- build:x -->` / `<!-- /build:x -->` markers in
  `artists.html` (grid), `music.html` (releases, videos, structured data),
  `studio.html` (recent work) and `index.html` (structured data, and a visually
  hidden h1 + description + section links, since the wordmark is a drawing).
  Everything outside the markers is hand-written.
- writes `sitemap.xml` and `llms.txt`.
- only rewrites files whose content changed, so a second run is silent.

**Structured data** (JSON-LD): `Organization` on the front page (founders,
each marked as also affiliated with Visuospatials via `SITE.sister` — the matching
tag is on visuospatials.com's front page; deliberately no parent/sub relation —
places, services, Instagram/YouTube), `MusicGroup` on each artist page (with
their releases; `sameAs` is profiles only, their Elsewhere links plus any Spotify artist page among the players, since 2026-11-10: single tracks and videos used to be listed as if they were the artist), an `ItemList` of `MusicAlbum`s on Music. No
`member` list on the Organization — it reads as a collective.

**Publishing:** `.github/workflows/pages.yml` runs the build on every push to
`main` and deploys the result, so an edit made on GitHub's website is built
too. **Pages source is "GitHub Actions"** (Settings → Pages), not "Deploy from a
branch". The deployed site leaves out `tools/`, `.github/`, `CLAUDE.md` and
`README.md`.

## Shared with Visuospatials

Since 2026-11-16 visuospatials.com looks the same as this site (Gregor asked
for it, loading screen included): `css/base.css`, `css/theme.css`,
`js/geo.js`, `js/nav.js`, `js/menu.js` and `js/theme.js` are copied there
(at its root) as they are, changed only where the name appears (the loading
screen's word, its `vs-theme` / `vs-loaded` keys), and its `pages.css` is the
part of `css/pages.css` it uses (top nav, phone menu, titles, footer, scroll
effects). **When one of these changes here, copy it to
`~/Local Desktop/GitHub/visuospatials` too.** Read that repo's CLAUDE.md for the geometric alphabet, the
corner marks, the exit bar, view transitions and prerendering — all the same
here. If one of these changes there, copy it over.

## Pages

| File | What it is |
|---|---|
| `index.html` | **The front page is the artists list** (2026-10-28, Greg: "it's now our home"): the names (built block `tiles`), plus the visually hidden h1/description/section links (`summary`) and the Organization structured data (`jsonld`). Until then the front was black static with the converging geometric wordmark, an Enter → link, and the `spatial`/Konami eggs; that page is in git history (before 2026-10-28) if it's ever wanted back. The nav marks Audiospatials as the current page here; there is no Artists section in the nav any more (`SECTIONS` in the build and each hand-written page's `.exit`). |
| `artists.html` | Only forwards to `/` now (meta refresh + `location.replace`, canonical `/`, noindex) so old `/artists` links hold. |
| — | **The artists list** (`ul.names` on the front page): the names one per line in Helvetica bold caps (2026-10-28, Greg). Hovering a name fills its letters with that artist's photo (`background-clip: text`, from the 1200px copy in `img/artists/sm/`). On phones the names spread top to bottom to fill the screen, at their usual size (Greg, 2026-10-28). **Ordered shortest name to longest** as set (2026-11-08, Gregor), so the list builds to WOLFMANWOOF; widths measured at 1440 (LUCI 175px … WOLFMANWOOF 622px). A new artist goes in `artists.js` where their name's width fits; the photo reel follows the same order. |
| — | **"Out now" line** (`a.news`, 2026-10-28, Gregor: announce a new song on the main page "but it cant be visually invasive"): one small uppercase line, red dot then `OUT NOW  title — artist`, linking to the release. Set by `announce: true` on a release in `content/music.js` (first one wins; remove the flag to drop it). On desktop it sits in the bar's row, centered between the last link and the light/dark mark (2026-11-07, Gregor); `--navend`, where the links end, is set by a one-line script at the end of `index.html`. Just under the bar on the right at 761–1000px where there's no room, beside the icons on phones (scrolls away there). First used for CANARY "gentle"; CANARY "Dragonfly" since 2026-11-14. |
| — | **Photo reel** (`.reel` + `js/reel.js`, 2026-10-28, Gregor: the right side was "pretty bare"): on screens ≥1000px the front page is two columns, names left and the artists' photos right in a sticky panel with the covers' curved corner (top left here). **The names run exactly the photo's height** (2026-11-08, Gregor): LUCI's cap top level with the photo's top, WOLFMANWOOF's baseline with its bottom, at every window size. `--fs` on `.home` sizes the names from the screen height (capped at 5.4vw so they don't crowd the photo; past that the photo shrinks to the list instead), and the photo's height is `(n × 1.12 − 0.389) × --fs`: n lines at line-height 1.12, minus Helvetica Neue's 0.208em above the caps and 0.181em below the baseline (trimmed off the list with negative margins). The build writes n, the artist count, as `--n` on `ul.names` and `.reel`, so adding an artist keeps them matched. Each photo holds 5s, then dissolves into the next over 1.6s with a slow settle from 106% scale (none under reduced motion). Hovering or focusing a name jumps to that artist and holds; leaving resumes. Full-size `photo`s, loaded by the script one ahead and only when the reel shows, so phones download none; no-JS gets the first photo via `<noscript>`. `focus` on an artist aims the crop (CSS object-position): WOLFMANWOOF's is `10% 50%`, on the jumping figure, since centered the panel split the two figures down the middle. |
| — | **Light by day, dark by night** (2026-11-03, Gregor): light from 9am to 5pm on the visitor's own clock, dark otherwise. `js/theme.js` (loaded blocking in every page's head, after `css/base.css` and `css/theme.css`, and in the build's artist template) sets `data-theme` on `<html>` before anything draws and checks again every minute; it also updates `theme-color`. `css/theme.css` holds the light colors (white is rgb 251 251 251, Gregor's pick) and the corner-mark fix (their white-difference blend only reads on dark); the players and clip sound buttons sit on images so they keep dark colors (end of `pages.css`). The 404 passes its ink color to `Geo.converge`. **The toggle** (Gregor, same day: "we should have a light dark toggle though"): a half-filled circle, first in the corner before the mail mark, added by `theme.js` (so no-JS visitors don't get one). A click flips the theme and keeps that choice in localStorage (`as-theme`) over the clock from then on; visitors who never click it follow the clock. On phones the "out now" line leaves room for three corner icons. The vault doesn't load these, so it stays dark. |
| — | **Loading screen** (2026-11-03, Gregor: "audiospatials sorta small in the center, with a semi-thick loading bar"; made bigger 2026-11-04: 24–38px word, 200–300 × 6px bar): once per visit (sessionStorage `as-loaded`), drawn as `html.loading::before/::after` in `css/theme.css` so it's there from the first frame. The bar fills to 85% over 1.1s, jumps to full on `load` (held at least 0.7s, gives up at 3s), then fades. Skipped for prerendered pages and without JS. |
| — | **No grey text** (2026-10-28, Greg): `pages.css` sets `--dim` to the text color, so labels, the nav and the © line are white; nav links go red on hover. Contact's "(optional)" marks are white too; its placeholders stay faint so they don't read as typed text. |
| — | **Artist pages open on a cover** (2026-10-28, Greg): the whole first screen is the page photo (`hero`, or `photo`; a clip works, LUCI) on the left 60% with a curved top corner, and the name bottom right on the black in Helvetica bold caps with the red dot. `flip` mirrors it (Stäzrad). A video cover gets 70% instead (`.wide`, LUCI's landscape clip; Greg wanted it a little bigger). On phones: photo, then name, full width (`.wide` included; until 2026-10-29 it kept 70/30 on phones by mistake). A second photo top right was tried the same day and dropped (Greg: "we dont need both"). The cover photo is left out of the gallery. The bio and the rest follow in one centered 760px column. Names are sized so WOLFMANWOOF fits the right column on one line. |
| — | **Fonts: Helvetica only, no web fonts** (2026-10-29, Gregor: "helvetica site wide"). The names list and covers were Archivo Expanded 800 (self-hosted) for a day; a sitewide Archivo trial and a Proxima Nova idea (paid, would have needed Adobe Fonts or a license) were dropped the same night. Cover names went from 3.1vw to 4vw so WOLFMANWOOF still fills the column in the narrower face. |
| `<slug>.html` | One per artist, **entirely built**. Same slugs as the old Squarespace site so old links hold. |
| `music.html` | Released-on-Audiospatials grid, then videos (built blocks). |
| `links.html` | The link in bio page for socials, `/links` (2026-11-30, Gregor). Same style as the rest; rows are built from `LINKS` in `content/music.js` (release titles, in order). Nothing on the site links to it, on purpose, and it's noindex and left out of the sitemap and llms.txt. Covers come from 480px copies in `img/releases/xs/` so it loads fast in Instagram's browser. Links open in the same tab (in-app browsers handle new tabs badly). **Platform picker** (same day, from feedback that people use Apple Music, YouTube, TIDAL): Spotify / Apple Music / YouTube / TIDAL above the rows switches all of them at once and is remembered in localStorage (`as-platform`); addresses are each release's `on` in `content/music.js`, platforms are `PLATFORMS` in the build. It's a labelled, filled-in switch (Gregor: "make it obvious you can switch"). Each row also has its own dropdown on the right (a `details`, works without JS) with every platform that release is on; the row itself still opens the picked one in one tap. A release missing a platform keeps its Spotify link and says so (Shifter isn't on YouTube). |
| `studio.html` | What we do, Recent work (releases with a `credit`, in `STUDIO_ORDER`), Start a project. |
| — | Artist options in `artists.js`: `links` (Instagram, YouTube…: `{ title, handle, url }`, shown as ruled rows under an "Elsewhere" label in the Contact page's style, and added to the structured data's `sameAs`; the only content Canary has so far), `hero` (the big cover photo when it isn't the grid photo; can be a clip — LUCI), `flip` (mirrors the cover — Stäzrad), `captions` (`{ 'photo.webp': 'text' }`: a small line under that gallery photo, in the case written, not capitalized — TADEVSZ's album cover, "day by day 2025"), `photos` may include clips as `video/<name>.mp4` under `img/video/` with a `.webp` still of the same name; they loop only while on screen, start muted, and each carries a sound button (bottom right; turning one on mutes the others); the build reads the still's size so the clip holds its shape. **Encode clips with their audio** (`-c:a aac -b:a 160k`) — the button has nothing to play otherwise. An artist's releases (`releases`) are three across like the Music page and always centered (`.tiles.centered.third.own`, flex, 2026-11-14, Gregor), so any count sits in the middle with no edits: Canary's two, a short last row. Exactly four become a centred 2×2 square (`.cube` — WOLFMANWOOF). |
| — | **Galleries** (an artist's `photos`) are two columns, each centered against the other (2026-10-02, Greg: a short column should sit level with the middle of a tall one, not hang from the top). `gallery()` in the build deals each photo to the shorter column in turn, using the files' real sizes (a clip uses its still's), and `.photos.cols` in `pages.css` does the centering; on a phone each photo carries `--i` so they show in the order written. One photo stays a plain full-width `.photos`. |
| `about.html` | The About text verbatim from the old site, with the two founders beside it, staggered as on the old Squarespace page: Hunter high at the far right, Gregor lower and inset (`margin-top: 34%`, a share of the pair's width so it scales). Stacks under the text on a phone, stagger kept. |
| `contact.html` | The form (see Contact) and elsewhere. |
| `404.html` | The 404 in the alphabet. |
| `css/pages.css` | Styles the inside pages share (heading, rows, tiles, players). **Scroll reveal** (2026-11-10, from Gregor's "what's missing"): gallery photos and clips, release covers and video thumbnails rise 48px and fade in as they come on screen (`rise`, CSS `animation-timeline: view()`, no JS). Anything on screen at load is already in place; off under reduced motion and in browsers without scroll timelines. **Cover drift** (same day): an artist's cover photo or clip sinks 8% and eases to 110% over the first screen of scrolling (`drift`, scaled from its bottom edge so the curved frame never shows a gap). Page titles open their letter-spacing as you scroll (-0.045em → 0.03em over the first 25vh, CSS scroll-driven animation, no JS; still in Firefox and under reduced motion). **All page titles share one size** (2026-11-08, Gregor: everything should move, "if everything needs to shrink, then we can shrink titles"): `h1` is sized so the widest line on any page, Studio's "PRODUCTION &" (8.14em at full spread), always fits the column with slack (`(min(1180px, 100vw − 2 × body padding)) / 8.4`, at most 150px; 140px on a desktop). So no title rewraps mid-spread and none needs `class="still"` any more (Contact and Studio had it). A longer title on a new page needs that 8.4 re-checked. |
| — | **The nav is at the top** (2026-10-07, Greg asked to try it): `.exit` in `pages.css` overrides base.css's bottom bar here — fixed to the top edge, sections on the left (centered until 2026-11-07, when Gregor moved them left), just after the back and home marks, or in line with the names on the front page; Helvetica Neue Medium (500), a touch bolder than the body, the © line too (2026-11-07, Gregor; Windows' Arial has no 500 and stays regular), a hairline under it — and the © line moved out of it to close the page, centered (`.footcopy`, made by `menu.js` at every width now, not just phones). Body padding clears the bar on ≥761px. Visuospatials still has its bottom bar; the vault copies this. To go back, delete that block's overrides (the `.exit` top/bottom lines and `.footcopy` display rules). |
| `js/menu.js` | **Phones (≤760px) have no bottom bar**: a two-bar button beside the mail mark drops the bar's own links down from the top right (2026-09-27 — iOS Safari's floating toolbar kept showing the page under a fixed bottom bar, whatever was tried). It restyles `.exit` rather than copying it, so sections still live in one place. The © line is not in the dropdown; on phones `menu.js` adds it as a small centred line (`.footcopy`) at the end of the page. Closes on outside tap, Esc, a link, or returning via back. Styles in `css/pages.css`. Every page with an `.exit` loads it, the build's artist template included. |
| `js/players.js` | Click-to-load players; nothing third-party loads before a press. **SoundCloud and Spotify** (2026-09-27) are our own row (`.track`, `data-kind`), built **under the artist's bio** in the text column (`.listen-here`) so it's seen without scrolling — Greg found them lost at the bottom. YouTube players stay in their own section below (`.more`, centred; labelled "More" when rows are above). Each row is: outlined play button, title, a permanent "SoundCloud ↗" link out under it, time, a hairline that fills red and seeks on click. Use each track's **public** soundcloud.com address in `artists.js` (not api.soundcloud.com ones — those can't be linked to; to find a track's public address, open `https://w.soundcloud.com/player/?url=<api url>` and read its links). As a row nears the screen (IntersectionObserver, 300px margin) its service's embed API (SoundCloud widget API / Spotify iFrame API) and player load hidden and **unstarted**; the tap then calls play inside the tap. **Why:** Safari only allows sound started within the tap itself — loading on the tap and playing when ready meant Safari needed two taps (Greg hit this, 2026-09-27). The SoundCloud embed URL has `auto_play=false` for the same reason. One track plays at a time. Spotify plays 30-second previews to visitors not logged in to Spotify — that's Spotify's rule, not ours. If play hasn't started 3.5s after a tap, the row shows the service's own player (`.native`) to tap. **Spotify and YouTube** stay as buttons that become their own frame. YouTube uses the nocookie domain. |
| `tools/build.mjs` | The build, above. |
| `llms.txt` | Built. The plain-text summary for AI tools. |
| `tools/serve.py` | Local preview that maps `/studio` to `studio.html` like Pages does. `python3 tools/serve.py` → localhost:8765. |

- **Hover styles go inside `@media (hover: hover)`** (2026-09-27). On iOS a tap
  on anything with a :hover style is spent showing the hover, so the menu
  took two taps. Keep `:focus-visible` outside it, for keyboards.

## The Vault

`vault.audiospatials.com` (repo `polyconic/AudiospatialsVault`) is linked in
the menu between Studio and About (the build's `SECTIONS` plus each
hand-written page's `.exit`) and from Music's label ("Released on
Audiospatials. Check the Vault for unreleased music and sketches."). It was unlinked 2026-09-28 while Greg
worked on it, and linked again 2026-09-29.

## Folders

**Pages stay at the root.** Pages serves `x.html` at `/x` only from the top
level; moving them into a folder would change every address and break the old
Squarespace links (`/john-bear`, `/studio`). Everything else is foldered:
`content/` (site, artists, music), `css/`, `js/`, `img/`, `assets/` (icons and
`share/`), `tools/`. Paths are root-absolute everywhere.

## Link previews

**Every page's `og:image` is the wordmark**, `assets/share/audiospatials.jpg`:
the lowercase *audiospatials* logo, white on #0a0a0a, 1200×630, made from
`~/Desktop/VISUO + AUDIO + DELILAH + INDEXLESS/audiospatials/designs/audiospatials/audio designs logo INSTA.pdf`
(rendered with `sips`, trimmed, set 680px wide). Greg wants the logo on every
link preview, not photos (2026-09-27) — per-artist photo previews were made
and dropped. JPG, not webp: iMessage doesn't show webp. The artist pages'
structured data still names each artist's photo as their image.

**Artist pages now use their own `assets/share/<slug>.jpg`** (1200×630, made 2026-10-06) when one exists, else the wordmark (`shareImage()` in the build). Every artist has one since 2026-11-10 (Ses Eye Ohm and TADEVSZ last, cropped from their cover photos; TADEVSZ's source is only 1024px wide, so his is scaled up 17%). Make one for each new artist: a 1200×630 crop of the cover photo, JPG q85. Every page also states the image's size, type and alt (`og:image:width/height/type/alt`) since 2026-11-04, after Gregor saw a square thumbnail on LinkedIn: without the size LinkedIn can fall back to its small square preview. LinkedIn caches previews; refresh one at linkedin.com/post-inspector after a change.

## Content decisions

- **Never call Audiospatials a "collective"** — Greg and Hunter find it a
  loaded term. Use the site's own words: a studio; "we make records with
  independent artists"; "the collaborative project of Gregor Egan and Hunter
  Bowersmith".

- Mastering is **not** offered as a service, by choice, yet. Studio
  lists production and mixing only. Credits may still say "mastered by".
- The Silver Spurs, Hunter Ray and Pablo Cervantes were on the old grid
  without pages; they sit commented out in `artists.js` until Hunter decides.
- **Canary** was added 2026-10-02 (Greg's call) with photos and links only: no
  bio or tagline yet. Since 2026-11-10 her page plays her single gentle (Spotify row) and the Dragonfly video. Her `description` is "a singer and songwriter based in Santa Cruz" (Gregor's words, 2026-11-10; it was a placeholder line before). 2026-11-14: the Dragonfly single (produced by Hunter, vocals by Marie Smith) added as a release and Spotify row and made the "out now"; its cover is cropped from Gregor's scan of the painting (`~/Desktop/scan.pdf`), not a visuospatials piece. Her real name went into the description and a one-line bio the same day: "Canary (Marie Smith) is a singer and songwriter based in Santa Cruz." Her
  photos are Greg's shoot of 2026-09-29; originals in
  `~/Desktop/VISUO + AUDIO + DELILAH + INDEXLESS/audiospatials/artists/canary/`.
  (History: the Artists page was a photo grid until 2026-10-28.) **The grid was five across (2026-10-07)**: ten artists make two full rows (`.tiles.centered` `--cols: 5`; two across under 1000px, one under 480px; an odd count leaves the last row centered). The page runs wider than the others (`body.roster`: 3.5vw side padding, wrap up to 1760px) so tiles are about 245px at 1440 and 330px at 1920, both rows still on one screen. Before TADEVSZ it was a 3×3: Canary sits where John Bear did (row 2, middle) (Greg swapped them, 2026-10-02); then John Bear and Stäzrad traded places (2026-10-05), WOLFMANWOOF staying in the middle: row 3 reads John Bear, WOLFMANWOOF, Stäzrad.
- **TADEVSZ** (Tadeusz Valadrian-Smith) was added 2026-10-07: bio rewritten in the third person from his own first-person text (spelling fixed: Morrissey, Colón), three photos; Spotify (a Top tracks row), SoundCloud and Apple Music (Elsewhere rows) added the same day. He is the tenth artist, last on the grid. Originals in `~/Desktop/VISUO + AUDIO + DELILAH + INDEXLESS/audiospatials/artists/tadeusz/`.
- **Wibes** (Hansine and Avery, Oslo) was added 2026-11-08 from their press page, avery-b.github.io/wibes.html: bio kept as they wrote it (already third person) plus a line on their self-titled EP, Spotify (a Top tracks row), Instagram. Photos are their `Wibes_8` (cover), `Wibes_1` and `Wibes_7` from that page, full size; originals in `~/Desktop/Wibes originals/` (the `VISUO + AUDIO…` originals folder isn't on this Mac). Eleventh artist, last on the list; has its own share image. Their page also lists press links, not used here.
- "Hunty Ray" is Hunter Ray's alias and stays on the corridor song credit.

## Images

Portraits: max 2560px long edge, webp q85
(`magick in -auto-orient -strip -resize 2560x2560\> -quality 85 -define webp:method=6 out.webp`).
Each artist's `photo` also gets a 1200px copy in `img/artists/sm/` (same command, `1200x1200\>`) for
the name fill on the Artists list; without one the build falls back to the full file.
Originals live in `~/Desktop/VISUO + AUDIO + DELILAH + INDEXLESS/audiospatials/artists/`
and are not committed. Release covers are the full-resolution files from
visuospatials `pieces/`, plus 1200px copies in `img/releases/sm/`
(q88). Video thumbnails are YouTube's maxres frames saved locally, so the
Music page makes no request to YouTube until a video is played.

## Deploy

Live since 2026-09-27 on GitHub Pages, repo `polyconic/Audiospatials` (public),
published by the Action above. DNS is at **Namecheap**: four A records to
185.199.108–111.153, four AAAA to 2606:50c0:8000–8003::153, `www` CNAME to
`polyconic.github.io.`. Squarespace is no longer in the DNS. Greg pushes;
Claude commits locally and stops.

## Contact

- **The form** on `/contact` posts to FormSubmit (formsubmit.co), which emails
  `hello@audiospatials.com`. No account. Every `@audiospatials.com` alias
  (hello, gregor, hunter) forwards at Namecheap to the one shared inbox,
  `audiospatials@gmail.com`, so one recipient reaches both of them — a CC to
  a second alias only delivers the message twice. A new recipient needs
  activating once (FormSubmit emails a link); after that, swap the address in
  the form's `action` for the alias code FormSubmit sends, to keep it out of the
  page source. With JS the form posts to the `/ajax/` endpoint and shows the
  result inline; without JS it posts normally and FormSubmit sends people back
  to `/contact?sent`.
- **The message box's typing cursor** is a 3px red bar drawn by an inline script
  in `contact.html` (2026-10-02, Greg wanted it thicker; CSS can't change the
  real caret's width, only its color). A hidden mirror of the text (the rest of
  the text after the caret goes in a probe span, so a caret at a line wrap lands
  where the next word starts) finds the caret's position, and the real caret is
  made transparent only once the script has run; without JS the thin red native
  caret (`caret-color: var(--sig)`, on every field) stays. It hides while text is
  selected. The name, email and link fields keep the native caret (email inputs
  don't expose a caret position). Test in a *foregrounded* preview tab: a hidden
  tab pauses `requestAnimationFrame`, which the bar's placement uses.
- **The mail icon** and every other mailto link go to `hello@audiospatials.com`.
  Nothing on the site names the Gmail address or a personal alias.
- `@audiospatials.com` mail works through **Namecheap email forwarding** (MX
  `eforward*.registrar-servers.com`). If the site's DNS ever changes again,
  change only the A / AAAA / CNAME records — **leave the MX and TXT records
  alone** or @audiospatials.com mail stops arriving.
