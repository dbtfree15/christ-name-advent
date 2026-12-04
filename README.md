# Names of Christ Advent

A simple HTML Advent calendar for Christmas to worship Christ through His names and understanding them better.

**Try it:** https://christ-name-advent.dbtfree15.workers.dev/

Each day in December a door opens on one of fifty names and titles of Jesus Christ, with a short study to read and talk about together: what the word means, what it shows us about Him, a few questions, and the witness of a modern apostle or prophet. It takes five to ten minutes a night.

It is a static web page. There is no server code, no account, and no tracking. Put the `site/` folder on any web host and it works, including offline once it has been opened.

<p>
  <img src="docs/calendar.png" alt="The Advent calendar, with opened doors showing names and later doors locked" width="290">
  <img src="docs/study.png" alt="The study for one name" width="290">
</p>

## What it does

**Advent calendar.** The app picks 25 of the 50 names at random and puts one behind each door. A new door unlocks each day from December 1 to 25, by the date on the device. Doors from earlier days stay available, so a missed night can be caught up. If you start partway through December, you can begin today with fewer doors or begin from December 1 and catch up.

**All fifty names.** The full list, in any order, with search. Use it with the printed cards or to look a name up.

**Each name has**

- a link to its scripture reference on ChurchofJesusChrist.org
- "The word": meaning and word history
- "What it shows us about Christ"
- "Talk about it": three questions
- "A modern witness": one short quoted line, a summary of the teaching around it, and a button that opens the talk with the whole passage around the quote highlighted
- "Sing or listen": a hymn or children's song to sing, which opens in the Gospel Library app, and where one exists a recording by The Tabernacle Choir at Temple Square. Forty-three of the fifty names have music, and many of the songs are Christmas carols.

**Paper cards.** A printable sheet of all fifty names as small cards, name on the front and scripture reference on the back, sized for the drawers of a wooden Advent calendar. The app links to the PDF from its home screen.

**Share a calendar.** Every device picks its own random names. "Share calendar" makes a link that gives someone else the same name on the same day. Opened doors stay separate on each device.

**Start over.** "Start over with a new calendar" at the bottom of the calendar clears it, with an option to clear the gold stars in the full list too.

## Print the cards

Download [`site/names-of-christ-cards.pdf`](site/names-of-christ-cards.pdf).

- Four US Letter pages: sheet 1 front and back (names 1 to 25), then sheet 2 front and back (names 26 to 50).
- Print at 100% scale ("actual size", not "fit to page"), double-sided, flipped on the long edge.
- Cut along the gray lines on the front. The backs have no lines, so a small misalignment between the two sides does not show.
- Each card is 35 × 41 mm, made for drawers about 38 × 44 mm.

Print one sheet and check the fit before printing both. [`cards/cards.html`](cards/cards.html) is the same four sheets as a web page, if you would rather print from a browser.

## Host it yourself

Copy everything in `site/` to a folder your web server serves. That is the whole install.

```
site/
  index.html                  the app, with all fifty studies inside it
  sw.js                       offline support
  manifest.webmanifest        lets phones add it to the home screen
  icon-192.png, icon-512.png, apple-touch-icon.png
  names-of-christ-cards.pdf   the printable cards
```

Things to know:

- **Serve it over HTTPS.** The page loads over plain HTTP, but offline support and "Add to Home Screen" need HTTPS.
- **All paths are relative**, so it works at the root of a domain or in a subfolder.
- **To update**, replace the files. The app checks the network first, so the new version shows on the next visit.

On Cloudflare Workers: connect this repository and serve the `site/` folder as static assets. There is no build command, because the built app is already in `site/`. The example linked at the top of this page is hosted this way.

On a Synology NAS: put the files in a folder under the `web` share, create a static website service in Web Station that points at that folder, then add a name-based web portal whose hostname is the full domain name (for example `advent.example.com`, not just `advent`). Assign a certificate to that portal in Control Panel > Security > Certificate.

To try it on your own computer:

```
node scripts/serve.js
```

Then open http://127.0.0.1:8080/.

## Where progress is kept

The calendar and the gold stars are saved in the browser, on the device, in `localStorage`. Nothing is sent anywhere.

- Each device and each browser has its own progress.
- Clearing the browser's site data clears it. Adding the page to the home screen makes that less likely on phones.
- The locks follow the device's clock. Someone who changes the date on their phone can open doors early, and the full list shows every name anyway. The locks are there for the fun of waiting, not for security.

## Change it

```
src/template.html        the app: markup, styles, and code, with a placeholder for the data
src/data.js              the fifty names and their studies
src/music.js             the hymn, song, or recording that goes with each name
scripts/build-site.js    src/ -> site/index.html
scripts/build-cards.js   src/data.js -> cards/cards.html and site/names-of-christ-cards.pdf
scripts/serve.js         local preview server
tests/advent.test.js     browser tests
cards/cards.html         the printable card sheets (generated)
```

`site/index.html`, `cards/cards.html`, and the PDF are generated. Edit the files in `src/`, then rebuild:

```
npm install
npx playwright install chromium
npm run build          # rebuild site/index.html
npm run build:cards    # rebuild the card sheets and the PDF
npm test               # run the browser tests against site/
```

Only the card PDF and the tests need Playwright. `npm run build` needs nothing but Node 18 or later. The card build loads Cormorant Garamond from Google Fonts, so it needs a connection.

The tests pin the browser's clock to different dates (November, several days in December, after Christmas, the next year) to check that doors lock and unlock on the right days, that progress survives a reload, and that sharing, starting over, and the card download work.

### The data

Each entry in `src/data.js` is one name:

| Field | Meaning |
| --- | --- |
| `n` | the name |
| `r` | scripture reference as shown, for example `John 6:35` |
| `s`, `v` | scripture path and verse or verses, used to build the link (`nt/john/6`, `35`) |
| `w` | "The word" |
| `c` | "What it shows us about Christ" |
| `q` | three questions |
| `l` | the sentence that leads into the quote |
| `t` | the quoted line |
| `x` | summary of the surrounding teaching |
| `a`, `k`, `d` | speaker, title, and date of the talk |
| `u`, `p` | the talk's address, and the id of the paragraph the quote comes from |
| `g` | the passage around the quote that the link highlights: `p3-p7` for a run of paragraphs, or a comma list of ids where a talk's paragraphs are not numbered in reading order |

The order of the entries is the order of the printed cards. A calendar is stored as a short key, and the names behind its doors are worked out from that key and the list of names. Adding, removing, or renaming a name therefore reshuffles calendars that are already under way, so make those changes between Advents and not during one. Editing the text of a study is safe at any time.

### The music

`src/music.js` lists the music by name. A name can have a song to sing, a recording to listen to, both, or nothing. Seven names have none on purpose, because nothing fit them well.

| Field | Meaning |
| --- | --- |
| `t` | title |
| `b`, `n` | book and number: `H` Hymns (1985), `N` Hymns for Home and Church, `CS` Children's Songbook (a page number) |
| `u` | the song's page on ChurchofJesusChrist.org |
| `y` | YouTube video id of a recording on the choir's own channel |
| `by` | for a recording with no page to sing from, where the piece comes from |
| `w` | one line on why it goes with this name |

The build stops with a message if a name in `src/music.js` is not one of the fifty.

### One more build

`node scripts/build-site.js --artifact out.html` writes a single-file copy that runs as a Claude artifact and saves progress to the viewer's Claude account. It is how the project started. The self-hosted build in `site/` does not use it.

## Sources

- The fifty names and their references come from ["50 Names for Jesus"](https://www.churchofjesuschrist.org/comeuntochrist/believe/jesus/50-names-for-jesus) on ComeUntoChrist.org.
- Each "modern witness" quotes one short line from a talk or article by a leader of The Church of Jesus Christ of Latter-day Saints, summarizes the teaching around it in other words, and links to the full text on ChurchofJesusChrist.org. The summaries are not the speakers' words. Read the talks themselves for those.
- Songs link to the Church's own pages for Hymns, Hymns for Home and Church, and the Children's Songbook. Recordings link to videos on The Tabernacle Choir at Temple Square's own YouTube channel. No lyrics or audio are stored here.
- Word histories follow standard Hebrew, Greek, Latin, and English dictionaries. Where scholars disagree, the entry says so.

This is a family study aid. It is not an official publication of The Church of Jesus Christ of Latter-day Saints, and nothing here speaks for the Church.

## Ideas for later

- Android and iOS apps that wrap this same page, with a nightly reminder and printing from the app
- A choice of card sizes for different Advent calendars
- A print layout for A4 paper

## License

The code is under the GNU General Public License, version 3. See [LICENSE](LICENSE). The quoted lines from talks, and the scriptures, songs, and recordings this project links to, belong to their publishers and are linked to their sources.
