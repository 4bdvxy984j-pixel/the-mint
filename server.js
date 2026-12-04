'use strict';
/* THE MINT by Hallsenterprise — the audiobook foundry.
   Members subscribe, earn monthly credits, and commission audiobooks from
   written instructions. Every finished book is MINTED one-of-one on this
   house's own hash-chained ledger: its MP3 fingerprint, its creator, its
   owner — provably one of a kind, verifiable by anyone, no gas, no outside
   chain. A member may list a book on the Community Shelf; on a sale the
   creator earns 50% of what actually lands after fees, on a visible ledger.
   House law (Phase 1): production is worked by the house from the Command
   Deck — queue statuses are always true; payments are never reported that
   did not land; emails are never reported sent that were not sent. */
const http = require('http');
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { execFile } = require('child_process');

const BUILD = '2026.12.04.31';
const RELEASE = 'THE MINT \u2014 VELVET REQUIEM PREMIERE (build .31, 2026-12-04): a new musical takes its shelf. Hold Still (MEqka) \u2014 Velvet Requiem: Season 1, Episode 1 (18+), Steven\u2019s erotic horror musical, published on Payhip at $5 and verified live \u2014 is minted here as a 1-of-1 Original from its real master (SHA-256 cfcbb128\u2026, 45:03) with its numbered edition of 100 and its real cover, opening an eighth shelf section for the new show. The catalog stands at 87; the registry at 106 Originals and 107 editions. Nothing else moved: no standing price changed, the $9.99 membership and the 50% split stand, the upload door and the Maker are untouched. Earlier: THE MINT \u2014 CATALOG COMPLETENESS, CORRECTED (build .30, 2026-12-03): one field from build .29 set right. Where the Toro Warms (qgfWM) joined the shelf carrying the inVolume mark \u2014 the build .19 repair switch that presents a single as living only in its volume \u2014 but its own Payhip page is verified live today at $5, so the mark came off the same night: its page now sells the single itself, at its own price, through its own route, exactly like every other live single on the shelf. Its place inside Kanawa Volume One stands untouched in the volume\u2019s own contents and gallery. Nothing else moved. Earlier: THE MINT \u2014 CATALOG COMPLETENESS (build .29, Steven\u2019s order 2026-12-03): every audiobook Steven E. Hall has made stands under his name. Two verified-live singles take their shelf places tonight: Where the Toro Warms (qgfWM, Kanawa Book 1 \u2014 minted in build .17, standing only as a cover inside Kanawa Volume One until now), shelved as a single with its blurb from its production record; and Stay the Night (iQGSy), the Crimson Cabaret\u2019s premiere episode, live on Payhip since 2026-12-01 and never shelved here, minted tonight as a 1-of-1 Original from its real master (SHA-256 74228720\u2026, 45:17) with its numbered edition of 100 and its real cover, opening a seventh shelf section for the new show. The catalog stands at 86; the registry at 105 Originals and 106 editions. Ten further candidates stand unresolved in the completeness record \u2014 the text fetcher serves only pre-deletion crawls for their Payhip pages, so no live verdict could be taken from here; each carries its drafted entry and the exact live-page check that settles it. Nothing else moved: no standing price changed, the $9.99 membership and the 50% split stand, the upload door and the Maker are untouched. Earlier: THE MINT \u2014 CREATOR PAYPAL PAYOUTS (build .28, Steven\u2019s order 2026-12-03): every creator record now carries the creator\u2019s own PayPal address, set on their profile under the plain words \u201cYour PayPal \u2014 where your 50% gets paid\u201d; every confirmed sale strikes its payout record naming that address, the Command Deck shows it beside the member and the held sale, and a sale confirmed for a creator with no address on file says so plainly instead of pretending. Earlier: THE MINT \u2014 BRING YOUR OWN WORK (build .27, Steven\u2019s order 2026-12-03): a second creator door beside the Maker. A signed-in creator uploads a work they finished elsewhere \u2014 an audiobook MP3, an EPUB ebook, or a PDF ebook, up to 700 MB, streamed to the house in chunks with a progress bar \u2014 and it skips the production queue entirely: no commission, no credits, no wait. The house fingerprints the delivered file with SHA-256 (an MP3 first receives the same house title-card stamp every made book carries; an ebook is minted byte for byte as delivered), mints it 1 of 1 with its numbered edition of 100, and stands it in the creator\u2019s library. At the creator\u2019s own price it enters the Community Shelf listing flow exactly like a made book \u2014 house approval, then the Payhip pack \u2014 on the standing terms: the creator keeps the house split of every landed sale. A failed or abandoned upload leaves nothing behind: no book, no listing, no file. Earlier: QR codes, the affiliate program, and out of test mode (2026-12-02, build .25). THE JOIN CONFIRMATION (build .26, Steven\u2019s addition to Leg A, 2026-12-02): every join now ENDS at a member-facing confirmation page (/joined) telling the new member four things in one place: (1) they are now a member of The Mint; (2) their standing, worded honestly about payment — while the house PayPal slot stands empty, paid checkout is not open, nothing has been charged, and the confirmation says so instead of claiming a paid membership; (3) where their profiles live — their Mint profile (My Library) and their master profile, My Gatekeeper — My Account, both linked; (4) their personal referral link and QR code with the one-line affiliate truth (one level only, house-funded, no income promised). A referral join lands on the same confirmation with the referrer named on it, and a welcome banner stands on every page until the member has seen their confirmation, so a hub-born join riding the Gatekeeper landing is greeted by it on arrival. Earlier (build .25): every book and every member shelf carries a downloadable QR code bearing the owner\u2019s referral tag; the affiliate program pays one level only, from the house share only \u2014 10% of the house share of a sale your referral drives, and membership credit of 10% of the price when a member you brought goes paid \u2014 both rates deck-settable in one config slot each; membership stands at $9.99 a month with test mode OFF, and because the house PayPal address slot stands empty, paid checkout degrades honestly (it says plainly that paid checkout is not open yet and charges no one); a signed-in hub member\u2019s Gatekeeper standing is recognised and shown on their Mint profile \u2014 recognition is not enrollment: the member still chooses to join this house. Earlier: the membership pass (2026-12-01): the one Gatekeeper membership now reaches this house \u2014 sign-in and join relay server-to-server to the hub, the device cookie lands members here already signed in, the monthly allotment reads its multiplier live from the hub terms, the standing door answers the hub, and a recorded volume sale mints the buyer a copy of the volume plus a copy of every book inside it. Inert until GK_MEMBERSHIP_SECRET stands in this service\u2019s environment; the house\u2019s own doors work exactly as before until then. The Mint\u2019s payments stay its own, untouched by this pass. Finishing touch (2026-12-03): the Command Deck gains a member-removal door \u2014 owner-only, struck on the chain \u2014 first used to strike the vault drill\u2019s test member from the roll.';
const PORT = process.env.PORT || 3216;
const ROOT = __dirname;
const RUNTIME = process.env.MINT_RUNTIME_DIR || path.join(ROOT, 'data', 'runtime');
const STATE_FILE = path.join(RUNTIME, 'state.json');
const FILES_DIR = path.join(RUNTIME, 'files');
/* The member vault (build .16): backs the member side of the house
   (state file + member book files) up to a private GitHub repo and
   restores it whole at a genesis boot, so members survive redeploys
   on this diskless service. Env-gated on MINT_STATE_TOKEN; with the
   token unset the vault is off and the house behaves as it always
   has. See vault.js for the full discipline and the hard rule:
   member data NEVER enters the public repo or this tree. */
const vault = require('./vault');
const QR = require('./qr');
vault.init({ stateFile: STATE_FILE, runtimeDir: RUNTIME, filesDir: FILES_DIR, getState: () => state });
const PACKS_DIR = path.join(RUNTIME, 'packs');
/* ---------------- BRING YOUR OWN WORK (build .27, Steven's order
   2026-12-03) ----------------
   The second creator door: a signed-in creator uploads a work they
   finished elsewhere (audiobook MP3 / EPUB / PDF) and it is minted
   exactly like a made book — without the production queue. Uploads
   stream in chunks to a scratch dir; NOTHING enters the house state
   until the whole file stands delivered, verified, and hashed. A
   failed or abandoned upload leaves no book, no listing, no file. */
const UPLOADS_DIR = path.join(RUNTIME, 'uploads');
const UPLOAD_CAP_BYTES = 700 * 1024 * 1024;      // stated plainly on the upload page
const UPLOAD_CHUNK_MAX = 16 * 1024 * 1024;       // one chunk per request
const UPLOAD_FORMATS = { mp3: '.mp3', epub: '.epub', pdf: '.pdf' };
const uploadsInFlight = new Map();               // uploadId -> session (memory only; a restart abandons cleanly)
const DAY = 86400000;
const PUBLIC_BASE = (process.env.MINT_PUBLIC_URL || '').replace(/\/$/, '');
const OWNER_EMAIL = process.env.MINT_OWNER_EMAIL || 'stevenh18818@gmail.com';
const OWNER_NAME = process.env.MINT_OWNER_NAME || 'Steven E. Hall';

/* ---------------- flagship: Steven E. Hall, founding author ----------------
   Seeded at boot from these constants (never from member state), so the
   flagship profile + his full Payhip catalog survive a genesis reseed.
   The photo is Steven's own profile reference (verified JPEG bytes,
   150x150) embedded here because the house ships as a single text file.
   Catalog rule: ONLY books whose Payhip product URL is on record in the
   house's own logs are listed — 90 of the 207 products counted on the
   store on 2026-11-28; the rest have no verified title-to-link pairing
   on record and are never guessed. Phase 3 (2026-11-29) added 8 more,
   each verified on its own live Payhip page that day: the five Lady's
   Feet Collection volumes and three November erotic singles the logs
   had marked stale. Two October singles checked the same day were NOT
   added: lwKs6 answers 404, and mJd7l resolves only to a pre-deletion
   crawl. The first weekly update (2026-11-30, build
   2026.11.30.11) added six more, each verified live on Payhip the
   day it joined: What the Silence Filed — Part 1 (xqNYe),
   Starlight Diner Episodes 7–8 (Nx1mk, XhT9D), Velvet After
   Midnight Episodes 7–8 (lKpLz, A5NSt), and The Sunday Train
   (YWMjV); later the same night, What the Silence Filed —
   Part 2 (HY5Nu, Horror #48) joined it, verified live on Payhip
   the hour it published. The same run re-checked the fourteen
   UNVERIFIABLE
   routes from the Phase 5 audit: the fetcher still serves only
   its Oct 29–31 crawls for every one, so no fresh verdict
   could be taken and their marks stand unchanged. Real cover
   thumbnails, blurbs, and running times for the catalog live in
   catalog-data.js (generated from the production folders' own
   cover.jpg / description.txt files, the topics logs, and the
   books' live Payhip pages). */
const FLAGSHIP_SLUG = 'steven-e-hall';
const FLAGSHIP_NAME = 'Steven E. Hall';
const FLAGSHIP_BIO = 'Steven E. Hall is the founding author of THE MINT and the writer behind the Daily Dread horror audiobooks, the Velvet After Midnight and Starlight Diner musical serials, and the wider Hallsenterprise catalog. He writes and publishes from Lawton, PA. Every book on this shelf is his, sold through his own Payhip store — checkout happens on Payhip, and Payhip settles to his PayPal.';
const FLAGSHIP_PHOTO_B64 = '/9j/4AAQSkZJRgABAQAAAQABAAD/7QCEUGhvdG9zaG9wIDMuMAA4QklNBAQAAAAAAGgcAigAYkZCTUQwYTAwMGE4MjAxMDAwMDhiMDIwMDAwNDcwMzAwMDA2MDAzMDAwMDgyMDMwMDAwMDEwNDAwMDAwOTA1MDAwMDZjMDUwMDAwOGIwNTAwMDBiMzA1MDAwMDM4MDcwMDAwAP/bAIQABQYGCwgLCwsLCw0LCwsNDg4NDQ4ODw0ODg4NDxAQEBEREBAQEA8TEhMPEBETFBQTERMWFhYTFhUVFhkWGRYWEgEFBQUKBwoICQkICwgKCAsKCgkJCgoMCQoJCgkMDQsKCwsKCw0MCwsICwsMDAwNDQwMDQoLCg0MDQ0MExQTExOc/8IAEQgAlgCWAwEiAAIRAQMRAf/EAE0AAQACAwEBAAAAAAAAAAAAAAACBwEDBgUEEAABAQUFBgUEAQUAAAAAAAABEQACITAxAyBBUXEEEGGBkaESQLHR8DJgwfETBRQVM+H/2gAMAwEAAgADAAAAAbdGcAAAAAAAAKit2oi3QAAAGNJvYyAAAKit2oi3QAAR5L5+flHZrJY39Tx7GbXct1MMgyAqK3aiLdAA+P7PDY4QbIgAbLQquyI5+8RkAqK3aiLdAA8v1MFUvv8Ag2QAAzZ/Fd5GQRyAqK3aiLdAAB8XBWVHOKqd78sscZ6nW+tho3kZAAKit2oi3QAGOZOl8rhtEo9hr5Nl2fp1yLXVv18c+yMZAVFbtRFuga9nBZxDyCcQAAAOp66qOwjLpxHKordqIt0Hg8N6XmziGcAAAAJwFmfXyHXwkqK3aixm3dNUDc0tkNzSNzSNzSNzSNzSNzSPWseokZW7URHP/9oACAEBAAEFAvsLxu+QJRrbbWeeL2520LrWO2rO2y38Ru7FbzLZ/wADl517wkFZe2/67+z/AEStqd8Vnfs3fC7Lt7L+N67sll43pltYi0FrYvWdyx2d60ZxwOCaQrPbG4W/sHWc2Rx2eSjPbXZhj/UA3+QYbe6zm0uPTbbbkZ+0L96zt3nGsdrdtJLzwdG0bSbSVs21yNqt/wCQy9j2hb22WvhdmAo1lafyO3Npf8b83YH473yjs7Zyj+7/2gAIAQMAAT8B8us0ShIRkkKysrLLHlRu/9oACAECAAE/AfLgbklvSnr4LKyyPCyMjJdAvEXBfMp7d//aAAgBAQAGPwL7CqOvkUc6tErugUZH+s7wig7m94DymPG+Dky5y+YkO6S3uvSQBkJidLy4OzUPItHrcyGbIJ+WjfUWouvkKro30lvp7tEFvq6wmo5Hi0St6B5MlDJU0bJ2V4X+RkIPpHeZ4DyvJi96Tgbp6dJxd53CchPd13//2gAIAQEAAT8h+wSQKlNYN+qNWeACSUAqSxTgDPU6DBiCkLiV3G1PoPwNCIA5ac8p0Wo8fhQXlIuv8e0zOECGpgL5AFSXoyUBQAess5CJdPL0gnw0kcAwdpZCsQ2CpZi9HGceJwH5m4jOYCxFBhhgNw71S/GbDA0AnABCFBwMWp4Ot+CrfJDRKJxL2pPACkgDMwb8aF70bAm1IDfH9GOo+h9moYA5RO8wlImADAgFZqchixJTaval7LzNENGGmaHQySAiBUsRQcAZ8TKSQkMXDgfeRFDI4s/aZWMRXmMva9DvsYutJpCBBQiILCzGvAit1U4CDT/qcjmwjUV7XOPQe09f6OsN/wD/2gAMAwEAAgADAAAAEPPPPPPPPPKPPPPNPPPPKPPPD77l/PKPPL//AP8A/wDPKPPLtf8A8zzyjzzw32Pzzyjzzb/y1PzyjzX3/wD/AP8Ajyjxb/8A/wD/AO9WiLPPPPPPNCD/2gAIAQMAAT8Q8udxWBvHyoQu4L4m4BdEpeK4b4mP/9oACAECAAE/EPL5u4qYhLwqJQXCvoMljlvgKwYndKbqkqBL4JuEp//aAAgBAQABPxD7BGqAMyAdSwMUj5f9WBAKCozER1njTDKQgAGJLHzo51CAcTHRlYpib1MgyDLYXETmKujDMMqAgGeH1CGk4hclGBX0BxjeLXCApshXlEeYTEwqR8BUrfMGgA8ysGjAaAsswLir1Mgyv9EJZQBEiDmU+q+ATAVNNW4tNqAXvLABBCgggjMGrFPXqmnMUN44RRBkfELgJtDQRB+0DiMW0SRHTOfAxuBBAKsFDlxdsy3c4MnEk4k4mcUDVgAB5GDFlLHQ7Bgrgae1i4VFj7V2MAkBACgoBOKAlUgDqYNBVmMDdxO5hPkJkrJbdiU/nYgAw+BB3mDEkACkkoABiSykB8LU1FAyk5xQGlDkLxML878jTkjIEXxPjZGOskAYVSYD5QYsSLBPF9bwFBrKKSrRUcTllgxkHqz/ACD4eiOMwghcKJgY+I7IYXkg6LgpUPwc5q7ZgDAijDPAgg6IOtOBuxVU/ZO6jOXAw7SdSOlxOqhtQSd55QmUtI3rv//Z';
const FLAGSHIP_CATALOG_SEED = [{"code": "9uToG","inVolume": "siPFc","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "Barefoot on the Boards","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/9uToG","coverFolder": "erotic-2026-10-24"},{"code": "idLKq","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Barefoot on the Dashboard","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/idLKq","coverFolder": "erotic-2026-10-28"},{"code": "fikop","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Cold Feet","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/fikop","coverFolder": "erotic-batch-3"},{"code": "k2Rsf","inVolume": "vsxi5","title": "Cut Down and Carried In","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/k2Rsf","coverFolder": "erotic-2026-11-10"},{"code": "3J6gE","inVolume": "siPFc","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "Every Fourth Pass","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/3J6gE","coverFolder": "erotic-2026-10-23"},{"code": "jhwPO","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Her Feet on the Fader","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/jhwPO","coverFolder": "erotic-2026-10-26"},{"code": "GIvnA","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Laid Up for Winter","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/GIvnA","coverFolder": "erotic-2026-11-05"},{"code": "pZQ8C","inVolume": "n6ck5","title": "Line Six","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/pZQ8C","coverFolder": "erotic-2026-11-16"},{"code": "SO1Ju","inVolume": "YEVZ2","title": "Low Water, Full Hands","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/SO1Ju","coverFolder": "erotic-2026-11-03"},{"code": "4jak3","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Nine Covers","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/4jak3","coverFolder": "erotic-2026-11-04"},{"code": "OrIx1","inVolume": "oK8QY","title": "Nine Names in Chalk","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/OrIx1","coverFolder": "erotic-2026-11-27"},{"code": "dh6Fs","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Notes Above the Snowline","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/dh6Fs","coverFolder": "erotic-2026-10-18"},{"code": "Ujhp4","inVolume": "WQb4I","title": "Nothing Written","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Ujhp4","coverFolder": "erotic-2026-11-15"},{"code": "e2tHQ","inVolume": "WQb4I","title": "Room for One More","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/e2tHQ","coverFolder": "erotic-2026-11-14"},{"code": "DLh3f","inVolume": "WQb4I","title": "Salt Under Her Nails","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/DLh3f","coverFolder": "erotic-2026-11-11"},{"code": "AX5s8","inVolume": "8RJYj","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "Salt on Her Ankles","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/AX5s8","coverFolder": "erotic-batch-1"},{"code": "aHgjC","inVolume": "n6ck5","title": "Say It Twice","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/aHgjC","coverFolder": "erotic-2026-11-23"},{"code": "FGguY","inVolume": "n6ck5","title": "Slack Water","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/FGguY","coverFolder": "erotic-2026-11-19"},{"code": "FzDW6","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Crush Season","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/FzDW6","coverFolder": "erotic-2026-10-22"},{"code": "P7rCZ","inVolume": "WQb4I","title": "The Empty Hold","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/P7rCZ","coverFolder": "erotic-2026-11-13"},{"code": "aDznT","inVolume": "8RJYj","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Gilded Step","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/aDznT","coverFolder": "erotic-2026-10-13"},{"code": "Tq7iW","inVolume": "siPFc","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Glasshouse Hour","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Tq7iW","coverFolder": "erotic-2026-10-20"},{"code": "Y3aB7","inVolume": "BTLj4","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Last Row to Nashville","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Y3aB7","coverFolder": "erotic-2026-10-27"},{"code": "hwgqJ","inVolume": "8RJYj","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Last Tanda","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/hwgqJ","coverFolder": "erotic-batch-2"},{"code": "85Uho","inVolume": "siPFc","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Opposite Berth","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/85Uho","coverFolder": "erotic-2026-10-21"},{"code": "k0gAQ","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Seventh Rain","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/k0gAQ","coverFolder": "erotic-2026-10-17"},{"code": "lMOve","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Silver Anklet","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/lMOve","coverFolder": "erotic-2026-10-15"},{"code": "MNS6I","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Sustain Pedal","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/MNS6I","coverFolder": "erotic-2026-10-16"},{"code": "uSahw","inVolume": "n6ck5","title": "The Third Cure","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/uSahw","coverFolder": "erotic-2026-11-17"},{"code": "L1MRY","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Twenty Feet Up","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/L1MRY","coverFolder": "erotic-2026-10-13b"},{"code": "ky8fo","inVolume": "WQb4I","title": "What Leaves the Harbour","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/ky8fo","coverFolder": "erotic-2026-11-12"},{"code": "YjpyL","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "What She Carries Back","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/YjpyL","coverFolder": "erotic-2026-11-21"},{"code": "gajGR","inVolume": "oK8QY","title": "What the Ink Holds","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/gajGR","coverFolder": "erotic-2026-11-25"},{"code": "vn7Ey","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "When the Shop Strikes Thirteen","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/vn7Ey","coverFolder": "erotic-2026-10-31"},{"code": "aPBpb","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Where the Stone Stays Warm","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/aPBpb","coverFolder": "erotic-2026-10-19"},{"code": "DntoX","audit": {"verdict": "MISMATCH","date": "2026-11-29","note": "live page at this route is a different book: Do Not Stir"},"title": "Where the Toro Warms","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/DntoX","coverFolder": "erotic-2026-11-01"},{"code": "Zemwx","inVolume": "BTLj4","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "You Take Your Shoes Off at Midnight","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Zemwx","coverFolder": "erotic-2026-10-25"},{"code": "0fFv8","inVolume": "7qZrX","title": "After The Tone","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/0fFv8","coverFolder": null},{"code": "5vaxV","inVolume": "ux4IC","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "All Souls Accounted For","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/5vaxV","coverFolder": null},{"code": "vQOxk","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "Made Possible By","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/vQOxk","coverFolder": null},{"code": "o8OK1","title": "Second Helpings \u2014 Thanksgiving Edition \u2014 Complete Bundle (Parts 1 & 2)","genre": "Horror audiobook","priceCents": 999,"payhipUrl": "https://payhip.com/b/o8OK1","coverFolder": null},{"code": "edZs0","title": "Second Helpings \u2014 Thanksgiving Edition, Part 1","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/edZs0","coverFolder": null},{"code": "k612G","title": "Second Helpings \u2014 Thanksgiving Edition, Part 2","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/k612G","coverFolder": null},{"code": "tNCcr","inVolume": "9cMvX","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Bell She Did Not Ring","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/tNCcr","coverFolder": "horror-2026-10-16"},{"code": "Bj01l","inVolume": "1EX5o","title": "The Call She Connected Last","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Bj01l","coverFolder": "horror-2026-11-24"},{"code": "FqLd6","inVolume": "9cMvX","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Coast That Would Not Close","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/FqLd6","coverFolder": "horror-2026-10-15"},{"code": "6MOl2","inVolume": "1EX5o","title": "The Cue She Would Not Perform","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/6MOl2","coverFolder": null},{"code": "r3m4G","inVolume": "9cMvX","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Dead Band","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/r3m4G","coverFolder": "horror-2026-10-12"},{"code": "vb5Zn","inVolume": "izbel","title": "The Echo She Answered Wrong","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/vb5Zn","coverFolder": null},{"code": "QvEzy","inVolume": "1EX5o","title": "The Gloss She Left In Pencil","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/QvEzy","coverFolder": null},{"code": "CxMH8","inVolume": "izbel","title": "The Goodnight She Let Stand","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/CxMH8","coverFolder": null},{"code": "2atKG","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Hollow Hour","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/2atKG","coverFolder": "horror-2026-10-13"},{"code": "29lpR","title": "The Last Face She Carved \u2014 Halloween Edition \u2014 Complete Bundle (Parts 1 & 2)","genre": "Horror audiobook","priceCents": 999,"payhipUrl": "https://payhip.com/b/29lpR","coverFolder": null},{"code": "XY9ZT","title": "The Last Face She Carved \u2014 Halloween Edition, Part 1","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/XY9ZT","coverFolder": null},{"code": "NKcHz","title": "The Last Face She Carved \u2014 Halloween Edition, Part 2","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/NKcHz","coverFolder": null},{"code": "gz0AC","inVolume": "ICEJi","title": "The Last Station on the Chain","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/gz0AC","coverFolder": null},{"code": "rER3d","title": "The Last Thirty Seconds","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/rER3d","coverFolder": null},{"code": "Gmrcn","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Lens She Sent Back","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Gmrcn","coverFolder": null},{"code": "EOfQK","inVolume": "izbel","title": "The Method She Taught Wrong","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/EOfQK","coverFolder": null},{"code": "0zijN","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Names We Burned","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/0zijN","coverFolder": "horror-2026-10-17"},{"code": "nNoVk","inVolume": "7qZrX","title": "The Note Nobody Sang","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/nNoVk","coverFolder": null},{"code": "W96Xq","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Quiet Between Stations","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/W96Xq","coverFolder": "horror1"},{"code": "vxMK3","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "The Record She Kept Word For Word","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/vxMK3","coverFolder": "horror-2026-11-22"},{"code": "WeQEF","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Record Will Show","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/WeQEF","coverFolder": null},{"code": "MXDT9","inVolume": "izbel","title": "The Retraction She Would Not Sign","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/MXDT9","coverFolder": null},{"code": "PBER9","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Second Time She Said She Was Sorry","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/PBER9","coverFolder": null},{"code": "gMS6p","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Singing Dark","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/gMS6p","coverFolder": "horror-2026-10-10"},{"code": "TXwxW","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "The Sounding","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/TXwxW","coverFolder": "horror-2026-10-14"},{"code": "HzohD","inVolume": "izbel","title": "The Step She Would Not Match","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/HzohD","coverFolder": null},{"code": "Zp1og","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "The Take She Matched Perfectly","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Zp1og","coverFolder": "horror-2026-11-20"},{"code": "9CuUK","inVolume": "ICEJi","title": "The Test at Noon","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/9CuUK","coverFolder": null},{"code": "eZ8Sg","inVolume": "ICEJi","title": "The Transcription She Let Stand","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/eZ8Sg","coverFolder": null},{"code": "glJKG","inVolume": "143aN","title": "The Voice She Sent To The Wrong Room","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/glJKG","coverFolder": "horror-2026-11-26"},{"code": "JCTqN","inVolume": "ux4IC","audit": {"verdict": "UNVERIFIABLE","date": "2026-11-29","note": "fetcher returns only its Oct 29-31 cached crawl; a fresh crawl could not be obtained"},"title": "The Weather She Kept","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/JCTqN","coverFolder": null},{"code": "cglVI","inVolume": "143aN","title": "The Word She Cut Every Night","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/cglVI","coverFolder": "horror-2026-11-28"},{"code": "fz4iq","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "What Love Lets In","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/fz4iq","coverFolder": "horror-2026-10-11"},{"code": "6OFKI","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "What She Left Untranslated","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/6OFKI","coverFolder": null},{"code": "Hkp8I","audit": {"verdict": "DEAD","date": "2026-11-29"},"title": "What The Walls Heard","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/Hkp8I","coverFolder": "horror-2026-10-08"},{"code": "jJD91","title": "Starlight Diner: Season 1, Episode 1 \u2014 \u201cStarlight Diner\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/jJD91","coverFolder": null},{"code": "mePLN","title": "Starlight Diner: Season 1, Episode 2 \u2014 \u201cBorrowed Car\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/mePLN","coverFolder": null},{"code": "G2pDH","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Starlight Diner: Season 1, Episode 3 \u2014 \u201cScreen Door\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/G2pDH","coverFolder": null},{"code": "kCmsz","title": "Starlight Diner: Season 1, Episode 4 \u2014 \u201cSinging to an Empty Room\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/kCmsz","coverFolder": null},{"code": "NtSXY","title": "Starlight Diner: Season 1, Episode 5 \u2014 \u201cDance Contest\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/NtSXY","coverFolder": null},{"code": "mNwqJ","title": "Starlight Diner: Season 1, Episode 6 \u2014 \u201cLast Night of Summer\u201d","genre": "Starlight Diner \u2014 The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/mNwqJ","coverFolder": null},{"code": "35det","title": "Velvet After Midnight: Season 1, Episode 1 \u2014 \u201cVelvet After Midnight\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/35det","coverFolder": null},{"code": "DLsZz","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Velvet After Midnight: Season 1, Episode 2 \u2014 \u201cRequest Line\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/DLsZz","coverFolder": null},{"code": "5m98r","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Velvet After Midnight: Season 1, Episode 3 \u2014 \u201cTaste of Honey\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/5m98r","coverFolder": null},{"code": "f7Omy","title": "Velvet After Midnight: Season 1, Episode 4 \u2014 \u201cRed Dress, Slow Song\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/f7Omy","coverFolder": null},{"code": "uDfTA","title": "Velvet After Midnight: Season 1, Episode 5 \u2014 \u201cCome Closer (If I Say)\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/uDfTA","coverFolder": null},{"code": "9PClD","title": "Velvet After Midnight: Season 1, Episode 6 \u2014 \u201cTwo Glasses, One Candle\u201d","genre": "Velvet After Midnight \u2014 The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/9PClD","coverFolder": null},{"code": "8RJYj","title": "The Lady's Feet Collection \u2014 October 2026 \u00b7 Volume One (Books 1\u20135)","genre": "The Lady's Feet Collection","priceCents": 999,"payhipUrl": "https://payhip.com/b/8RJYj","coverFolder": null},{"code": "AcltX","title": "The Lady's Feet Collection \u2014 October 2026 \u00b7 Volume Two (Books 6\u201310)","genre": "The Lady's Feet Collection","priceCents": 999,"payhipUrl": "https://payhip.com/b/AcltX","coverFolder": null},{"code": "siPFc","title": "The Lady's Feet Collection \u2014 October 2026 \u00b7 Volume Three (Books 11\u201315)","genre": "The Lady's Feet Collection","priceCents": 999,"payhipUrl": "https://payhip.com/b/siPFc","coverFolder": null},{"code": "BTLj4","title": "The Lady's Feet Collection \u2014 October 2026 \u00b7 Volume Four (Books 16\u201320)","genre": "The Lady's Feet Collection","priceCents": 999,"payhipUrl": "https://payhip.com/b/BTLj4","coverFolder": null},{"code": "7egJj","title": "The Lady's Feet Collection \u2014 October 2026 \u00b7 Volume Five (Books 21\u201322)","genre": "The Lady's Feet Collection","priceCents": 999,"payhipUrl": "https://payhip.com/b/7egJj","coverFolder": null},{"code": "c6hSZ","inVolume": "vsxi5","title": "First Snow, Second Name","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/c6hSZ","coverFolder": "erotic-2026-11-06"},{"code": "gEnNT","inVolume": "vsxi5","title": "The Notebook Face Down","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/gEnNT","coverFolder": "erotic-2026-11-08"},{"code": "xfqUv","inVolume": "vsxi5","title": "The Curing Calendar","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/xfqUv","coverFolder": "erotic-2026-11-09"},{"code": "xqNYe","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "What the Silence Filed — Part 1","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/xqNYe","coverFolder": "horror-2026-11-30"},{"code": "Nx1mk","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Starlight Diner: Season 1, Episode 7 — “Don't Go Yet”","genre": "Starlight Diner — The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/Nx1mk","coverFolder": null},{"code": "XhT9D","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Starlight Diner: Season 1, Episode 8 — “Leave a Light”","genre": "Starlight Diner — The Musical","priceCents": 500,"payhipUrl": "https://payhip.com/b/XhT9D","coverFolder": null},{"code": "lKpLz","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Velvet After Midnight: Season 1, Episode 7 — “Almost”","genre": "Velvet After Midnight — The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/lKpLz","coverFolder": null},{"code": "A5NSt","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "Velvet After Midnight: Season 1, Episode 8 — “Yours, After Midnight”","genre": "Velvet After Midnight — The Musical (18+)","priceCents": 500,"payhipUrl": "https://payhip.com/b/A5NSt","coverFolder": null},{"code": "YWMjV","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "The Sunday Train","genre": "Erotic audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/YWMjV","coverFolder": "erotic-2026-11-29"},{"code": "HY5Nu","audit": {"verdict": "REMOVED","date": "2026-12-01","note": "withdrawn from sale under the monthly singles law, 2026-12-01 \u2014 the single came down from Payhip at November's end and its record stands here in The Mint, which carries the catalog now — Ember’s audiobook side is closed; a deliberate withdrawal, not a dead route. The seed keeps the record; the book returns to the shelf only if its Payhip page is restored."},"title": "What the Silence Filed — Part 2","genre": "Horror audiobook","priceCents": 500,"payhipUrl": "https://payhip.com/b/HY5Nu","coverFolder": "horror-2026-12-01"},{"code":"7qZrX","title":"Daily Horror — November 2026 · Sound Horror · Volume One (Books 25–29)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/7qZrX","coverFolder":"horror-volumes-2026-11/volume-1"},{"code":"ICEJi","title":"Daily Horror — November 2026 · Sound Horror · Volume Two (Books 30–34)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/ICEJi","coverFolder":"horror-volumes-2026-11/volume-2"},{"code":"izbel","title":"Daily Horror — November 2026 · Sound Horror · Volume Three (Books 35–39)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/izbel","coverFolder":"horror-volumes-2026-11/volume-3"},{"code":"1EX5o","title":"Daily Horror — November 2026 · Sound Horror · Volume Four (Books 40–44)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/1EX5o","coverFolder":"horror-volumes-2026-11/volume-4"},{"code":"143aN","title":"Daily Horror — November 2026 · Sound Horror · Volume Five (Books 45–46)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/143aN","coverFolder":"horror-volumes-2026-11/volume-5"},{"code":"YEVZ2","title":"Kanawa — November 2026 · Food · Volume One (Books 1–5)","genre":"Erotic audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/YEVZ2","coverFolder":"erotic-volumes-2026-11/volume-1"},{"code":"vsxi5","title":"Kanawa — November 2026 · Food · Volume Two (Books 6–10)","genre":"Erotic audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/vsxi5","coverFolder":"erotic-volumes-2026-11/volume-2"},{"code":"WQb4I","title":"Kanawa — November 2026 · Food · Volume Three (Books 11–15)","genre":"Erotic audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/WQb4I","coverFolder":"erotic-volumes-2026-11/volume-3"},{"code":"n6ck5","title":"Kanawa — November 2026 · Food · Volume Four (Books 16–20)","genre":"Erotic audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/n6ck5","coverFolder":"erotic-volumes-2026-11/volume-4"},{"code":"oK8QY","title":"Kanawa — November 2026 · Food · Volume Five (Books 21–23)","genre":"Erotic audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/oK8QY","coverFolder":"erotic-volumes-2026-11/volume-5"},{"code":"AsX5n","title":"What the Silence Filed — The Complete Chain (Parts 1 & 2)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/AsX5n","coverFolder":"chain-bundle-silence-filed"},{"code":"qyUoN","title":"Starlight Diner — Season 1: The Complete Season","genre":"Starlight Diner — The Musical","priceCents":2900,"payhipUrl":"https://payhip.com/b/qyUoN","coverFolder":null},{"code":"nTqRa","title":"Velvet After Midnight — Season 1: The Complete Season (18+)","genre":"Velvet After Midnight — The Musical (18+)","priceCents":2900,"payhipUrl":"https://payhip.com/b/nTqRa","coverFolder":null},{"code":"cJU8Z","title":"Daily Horror — October 2026 · Cosmic Horror · Volume One (Books 1–5)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/cJU8Z","coverFolder":null},{"code":"9cMvX","title":"Daily Horror — October 2026 · Cosmic Horror · Volume Two (Books 6–10)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/9cMvX","coverFolder":null},{"code":"KI2D0","title":"Daily Horror — October 2026 · Cosmic Horror · Volume Three (Books 11–15)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/KI2D0","coverFolder":null},{"code":"ux4IC","title":"Daily Horror — October 2026 · Cosmic Horror · Volume Four (Books 16–20)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/ux4IC","coverFolder":null},{"code":"hNeUT","title":"Daily Horror — October 2026 · Cosmic Horror · Volume Five (Books 21–24)","genre":"Horror audiobook","priceCents":999,"payhipUrl":"https://payhip.com/b/hNeUT","coverFolder":null},{"code":"qgfWM","title":"Where the Toro Warms","genre":"Erotic audiobook","priceCents":500,"payhipUrl":"https://payhip.com/b/qgfWM","coverFolder":"erotic-2026-11-01"},{"code":"iQGSy","title":"Stay the Night — The Crimson Cabaret: Episode 1 (18+)","genre":"The Crimson Cabaret — The Musical (18+)","priceCents":500,"payhipUrl":"https://payhip.com/b/iQGSy","coverFolder":null},{"code":"MEqka","title":"Hold Still — Velvet Requiem: Season 1, Episode 1 (18+)","genre":"Velvet Requiem — The Musical (18+)","priceCents":500,"payhipUrl":"https://payhip.com/b/MEqka","coverFolder":null}];
/* ---------------- Phase 5 buy-route audit (2026-11-29) ----------------
   Every seed route was checked against its live Payhip page. Entries
   marked DEAD (page gone, 404 confirmed twice) or MISMATCH (the live
   page is a different book) stand OFF the live catalog below; the seed
   keeps them, marked with verdict + date, so a book returns the day a
   true link verifies. UNVERIFIABLE entries stay standing: the fetcher
   could not obtain a fresh crawl for them, and a failed check is not
   a death verdict. Full table: BUILD-RECORD-2026-11-29.md. */
const FLAGSHIP_CATALOG = FLAGSHIP_CATALOG_SEED.filter(c => !c.audit || (c.audit.verdict !== "DEAD" && c.audit.verdict !== "MISMATCH" && c.audit.verdict !== "REMOVED"));

/* ---------------- Link repair (2026-12-01, build .19) ----------------
   The evening link sweep found 45 standing singles whose Payhip pages
   are gone (31 deleted by the Dec 1 store launch running on stale
   wording, 14 by the October cleanup) while their Mint pages still
   offered a $5.00 "Buy on Payhip" button into the 404. Those 45 seed
   entries now carry an "inVolume" mark naming the live volume the
   book lives in; their catalog pages say so plainly, show the
   volume's real price, and their buy button buys the volume. The
   seed keeps each single's own record (its dead Payhip URL stands in
   the record, as with the audit marks); no other page or link was
   touched — the other 39 Payhip links were verified live. */

/* ---------------- Singles-law correction (2026-12-01, build .13) ----------------
   Steven's monthly singles law: a month's singles stand everywhere
   during their month; at month's end they come down from Payhip and
   from this shelf, and Ember is their only home \u2014 except singles
   linked by any promo ever drafted, which stay live. Fifteen November
   singles carried no promo link; their Payhip pages were deleted on
   2026-12-01 (store 230 \u2192 213) and they are marked REMOVED here in
   the same audit-mark pattern as Phase 5: off the shelf, out of the
   sections and search, their /catalog routes answer 404, and the
   seed keeps their full record. (Their covers still serve from
   /catcover when a standing volume's gallery shows them — Steven's
   volume-covers law, 2026-12-01, build .18: a volume shows every
   cover it holds; the single's own page stays withdrawn.) Their minted Originals
   and numbered editions STAY on the registry \u2014 withdrawing a book
   from sale does not unmint it \u2014 but their /verify, card, and
   edition surfaces no longer link to the withdrawn catalog page or
   claim Payhip sales. Two further Payhip deletions (pLkfU, StWeD)
   were never in this catalog and needed no mark. */

/* ---------------- Phase 7: THE ORIGINALS ----------------
   Every standing catalog book whose REAL master MP3 was found on this
   machine (production folders under your_files + the horror goal's own
   production tree — the same hunt Phase 3 ran for covers) was hashed
   with SHA-256 on 2026-11-29 and its fingerprint recorded here. The
   seed below carries each original's fingerprint, measured runtime and
   byte size, keyed by catalog code; bootSeed strikes the originals
   onto the house registry (state.originals) from this seed, so a fresh
   genesis reseed restores the originals' registry WHOLE — the same
   pinned-seed discipline as the flagship catalog itself. HONESTY
   FENCE: a book with no single master file on this machine (the five
   Lady's Feet volumes and the two Complete Bundles — assemblies whose
   parts exist but which were never rendered as one file) is NOT in
   this seed, gets no fingerprint, and its page reads "Original not yet
   minted." Nothing is invented. */
/* Weekly Update 1 (2026-11-30): seven more originals join this seed —
   the five books published 2026-11-29/30, The Sunday Train, and
   What the Silence Filed — Part 2 — each
   hashed from its real master on this machine the night it joined and
   carrying its own mint date in the entry’s `m` field (entries
   without one keep the genesis stamp below). The seven volumes and
   bundles remain outside this seed for the reason given above: no
   assembled single-file volume master exists on record — see the
   volume-edition gap named at VOLUME_CONTENTS. */
const ORIGINAL_MINTED_AT = '2026-11-29T07:25:00.000Z';
const ORIGINALS_SEED = [
  { c: "9uToG", f: "49035e5b3f8b6b0195f51fd252261a1c2ee282da331903a7bd69e4d629190eef", s: 1860, b: 29761613 },
  { c: "k2Rsf", f: "3355404470e290d4dfd59e85402f03460ff63814bad477caedfabb802d91061a", s: 1770, b: 28320522 },
  { c: "3J6gE", f: "a4b31208b8028940e4cc426c76706b1525de07af6dde19034a7398519290b4a0", s: 1800, b: 28802765 },
  { c: "GIvnA", f: "f26b9ec878336ed486e556c3234a2bc4f8fe88f5a27df030f3621745b882266b", s: 1890, b: 30241613 },
  { c: "pZQ8C", f: "64c82d5655947420bb1c94e64e9fa19c00451d24ff5391788b5253d3140d9b25", s: 1830, b: 29280891 },
  { c: "SO1Ju", f: "cac06737a69519d8688e0107dd7b4a980a94b1007bc96a4b1ef66ab82be53470", s: 1830, b: 29281613 },
  { c: "4jak3", f: "668b97665b7f44bbcde7adaa7a6b7d4cccfb7cbaf4c934940ac1d9b6e07a900c", s: 1830, b: 29282381 },
  { c: "OrIx1", f: "e3be8262aab4495ed9978d2d070714ad815e8095efb8316d320979e1a8f30d73", s: 1830, b: 29281286 },
  { c: "Ujhp4", f: "8201c343ab0702a3a4913ac2135d2b7167862d81565c2092bad9a31160f51da6", s: 1830, b: 29280898 },
  { c: "e2tHQ", f: "62081f64bcdc2876fdab0d37e5750e8d6418966e528a23f9b89bb68e4dfe8558", s: 1830, b: 29280900 },
  { c: "DLh3f", f: "3d41764d71c3f0f280199d7e22ab29c3bac3a25628844c1c2db1a4504ecc401c", s: 1710, b: 27359367 },
  { c: "AX5s8", f: "6c8fdd3637ca5f63bee91f3255e08fd35b095c2c524ed2a41686a63671dcdcb1", s: 1911, b: 30580685 },
  { c: "aHgjC", f: "8026d19c543b8c2b3ca50cbecc072883ec779dbc79f599695b0bed177ddb758e", s: 1830, b: 29282431 },
  { c: "FGguY", f: "a9b3fe590019486ba0854b2e96f6ebde69852ce828370fd0d7eaa3058b0adad1", s: 1830, b: 29282046 },
  { c: "P7rCZ", f: "1bfda76c666a0e039df49ca758d61b472f9d70698e6690077adb7ed6df2a7ef4", s: 1830, b: 29280513 },
  { c: "aDznT", f: "0349259c886859b2624003071faf013d4c90bb650ea30a87d347150dfde04f7e", s: 1691, b: 16913837 },
  { c: "Tq7iW", f: "dc16dbde368fd9962af5a142b6c343cf0be0756bf4823dfca5ab865f044c20f5", s: 1853, b: 29651405 },
  { c: "Y3aB7", f: "c183956997b194e154fdaa9875ce3f49d37ff85a7367610c8617aae0b9751fae", s: 1830, b: 29280845 },
  { c: "hwgqJ", f: "778321c4d8d89bba3e70fadd42c0b6c9587d73406dc98639ce3c00b73548a84a", s: 1727, b: 27626342 },
  { c: "85Uho", f: "e638a5cfe53924be356e6234150db9264d0a0c1a61e0ace03c9c282cbb7fe1fa", s: 1883, b: 30134477 },
  { c: "uSahw", f: "04306aee769f94835db79819b4b25738197436b92cbed48c0a2aeefb40a88d19", s: 1830, b: 29281665 },
  { c: "ky8fo", f: "4b4f2f7e855877b03351a92fc73f1dc23302072dc23067e09e3b7537580f9ca0", s: 1770, b: 28319370 },
  { c: "YjpyL", f: "606ca6c0eca1bbb79fbe28e6b9e47e95d5951fa1975a512bbaba79999f975a29", s: 1830, b: 29280904 },
  { c: "gajGR", f: "56eae64d3a7499006ed3ecfb82b4e10fc63c1fee31bf28d223c20011515f458d", s: 1830, b: 29281669 },
  { c: "Zemwx", f: "18a2e85cda58d7327a6df7f380bbbca8070b5d374487cd9737737087269a1b11", s: 1768, b: 28294733 },
  { c: "0fFv8", f: "db7018225ec658057b93a636c935e8d9dd56ebc4646da82b2a99ad20aa054493", s: 3468, b: 41622381 },
  { c: "5vaxV", f: "a2432ba48a3f08114a49dea1e0c42034fa593979e70e54419f16dc19f82b3b00", s: 3753, b: 30023469 },
  { c: "edZs0", f: "730e02ba677e23650b6d470935ca24d59b6352722f947f66c7d897ffdbe54ed3", s: 2004, b: 16033699 },
  { c: "k612G", f: "91eab1289603cd3025236ff9e03ebffd2418f079bc3ae32422dba1091f31c7ed", s: 1953, b: 15627811 },
  { c: "tNCcr", f: "cdc8ba7133155a762f190cd9059db29cc8f3ca27277351904a4e9a19ebd178c5", s: 3655, b: 29237613 },
  { c: "Bj01l", f: "950a638cb81b6359f4d02ea8040a0049936a589883dee99eef561353c0d5259e", s: 3714, b: 59417604 },
  { c: "FqLd6", f: "97f2f604de700e6727d433383234d3903a7536f2b767c4716530919f10287bb8", s: 3489, b: 27915117 },
  { c: "6MOl2", f: "1ee39bbd1702b380c1a78c3e44fda3a5263194a76ba64b7a4ea77176a8971625", s: 3866, b: 61855144 },
  { c: "r3m4G", f: "943ffda64519cdf6f8b6c0e91ba7014d97faf4f6673f42165c4b8c4339a86a17", s: 3403, b: 27226981 },
  { c: "vb5Zn", f: "e2a34ceb42054036b72bca31fa2c29bd4dadb58117727651b0200832d0da9479", s: 3659, b: 58544905 },
  { c: "QvEzy", f: "b669b892c7f30f03e9597b7ddd26a5cd4c52c880155f67570e7dc48f73006a3d", s: 3755, b: 60085922 },
  { c: "CxMH8", f: "867477fa76ce7e873bc2e432ee6b1dd749a69e6a425b2c72d0d30d6749b872ed", s: 3470, b: 55515537 },
  { c: "XY9ZT", f: "679ec0493b2baabf31d49ac3b0c5ae3a0777afe34b1f4d65c7f0c4a21ef5e09b", s: 1878, b: 15021541 },
  { c: "NKcHz", f: "32bc627fda286d1226f18432bbed7fe936a73499063e4f29c8843146f08d57c5", s: 1952, b: 15613869 },
  { c: "gz0AC", f: "5e9437caaa39e4d0fc48d356da7d4cf25a4726910f0bdf4ca1a3c3b337c10ce7", s: 3661, b: 43938009 },
  { c: "rER3d", f: "16d34c3784a6a6d31c839f0f9b1e85b7ed8cb319a5e7b1ff84ed59870088891a", s: 3666, b: 29326893 },
  { c: "EOfQK", f: "b5880077dfff2976bb26a2f5e066b4f88626e682ff05564bbe638e8fa6692715", s: 3371, b: 53929382 },
  { c: "nNoVk", f: "e64118d2e19eb1ca4f29ffb5370553a8cca416d196be5c7e52bb9087e5347ff7", s: 3751, b: 60020397 },
  { c: "vxMK3", f: "abd46b7ea91bf4a7074ac3fe634b0c93f3087c00278948fef3f31c8da0e6a510", s: 3659, b: 58550763 },
  { c: "MXDT9", f: "931035041346a1a5ef92b5d4ae0ca26baca50f8f7932330c176e16d744ffa41e", s: 3567, b: 57076621 },
  { c: "HzohD", f: "dfe96c52976ae2a9b01d6f6b60b32c8a2bf5159eb5ea5ba79bd08a2f1f6d5506", s: 3472, b: 55551901 },
  { c: "Zp1og", f: "11af5e02c08d7056861d17f54bde55a8a1684ea0956cf786b7c4699cb0420a76", s: 3588, b: 57412657 },
  { c: "9CuUK", f: "898ba9777c2211ec06b6b45bff2887569cdb0d1e834a89e24c009bbb3c43f75f", s: 3456, b: 27651309 },
  { c: "eZ8Sg", f: "104f7176e8732b715e239e68093d0487bc135a74500e10f71feea8dc8af1c455", s: 3609, b: 57743264 },
  { c: "glJKG", f: "f0fa53f1119e652ebb420b57b226d5c434947033028e4ac129a6a433b674a49d", s: 3664, b: 58629342 },
  { c: "JCTqN", f: "f1a90ec8e4f0fc80c6b56c1be7dda1ec853108f52906a6bd469fd410f9f214ba", s: 3748, b: 29984685 },
  { c: "cglVI", f: "2585671e8063d89bd7cb8f5b9b670c8e7b12338f949b8eab7eb8560e892180c6", s: 3704, b: 59265050 },
  { c: "jJD91", f: "06d28708161d235b53cae5f2ec97d455402445eb5ab5ca0b621491947b36f94b", s: 2614, b: 62737908 },
  { c: "mePLN", f: "caf602c0252be650692be7cc239138b9bfe6c1fea96b96b95b8cd5ee09dc9dcc", s: 2682, b: 64369779 },
  { c: "G2pDH", f: "e96fb0e9ba5e5c494a1c7aa1d9615bd50c5e6bb20bbc7250fb4323bdea5116c9", s: 2682, b: 64369778 },
  { c: "kCmsz", f: "ffc46c837426ba9d6c81fbe3ff0db3854ebe8025b1b6a9e3589e51fb4dec2703", s: 2682, b: 64369791 },
  { c: "NtSXY", f: "e48ec67a42d9f968e929de488b9a8820a13edc146ec6bed12c55b0ca2c342048", s: 2682, b: 64369780 },
  { c: "mNwqJ", f: "6c2b33a2560cd53244f44c25b7cf75d87fb804473f3b1d1770a37146a02eb9f6", s: 2682, b: 64369787 },
  { c: "35det", f: "247a79952954a13bdfa0b400e75285e54d303f9b9eb247504523778e9390e496", s: 2682, b: 64369842 },
  { c: "DLsZz", f: "922d52a9c2db11525253329dd9dc6fd004391571550fcbbc94c264cba0f2a199", s: 2682, b: 64369779 },
  { c: "5m98r", f: "25a1a32d0aa802933ce53e869ff87fed6c05357866c32e2e3a06a653c2df7979", s: 2682, b: 64369781 },
  { c: "f7Omy", f: "0db2125a9fcac25773c69bc0fddfea3c6d3e040c895c2906f47a26a7a372ea79", s: 2682, b: 64369787 },
  { c: "uDfTA", f: "111260addc9ee5c8010a98721bffc44622e78ff882d8ef394ad2b7fb259c9557", s: 2682, b: 64369789 },
  { c: "9PClD", f: "ce755c0cf12ef8510451552226fa8fba15acd5cd341cfa9f3af414954de023b4", s: 2682, b: 64369790 },
  { c: "c6hSZ", f: "1f25493d154a97b3d935bf533934d36ae81e479c0b76dac4dbc4ce810bdd399c", s: 1830, b: 29281229 },
  { c: "gEnNT", f: "f04c033d58a07fac052f6d3ec00f7cbbb7fa5c68977950ef2e6fd2f47eaf20cc", s: 1710, b: 27361702 },
  { c: "xfqUv", f: "7924ae2cb4601c1772ae45191057e0a30779a57fb2d660013bf88ee88b8cc95b", s: 1770, b: 28319395 },
  { c: "xqNYe", f: "42cf43492de419d120af5f39a26fbb12932deb1ea356136d5bb481371eaa1a97", s: 3859, b: 61743971, m: "2026-12-01T03:17:38.000Z" },
  { c: "Nx1mk", f: "e52642ee0d5b34c9125054aaea232698bbca3a76d8a121d04b6f3715126b3c59", s: 2682, b: 64369779, m: "2026-12-01T03:17:38.000Z" },
  { c: "XhT9D", f: "c4c1f7e877e1d589df392f86a45568c2fa8cdf20a8923cd6d2f0cd0c208deee8", s: 2682, b: 64381101, m: "2026-12-01T03:17:38.000Z" },
  { c: "lKpLz", f: "61cdae7019411654dd6a23e063a616e9ebc3ed86c97435105ed91efdd65b9c84", s: 2682, b: 64381095, m: "2026-12-01T03:17:38.000Z" },
  { c: "A5NSt", f: "33ba7763d4f6de2cde854fc309c98cbf55a2aa5bc3eb51814662b63c1b9fd42f", s: 2692, b: 64609948, m: "2026-12-01T03:17:38.000Z" },
  { c: "YWMjV", f: "4655a158ff9b904f4db482d2b79fc0df621c39e297216d976fd855d2089eb6dd", s: 1830, b: 29280515, m: "2026-12-01T03:17:38.000Z" },
  { c: "HY5Nu", f: "a4f0632016cfe4a2a4264a3b430b9b5b0fe3e9042dc8dba1b5bdac49005d5467", s: 3820, b: 61123719, m: "2026-12-01T03:26:29.000Z" }
,
/* Build 2026.12.01.17 — EVERYTHING MINTED (Steven's order, 2026-12-01):
   the 25 assemblies, each fingerprinted from the actual assembled
   volume file (its books in order, one file — the files stand in
   ~/workspace/the-mint/assembled-volumes/), plus the five November
   singles that stood only as covers, minted from their real masters. */
{"c":"8RJYj","f":"369f2ff431f8ee49cdd70619aef8f3418b7499eb721dd9ac99ac232e77049e7a","s":8769,"b":137050704,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"AcltX","f":"05b5f162c381391697582d31aae9e9a3e4d3fd6bf2d4d5a9eadce2337aec5d20","s":8902,"b":142453750,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"siPFc","f":"ad74239efd8eb99d17e962002f41e05a6f7e5f7a95765a67ab68566bda635a8d","s":9196,"b":147150457,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"BTLj4","f":"8e52c2e8d331bfa79ec8fad12f0fe3ba7065ba9edf3b70887c5866a75db00e43","s":9028,"b":144456312,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"7egJj","f":"600f3787448973e6e2bbb91ad3f9802f409c1166e27e4a12f0d4b223db527660","s":3510,"b":56162424,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"29lpR","f":"2f99573adac0856a0f94d5fc16bb43d63ebd79b1692097754b0e50ce5b61232e","s":3830,"b":30635454,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"o8OK1","f":"a84ad77f3a4691ff689c0694d30c73da3bc659d5906ef1b839c111669f3d0dbe","s":3957,"b":31661304,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"7qZrX","f":"f0fe0a30a60d8d8d0055fb9820d159cfe9e3d12200d9bebcdcfaf99f97783718","s":18256,"b":219824024,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"ICEJi","f":"f8346e315f61e39a565a042ea3d77bc094b83a9bdc2eb0677ff826ff60bd844f","s":17615,"b":239558257,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"izbel","f":"e1b9a4dfab13d8f592ee60c0f6a5f862111e0d97c1e19ec8851e85f1d655ae18","s":17539,"b":280617913,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"1EX5o","f":"dc032e3c030fc6aeaf261650df9edd63f75620ba1d3c65e9e9f45152f5b4a31d","s":18582,"b":297321651,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"143aN","f":"ab88239f9f3ae54a90eec095e15e163fff58a9c5b2cc6b87c6bcb07de9a8e433","s":7368,"b":117894285,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"YEVZ2","f":"4c074578560e257d1155263a83e8d6cf4472118bc308e616b0a45d23a3ecde7b","s":9240,"b":147845866,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"vsxi5","f":"6e023c8e31cef399fda5a0f6fdc93e3e98c9038dcb722999ce11bced132c8575","s":8910,"b":142563947,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"WQb4I","f":"839489ff4353b945f612a374a8a2bda898a95bfc4233717c4ec095672a5c8040","s":8970,"b":143520494,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"n6ck5","f":"3da87b7897ae92e0187e45c5b0381e64976bd3825a605449cc27b57992e4b84b","s":9150,"b":146407405,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"oK8QY","f":"2a56375ed8c7aaa4a8a61a333bbe338b6e3bae1612fdebfa9204e711c10eb5ff","s":5490,"b":87843181,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"AsX5n","f":"857bd7686d432aea88f69c89913bd095b00f8e9e383bc7e3a51085427c9bd9f3","s":7679,"b":122867563,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"qyUoN","f":"37337f3fbba6edc5a1c5ea2a66dfe00977b025d6e5b44fbe21b6dc5e1a093808","s":21388,"b":513336929,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"nTqRa","f":"ecefc88b251ce79899c94fd5ea9d3a6ff3a598895814c282ab04181f0c592468","s":21466,"b":515208975,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"cJU8Z","f":"dd0114e0e1d0b70c88f5d5ad17f119a5b1ce9c4a3b65742ebaf621aa3b142ba4","s":17626,"b":171424056,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"9cMvX","f":"b5b4aa5ea29f4dbbc4a48f77f83f635176aa6d8e2dc2c3e2ecee7caf47c6f6ea","s":17911,"b":173718841,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"KI2D0","f":"66a95dfd722f8605b0527a98b3260b12ebbc3598ae2fd80b44d938d8d6ed48bc","s":18436,"b":147798844,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"ux4IC","f":"1b8d4211e7f4dda553f5523e062f734259129616228c5182faa7aaad28d590ca","s":18797,"b":150372400,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"hNeUT","f":"f21ad50c92735b507e58cd18e8f688956355da18b5279630f2b7210f22f79a2d","s":14342,"b":114740071,"m":"2026-12-01T10:45:00.000Z","a":1},
{"c":"qgfWM","f":"cbca68bc6239041985245fab304af3ff1212163495039c98890c8341e5f1faa2","s":1800,"b":28800461,"m":"2026-12-01T10:45:00.000Z"},
{"c":"8es6H","f":"e75fcef6fecdec0fc5109829d336b8899dfe68b8779228089032e1742f98eede","s":3514,"b":56225235,"m":"2026-12-01T10:45:00.000Z"},
{"c":"VXElQ","f":"c724856f90ed5d926334c742bdc23dfd82b812cf2613f0b12cca9eb21d7144b8","s":3375,"b":54000896,"m":"2026-12-01T10:45:00.000Z"},
{"c":"lJBeV","f":"460e54e3a34c9845154a78f52928e1a081d1534aaf3fbe49426070d69ee39303","s":1830,"b":29281613,"m":"2026-12-01T10:45:00.000Z"},
{"c":"DntoX","f":"40c535d08d1048c2129a13b8c550fc66bf35b05fa051948829fcc001c4bda79b","s":1890,"b":30240077,"m":"2026-12-01T10:45:00.000Z"},
{"c":"iQGSy","f":"742287207f5bd37040c2b70568e09a2df1c3c509bce8f30b97f4403ab7069726","s":2717,"b":65209920,"m":"2026-12-03T22:15:17.871Z"},
{"c":"MEqka","f":"cfcbb12875753a62ce61589d6eeac5ce58e189477d1c009c5e85192a5ad8f8f3","s":2703,"b":64873871,"m":"2026-12-04T05:21:22.872Z"}
];
/* ---------------- Phase 7 (urgent addition): PINNED HOUSE BOOKS ----------------
   "The First Minting" — the flagship's own commissioned book, produced
   end-to-end on the live house on 2026-11-29 (order o1c843322582a,
   delivered + minted 1-of-1 at 07:28 UTC, mint receipt 13 on its chain,
   listed on the Community Shelf at $5.00, listing l4a6e2be44304) — was
   born on a diskless life and a reseed would kill it. It therefore
   joins the pinned boot seed, the same restoration standard as the
   catalog originals: every reseed restores the order, the book with
   its TRUE mint fingerprint, the owner's library holding, the approved
   $5.00 listing, and — via pinned-media.js — the delivered audio and
   cover files themselves. The delivered file is rebuilt at restore
   time with the house's own deliver-path construction (id3Tag +
   stripId3 over the master in pinned-media.js) and its SHA-256 is
   checked against the mint fingerprint: the reconstruction was proven
   byte-for-byte before this seed was written (master e48f44d0… →
   delivered bace688d…). The book's mintReceipt is re-struck on the
   restoring chain (a fresh chain cannot carry the old receipt number;
   the fingerprint is the identity, and /verify resolves by it). The
   delivery token is re-derived deterministically from the fingerprint
   — the original delivery email was queued UNSENT and never sent, so
   no live link dies. The brief's mood/notes are reconstructed from
   the production record in BUILD-RECORD-2026-11-29.md. */
let PINNED_MEDIA = {};
try { PINNED_MEDIA = require('./pinned-media.js'); } catch (e) { PINNED_MEDIA = {}; }
const PINNED_BOOKS = [{
  id: 'bk35d7aa42f17f', orderId: 'o1c843322582a', listingId: 'l4a6e2be44304',
  title: 'The First Minting', genre: 'Horror',
  description: 'An old bookbinder. A widow\'s impossible commission. A book that writes tomorrow in the night — and a last page that must never be read.\n\nElias Vane has bound other men\'s memories for fifty years. When Corvina Hale brings him paper that is warm as skin and asks him to bind it blank, he makes the finest book of his life — and wakes to find it filled, in a clerkly hand, with the day he is about to live. Every morning a new page. Every day arriving already spent. Until the writing reaches the final leaf, and the law of the book is spoken aloud: when the writing reaches the last page, the story ends that night.\n\nA gothic tale of grief, craft, and the one first time no man can live twice. Written by Steven E. Hall.\n\nRunning time: 28:50. Minted one of one at THE MINT — the audiobook foundry by Hallsenterprise. Created by Steven E. Hall from their own instructions.',
  runtimeSec: 1730, runtimeSource: 'ffprobe — measured from the delivered file',
  fingerprint: 'bace688ded92f2042b24d0239e234c58ef2514e1a3b26626ac973d8babbbde83',
  mintedAt: Date.parse('2026-11-29T07:28:00.000Z'), priceCents: 500, creditCost: 1,
  brief: { workingTitle: 'The First Minting', genre: 'Horror', mood: 'gothic, grief-haunted', lengthTier: 'short', voices: 'Narrator + character voices', format: 'one-off', seriesName: '', notes: 'A bookbinder whose blank pages fill each night with his own life one day ahead — gothic literary horror. All characters adults.' }
}];
function writePinnedMedia(pb) {
  try {
    const media = PINNED_MEDIA[pb.id]; if (!media) return;
    fs.mkdirSync(FILES_DIR, { recursive: true });
    const audioPath = path.join(FILES_DIR, pb.id + '.mp3');
    if (!fs.existsSync(audioPath) && media.audioB64) {
      const delivered = Buffer.concat([id3Tag(pb.title, FLAGSHIP_NAME), stripId3(Buffer.from(media.audioB64, 'base64'))]);
      fs.writeFileSync(audioPath, delivered);
      if (shaFile(delivered) !== pb.fingerprint) console.log('PINNED MEDIA WARNING: restored audio hash differs from the mint fingerprint for ' + pb.id);
    }
    const coverPath = path.join(FILES_DIR, pb.id + '.jpg');
    if (!fs.existsSync(coverPath) && media.coverB64) fs.writeFileSync(coverPath, Buffer.from(media.coverB64, 'base64'));
  } catch (e) { console.log('PINNED MEDIA: restore failed for ' + pb.id + ' — ' + e.message); }
}
function restorePinnedBooks(owner) {
  let changed = false;
  for (const pb of PINNED_BOOKS) {
    writePinnedMedia(pb);
    if (state.books.some(b => b.id === pb.id)) continue;
    state.orders.push({ id: pb.orderId, memberId: owner.id, at: pb.mintedAt, status: 'delivered', brief: pb.brief, creditCost: pb.creditCost, bookId: pb.id, refusal: null });
    state.counters.commissions += 1;
    const book = { id: pb.id, title: pb.title, creatorId: owner.id, description: pb.description, genre: pb.genre, runtimeSec: pb.runtimeSec, runtimeSource: pb.runtimeSource, file: pb.id + '.mp3', coverFile: pb.id + '.jpg', fingerprint: pb.fingerprint, deliveryToken: sha('mint-delivery:' + pb.fingerprint).slice(0, 32), mintedAt: pb.mintedAt, mintReceipt: 0, ownerId: owner.id, edition: '1 of 1' };
    state.books.push(book);
    const mr = receipt('book-minted', { book: pb.id, fingerprint: pb.fingerprint, creator: owner.id, owner: owner.id, order: pb.orderId, title: pb.title, restored: 'pinned-seed' });
    book.mintReceipt = mr.seq;
    state.counters.booksMinted += 1;
    state.listings.push({ id: pb.listingId, bookId: pb.id, sellerId: owner.id, priceCents: pb.priceCents, status: 'approved', at: pb.mintedAt, decidedAt: pb.mintedAt });
    receipt('listing-approved', { listing: pb.listingId, book: pb.id, restored: 'pinned-seed' });
    changed = true;
  }
  if (changed) saveNow();
}
function buildOriginals() {
  return ORIGINALS_SEED.map(o => {
    const e = FLAGSHIP_CATALOG_SEED.find(x => x.code === o.c);
    return { id: 'orig-' + o.c, code: o.c, title: e ? e.title : o.c, fingerprint: o.f, runtimeSec: o.s, bytes: o.b, edition: '1 of 1 — THE ORIGINAL', ownerName: FLAGSHIP_NAME, mintedAt: o.m || ORIGINAL_MINTED_AT, assembly: !!o.a, history: [{ at: o.m || ORIGINAL_MINTED_AT, event: 'Minted as the original', holder: FLAGSHIP_NAME }] };
  });
}
function originalFor(code) { return (state.originals || []).find(o => o.code === code) || null; }
function originalByFp(q) { return (state.originals || []).find(o => o.fingerprint === q || o.id === q) || null; }
function shortFp(fp) { return fp ? fp.slice(0, 16) + '…' + fp.slice(-8) : ''; }
function originalBlockText(fp) {
  return '\n\nTHE ORIGINAL\nThe one-of-one original of this book is minted at The Mint — the audiobook foundry by Hallsenterprise.\nMint fingerprint (SHA-256): ' + fp + '\nVerify the original any time: https://the-mint.onrender.com/verify?fp=' + fp;
}

/* ---------------- Phase 8: NUMBERED EDITIONS OF 100, THE STAMP & THE MINT CARD ----------------
   Steven's orders 2026-11-29 ~02:33–02:37 ET: every book minted on the
   registry carries a NUMBERED edition — 100 copies by default (his
   chosen number), issued in order, never reused — and each copy's
   audiobook file is STAMPED with its number inside the file itself, so
   the copy is provably the original-stamped copy the registry says it
   is. Every Original and every numbered copy also wears a MINT CARD,
   rendered from the registry (never a frozen print).
   THE STAMP: the delivered copy file = the house deliver-path
   construction (one ID3v2.3 tag over the stripped master) whose tag
   carries TIT2 + TPE1 + a COMM frame and a dedicated TXXX "MINT-COPY"
   frame, both reading "Copy No. N of SIZE · <title> · Original
   fingerprint <fp>" (the TXXX value adds the copy's own ID). The
   stamped file's SHA-256 is written on the chain at issue; /verify
   resolves a copy by that hash. An optional SPOKEN stamp (per-book
   deck toggle, default OFF) prepends a short rendered line — "Copy
   number N." — spoken by the house voices and attached by the deck
   operator at issue time; the stamped hash covers the final file,
   spoken line included.
   PERSISTENCE — the critical design point: catalog editions live in
   EDITIONS_SEED below (built from ORIGINALS_SEED), so a genesis
   reseed restores every edition whole. Copies pinned in PINNED_COPIES
   (struck through the house's own issue path, then pinned with their
   stamped files in pinned-copies.js — the Phase 7 media discipline)
   restore with their files and are NEVER re-issued: restoreEditions
   merges seed copies into state by number, and the next number is
   always max(issued)+1 across seed ∪ state. Copies issued at runtime
   beyond the seed live in state + the house files, under the same
   documented free-tier limit as member books (the audit bundle is
   the restorable memory) — the deck says so at the issue desk.
   HONESTY FENCE: numbered, stamped copies exist only where THE MINT
   delivers the file. Payhip delivers one fixed file to every buyer,
   so Payhip copies remain ordinary prints — the edition surfaces say
   so plainly wherever a buyer could confuse the two. */
const EDITION_DEFAULT_SIZE = 100;
/* Copies struck through the house's own issue path and pinned into the
   seed (id, number, stamped-file hash, issue time). ownerRef 'owner'
   resolves to the house owner at restore — the owner's member id is
   re-minted at every genesis, the key is not. Filled by build .9's
   live demonstration (see BUILD-RECORD Phase 8). */
const PINNED_COPIES = {
  /* Copy No. 1 of 100 — issued live on build 2026.11.29.9 to the owner
     himself as the Phase 8 demonstration (disclosed in the build
     record); its stamped file rides in pinned-copies.js. */
  XY9ZT: [{ id: 'cp5528a3060f74', n: 1, hash: 'eaf8b0d0cd1685129a97ee2fed716eb92ba9b73ffb4b3d2a9c095f380af12c49', at: 1795938701507, ownerRef: 'owner', spoken: false }],
};
let PINNED_COPY_MEDIA = {};
try { PINNED_COPY_MEDIA = require('./pinned-copies.js'); } catch (e) { PINNED_COPY_MEDIA = {}; }
const EDITIONS_SEED = ORIGINALS_SEED.map(o => ({ key: o.c, kind: 'catalog', code: o.c, size: EDITION_DEFAULT_SIZE, spoken: false, copies: (PINNED_COPIES[o.c] || []).map(cp => Object.assign({}, cp)) }))
  .concat(PINNED_BOOKS.map(pb => ({ key: pb.id, kind: 'member', bookId: pb.id, size: EDITION_DEFAULT_SIZE, spoken: false, copies: (PINNED_COPIES[pb.id] || []).map(cp => Object.assign({}, cp)) })));
function editionFor(key) { return (state.editions || []).find(e => e.key === key) || null; }
function editionTitle(ed) {
  if (!ed) return '';
  if (ed.kind === 'catalog') { const e = FLAGSHIP_CATALOG_SEED.find(x => x.code === ed.code); return e ? e.title : ed.code; }
  const b = state.books.find(x => x.id === ed.bookId);
  return b ? b.title : ed.bookId;
}
function editionOriginalFp(ed) {
  if (!ed) return '';
  if (ed.kind === 'catalog') { const o = originalFor(ed.code); return o ? o.fingerprint : ''; }
  const b = state.books.find(x => x.id === ed.bookId);
  return b ? b.fingerprint : '';
}
function editionCreatorName(ed) {
  if (!ed) return '';
  if (ed.kind === 'catalog') return FLAGSHIP_NAME;
  const b = state.books.find(x => x.id === ed.bookId);
  const c = b ? memberById(b.creatorId) : null;
  return c ? c.name : '';
}
function nextCopyNo(ed) { return (ed.copies || []).reduce((a, c) => Math.max(a, c.n), 0) + 1; }
function findCopy(q) {
  const needle = String(q || '').trim().toLowerCase();
  for (const ed of (state.editions || [])) for (const cp of (ed.copies || [])) {
    if (cp.hash === needle || cp.id === String(q || '').trim()) return { ed, copy: cp };
  }
  return null;
}
/* The stamp tag: TIT2 + TPE1 + COMM + TXXX "MINT-COPY" — the copy's
   number lives INSIDE the delivered file, in two frames, alongside the
   original's fingerprint. Same ID3v2.3 discipline as id3Tag. */
function id3TagCopy(o) {
  function frame(id, payload) {
    const h = Buffer.alloc(10); h.write(id, 0, 'ascii'); h.writeUInt32BE(payload.length, 4);
    return Buffer.concat([h, payload]);
  }
  function textFrame(id, text) { return frame(id, Buffer.concat([Buffer.from([0x03]), Buffer.from(String(text), 'utf8')])); }
  const stamp = 'Copy No. ' + o.n + ' of ' + o.size + ' · ' + o.title + ' · Original fingerprint ' + o.originalFp;
  const comm = Buffer.concat([Buffer.from([0x03]), Buffer.from('eng', 'ascii'), Buffer.from([0x00]), Buffer.from(stamp, 'utf8')]);
  const txxx = Buffer.concat([Buffer.from([0x03]), Buffer.from('MINT-COPY', 'ascii'), Buffer.from([0x00]), Buffer.from(stamp + ' · Copy ID ' + o.copyId, 'utf8')]);
  const frames = Buffer.concat([textFrame('TIT2', o.title), textFrame('TPE1', o.artist), frame('COMM', comm), frame('TXXX', txxx)]);
  const head = Buffer.alloc(10); head.write('ID3', 0, 'ascii'); head[3] = 3; head[4] = 0;
  const size = frames.length;
  head[6] = (size >> 21) & 0x7f; head[7] = (size >> 14) & 0x7f; head[8] = (size >> 7) & 0x7f; head[9] = size & 0x7f;
  return Buffer.concat([head, frames]);
}
function stampCopyAudio(masterBuf, o, spokenBuf) {
  let audio = stripId3(masterBuf);
  if (spokenBuf && spokenBuf.length) audio = Buffer.concat([stripId3(spokenBuf), audio]);
  return Buffer.concat([id3TagCopy(o), audio]);
}
function writePinnedCopyMedia(cp) {
  try {
    const media = PINNED_COPY_MEDIA[cp.id]; if (!media || !media.fileB64) return;
    fs.mkdirSync(FILES_DIR, { recursive: true });
    const fpath = path.join(FILES_DIR, cp.id + '.mp3');
    if (!fs.existsSync(fpath)) {
      const buf = Buffer.from(media.fileB64, 'base64');
      fs.writeFileSync(fpath, buf);
      if (shaFile(buf) !== cp.hash) console.log('PINNED COPY WARNING: restored stamped file hash differs from the registry record for ' + cp.id);
    }
  } catch (e) { console.log('PINNED COPY: restore failed for ' + cp.id + ' — ' + e.message); }
}
/* Editions restore — runs on EVERY boot, idempotent. Seed editions are
   the floor: a wiped disk returns to exactly the seed (sizes, toggles,
   pinned copies with files); a living disk keeps its state editions
   and gains any seed copy it lacks, by number, so no number the seed
   knows can ever be struck twice. Member books minted at delivery
   carry their editions in state; any book found without one is healed
   with a fresh default edition. */
function restoreEditions(owner) {
  if (!Array.isArray(state.editions)) state.editions = [];
  let changed = false;
  const genesis = !state.seededAt;
  for (const se of EDITIONS_SEED) {
    if (se.kind === 'member' && !state.books.some(b => b.id === se.bookId)) continue;
    let ed = state.editions.find(e => e.key === se.key);
    if (!ed) {
      ed = { key: se.key, kind: se.kind, code: se.code || null, bookId: se.bookId || null, size: se.size, spoken: !!se.spoken, copies: [] };
      state.editions.push(ed); changed = true;
    }
    for (const sc of (se.copies || [])) {
      writePinnedCopyMedia(sc);
      if (ed.copies.some(c => c.n === sc.n)) continue;
      const cp = { id: sc.id, n: sc.n, hash: sc.hash, ownerId: sc.ownerRef === 'owner' && owner ? owner.id : (sc.ownerId || null), ownerName: sc.ownerRef === 'owner' ? FLAGSHIP_NAME : (sc.ownerName || ''), at: sc.at || Date.now(), receipt: 0, spoken: !!sc.spoken, file: sc.id + '.mp3' };
      const r = receipt('copy-issued', { edition: ed.key, copy: cp.id, n: cp.n, hash: cp.hash, originalFp: editionOriginalFp(ed), owner: cp.ownerId, spoken: cp.spoken, restored: 'pinned-seed' });
      cp.receipt = r.seq;
      ed.copies.push(cp); changed = true;
    }
    ed.copies.sort((a, b) => a.n - b.n);
  }
  for (const b of state.books) {
    if (!state.editions.some(e => e.key === b.id)) { state.editions.push({ key: b.id, kind: 'member', code: null, bookId: b.id, size: EDITION_DEFAULT_SIZE, spoken: false, copies: [] }); changed = true; }
  }
  if (genesis) receipt('editions-seeded', { count: state.editions.length, size: EDITION_DEFAULT_SIZE, note: 'Every minted original carries a numbered edition of ' + EDITION_DEFAULT_SIZE + ' (Phase 8) — restored whole from the pinned seed at every genesis; pinned copies return with their stamped files and are never re-issued.' });
  if (changed) saveNow();
}

/* ---------------- Phase 8: THE MINT CARD ----------------
   Every Original and every numbered copy wears a certificate card,
   rendered FROM THE REGISTRY at request time — cover art, title,
   creator, its standing in gold, fingerprint, minted date + chain
   receipt, CURRENT keeper (the card follows ownership), and its
   /verify address. On the page it is HTML; the download is a PNG the
   house draws itself (zero dependencies: a minimal PNG encoder over
   node:zlib, and cover art decoded through the house's own ffmpeg
   when present — a drawn monogram panel when
   it is not). A card shows public facts only, to owner and stranger
   alike; the audio itself stays keeper-gated as always.
   Phase 9 (build 2026.11.29.10, Steven's tap: "Refine the card's
   lettering to elegant serif"): the PNG's lettering is set in
   Gelasio — the metric twin of Georgia, the serif the house's pages
   wear — rasterized by the house's own TrueType engine in
   card-type.js (OFL 1.1; license in CARD-FONT-LICENSE.txt). The
   engraved 5×7 hand font below remains only as a fallback should
   card-type.js ever fail to load; the serif is the card's face. */
const zlib = require('zlib');
let CARD_TYPE = null;
try { CARD_TYPE = require('./card-type.js'); } catch (e) { CARD_TYPE = null; }
const FONT5x7 = {
  'A': ['.###.', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'], 'B': ['####.', '#...#', '#...#', '####.', '#...#', '#...#', '####.'],
  'C': ['.####', '#....', '#....', '#....', '#....', '#....', '.####'], 'D': ['####.', '#...#', '#...#', '#...#', '#...#', '#...#', '####.'],
  'E': ['#####', '#....', '#....', '####.', '#....', '#....', '#####'], 'F': ['#####', '#....', '#....', '####.', '#....', '#....', '#....'],
  'G': ['.####', '#....', '#....', '#.###', '#...#', '#...#', '.###.'], 'H': ['#...#', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  'I': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '#####'], 'J': ['..###', '...#.', '...#.', '...#.', '...#.', '#..#.', '.##..'],
  'K': ['#...#', '#..#.', '#.#..', '##...', '#.#..', '#..#.', '#...#'], 'L': ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  'M': ['#...#', '##.##', '#.#.#', '#.#.#', '#...#', '#...#', '#...#'], 'N': ['#...#', '##..#', '##..#', '#.#.#', '#..##', '#..##', '#...#'],
  'O': ['.###.', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], 'P': ['####.', '#...#', '#...#', '####.', '#....', '#....', '#....'],
  'Q': ['.###.', '#...#', '#...#', '#...#', '#.#.#', '#..#.', '.##.#'], 'R': ['####.', '#...#', '#...#', '####.', '#.#..', '#..#.', '#...#'],
  'S': ['.####', '#....', '#....', '.###.', '....#', '....#', '####.'], 'T': ['#####', '..#..', '..#..', '..#..', '..#..', '..#..', '..#..'],
  'U': ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '.###.'], 'V': ['#...#', '#...#', '#...#', '#...#', '#...#', '.#.#.', '..#..'],
  'W': ['#...#', '#...#', '#...#', '#.#.#', '#.#.#', '##.##', '#...#'], 'X': ['#...#', '.#.#.', '..#..', '..#..', '..#..', '.#.#.', '#...#'],
  'Y': ['#...#', '#...#', '.#.#.', '..#..', '..#..', '..#..', '..#..'], 'Z': ['#####', '....#', '...#.', '..#..', '.#...', '#....', '#####'],
  '0': ['.###.', '#..##', '#.#.#', '##..#', '#...#', '#...#', '.###.'], '1': ['..#..', '.##..', '..#..', '..#..', '..#..', '..#..', '#####'],
  '2': ['.###.', '#...#', '....#', '..##.', '.#...', '#....', '#####'], '3': ['####.', '....#', '....#', '.###.', '....#', '....#', '####.'],
  '4': ['...#.', '..##.', '.#.#.', '#..#.', '#####', '...#.', '...#.'], '5': ['#####', '#....', '####.', '....#', '....#', '#...#', '.###.'],
  '6': ['.###.', '#....', '#....', '####.', '#...#', '#...#', '.###.'], '7': ['#####', '....#', '...#.', '..#..', '..#..', '..#..', '..#..'],
  '8': ['.###.', '#...#', '#...#', '.###.', '#...#', '#...#', '.###.'], '9': ['.###.', '#...#', '#...#', '.####', '....#', '....#', '.###.'],
  ' ': ['.....', '.....', '.....', '.....', '.....', '.....', '.....'], '.': ['.....', '.....', '.....', '.....', '.....', '.##..', '.##..'],
  ',': ['.....', '.....', '.....', '.....', '.##..', '.##..', '.#...'], ':': ['.....', '.##..', '.##..', '.....', '.##..', '.##..', '.....'],
  ';': ['.....', '.##..', '.##..', '.....', '.##..', '.##..', '.#...'], '-': ['.....', '.....', '.....', '#####', '.....', '.....', '.....'],
  '/': ['....#', '....#', '...#.', '..#..', '.#...', '#....', '#....'], '(': ['..##.', '.#...', '#....', '#....', '#....', '.#...', '..##.'],
  ')': ['.##..', '...#.', '....#', '....#', '....#', '...#.', '.##..'], "'": ['.##..', '.##..', '.#...', '.....', '.....', '.....', '.....'],
  '+': ['.....', '..#..', '..#..', '#####', '..#..', '..#..', '.....'], '&': ['.##..', '#..#.', '#.#..', '.#...', '#.#.#', '#..#.', '.##.#'],
  '$': ['..#..', '.####', '#.#..', '.###.', '..#.#', '####.', '..#..'], '#': ['.#.#.', '.#.#.', '#####', '.#.#.', '#####', '.#.#.', '.#.#.'],
  '%': ['##..#', '##.#.', '....#', '...#.', '..#..', '.#...', '#..##'], '!': ['..#..', '..#..', '..#..', '..#..', '..#..', '.....', '..#..'],
  '?': ['.###.', '#...#', '....#', '...#.', '..#..', '.....', '..#..'], '@': ['.###.', '#...#', '#.###', '#.#.#', '#....', '.###.', '.....'],
  '·': ['.....', '.....', '.....', '.##..', '.##..', '.....', '.....'], '—': ['.....', '.....', '.....', '#####', '.....', '.....', '.....']
};
const CRC_TABLE = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1); t[n] = c >>> 0; } return t; })();
function pngChunk(type, data) {
  const len = Buffer.alloc(4); len.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data]);
  let crc = 0xffffffff; for (const b of body) crc = CRC_TABLE[(crc ^ b) & 0xff] ^ (crc >>> 8);
  const c = Buffer.alloc(4); c.writeUInt32BE((crc ^ 0xffffffff) >>> 0, 0);
  return Buffer.concat([len, body, c]);
}
function encodePng(w, h, rgba) {
  const ihdr = Buffer.alloc(13); ihdr.writeUInt32BE(w, 0); ihdr.writeUInt32BE(h, 4); ihdr[8] = 8; ihdr[9] = 6;
  const raw = Buffer.alloc(h * (1 + w * 4));
  for (let y = 0; y < h; y++) { raw[y * (1 + w * 4)] = 0; rgba.copy(raw, y * (1 + w * 4) + 1, y * w * 4, (y + 1) * w * 4); }
  return Buffer.concat([Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]), pngChunk('IHDR', ihdr), pngChunk('IDAT', zlib.deflateSync(raw, { level: 6 })), pngChunk('IEND', Buffer.alloc(0))]);
}
function cardData(ref) {
  ref = String(ref || '');
  if (ref.startsWith('orig-')) {
    const code = ref.slice(5);
    const o = originalFor(code); if (!o) return null;
    const ed = editionFor(code);
    return { ref, kind: 'original', title: o.title, creator: FLAGSHIP_NAME, standing: 'THE ORIGINAL — 1 OF 1', fp: o.fingerprint, mintedAt: new Date(o.mintedAt).getTime(), receiptRef: 'the originals registry', ownerName: o.ownerName, verifyRef: o.fingerprint, cover: { catalog: code }, editionKey: code, editionSize: ed ? ed.size : EDITION_DEFAULT_SIZE, claimed: ed ? ed.copies.length : 0, bookHref: FLAGSHIP_CATALOG.some(x => x.code === code) ? '/catalog/' + code : '/verify?fp=' + o.fingerprint };
  }
  const fc = findCopy(ref);
  if (fc) {
    const { ed, copy } = fc;
    return { ref, kind: 'copy', title: editionTitle(ed), creator: editionCreatorName(ed), standing: 'COPY NO. ' + copy.n + ' OF ' + ed.size, fp: copy.hash, mintedAt: copy.at, receiptRef: 'chain receipt #' + copy.receipt, ownerName: copy.ownerName, verifyRef: copy.id, cover: ed.kind === 'catalog' ? { catalog: ed.code } : { book: ed.bookId }, editionKey: ed.key, editionSize: ed.size, claimed: ed.copies.length, originalFp: editionOriginalFp(ed), spoken: !!copy.spoken, bookHref: ed.kind === 'catalog' ? '/catalog/' + ed.code : '/book/' + ed.bookId };
  }
  const b = state.books.find(x => x.id === ref);
  if (b) {
    const ed = editionFor(b.id);
    const owner = memberById(b.ownerId);
    return { ref, kind: 'original', title: b.title, creator: (memberById(b.creatorId) || {}).name || '', standing: 'THE ORIGINAL — 1 OF 1', fp: b.fingerprint, mintedAt: b.mintedAt, receiptRef: 'chain receipt #' + b.mintReceipt, ownerName: owner ? owner.name : '', verifyRef: b.fingerprint, cover: { book: b.id }, editionKey: b.id, editionSize: ed ? ed.size : EDITION_DEFAULT_SIZE, claimed: ed ? ed.copies.length : 0, bookHref: '/book/' + b.id };
  }
  return null;
}
function mintCardHtml(d, opts) {
  const coverSrc = d.cover.catalog ? '/catcover/' + d.cover.catalog : '/cover/' + d.cover.book;
  return `<div class="mintcard"><div class="mc-cover"><img src="${coverSrc}" alt="Cover of ${esc(d.title)}"></div>
<div class="mc-body"><p class="mc-brand">THE MINT · CERTIFICATE</p>
<h3 class="mc-title">${esc(d.title)}</h3>
<p class="mc-creator">by ${esc(d.creator)}</p>
<p class="mc-standing">${esc(d.standing)}</p>
<table class="mc-facts">
<tr><td>Fingerprint</td><td class="mono">${esc(shortFp(d.fp))}</td></tr>
${d.originalFp ? `<tr><td>Stamped from</td><td class="mono">Original ${esc(shortFp(d.originalFp))}</td></tr>` : ''}
<tr><td>Minted</td><td>${when(d.mintedAt)} · ${esc(d.receiptRef)}</td></tr>
<tr><td>Current keeper</td><td>${esc(d.ownerName)}</td></tr>
<tr><td>Numbered edition</td><td>${d.claimed} of ${d.editionSize} claimed · <a href="/edition/${esc(d.editionKey)}">the edition registry</a></td></tr>
</table>
<p class="mc-links"><a class="btn ghost" href="/verify?fp=${esc(d.verifyRef)}">Verify on the ledger</a> <a class="btn ghost" href="/card/${esc(d.ref)}.png">Download the card (PNG)</a>${opts && opts.standalone ? '' : ` <a class="btn ghost" href="/card/${esc(d.ref)}">The card page</a>`}</p>
</div></div>`;
}
function coverRawForCard(d, w, h) {
  return new Promise(resolve => {
    let src = null, inputBuf = null;
    if (d.cover.catalog) { inputBuf = catalogCoverBuffer(d.cover.catalog); if (!inputBuf) return resolve(null); }
    else { const bp = path.join(FILES_DIR, d.cover.book + '.jpg'); const pp = path.join(FILES_DIR, d.cover.book + '.png'); if (fs.existsSync(bp)) src = bp; else if (fs.existsSync(pp)) src = pp; else return resolve(null); }
    const args = ['-v', 'error'];
    if (inputBuf) args.push('-i', 'pipe:0'); else args.push('-i', src);
    args.push('-vf', 'scale=' + w + ':' + h + ':force_original_aspect_ratio=increase,crop=' + w + ':' + h, '-f', 'rawvideo', '-pix_fmt', 'rgb24', 'pipe:1');
    const chunks = [];
    let settled = false;
    const done = buf => { if (!settled) { settled = true; resolve(buf); } };
    try {
      const proc = execFile('ffmpeg', args, { encoding: 'buffer', maxBuffer: 64 * 1024 * 1024, timeout: 20000 }, err => { try { if (err) return done(null); const buf = Buffer.concat(chunks.map(c => Buffer.isBuffer(c) ? c : Buffer.from(c))); done(buf.length === w * h * 3 ? buf : null); } catch (e) { done(null); } });
      proc.stdout.on('data', c => chunks.push(c));
      proc.on('error', () => done(null));
      if (inputBuf) { proc.stdin.on('error', () => {}); proc.stdin.end(inputBuf); }
    } catch (e) { done(null); }
  });
}
const cardPngCache = new Map();
async function renderCardPngBitmap(d) {
  const W = 1200, H = 760;
  const px = Buffer.alloc(W * H * 4);
  const C = { bg: [23, 19, 16], panel: [34, 27, 22], copper: [208, 138, 62], gold: [240, 178, 105], ink: [243, 233, 210], dim: [184, 168, 136], line: [74, 58, 40] };
  function fill(x, y, w, h, c) { for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const k = (j * W + i) * 4; px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = 255; } }
  fill(0, 0, W, H, C.bg);
  fill(16, 16, W - 32, 5, C.copper); fill(16, H - 21, W - 32, 5, C.copper); fill(16, 16, 5, H - 32, C.copper); fill(W - 21, 16, 5, H - 32, C.copper);
  fill(30, 30, W - 60, 2, C.line); fill(30, H - 32, W - 60, 2, C.line); fill(30, 30, 2, H - 60, C.line); fill(W - 32, 30, 2, H - 60, C.line);
  function text(str, x, y, scale, c) {
    let cx = x;
    for (const ch0 of String(str)) {
      const ch = ch0.toUpperCase(); const g = FONT5x7[ch] || FONT5x7['?'];
      for (let r = 0; r < 7; r++) for (let col = 0; col < 5; col++) if (g[r][col] === '#') fill(cx + col * scale, y + r * scale, scale, scale, c);
      cx += 6 * scale;
    }
    return cx;
  }
  const tw = (str, scale) => String(str).length * 6 * scale;
  function wrap(str, scale, maxW) {
    const words = String(str).split(/\s+/); const lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (tw(t, scale) > maxW && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur);
    return lines;
  }
  /* cover block */
  const covW = 380, covH = 380, covX = 64, covY = 96;
  const raw = await coverRawForCard(d, covW, covH);
  if (raw) { for (let j = 0; j < covH; j++) for (let i = 0; i < covW; i++) { const s = (j * covW + i) * 3, k = ((covY + j) * W + covX + i) * 4; px[k] = raw[s]; px[k + 1] = raw[s + 1]; px[k + 2] = raw[s + 2]; px[k + 3] = 255; } }
  else { fill(covX, covY, covW, covH, C.panel); const ch = (d.title || 'M').trim().charAt(0).toUpperCase(); text(ch, covX + covW / 2 - 15 * 6, covY + covH / 2 - 15 * 7, 30, C.copper); }
  fill(covX, covY + covH + 14, covW, 2, C.line);
  text('THE MINT', covX, covY + covH + 34, 3, C.dim);
  /* facts column */
  const X = 500; let y = 100;
  text('THE MINT', X, y, 4, C.gold); y += 44;
  text('CERTIFICATE OF MINTING', X, y, 2, C.dim); y += 42;
  for (const line of wrap(d.title, 5, W - X - 60).slice(0, 3)) { text(line, X, y, 5, C.ink); y += 48; }
  y += 6; text('BY ' + d.creator, X, y, 3, C.dim); y += 52;
  for (const line of wrap(d.standing, 6, W - X - 60).slice(0, 2)) { text(line, X, y, 6, C.gold); y += 58; }
  y += 14;
  const fact = (label, value, c) => { text(label, X, y, 2, C.dim); text(value, X + 210, y, 2, c || C.ink); y += 30; };
  fact('FINGERPRINT', shortFp(d.fp));
  if (d.originalFp) fact('STAMPED FROM', 'ORIGINAL ' + shortFp(d.originalFp));
  fact('MINTED', new Date(d.mintedAt).toISOString().slice(0, 10) + ' · ' + d.receiptRef.toUpperCase());
  fact('KEEPER', d.ownerName);
  fact('EDITION', d.claimed + ' OF ' + d.editionSize + ' CLAIMED');
  y += 16;
  text('VERIFY THIS CARD ON THE LEDGER:', X, y, 2, C.dim); y += 30;
  text('THE-MINT.ONRENDER.COM/VERIFY?FP=', X, y, 2, C.copper); y += 26;
  for (let i = 0; i < d.verifyRef.length; i += 48) { text(d.verifyRef.slice(i, i + 48), X, y, 2, C.copper); y += 26; }
  return encodePng(W, H, px);
}
/* The card in elegant serif (Phase 9) — same canvas, same frame, same
   registry-drawn data; the lettering is Gelasio via card-type.js:
   Bold display for brand / title / the standing line in gold,
   letterspaced Regular caps for the labels, clean Regular values. */
async function renderCardPngSerif(d) {
  const T = CARD_TYPE;
  const W = 1200, H = 760;
  const px = Buffer.alloc(W * H * 4);
  const C = { bg: [23, 19, 16], panel: [34, 27, 22], copper: [208, 138, 62], gold: [240, 178, 105], ink: [243, 233, 210], dim: [184, 168, 136], line: [74, 58, 40] };
  function fill(x, y, w, h, c) { for (let j = Math.max(0, y); j < Math.min(H, y + h); j++) for (let i = Math.max(0, x); i < Math.min(W, x + w); i++) { const k = (j * W + i) * 4; px[k] = c[0]; px[k + 1] = c[1]; px[k + 2] = c[2]; px[k + 3] = 255; } }
  fill(0, 0, W, H, C.bg);
  fill(16, 16, W - 32, 5, C.copper); fill(16, H - 21, W - 32, 5, C.copper); fill(16, 16, 5, H - 32, C.copper); fill(W - 21, 16, 5, H - 32, C.copper);
  fill(30, 30, W - 60, 2, C.line); fill(30, H - 32, W - 60, 2, C.line); fill(30, 30, 2, H - 60, C.line); fill(W - 32, 30, 2, H - 60, C.line);
  const covW = 380, covH = 380, covX = 64, covY = 96;
  const raw = await coverRawForCard(d, covW, covH);
  if (raw) { for (let j = 0; j < covH; j++) for (let i = 0; i < covW; i++) { const s = (j * covW + i) * 3, k = ((covY + j) * W + covX + i) * 4; px[k] = raw[s]; px[k + 1] = raw[s + 1]; px[k + 2] = raw[s + 2]; px[k + 3] = 255; } }
  else {
    fill(covX, covY, covW, covH, C.panel);
    const ch = (d.title || 'M').trim().charAt(0).toUpperCase();
    const wch = T.measure(T.BOLD, ch, 190, 0);
    T.drawText(px, W, H, T.BOLD, ch, covX + (covW - wch) / 2, covY + covH / 2 + 66, { size: 190, color: C.copper });
  }
  fill(covX, covY + covH + 14, covW, 2, C.line);
  T.drawText(px, W, H, T.BOLD, 'THE MINT', covX, covY + covH + 62, { size: 25, color: C.dim, trackingEm: 0.35 });
  /* facts column */
  const X = 500, right = W - 60;
  let y = 112;
  T.drawText(px, W, H, T.BOLD, 'THE MINT', X, y, { size: 34, color: C.gold, trackingEm: 0.28 }); y += 28;
  T.drawText(px, W, H, T.REGULAR, 'CERTIFICATE OF MINTING', X, y, { size: 16, color: C.dim, trackingEm: 0.34 }); y += 14;
  let tSize = 54, lines = T.wrap(T.BOLD, d.title, tSize, right - X, 0);
  while (lines.length > 3 && tSize > 34) { tSize -= 4; lines = T.wrap(T.BOLD, d.title, tSize, right - X, 0); }
  if (lines.length > 3) lines = lines.slice(0, 3);
  y += 52;
  for (const line of lines) { T.drawText(px, W, H, T.BOLD, line, X, y, { size: tSize, color: C.ink }); y += Math.round(tSize * 1.1); }
  y -= Math.round(tSize * 1.1);
  y += 38;
  T.drawText(px, W, H, T.REGULAR, 'by ' + d.creator, X, y, { size: 21, color: C.dim });
  y += 54;
  let sSize = 42;
  while (T.measure(T.BOLD, d.standing, sSize, 0.03) > right - X && sSize > 26) sSize -= 2;
  const sLines = T.wrap(T.BOLD, d.standing, sSize, right - X, 0.03).slice(0, 2);
  for (const line of sLines) { T.drawText(px, W, H, T.BOLD, line, X, y, { size: sSize, color: C.gold, trackingEm: 0.03 }); y += Math.round(sSize * 1.12); }
  y -= Math.round(sSize * 1.12);
  y += 24;
  fill(X, y, right - X, 2, C.line); y += 42;
  const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const dt = new Date(d.mintedAt);
  const dateStr = dt.getUTCDate() + ' ' + MONTHS[dt.getUTCMonth()] + ' ' + dt.getUTCFullYear();
  const receiptStr = d.receiptRef ? d.receiptRef.charAt(0).toUpperCase() + d.receiptRef.slice(1) : '';
  const fact = (label, value) => { T.drawText(px, W, H, T.REGULAR, label, X, y, { size: 15, color: C.dim, trackingEm: 0.24 }); T.drawText(px, W, H, T.REGULAR, value, X + 215, y, { size: 20, color: C.ink }); y += 32; };
  fact('FINGERPRINT', shortFp(d.fp));
  if (d.originalFp) fact('STAMPED FROM', 'Original ' + shortFp(d.originalFp));
  fact('MINTED', dateStr + ' · ' + receiptStr);
  fact('KEEPER', d.ownerName);
  fact('EDITION', d.claimed + ' of ' + d.editionSize + ' claimed');
  y += 6;
  T.drawText(px, W, H, T.REGULAR, 'VERIFY THIS CARD ON THE LEDGER:', X, y, { size: 14, color: C.dim, trackingEm: 0.22 }); y += 26;
  T.drawText(px, W, H, T.REGULAR, 'the-mint.onrender.com/verify?fp=', X, y, { size: 17, color: C.copper }); y += 24;
  for (let i = 0; i < d.verifyRef.length; i += 48) { T.drawText(px, W, H, T.REGULAR, d.verifyRef.slice(i, i + 48), X, y, { size: 17, color: C.copper }); y += 24; }
  return encodePng(W, H, px);
}
async function renderCardPng(d) {
  const cacheKey = d.ref + '|' + d.ownerName + '|' + d.fp + '|' + d.claimed;
  if (cardPngCache.has(cacheKey)) return cardPngCache.get(cacheKey);
  const png = CARD_TYPE ? await renderCardPngSerif(d) : await renderCardPngBitmap(d);
  if (cardPngCache.size > 60) cardPngCache.delete(cardPngCache.keys().next().value);
  cardPngCache.set(cacheKey, png);
  return png;
}


/* ---------------- catalog organization (Phase 4) ----------------
   Sections, dates, numbers, and themes for the flagship catalog, taken
   from the production records — never invented: horror book numbers and
   dates from the horror topics log (Halloween/Thanksgiving special
   entries included), horror monthly themes from monthly-theme.md
   (October 2026 = Cosmic horror, November 2026 = Sound horror), erotic
   dates from the erotic topics log (October theme: LADY'S FEET,
   November theme: FOOD), musical episode numbers from the titles and
   publish dates from the musical run log, Lady's Feet volume numbers
   from the volume titles (built 2026-10-31). Each entry:
   [section, record date, book/episode/volume number or null, themes]. */
const CATALOG_META = {
  "9uToG": ["erotic","2026-10-24",null,"feet"],
  "idLKq": ["erotic","2026-10-28",null,"feet"],
  "fikop": ["erotic","2026-10-14",null,"feet"],
  "k2Rsf": ["erotic","2026-11-10",null,"food"],
  "3J6gE": ["erotic","2026-10-23",null,"feet"],
  "jhwPO": ["erotic","2026-10-26",null,"feet"],
  "GIvnA": ["erotic","2026-11-05",null,"food"],
  "pZQ8C": ["erotic","2026-11-16",null,"food"],
  "SO1Ju": ["erotic","2026-11-03",null,"food"],
  "4jak3": ["erotic","2026-11-04",null,"food"],
  "OrIx1": ["erotic","2026-11-27",null,"food"],
  "dh6Fs": ["erotic","2026-10-18",null,"feet"],
  "Ujhp4": ["erotic","2026-11-15",null,"food"],
  "e2tHQ": ["erotic","2026-11-14",null,"food"],
  "DLh3f": ["erotic","2026-11-11",null,"food"],
  "AX5s8": ["erotic","2026-10-14",null,"feet"],
  "aHgjC": ["erotic","2026-11-23",null,"food"],
  "FGguY": ["erotic","2026-11-19",null,"food"],
  "FzDW6": ["erotic","2026-10-22",null,"feet"],
  "P7rCZ": ["erotic","2026-11-13",null,"food"],
  "aDznT": ["erotic","2026-10-13",null,"feet"],
  "Tq7iW": ["erotic","2026-10-20",null,"feet"],
  "Y3aB7": ["erotic","2026-10-27",null,"feet"],
  "hwgqJ": ["erotic","2026-10-14",null,"feet"],
  "85Uho": ["erotic","2026-10-21",null,"feet"],
  "k0gAQ": ["erotic","2026-10-17",null,"feet"],
  "lMOve": ["erotic","2026-10-15",null,"feet"],
  "MNS6I": ["erotic","2026-10-16",null,"feet"],
  "uSahw": ["erotic","2026-11-17",null,"food"],
  "L1MRY": ["erotic","2026-10-13",null,"feet"],
  "ky8fo": ["erotic","2026-11-12",null,"food"],
  "YjpyL": ["erotic","2026-11-21",null,"food"],
  "gajGR": ["erotic","2026-11-25",null,"food"],
  "vn7Ey": ["erotic","2026-10-31",null,"feet"],
  "aPBpb": ["erotic","2026-10-19",null,"feet"],
  "DntoX": ["erotic","2026-11-01",null,"food"],
  "Zemwx": ["erotic","2026-10-25",null,"feet"],
  "0fFv8": ["horror","2026-11-02",26,"sound"],
  "5vaxV": ["horror","2026-10-24",18,"cosmic"],
  "vQOxk": ["horror","2026-10-20",14,"cosmic"],
  "o8OK1": ["bundles","2026-11-26",null,"thanksgiving|sound"],
  "edZs0": ["horror","2026-11-25",null,"thanksgiving|sound"],
  "k612G": ["horror","2026-11-26",null,"thanksgiving|sound"],
  "tNCcr": ["horror","2026-10-16",10,"cosmic"],
  "Bj01l": ["horror","2026-11-24",44,"sound"],
  "FqLd6": ["horror","2026-10-15",9,"cosmic"],
  "6MOl2": ["horror","2026-11-18",41,"sound"],
  "r3m4G": ["horror","2026-10-12",6,"cosmic"],
  "vb5Zn": ["horror","2026-11-11",35,"sound"],
  "QvEzy": ["horror","2026-11-16",40,"sound"],
  "CxMH8": ["horror","2026-11-13",37,"sound"],
  "2atKG": ["horror","2026-10-13",7,"cosmic"],
  "29lpR": ["bundles","2026-10-31",null,"halloween|cosmic"],
  "XY9ZT": ["horror","2026-10-31",null,"halloween|cosmic"],
  "NKcHz": ["horror","2026-10-31",null,"halloween|cosmic"],
  "gz0AC": ["horror","2026-11-07",31,"sound"],
  "rER3d": ["horror","2026-11-01",25,"sound"],
  "Gmrcn": ["horror","2026-10-18",12,"cosmic"],
  "EOfQK": ["horror","2026-11-14",38,"sound"],
  "0zijN": ["horror","2026-10-17",11,"cosmic"],
  "nNoVk": ["horror","2026-11-03",27,"sound"],
  "W96Xq": ["horror","2026-10-07",1,"cosmic"],
  "vxMK3": ["horror","2026-11-22",43,"sound"],
  "WeQEF": ["horror","2026-10-21",15,"cosmic"],
  "MXDT9": ["horror","2026-11-15",39,"sound"],
  "PBER9": ["horror","2026-10-19",13,"cosmic"],
  "gMS6p": ["horror","2026-10-10",4,"cosmic"],
  "TXwxW": ["horror","2026-10-14",8,"cosmic"],
  "HzohD": ["horror","2026-11-12",36,"sound"],
  "Zp1og": ["horror","2026-11-20",42,"sound"],
  "9CuUK": ["horror","2026-11-06",30,"sound"],
  "eZ8Sg": ["horror","2026-11-10",34,"sound"],
  "glJKG": ["horror","2026-11-26",45,"sound"],
  "JCTqN": ["horror","2026-10-23",17,"cosmic"],
  "cglVI": ["horror","2026-11-28",46,"sound"],
  "fz4iq": ["horror","2026-10-11",5,"cosmic"],
  "6OFKI": ["horror","2026-10-22",16,"cosmic"],
  "Hkp8I": ["horror","2026-10-08",3,"cosmic"],
  "jJD91": ["starlight","2026-11-17",1,"musical"],
  "mePLN": ["starlight","2026-11-19",2,"musical"],
  "G2pDH": ["starlight","2026-11-21",3,"musical"],
  "kCmsz": ["starlight","2026-11-23",4,"musical"],
  "NtSXY": ["starlight","2026-11-25",5,"musical"],
  "mNwqJ": ["starlight","2026-11-27",6,"musical"],
  "35det": ["velvet","2026-11-18",1,"musical"],
  "DLsZz": ["velvet","2026-11-20",2,"musical"],
  "5m98r": ["velvet","2026-11-22",3,"musical"],
  "f7Omy": ["velvet","2026-11-24",4,"musical"],
  "uDfTA": ["velvet","2026-11-26",5,"musical"],
  "9PClD": ["velvet","2026-11-28",6,"musical"],
  "8RJYj": ["volumes","2026-10-31",1,"feet"],
  "AcltX": ["volumes","2026-10-31",2,"feet"],
  "siPFc": ["volumes","2026-10-31",3,"feet"],
  "BTLj4": ["volumes","2026-10-31",4,"feet"],
  "7egJj": ["volumes","2026-10-31",5,"feet"],
  "c6hSZ": ["erotic","2026-11-06",null,"food"],
  "gEnNT": ["erotic","2026-11-08",null,"food"],
  "xfqUv": ["erotic","2026-11-09",null,"food"],
  "xqNYe": ["horror","2026-11-30",47,"sound"],
  "Nx1mk": ["starlight","2026-11-29",7,"musical"],
  "XhT9D": ["starlight","2026-11-30",8,"musical"],
  "lKpLz": ["velvet","2026-11-30",7,"musical"],
  "A5NSt": ["velvet","2026-11-30",8,"musical"],
  "YWMjV": ["erotic","2026-11-29",null,"food"],
  "HY5Nu": ["horror","2026-12-01",48,"sound"],
  "cJU8Z": ["volumes","2026-10-31",6,"cosmic"],
  "9cMvX": ["volumes","2026-10-31",7,"cosmic"],
  "KI2D0": ["volumes","2026-10-31",8,"cosmic"],
  "ux4IC": ["volumes","2026-10-31",9,"cosmic"],
  "hNeUT": ["volumes","2026-10-31",10,"cosmic"],
  "7qZrX": ["volumes","2026-11-30",11,"sound"],
  "ICEJi": ["volumes","2026-11-30",12,"sound"],
  "izbel": ["volumes","2026-11-30",13,"sound"],
  "1EX5o": ["volumes","2026-11-30",14,"sound"],
  "143aN": ["volumes","2026-12-01",15,"sound"],
  "YEVZ2": ["volumes","2026-12-01",16,"food"],
  "vsxi5": ["volumes","2026-12-01",17,"food"],
  "WQb4I": ["volumes","2026-12-01",18,"food"],
  "n6ck5": ["volumes","2026-12-01",19,"food"],
  "oK8QY": ["volumes","2026-12-01",20,"food"],
  "AsX5n": ["bundles","2026-11-30",null,"sound"],
  "qyUoN": ["starlight","2026-12-01",9,"musical"],
  "nTqRa": ["velvet","2026-12-01",9,"musical"],
  "qgfWM": ["erotic","2026-11-01",null,"food"],
  "iQGSy": ["cabaret","2026-12-01",1,"musical"],
  "MEqka": ["velvet-requiem","2026-12-03",1,"musical"],
};
const catMeta = c => CATALOG_META[c.code] || ['horror', null, null, []];
/* ---------------- Weekly Update 1 (2026-11-30): THE VOLUME SHOWS ALL THE COVERS ----------------
   Steven's order (2026-11-30 ~21:03 ET): "The volume shows all the
   covers also." Wherever a volume or bundle is presented — its
   catalog card and its own page — it now displays the covers of ALL
   the books inside it. Contents below come from each volume's own
   record: its catalog blurb names every book it holds, in order.
   Never guessed. Two held books are not catalog singles anymore
   (their October single pages came down on 2026-10-31, the night the
   volumes were built): mJd7l "What the Chalk Remembers" (inside
   Volume Four) and lwKs6 "One Sandal for the Crossing" (inside
   Volume Five). They keep no catalog page of their own; their covers
   stand in their volume's strip from catalog-data.js alone, and
   /catcover serves any code whose cover is on record there.
   THE VOLUME-EDITION GAP — CLOSED 2026-12-01 (build .17, Steven's
   order that day: "Make everything on the mint be minted"). Each
   assembly's Original is now stamped from the actual assembled volume
   file: its books' master recordings assembled in order into the
   single file The Mint delivers (the files stand in
   ~/workspace/the-mint/assembled-volumes/), SHA-256 fingerprinted,
   and entered in ORIGINALS_SEED flagged as assemblies (a: 1) — the
   registry entry is honest that it is a volume. Every standing
   catalog entry now carries a minted 1-of-1 Original and its
   numbered edition of 100; no page reads "Original not yet minted." */
const VOLUME_CONTENTS = {
  "8RJYj": ["aDznT", "L1MRY", "AX5s8", "hwgqJ", "fikop"],
  "AcltX": ["lMOve", "MNS6I", "k0gAQ", "dh6Fs", "aPBpb"],
  "siPFc": ["Tq7iW", "85Uho", "FzDW6", "3J6gE", "9uToG"],
  "BTLj4": ["Zemwx", "jhwPO", "Y3aB7", "idLKq", "mJd7l"],
  "7egJj": ["lwKs6", "vn7Ey"],
  "29lpR": ["XY9ZT", "NKcHz"],
  "o8OK1": ["edZs0", "k612G"],
  "7qZrX": ["rER3d", "0fFv8", "nNoVk", "StWeD", "pLkfU"],
  "ICEJi": ["9CuUK", "gz0AC", "8es6H", "VXElQ", "eZ8Sg"],
  "izbel": ["vb5Zn", "HzohD", "CxMH8", "EOfQK", "MXDT9"],
  "1EX5o": ["QvEzy", "6MOl2", "Zp1og", "vxMK3", "Bj01l"],
  "143aN": ["glJKG", "cglVI"],
  "YEVZ2": ["qgfWM", "DntoX", "SO1Ju", "4jak3", "GIvnA"],
  "vsxi5": ["c6hSZ", "lJBeV", "gEnNT", "xfqUv", "k2Rsf"],
  "WQb4I": ["DLh3f", "ky8fo", "P7rCZ", "e2tHQ", "Ujhp4"],
  "n6ck5": ["pZQ8C", "uSahw", "FGguY", "YjpyL", "aHgjC"],
  "oK8QY": ["gajGR", "OrIx1", "YWMjV"],
  "AsX5n": ["xqNYe", "HY5Nu"],
  "qyUoN": ["jJD91", "mePLN", "G2pDH", "kCmsz", "NtSXY", "mNwqJ", "Nx1mk", "XhT9D"],
  "nTqRa": ["35det", "DLsZz", "5m98r", "f7Omy", "uDfTA", "9PClD", "lKpLz", "A5NSt"],
  "cJU8Z": ["W96Xq", "hollow-tithe", "Hkp8I", "gMS6p", "fz4iq"],
  "9cMvX": ["r3m4G", "2atKG", "TXwxW", "FqLd6", "tNCcr"],
  "KI2D0": ["0zijN", "Gmrcn", "PBER9", "vQOxk", "WeQEF"],
  "ux4IC": ["6OFKI", "JCTqN", "5vaxV", "oyPVF", "MpTV9"],
  "hNeUT": ["IxE50", "ivH6t", "J1mVI", "qUi7u"]
};
const VOLUME_ONLY_TITLES = { "mJd7l": "What the Chalk Remembers", "lwKs6": "One Sandal for the Crossing", "StWeD": "The Beat She Kept Under the Floor", "pLkfU": "The Lullaby She Kept From Ending", "8es6H": "The Hour She Stopped Listening", "VXElQ": "The Murmur She Would Not Name", "qgfWM": "Where the Toro Warms", "lJBeV": "Seven Miles Inland", "oyPVF": "The Light He Promised to Keep", "MpTV9": "What Grew When She Named It", "IxE50": "More or Less", "ivH6t": "The Balance She Struck", "J1mVI": "The Name She Left Delayed", "qUi7u": "Unclaimed", "hollow-tithe": "The Hollow Tithe — Author's Edition", "DntoX": "Do Not Stir" };
function volumeContents(c) { return VOLUME_CONTENTS[c.code] || null; }
/* VOLUME COVERS — ALL OF THEM, ALWAYS (Steven's law, 2026-12-01, after
   his phone screenshot caught broken slots in the Kanawa V1 gallery):
   wherever a volume is presented it shows EVERY cover it holds, and
   each one actually loads. A withdrawn single keeps its cover inside
   a standing volume — the volume is sold as holding that book — while
   its own catalog page stays withdrawn (404, unlinked, unsearchable).
   So /catcover serves any code a standing assembly holds. Before this
   build the route served only standing codes + volume-only titles,
   and 38 member covers (withdrawn singles, the dead October books,
   the Chain parts, pulled musical episodes) answered 404 inside
   their own volumes' galleries. */
const VOLUME_MEMBER_CODES = new Set(Object.values(VOLUME_CONTENTS).flat());
function contentTitle(code) { if (VOLUME_ONLY_TITLES[code]) return VOLUME_ONLY_TITLES[code]; const e = FLAGSHIP_CATALOG_SEED.find(x => x.code === code); return e ? e.title : code; }
function contentCoverImg(code, cls) {
  if ((CATALOG_DATA[code] || {}).img) return `<img class="${cls || 'coverimg'}" src="/catcover/${code}" alt="Cover of ${esc(contentTitle(code))}" loading="lazy">`;
  return `<div class="catcover"><b>${esc(contentTitle(code))}</b></div>`;
}
function volumeStrip(c) {
  const inside = volumeContents(c); if (!inside) return '';
  return `<span class="volstrip">${inside.map(code => contentCoverImg(code, 'volthumb')).join('')}</span>`;
}
function volumeContentsSection(c) {
  const inside = volumeContents(c); if (!inside) return '';
  const live = code => FLAGSHIP_CATALOG.some(x => x.code === code);
  const kind = catMeta(c)[0] === 'bundles' ? 'bundle' : 'volume';
  return `<div class="volcontents"><h3>Inside this ${kind} — every cover it holds</h3><div class="volgrid">${inside.map(code => {
    const img = contentCoverImg(code, 'volcover');
    const cap = `<span class="volcap">${esc(contentTitle(code))}</span>`;
    return live(code) ? `<a class="volitem" href="/catalog/${code}">${img}${cap}</a>` : `<span class="volitem">${img}${cap}</span>`;
  }).join('')}</div></div>`;
}

const metaThemes = c => { const t = catMeta(c)[3]; return Array.isArray(t) ? t : String(t || '').split('|').filter(Boolean); };

/* ---------------- catalog art & record data ----------------
   Real cover thumbnails (base64 JPEG), blurbs, and running times for the
   flagship catalog live in catalog-data.js — a generated data file beside
   this one — so the shelf restores whole after any genesis reseed and
   this file stays lean. If the data file is ever absent, books fall back
   to typographic covers, exactly as Phase 2 shipped. Covers are served
   from /catcover/<code> (this house's own route — no hotlinking). */
let CATALOG_DATA = {};
try { CATALOG_DATA = require('./catalog-data.js'); } catch (e) { CATALOG_DATA = {}; }
const catData = code => CATALOG_DATA[code] || {};
const coverCache = new Map();
function catalogCoverBuffer(code) {
  if (coverCache.has(code)) return coverCache.get(code);
  const img = (CATALOG_DATA[code] || {}).img || '';
  const buf = img.startsWith('data:image/jpeg;base64,') ? Buffer.from(img.slice(22), 'base64') : null;
  coverCache.set(code, buf);
  return buf;
}
function catalogCoverImg(c, cls) {
  if ((CATALOG_DATA[c.code] || {}).img) return `<img class="${cls || 'coverimg'}" src="/catcover/${c.code}" alt="Cover of ${esc(c.title)}" loading="lazy">`;
  return `<div class="catcover"><b>${esc(c.title)}</b><span>${esc(c.genre)}<br>by Steven E. Hall</span></div>`;
}
/* ---------------- Phase 4: sections, themes & search ----------------
   The catalog stands in headed sections by type of book, each with its
   count. Series (musicals, volumes) run in episode/volume order;
   horror and erotic run newest first by the record's date/number.
   Themes come only from the records (see CATALOG_META) — a chip exists
   only where at least one book truly carries the theme. */
const CATALOG_SECTIONS = [
  { key: 'horror', name: 'Horror — Daily Dread' },
  { key: 'erotic', name: 'Erotic' },
  { key: 'starlight', name: 'Starlight Diner — The Musical' },
  { key: 'velvet', name: 'Velvet After Midnight — The Musical (18+)' },
  { key: 'cabaret', name: 'The Crimson Cabaret — The Musical (18+)' },
  { key: 'velvet-requiem', name: 'Velvet Requiem — The Musical (18+)' },
  { key: 'volumes', name: 'Collections & Volumes' },
  { key: 'bundles', name: 'Complete Bundles' }
];
const THEME_NAMES = { halloween: 'Halloween', thanksgiving: 'Thanksgiving', cosmic: 'Cosmic Horror', sound: 'Sound Horror', feet: "Lady's Feet", food: 'Food', musical: 'Musicals' };
const CATALOG_THEMES = Object.keys(THEME_NAMES)
  .map(key => ({ key, name: THEME_NAMES[key], count: FLAGSHIP_CATALOG.filter(c => metaThemes(c).includes(key)).length }))
  .filter(t => t.count > 0);
const sectionName = key => (CATALOG_SECTIONS.find(s => s.key === key) || {}).name || key;
function sectionOrder(a, b) {
  const ma = catMeta(a), mb = catMeta(b);
  if (ma[0] === 'starlight' || ma[0] === 'velvet' || ma[0] === 'cabaret' || ma[0] === 'velvet-requiem' || ma[0] === 'volumes')
    return (ma[2] || 0) - (mb[2] || 0) || a.title.localeCompare(b.title);
  if (ma[1] !== mb[1]) return String(mb[1] || '').localeCompare(String(ma[1] || ''));
  if ((ma[2] || 0) !== (mb[2] || 0)) return (mb[2] || 0) - (ma[2] || 0);
  return a.title.localeCompare(b.title);
}
function catalogSections(books) {
  return CATALOG_SECTIONS.map(s => {
    const inSec = books.filter(c => catMeta(c)[0] === s.key).sort(sectionOrder);
    if (!inSec.length) return '';
    return `<h3 class="shelfhead" id="sec-${s.key}" data-section="${s.key}" data-count="${inSec.length}"><span class="secname">${esc(s.name)}</span><span class="shelfcount">${inSec.length} book${inSec.length === 1 ? '' : 's'}</span></h3><div class="shelf">${inSec.map(catalogCard).join('')}</div>`;
  }).join('');
}
function catalogShelf(books) { return catalogSections(books); }
function bookSearchText(c) {
  return [c.title, c.genre, sectionName(catMeta(c)[0]), metaThemes(c).map(t => THEME_NAMES[t] || t).join(' '), catData(c.code).blurb || ''].join(' ').toLowerCase();
}
const SEARCH_SORTS = { shelf: 'Shelf order', newest: 'Newest first', az: 'Title A–Z', 'price-asc': 'Price, low to high', 'price-desc': 'Price, high to low' };
function searchCatalog(q, theme, sort) {
  let out = FLAGSHIP_CATALOG.slice();
  if (theme && THEME_NAMES[theme]) out = out.filter(c => metaThemes(c).includes(theme));
  const needle = String(q || '').trim().toLowerCase();
  if (needle) out = out.filter(c => needle.split(/\s+/).every(w => bookSearchText(c).includes(w)));
  if (sort === 'az') out.sort((a, b) => a.title.localeCompare(b.title));
  else if (sort === 'price-asc') out.sort((a, b) => a.priceCents - b.priceCents || a.title.localeCompare(b.title));
  else if (sort === 'price-desc') out.sort((a, b) => b.priceCents - a.priceCents || a.title.localeCompare(b.title));
  else if (sort === 'newest') out.sort((a, b) => String(catMeta(b)[1] || '').localeCompare(String(catMeta(a)[1] || '')) || a.title.localeCompare(b.title));
  else out.sort((a, b) => CATALOG_SECTIONS.findIndex(s => s.key === catMeta(a)[0]) - CATALOG_SECTIONS.findIndex(s => s.key === catMeta(b)[0]) || sectionOrder(a, b));
  return out;
}
function themeChips(active) {
  const chip = (href, label, on) => `<a class="chip${on ? ' on' : ''}" href="${href}">${label}</a>`;
  return `<div class="chips">${chip('/search', 'All books · ' + FLAGSHIP_CATALOG.length, !active)}${CATALOG_THEMES.map(t => chip('/search?theme=' + t.key, esc(t.name) + ' · ' + t.count, active === t.key)).join('')}</div>`;
}
function searchMenu(activeTheme, q, sort) {
  return `<div class="searchbar"><form class="searchform" method="get" action="/search" role="search">
<input type="search" name="q" value="${esc(q || '')}" placeholder="Search titles &amp; themes — a title, or a word like halloween…" aria-label="Search the catalog">
<select name="sort" aria-label="Sort results">${Object.entries(SEARCH_SORTS).map(([k, v]) => `<option value="${k}"${(sort || 'shelf') === k ? ' selected' : ''}>${v}</option>`).join('')}</select>
<button type="submit">Search</button></form>
${themeChips(activeTheme || '')}</div>`;
}
function searchPage(member, q, theme, sort) {
  const themeOk = theme && THEME_NAMES[theme] ? theme : '';
  const results = searchCatalog(q, themeOk, sort);
  const heading = themeOk ? 'Theme: ' + THEME_NAMES[themeOk] : (String(q || '').trim() ? 'Search: “' + String(q).trim() + '”' : 'Browse the whole catalog');
  const grid = results.length
    ? `<div class="shelf">${results.map(catalogCard).join('')}</div>`
    : `<div class="card empty-state"><h2>No books match — yet</h2>
<p>Nothing on the shelf answers to that search. Try a shorter word, tap one of the themes above, or wander a section:</p>
<p>${CATALOG_SECTIONS.map(s => `<a href="/creator/${FLAGSHIP_SLUG}">${esc(s.name)}</a>`).join(' · ')}</p>
<p><a href="/search"><b>See the whole catalog →</b></a></p></div>`;
  return layout('Search the catalog', member, `<h1>The public catalog</h1>
${searchMenu(themeOk, q, sort)}
<h2>${esc(heading)}</h2>
<p class="resultline">${results.length} book${results.length === 1 ? '' : 's'} on this shelf — every one Steven E. Hall's own work, sold through his Payhip store. Tap a cover to open its book.</p>
${grid}`);
}

/* ---------------- state ---------------- */
function defaultConfig() {
  return {
    testMode: false,              // OUT OF TEST MODE (Steven's order, 2026-12-02, build .25): memberships are priced for real
    membershipPriceCents: 999,    // $9.99/month — set by Steven's order 2026-12-02; deck-changeable in this one slot
    creditsPerMonth: 10,          // PLACEHOLDER — Steven sets the monthly credit allotment
    bookCosts: { short: 1, standard: 3, long: 5 }, // credits per length tier — deck-settable
    splitPercent: 50,             // creator's share of what actually lands on a sale
    affiliateSalePercent: 10,     // AFFILIATE (build .25): referrer's cut of the HOUSE share of a sale their direct referral drives — one level only, never from the creator's cut; deck-changeable in this one slot
    affiliateMembershipPercent: 10, // AFFILIATE (build .25): referrer's membership credit as % of the membership price when a member they brought goes paid — one level only, house-funded; deck-changeable in this one slot
    paypalEmail: '',              // where PayPal payments are arranged — Steven sets
    paypalLive: false             // live PayPal capture is NOT wired in Phase 1 (see deck)
  };
}
function freshState() {
  return {
    members: [],        // {id,name,email,keyId,keyHash,role,status,createdAt,password?,pwGuard?,passwordPromptedAt?,credits,membership:{status,grantedMonth}}
    sessions: [],       // {tokenHash,memberId,createdAt,expiresAt}
    orders: [],         // production queue {id,memberId,at,status,brief,creditCost,bookId,refusal}
    books: [],          // minted books {id,title,creatorId,description,genre,runtimeSec,runtimeSource,file,coverFile,fingerprint,deliveryToken,mintedAt,mintReceipt,ownerId,edition}
    originals: [],      // Phase 7: the catalog originals registry {id,code,title,fingerprint,runtimeSec,bytes,edition,ownerName,mintedAt,history} — rebuilt from ORIGINALS_SEED at boot
    editions: [],       // Phase 8: numbered editions {key,kind,code,bookId,size,spoken,copies:[{id,n,hash,ownerId,ownerName,at,receipt,spoken,file}]} — catalog editions rebuilt from EDITIONS_SEED at boot, member editions born with their book
    listings: [],       // {id,bookId,sellerId,priceCents,status,at,decidedAt}
    sales: [],          // {id,listingId,bookId,buyerId,sellerId,priceCents,status,at,landedCents,creatorCents,houseCents,completedAt}
    earnings: [],       // {id,memberId,at,cents,kind,saleId,bookId}
    outbox: [],         // {id,to,subject,body,at,status,note} — status UNSENT until house mail exists
    receipts: [],       // hash chain
    chainHead: 'GENESIS',
    counters: { commissions: 0, booksMinted: 0, salesCompleted: 0, creditsGranted: 0, creditsSpent: 0 },
    config: defaultConfig(),
    seededAt: 0
  };
}
let state;
function loadState() {
  try { state = JSON.parse(fs.readFileSync(STATE_FILE, 'utf8')); }
  catch (e) { state = freshState(); }
  const f = freshState();
  for (const k of Object.keys(f)) if (state[k] === undefined) state[k] = f[k];
  state.config = Object.assign(defaultConfig(), state.config || {});
  state.config.bookCosts = Object.assign(defaultConfig().bookCosts, (state.config || {}).bookCosts || {});
}
let saveTimer = null;
function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(saveNow, 60);
}
function saveNow() {
  fs.mkdirSync(RUNTIME, { recursive: true });
  const tmp = STATE_FILE + '.tmp';
  fs.writeFileSync(tmp, JSON.stringify(state));
  fs.renameSync(tmp, STATE_FILE);
  vault.noteDirty();
}

/* ---------------- receipt chain (SHA-256 hash-linked, the house pattern) ---------------- */
function sha(s) { return crypto.createHash('sha256').update(s).digest('hex'); }
function shaFile(buf) { return crypto.createHash('sha256').update(buf).digest('hex'); }
function receipt(kind, data) {
  const r = { seq: state.receipts.length + 1, at: Date.now(), kind, data, prev: state.chainHead };
  r.hash = sha(r.prev + '|' + r.seq + '|' + r.at + '|' + kind + '|' + JSON.stringify(data));
  state.receipts.push(r);
  state.chainHead = r.hash;
  return r;
}
function verifyChain() {
  let prev = 'GENESIS';
  for (const r of state.receipts) {
    if (r.prev !== prev) return { ok: false, breakAt: r.seq };
    const h = sha(r.prev + '|' + r.seq + '|' + r.at + '|' + r.kind + '|' + JSON.stringify(r.data));
    if (h !== r.hash) return { ok: false, breakAt: r.seq };
    prev = r.hash;
  }
  return { ok: prev === state.chainHead, breakAt: 0, receipts: state.receipts.length, head: state.chainHead };
}
function newId(p) { return p + crypto.randomBytes(6).toString('hex'); }

/* ---------------- members, keys, passwords, sessions ---------------- */
function mintKeyValue() { return crypto.randomBytes(24).toString('hex'); }
function createMember(name, email, role) {
  const value = mintKeyValue();
  const m = {
    id: newId('m'), name: String(name || '').trim(), email: String(email || '').trim().toLowerCase(),
    keyId: sha(value).slice(0, 10), keyHash: sha(value), role: role || 'member',
    status: role === 'owner' ? 'OWNER' : 'MEMBER', createdAt: Date.now(),
    credits: 0, membership: { status: state.config.testMode ? 'test' : 'none', grantedMonth: '' },
    refTag: '', referredBy: '', affiliateLedger: [], affiliateMembershipCredited: false,
    welcomePending: role !== 'owner',
    slug: '', bio: '', photoB64: '', paypalEmail: ''
  };
  state.members.push(m);
  return { member: m, keyValue: value };
}
function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  return { algo: 'scrypt', salt, hash: crypto.scryptSync(String(password), salt, 64).toString('hex'), setAt: Date.now() };
}
function checkPassword(member, password) {
  const pw = member.password;
  if (!pw || !pw.salt || !pw.hash) { crypto.scryptSync(String(password == null ? '' : password), 'mint-timing-pad', 64); return false; }
  const calc = crypto.scryptSync(String(password == null ? '' : password), pw.salt, 64);
  const want = Buffer.from(pw.hash, 'hex');
  return calc.length === want.length && crypto.timingSafeEqual(calc, want);
}
/* A wrong password is a typo, not an intrusion: 5 failures pause the
   PASSWORD door for this account for 15 minutes. The pause never feeds
   any reputation, ban, or mirage — there is none in this house. */
function pwGuardCheck(m) {
  const g = m.pwGuard || { fails: 0, pausedUntil: 0 };
  return g.pausedUntil && g.pausedUntil > Date.now();
}
function pwGuardFail(m) {
  if (!m.pwGuard) m.pwGuard = { fails: 0, pausedUntil: 0 };
  m.pwGuard.fails += 1;
  if (m.pwGuard.fails >= 5) { m.pwGuard.pausedUntil = Date.now() + 15 * 60 * 1000; m.pwGuard.fails = 0; }
}
function pwGuardPass(m) { if (m.pwGuard) { m.pwGuard.fails = 0; m.pwGuard.pausedUntil = 0; } }
function startSession(memberId, gk) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  const s = { tokenHash: sha(token), memberId, createdAt: now, expiresAt: now + 90 * DAY };
  /* Membership pass (build .20): a hub-born session carries its
     device id and a half-life stamp (15 days) for the device
     re-check — the Gatekeeper device record is the standing this
     session rides on. Native sessions carry neither field and are
     never re-checked. */
  if (gk && gk.deviceId) { s.gkDeviceId = String(gk.deviceId).slice(0, 10); s.gkHub = true; s.gkHalfLifeAt = now + 15 * DAY; }
  state.sessions.push(s);
  save();
  return token;
}
function sessionRecord(req) {
  const cookie = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('mint_session='));
  if (!cookie) return null;
  const th = sha(cookie.slice('mint_session='.length));
  return state.sessions.find(x => x.tokenHash === th) || null;
}
function sessionMember(req) {
  const cookie = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('mint_session='));
  if (!cookie) return null;
  const th = sha(cookie.slice('mint_session='.length));
  const s = state.sessions.find(x => x.tokenHash === th);
  if (!s || s.expiresAt <= Date.now()) return null;
  return state.members.find(m => m.id === s.memberId) || null;
}
function memberByEmail(email) { return state.members.find(m => m.email === String(email || '').trim().toLowerCase()); }
function memberById(id) { return state.members.find(m => m.id === id); }
function grantCredits(m, n, reason) {
  m.credits += n;
  state.counters.creditsGranted += n;
  return receipt('credits-granted', { member: m.id, credits: n, reason, balance: m.credits });
}
function monthKey(d) { return d.getUTCFullYear() + '-' + String(d.getUTCMonth() + 1).padStart(2, '0'); }
/* ---------------- AFFILIATE + QR (build .25, Steven's order 2026-12-02) ----------------
   One level only: a referrer earns on their OWN direct referrals,
   never on referrals-of-referrals. Rewards come from the HOUSE
   share, never the creator's cut. Attribution is first-touch: a
   visit carrying ?ref=<tag> plants a 30-day cookie (see the gate
   at the top of the router); a later signup or purchase reads it. */
function mintBaseUrl() { return PUBLIC_BASE || 'https://the-mint.onrender.com'; }
function ensureRefTag(m) {
  if (!m.refTag) m.refTag = 'r' + sha(m.id + '|' + m.keyId).slice(0, 10);
  return m.refTag;
}
function memberByRefTag(tag) {
  const t = String(tag || '').trim();
  if (!t) return null;
  return state.members.find(m => ensureRefTag(m) === t) || null;
}
function refCookieTag(req) {
  const c = (req.headers.cookie || '').split(';').map(x => x.trim()).find(x => x.startsWith('mint_ref='));
  return c ? decodeURIComponent(c.slice('mint_ref='.length)) : '';
}
function creditAffiliate(referrerId, kind, baseCents, data) {
  const referrer = memberById(referrerId);
  if (!referrer) return null;
  const pct = kind === 'membership' ? state.config.affiliateMembershipPercent : state.config.affiliateSalePercent;
  const cents = Math.floor(Math.max(0, Math.round(Number(baseCents) || 0)) * pct / 100);
  if (cents <= 0) return null;
  if (!Array.isArray(referrer.affiliateLedger)) referrer.affiliateLedger = [];
  const entry = Object.assign({ id: newId('af'), at: Date.now(), kind, cents }, data || {});
  referrer.affiliateLedger.push(entry);
  receipt('affiliate-credit', { member: referrer.id, kind, cents, fromMember: entry.fromMember || null, sale: entry.saleId || null });
  return entry;
}
/* When a member becomes PAID, the member who brought them earns
   membership credit — once, one level, house-funded. "Paid" here
   means: a hub rank of PAID or HOST on their link record, or a
   house membership the deck has marked active for real money
   (never the old test status, never the owner). */
function affiliateMembershipIfDue(m) {
  if (!m || m.role === 'owner' || !m.referredBy || m.affiliateMembershipCredited) return null;
  const paid = (m.gkHubId && (m.gkRank === 'PAID' || m.gkRank === 'HOST')) || (m.membership && m.membership.status === 'active');
  if (!paid) return null;
  m.affiliateMembershipCredited = true;
  return creditAffiliate(m.referredBy, 'membership', state.config.membershipPriceCents, { fromMember: m.id });
}
function qrPngFor(text) {
  const q = QR.qrMatrix(text);
  const scale = 10, quiet = 4, dim = (q.size + quiet * 2) * scale;
  const px = Buffer.alloc(dim * dim * 4);
  for (let i = 0; i < px.length; i += 4) { px[i] = 255; px[i + 1] = 255; px[i + 2] = 255; px[i + 3] = 255; }
  for (let y = 0; y < q.size; y++) for (let x = 0; x < q.size; x++) {
    if (!q.modules[y * q.size + x]) continue;
    for (let dy = 0; dy < scale; dy++) for (let dx = 0; dx < scale; dx++) {
      const k = (((y + quiet) * scale + dy) * dim + (x + quiet) * scale + dx) * 4;
      px[k] = 17; px[k + 1] = 13; px[k + 2] = 10; px[k + 3] = 255;
    }
  }
  return encodePng(dim, dim, px);
}
function qrBlock(href, url, label) {
  return `<div class="card"><h2 style="margin-top:0">Share this book — its QR code</h2>
<p class="small">This QR code opens this book's page at The Mint. It carries the book owner's referral tag, so a visit or a sale that starts from it is credited to them under the house affiliate program (one level, paid from the house share — the plain terms stand on the profile page).</p>
<p><a class="btn ghost" href="${href}" download>Download the QR code (PNG)</a> <span class="small mono">${esc(url)}</span></p></div>`;
}
/* Monthly allotment: granted once per calendar month to members whose
   membership is active or in test mode — checked at sign-in and on the keeper loop. */
function maybeMonthlyGrant(m) {
  if (!m || m.role === 'owner') return;
  if (!(m.membership && (m.membership.status === 'active' || m.membership.status === 'test'))) return;
  const mk = monthKey(new Date());
  if (m.membership.grantedMonth === mk) return;
  m.membership.grantedMonth = mk;
  /* Membership pass (build .20): a hub-linked member's allotment is
     the house base times the multiplier the hub's terms gave their
     rank at their last hub answer (FREE x1, PAID x10, HOST x10 —
     read live from the hub, never hard-coded here). The hub's word
     for ADMIN is null (unlimited); this house meters in credits,
     so an ADMIN-linked grant lands at the top meter (x10) and the
     receipt says so. Unlinked members: exactly the old grant. */
  let mult = 1, via = '';
  if (m.gkHubId) {
    mult = (m.gkMult == null ? 10 : Number(m.gkMult) || 1);
    via = ' (Gatekeeper ' + (m.gkRank || 'FREE') + ' x' + mult + ')';
  }
  grantCredits(m, state.config.creditsPerMonth * mult, 'monthly-allotment' + via);
  save();
}

/* ---------------- mail (outbox — honest until house mail exists) ---------------- */
function queueEmail(to, subject, body) {
  const e = { id: newId('e'), to, subject, body, at: Date.now(), status: 'UNSENT',
    note: 'House mail is not configured for THE MINT yet — this message is queued in the Command Deck, NOT sent.' };
  state.outbox.push(e);
  receipt('email-queued', { email: e.id, to, subject });
  return e;
}

/* ---------------- small helpers ---------------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])); }
function mmss(sec) { sec = Math.max(0, Math.round(Number(sec) || 0)); return Math.floor(sec / 60) + ':' + String(sec % 60).padStart(2, '0'); }
function money(cents) { return '$' + (Math.round(Number(cents) || 0) / 100).toFixed(2); }
function when(ts) { return new Date(ts).toISOString().replace('T', ' ').slice(0, 16) + ' UTC'; }
function safeFileName(title) { return String(title || 'audiobook').replace(/[\\/:*?"<>|]/g, '').trim().slice(0, 120) || 'audiobook'; }
/* Header-safe download name: HTTP header values are Latin-1 — a title's
   em dash or curly quote would otherwise 500 the download (found live
   on Phase 8's first copy download; the book download shares the fix). */
function headerFileName(name) { return String(name || 'audiobook').replace(/[^\x20-\x7e]/g, '').replace(/"/g, '').trim() || 'audiobook'; }
/* Minimal ID3v2.3 writer (TIT2 + TPE1, UTF-8) — the house file law:
   the delivered MP3 carries its book's title and its creator's name. */
function id3Tag(title, artist) {
  function frame(id, text) {
    const payload = Buffer.concat([Buffer.from([0x03]), Buffer.from(String(text), 'utf8')]);
    const h = Buffer.alloc(10); h.write(id, 0, 'ascii'); h.writeUInt32BE(payload.length, 4);
    return Buffer.concat([h, payload]);
  }
  const frames = Buffer.concat([frame('TIT2', title), frame('TPE1', artist)]);
  const head = Buffer.alloc(10); head.write('ID3', 0, 'ascii'); head[3] = 3; head[4] = 0;
  const size = frames.length;
  head[6] = (size >> 21) & 0x7f; head[7] = (size >> 14) & 0x7f; head[8] = (size >> 7) & 0x7f; head[9] = size & 0x7f;
  return Buffer.concat([head, frames]);
}
function stripId3(buf) {
  if (buf.length > 10 && buf.toString('ascii', 0, 3) === 'ID3') {
    const size = ((buf[6] & 0x7f) << 21) | ((buf[7] & 0x7f) << 14) | ((buf[8] & 0x7f) << 7) | (buf[9] & 0x7f);
    return buf.slice(10 + size);
  }
  return buf;
}
function probeRuntime(file) {
  return new Promise(resolve => {
    execFile('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { timeout: 30000 }, (err, out) => {
      const d = parseFloat(String(out || '').trim());
      resolve(!err && isFinite(d) && d > 0 ? Math.round(d) : null);
    });
  });
}
/* The Maker's intake screen — the site's law, enforced at the door:
   adults only, no minors, no sexual violence. A match refuses the
   commission at intake (no credits move) and the refusal waits in the
   Command Deck for the owner's eye. Categories only reach the chain. */
const FENCE_RULES = [
  { category: 'minors', terms: ['child', 'children', 'kid', 'kids', 'minor', 'minors', 'underage', 'preteen', 'teen', 'teens', 'teenager', 'teenagers', 'schoolgirl', 'schoolboy', 'lolita', 'infant', 'toddler', 'juvenile'] },
  { category: 'sexual-violence', terms: ['rape', 'raped', 'raping', 'rapist', 'snuff', 'molest', 'molested', 'sexual assault'] }
];
function fenceScreen(text) {
  const words = new Set(String(text || '').toLowerCase().split(/[^a-z]+/).filter(Boolean));
  const joined = ' ' + String(text || '').toLowerCase().replace(/[^a-z]+/g, ' ') + ' ';
  for (const rule of FENCE_RULES) {
    for (const t of rule.terms) {
      if (t.includes(' ')) { if (joined.includes(' ' + t + ' ')) return rule.category; }
      else if (words.has(t)) return rule.category;
    }
  }
  return null;
}

/* ---------------- pages ---------------- */
const CSS = `
:root{--ink:#f3e9d2;--dim:#b8a888;--bg:#171310;--panel:#221b16;--panel2:#2a211a;--line:#4a3a28;--copper:#d08a3e;--copper2:#f0b269;--green:#9fc46a;--red:#e07a5f}
*{box-sizing:border-box}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Georgia,'Times New Roman',serif}
a{color:var(--copper2)}h1,h2,h3{font-weight:normal;letter-spacing:.02em}h1{font-size:2rem;margin:.2em 0}
.wrap{max-width:1020px;margin:0 auto;padding:18px}
header.top{border-bottom:1px solid var(--line);background:#100d0a}
header.top .wrap{display:flex;flex-wrap:wrap;gap:14px;align-items:baseline;justify-content:space-between}
.brand{font-size:1.5rem;color:var(--copper2);text-decoration:none;letter-spacing:.14em}
nav a{margin-right:14px;text-decoration:none;color:var(--dim)}nav a:hover{color:var(--copper2)}
.card{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:16px;margin:14px 0}
.card h2{margin-top:0;color:var(--copper2)}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:14px}
.book{background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:12px}
.book img{width:100%;aspect-ratio:1;border-radius:6px;object-fit:cover;background:#000}
.badge{display:inline-block;border:1px solid var(--copper);color:var(--copper2);border-radius:20px;padding:1px 10px;font-size:.8rem;letter-spacing:.06em}
.badge.green{border-color:var(--green);color:var(--green)} .badge.red{border-color:var(--red);color:var(--red)}
table{width:100%;border-collapse:collapse;font-size:.92rem}td,th{border-bottom:1px solid var(--line);padding:6px 8px;text-align:left;vertical-align:top}
input,select,textarea{background:#100d0a;color:var(--ink);border:1px solid var(--line);border-radius:6px;padding:9px;width:100%;font:inherit}
label{display:block;margin:10px 0 4px;color:var(--dim)}
button,.btn{background:var(--copper);color:#171310;border:0;border-radius:6px;padding:10px 18px;font:inherit;cursor:pointer;text-decoration:none;display:inline-block}
button.ghost,.btn.ghost{background:transparent;color:var(--copper2);border:1px solid var(--copper)}
button:disabled{opacity:.5}
.small{font-size:.86rem;color:var(--dim)} .mono{font-family:ui-monospace,Menlo,monospace;font-size:.82rem;word-break:break-all}
.err{color:var(--red)} .ok{color:var(--green)}
.loop{display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:10px;margin:16px 0}
.loop div{background:var(--panel2);border:1px solid var(--line);border-radius:10px;padding:12px}
.loop b{color:var(--copper2);display:block;font-size:1.05rem}
footer{border-top:1px solid var(--line);color:var(--dim);margin-top:30px}
audio{width:100%}
.avatar{width:120px;height:120px;border-radius:50%;object-fit:cover;border:3px solid var(--copper);background:var(--panel2)}
.avatar-lg{width:170px;height:170px}
.monogram{width:120px;height:120px;border-radius:50%;border:3px solid var(--copper);background:var(--panel2);display:flex;align-items:center;justify-content:center;font-size:2.6rem;color:var(--copper2);font-family:Georgia,serif}
.phead{display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.catcover{aspect-ratio:1;border-radius:10px;border:1px solid var(--line);display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:14px;background:linear-gradient(150deg,#2b2019,#171310)}
.catcover b{color:var(--copper2);font-family:Georgia,serif;font-size:1.02rem;line-height:1.3}
.catcover span{color:var(--dim);font-size:.78rem;margin-top:8px}
/* ---- Phase 3: the beautiful door, the public catalog, the shelf ---- */
.hero{text-align:center;padding:44px 18px 30px;margin:14px 0 6px;background:radial-gradient(ellipse at 50% 0%,#332619 0%,#221a13 55%,#171310 100%);border:1px solid var(--line);border-radius:16px}
.hero-kicker{letter-spacing:.34em;color:var(--copper);font-size:.78rem;margin:0 0 6px}
.hero h1{font-size:3rem;margin:.05em 0 .1em;color:var(--copper2);letter-spacing:.18em}
.hero-sub{max-width:620px;margin:0 auto;color:var(--ink);font-size:1.06rem}
.hero-note{color:var(--dim);font-size:.88rem;max-width:560px;margin:12px auto 0}
.feature{display:flex;gap:22px;align-items:center;flex-wrap:wrap}
.feature .avatar{flex:0 0 auto}
.ministrip{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.ministrip a{display:block;line-height:0}
.ministrip img{width:62px;height:62px;object-fit:cover;border-radius:8px;border:1px solid var(--line)}
.ministrip .catcover{width:62px;height:62px;padding:4px;border-radius:8px}
.ministrip .catcover b{font-size:.5rem}.ministrip .catcover span{display:none}
.shelf{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:16px;margin:6px 0 22px}
.shelfhead{color:var(--copper2);letter-spacing:.08em;border-bottom:1px solid var(--line);padding-bottom:6px;margin:26px 0 12px}
a.bookcard{display:flex;flex-direction:column;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:10px;text-decoration:none;color:var(--ink);transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
a.bookcard:hover{transform:translateY(-3px);border-color:var(--copper);box-shadow:0 10px 24px rgba(0,0,0,.45)}
.coverimg{width:100%;aspect-ratio:1;object-fit:cover;border-radius:8px;background:#000;display:block}
.bc-title{font-size:.99rem;line-height:1.32;margin-top:10px}
.bc-meta{font-size:.8rem;color:var(--dim);margin-top:3px}
.volstrip{display:flex;gap:4px;margin-top:8px}.volstrip img.volthumb{width:34px;height:34px;object-fit:cover;border-radius:4px}.volcontents{margin:22px 0}.volgrid{display:flex;flex-wrap:wrap;gap:12px}.volitem{display:flex;flex-direction:column;align-items:center;gap:6px;width:104px;text-align:center}.volitem img.volcover{width:104px;height:104px;object-fit:cover;border-radius:6px}.volcap{font-size:.78em;line-height:1.25}
.price{display:inline-block;align-self:flex-start;border:1px solid var(--green);color:var(--green);border-radius:20px;padding:1px 11px;font-size:.85rem;letter-spacing:.04em;margin-top:9px}
.detail{display:grid;grid-template-columns:330px 1fr;gap:28px;align-items:start;margin-top:10px}
.detail-cover img{width:100%;aspect-ratio:1;object-fit:cover;border-radius:12px;border:1px solid var(--line);box-shadow:0 14px 34px rgba(0,0,0,.5);background:#000;display:block}
.detail-cover .catcover{box-shadow:0 14px 34px rgba(0,0,0,.5)}
.detail-body h1{margin-top:0}
.byline{color:var(--dim)}
.book{transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
.book:hover{transform:translateY(-3px);border-color:var(--copper);box-shadow:0 10px 24px rgba(0,0,0,.45)}
button,.btn{transition:filter .12s ease}button:hover,.btn:hover{filter:brightness(1.1)}
.card{box-shadow:0 4px 14px rgba(0,0,0,.25)}
h2{margin-top:1.2em}
@media (max-width:760px){.detail{grid-template-columns:1fr}.detail-cover{max-width:330px}.hero h1{font-size:2.2rem}.shelf{grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:12px}}
/* ---- Phase 4: sections, search & the full shine ---- */
.searchbar{background:linear-gradient(160deg,#2c2115,#1d1712);border:1px solid var(--copper);border-radius:14px;padding:14px 16px;margin:18px 0 8px;box-shadow:0 8px 22px rgba(0,0,0,.35)}
.searchform{display:flex;gap:10px;flex-wrap:wrap}
.searchform input[type=search]{flex:1 1 260px;width:auto;padding:13px 16px;font-size:1.05rem;border-radius:10px}
.searchform select{flex:0 1 200px;width:auto;padding:13px 10px;border-radius:10px}
.searchform button{padding:13px 26px;font-size:1.05rem;border-radius:10px}
.chips{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
.chip{display:inline-block;padding:9px 15px;border:1px solid var(--line);border-radius:22px;color:var(--ink);text-decoration:none;font-size:.92rem;background:var(--panel);transition:border-color .12s ease,background .12s ease,transform .12s ease}
.chip:hover{border-color:var(--copper);transform:translateY(-1px)}
.chip.on{background:linear-gradient(180deg,var(--copper2),var(--copper));color:#171310;border-color:var(--copper);font-weight:bold}
.tagchip{display:inline-block;padding:2px 10px;border:1px solid var(--copper);border-radius:14px;color:var(--copper2);text-decoration:none;font-size:.8rem;margin:0 4px 4px 0}
.shelfhead{display:flex;align-items:baseline;gap:12px;flex-wrap:wrap;font-size:1.3rem;margin-top:36px;border-bottom:none}
.secname{border-bottom:2px solid var(--copper);padding-bottom:3px}
.shelfcount{border:1px solid var(--green);color:var(--green);border-radius:16px;padding:0 11px;font-size:.8rem;letter-spacing:.05em;white-space:nowrap}
.resultline{color:var(--dim);margin:8px 0 4px}
.empty-state{text-align:center;padding:26px 16px}
input:focus,select:focus,textarea:focus{outline:2px solid var(--copper);outline-offset:1px;border-color:var(--copper)}
button,.btn{background:linear-gradient(180deg,var(--copper2),var(--copper));box-shadow:0 3px 10px rgba(0,0,0,.3)}
button.ghost,.btn.ghost{background:transparent;box-shadow:none}
tr:hover td{background:rgba(208,138,62,.05)}
.hero{box-shadow:inset 0 0 0 1px rgba(240,178,105,.14),0 14px 34px rgba(0,0,0,.4)}
.hero h1{text-shadow:0 3px 18px rgba(208,138,62,.35)}
a.bookcard{background:linear-gradient(165deg,var(--panel2),var(--panel))}
.bookcard .coverimg{box-shadow:0 4px 12px rgba(0,0,0,.4)}
footer .wrap p{margin:.35em 0}
@media (max-width:760px){.searchform input[type=search]{flex:1 1 100%}.searchform select{flex:1 1 140px}.searchform button{flex:1 1 120px}.chip{padding:10px 14px}}
@media (prefers-reduced-motion: reduce){*{transition:none!important}}
/* ---- Phase 6: The Maker, beautifully placed ---- */
nav a.makerlink{color:#171310;background:linear-gradient(180deg,var(--copper2),var(--copper));border-radius:20px;padding:3px 14px;font-weight:bold;letter-spacing:.04em;box-shadow:0 2px 8px rgba(0,0,0,.35)}
nav a.makerlink:hover{color:#171310;filter:brightness(1.08)}
.makerspot{position:relative;text-align:center;padding:36px 20px 30px;margin:14px 0;background:radial-gradient(ellipse at 50% 0%,#3a2a18 0%,#251b12 58%,#1c1510 100%);border:1px solid var(--copper);border-radius:16px;box-shadow:inset 0 0 0 1px rgba(240,178,105,.15),0 14px 34px rgba(0,0,0,.4)}
.makerspot h2{font-size:2.1rem;margin:.1em 0 .25em;color:var(--copper2);letter-spacing:.06em}
.makerspot .spot-sub{max-width:640px;margin:0 auto;color:var(--ink);font-size:1.06rem}
.makersteps{display:grid;grid-template-columns:repeat(auto-fit,minmax(165px,1fr));gap:10px;max-width:880px;margin:22px auto 4px;text-align:left}
.makersteps div{background:rgba(16,13,10,.55);border:1px solid var(--line);border-radius:10px;padding:12px}
.makersteps b{color:var(--copper2);display:block;font-size:1.02rem;margin-bottom:2px}
.makersteps span{color:var(--dim);font-size:.9rem}
.bigcta{display:inline-block;margin-top:18px;padding:15px 34px;font-size:1.15rem;border-radius:10px}
.spot-note{color:var(--dim);font-size:.88rem;max-width:620px;margin:14px auto 0}
.deskhead{text-align:center;padding:32px 18px 24px;margin:14px 0 6px;background:radial-gradient(ellipse at 50% 0%,#332619 0%,#221a13 55%,#171310 100%);border:1px solid var(--line);border-radius:16px;box-shadow:inset 0 0 0 1px rgba(240,178,105,.14),0 14px 34px rgba(0,0,0,.4)}
.deskhead h1{font-size:2.4rem;color:var(--copper2);letter-spacing:.1em;margin:.05em 0 .15em;text-shadow:0 3px 18px rgba(208,138,62,.35)}
.deskhead p{max-width:640px;margin:0 auto;color:var(--ink)}
.desk{display:grid;grid-template-columns:1fr 300px;gap:16px;align-items:start;margin-top:14px}
.deskform{background:linear-gradient(170deg,var(--panel2),var(--panel));border:1px solid var(--copper);border-radius:14px;padding:24px 26px;box-shadow:0 10px 28px rgba(0,0,0,.35);margin:0}
.deskform label{letter-spacing:.05em;color:var(--copper2);font-size:.95rem;margin-top:18px}
.deskform form>label:first-of-type{margin-top:0}
.deskform input,.deskform select,.deskform textarea{padding:12px;border-radius:8px}
.deskform textarea{line-height:1.6;min-height:170px}
.deskform .fencebox{border:1px solid var(--line);border-left:3px solid var(--copper);border-radius:8px;padding:10px 14px;background:rgba(16,13,10,.5);margin-top:20px}
.deskform .submitrow{margin-top:22px}
.deskform .submitrow button{padding:14px 26px;font-size:1.06rem;border-radius:10px}
.slip{background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:18px;position:sticky;top:14px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.slip h3{margin:0 0 8px;color:var(--copper2);letter-spacing:.06em;font-weight:normal}
.slip td:last-child{text-align:right;white-space:nowrap}
@media (max-width:820px){.desk{grid-template-columns:1fr}.slip{position:static}.makerspot h2{font-size:1.7rem}.deskhead h1{font-size:1.9rem}}
/* ---- Phase 6b: the simple steps — easy enough for a kid, beautiful things out ---- */
.wtitle{font-size:1.5rem;color:var(--copper2);margin:.1em 0 .3em;font-weight:normal}
.wprogress{display:flex;align-items:center;gap:12px;margin:0 0 6px}
.wprogress .wlabel{color:var(--copper2);letter-spacing:.06em;white-space:nowrap}
.wdots{display:flex;gap:6px}
.wdots span{width:26px;height:6px;border-radius:3px;background:var(--line)}
.wdots span.on{background:linear-gradient(90deg,var(--copper2),var(--copper))}
.pickgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:12px;margin:12px 0}
.pickcard{background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:16px;text-align:left;color:var(--ink);cursor:pointer;font:inherit;box-shadow:none;transition:transform .12s ease,border-color .12s ease,background .12s ease}
.pickcard b{display:block;font-size:1.16rem;font-weight:normal;color:var(--ink);margin-bottom:2px}
.pickcard span{color:var(--dim);font-size:.88rem}
.pickcard:hover{border-color:var(--copper);transform:translateY(-2px)}
.pickcard.on{background:linear-gradient(180deg,var(--copper2),var(--copper));border-color:var(--copper);color:#171310}
.pickcard.on b{color:#171310}
.pickcard.on span{color:#43301b}
.wnav{display:flex;justify-content:space-between;gap:12px;margin-top:22px}
.wnav button{padding:14px 32px;font-size:1.06rem;border-radius:10px}
.starters{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 10px}
.starter{background:transparent;border:1px dashed var(--copper);color:var(--copper2);border-radius:20px;padding:8px 14px;font-size:.92rem;cursor:pointer;box-shadow:none}
.starter:hover{background:rgba(208,138,62,.12)}
.moodchips{display:flex;gap:8px;flex-wrap:wrap;margin:6px 0 4px}
.costline{font-size:1.1rem;color:var(--copper2);margin:14px 0 0}
.reviewcard{background:rgba(16,13,10,.5);border:1px solid var(--line);border-radius:12px;padding:16px 18px;margin:12px 0}
.reviewcard td:last-child{text-align:right}
.made-title{font-size:1.9rem;color:var(--copper2);margin:.05em 0 .3em;line-height:1.25}
.wmsg{min-height:1.2em}
/* ---- Phase 7: ONE button language, house-wide ---- */
button,.btn{border-radius:10px;padding:12px 22px;font-weight:bold;letter-spacing:.02em;min-height:44px;box-shadow:0 4px 14px rgba(0,0,0,.35),inset 0 1px 0 rgba(255,255,255,.22);transition:transform .12s ease,box-shadow .12s ease,filter .12s ease}
button:hover,.btn:hover{filter:brightness(1.08);transform:translateY(-1px);box-shadow:0 7px 18px rgba(0,0,0,.42),0 0 0 1px rgba(240,178,105,.35),inset 0 1px 0 rgba(255,255,255,.22)}
button:active,.btn:active{transform:translateY(1px);box-shadow:0 2px 6px rgba(0,0,0,.4)}
button:focus-visible,.btn:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--copper2);outline-offset:2px}
button.ghost,.btn.ghost{background:transparent;color:var(--copper2);border:1.5px solid var(--copper);box-shadow:none}
button.ghost:hover,.btn.ghost:hover{background:rgba(208,138,62,.13);box-shadow:0 4px 12px rgba(0,0,0,.3)}
button.danger,.btn.danger{background:linear-gradient(180deg,#eda184,var(--red));color:#2a1005;box-shadow:0 4px 14px rgba(0,0,0,.35)}
button:disabled,.btn.disabled{opacity:.45;cursor:not-allowed;transform:none;box-shadow:none;filter:none}
.bigcta{min-height:52px}
.wnav button{min-height:52px;padding:14px 34px;font-size:1.08rem}
.pickcard{box-shadow:none}
.starter{min-height:40px}
/* ---- Phase 7: THE ORIGINAL panel ---- */
.original{border:1.5px solid var(--copper);border-radius:14px;padding:18px 20px;margin:18px 0;background:linear-gradient(165deg,#2e2115,#1d1611);box-shadow:0 10px 26px rgba(0,0,0,.4),inset 0 0 0 1px rgba(240,178,105,.15)}
.original h3{margin:0 0 6px;color:var(--copper2);letter-spacing:.14em;font-size:1.02rem;font-weight:normal}
.original table{margin:6px 0}
.original td:first-child{color:var(--dim);white-space:nowrap;width:170px}
/* ---- Phase 7: every kind of story ---- */
.types{display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:12px;margin:8px 0 4px}
a.typecard{display:flex;flex-direction:column;gap:3px;background:linear-gradient(165deg,var(--panel2),var(--panel));border:1px solid var(--line);border-radius:12px;padding:14px;text-decoration:none;color:var(--ink);transition:transform .15s ease,border-color .15s ease,box-shadow .15s ease}
a.typecard:hover{transform:translateY(-3px);border-color:var(--copper);box-shadow:0 10px 24px rgba(0,0,0,.45)}
a.typecard b{font-weight:normal;font-size:1rem;line-height:1.3}
.typeglyph{width:42px;height:42px;border-radius:50%;border:1.5px solid var(--copper);color:var(--copper2);display:flex;align-items:center;justify-content:center;font-size:1.2rem;background:#171310;margin-bottom:6px;font-family:Georgia,serif}
@media (max-width:760px){.types{grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}}
/* ---- Phase 8: THE MINT CARD + numbered editions ---- */
.mintcard{display:flex;gap:20px;flex-wrap:wrap;border:1.5px solid var(--copper);border-radius:14px;padding:18px 20px;margin:18px 0;background:linear-gradient(150deg,#332619,#1d1611 70%);box-shadow:0 12px 30px rgba(0,0,0,.45),inset 0 0 0 1px rgba(240,178,105,.16)}
.mintcard .mc-cover{flex:0 0 190px}
.mintcard .mc-cover img{width:190px;height:190px;object-fit:cover;border-radius:10px;border:1px solid var(--copper);display:block;background:#000}
.mintcard .mc-body{flex:1 1 340px;min-width:280px}
.mc-brand{margin:0;letter-spacing:.3em;color:var(--copper);font-size:.74rem}
.mc-title{margin:.15em 0 .05em;font-size:1.55rem;color:var(--ink);font-weight:normal;line-height:1.25}
.mc-creator{margin:.1em 0;color:var(--dim)}
.mc-standing{margin:.45em 0 .2em;font-size:1.3rem;letter-spacing:.1em;color:var(--copper2);text-shadow:0 2px 12px rgba(208,138,62,.35)}
.mc-facts{margin:6px 0}
.mc-facts td:first-child{color:var(--dim);white-space:nowrap;width:150px}
.mc-links{margin:.8em 0 0}
.editionline{margin:.6em 0 0}
.copyrow td:first-child{white-space:nowrap}
@media (max-width:640px){.mintcard .mc-cover{flex-basis:140px}.mintcard .mc-cover img{width:140px;height:140px}}
/* ---- Phase 8 (Steven's added order): a beautiful bottom — the footer
   is the house's floor: deepened tone, brass wordmark, ghost pills on
   the house button system (44px targets, copper on hover), a quiet
   build line, and room to breathe above the phone's browser bar. ---- */
footer{margin-top:44px;border-top:1px solid var(--line);background:linear-gradient(180deg,#14100d 0%,#0f0c09 100%);padding:36px 0 56px}
.foot-mark{font-family:Georgia,serif;letter-spacing:.34em;color:var(--copper2);font-size:1.08rem;text-align:center}
.foot-line{text-align:center;color:var(--dim);max-width:580px;margin:10px auto 0}
.footlinks{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin:22px auto 2px;max-width:780px}
.btn.footpill{min-height:44px;display:inline-flex;align-items:center;padding:10px 18px;border-radius:999px;text-decoration:none;font-size:.95rem}
.btn.footpill:hover{border-color:var(--copper2);color:var(--copper2);transform:translateY(-1px)}
.foot-note{text-align:center;color:var(--dim);font-size:.86rem;margin:18px auto 0;max-width:580px}
.foot-build{text-align:center;color:var(--dim);opacity:.7;font-size:.78rem;letter-spacing:.1em;margin:8px 0 0}
`;
function layout(title, member, body) {
  const nav = member
    ? `<a href="/store">The Store</a><a class="makerlink" href="/make">The Maker</a><a href="/upload">Upload Your Work</a><a href="/creators">Creators</a><a href="/profile">My Library</a><a href="/verify">Verify a Mint</a><a href="${GK_HUB_URL}/__gk/me">My Membership</a>${member.role === 'owner' ? '<a href="/master">Command Deck</a>' : ''}<a href="#" onclick="fetch('/api/signout',{method:'POST'}).then(()=>location.href='/')">Sign out (${esc(member.name)})</a>`
    : `<a href="/store">The Store</a><a class="makerlink" href="/make">The Maker</a><a href="/upload">Upload Your Work</a><a href="/creators">Creators</a><a href="/verify">Verify a Mint</a><a href="${GK_HUB_URL}/__gk/home">My Membership</a><a href="/#signin">Sign in</a><a href="/#join">Join</a>`;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — THE MINT</title><style>${CSS}</style></head><body>
<header class="top"><div class="wrap"><a class="brand" href="/">THE MINT</a><nav>${nav}</nav></div></header>
<div class="wrap">${member && member.welcomePending ? `<div class="card" style="border:1px solid var(--copper2)"><h2 style="margin-top:0">Welcome to The Mint — your membership confirmation stands ready</h2><p class="small">You are a member of this house now. Your confirmation — that you are a member, your standing, where your profiles live, and your personal referral link &amp; QR code — stands on one page:</p><p><a class="btn" href="/joined">See my membership confirmation</a></p></div>` : ''}${body}</div>
<footer><div class="wrap"><div class="foot-mark">THE MINT</div>
<p class="foot-line">THE MINT by Hallsenterprise — the audiobook foundry. Every book one of one, minted on this house's own ledger.</p>
<nav class="footlinks" aria-label="House links"><a class="btn ghost footpill" href="/#catalog">The public catalog</a><a class="btn ghost footpill" href="/search">Search the catalog</a><a class="btn ghost footpill" href="/make">The Maker — commission a book</a><a class="btn ghost footpill" href="/creator/${FLAGSHIP_SLUG}">Steven E. Hall's store</a><a class="btn ghost footpill" href="/store">Community Shelf</a><a class="btn ghost footpill" href="/creators">Creators</a><a class="btn ghost footpill" href="/verify">Verify a Mint</a></nav>
<p class="foot-note">This house is guarded by Gatekeeper — its own gate watches the door, so the foundry can work in peace.</p>
<p class="foot-build">BUILD ${BUILD}</p></div></footer>
</body></html>`;
}
function counts() {
  return {
    members: state.members.filter(m => m.role !== 'owner').length,
    books: state.books.length,
    listings: state.listings.filter(l => l.status === 'approved').length,
    catalog: FLAGSHIP_CATALOG.length,
    originals: (state.originals || []).length,
    editions: (state.editions || []).length,
    copies: (state.editions || []).reduce((a, e) => a + (e.copies || []).length, 0),
    sales: state.counters.salesCompleted
  };
}
/* PUSH-BUTTON STANDARD — THE ONE-TAP NUDGE (Phase 2F, build .22):
   after a join or a first sign-in on a new device, a hub-linked
   member is offered Face ID setup once — the registration itself
   is the member's own tap, at the hub, with their own face on
   their own device; the house only presents the offer, with a
   plain dismissal that sticks. */
function tapNudgeCard(member) {
  if (!member || !member.gkHubId || member.gkTapNudgeSeen) return '';
  return `<div class="card"><h2 style="margin-top:0">Make this device one-tap</h2>
<p class="small">Set up Face ID / a passkey once at your membership home, and from then on every Hallsenterprise house is one tap — no password to type, no key to remember.</p>
<p><a class="btn" href="${GK_HUB_URL}/__gk/me?setup=passkey">Set up Face ID at the Gatekeeper</a> <button class="ghost" onclick="fetch('/api/nudge/seen',{method:'POST'}).then(()=>location.reload())">Not now</button></p></div>`;
}
function frontDoor(member) {
  const c = counts();
  const cfg = state.config;
  const owner = state.members.find(m => m.role === 'owner');
  const strip = FLAGSHIP_CATALOG.slice(0, 8).map(x => `<a href="/catalog/${x.code}" title="${esc(x.title)}">${catalogCoverImg(x)}</a>`).join('');
  const priceLine = cfg.testMode
    ? `<p><span class="badge">TEST MODE</span> Membership is running in test mode: joining costs nothing today and credits are granted free while the foundry is proven. The monthly price will be set by the house before any charge ever exists — nothing is billed by this page.</p>`
    : cfg.paypalEmail
    ? `<p>Membership is <b>${money(cfg.membershipPriceCents)} a month</b>, paid through PayPal, and brings <b>${cfg.creditsPerMonth} credits</b> every month.</p>`
    : `<p>Membership is <b>${money(cfg.membershipPriceCents)} a month</b> and brings <b>${cfg.creditsPerMonth} credits</b> every month. <b>Paid checkout is not open yet:</b> the house has not set its PayPal address, so no one can be charged today — joining below creates your free account, and the paid door opens the moment the house sets its address. Nothing on this page will ever pretend a charge happened before it did.</p>`;
  return layout('The Audiobook Foundry', member, `
${tapNudgeCard(member)}
<div class="hero"><p class="hero-kicker">THE AUDIOBOOK FOUNDRY</p><h1>THE MINT</h1>
<p class="hero-sub">Describe the book you wish existed. The foundry writes it, voices it, and mints it — one of one, yours, provably.</p>
<p class="hero-note">Browse the founding author's whole shelf below — no sign-in needed. Tap any cover to open its book.</p></div>
<div class="makerspot" id="maker"><p class="hero-kicker">THE HEART OF THE HOUSE</p><h2>The Maker</h2>
<p class="spot-sub">This is why The Mint exists. You describe the audiobook you dream of — the story, the voices, the feel of it — and the foundry makes it for you: written from your instructions, voiced, and minted <b>one of one</b> in your name.</p>
<div class="makersteps">
<div><b>1 · Describe it</b><span>Your instructions, your characters, your ending — set down at the commission desk.</span></div>
<div><b>2 · The foundry works</b><span>Your book is written and voiced to order by the house — a real commission in a real queue, never a button that pretends.</span></div>
<div><b>3 · Minted 1 of 1</b><span>On delivery it is fingerprinted and struck onto the house ledger — the only one of its kind, provably yours.</span></div>
<div><b>4 · Keep it — or list it</b><span>It lands in your library, yours to hear forever. List it in the store if you like, and earn ${cfg.splitPercent}% of what actually lands when it sells.</span></div>
</div>
<a class="btn bigcta" href="/make">Commission your audiobook</a>
<p class="spot-note">${cfg.testMode ? 'Joining costs nothing today in test mode, and members\u2019 monthly credits are granted free — a commission costs ' + cfg.bookCosts.short + ' to ' + cfg.bookCosts.long + ' credits, by length, shown plainly at the desk before you spend one.' : 'Members receive ' + cfg.creditsPerMonth + ' credits a month — a commission costs ' + cfg.bookCosts.short + ' to ' + cfg.bookCosts.long + ' credits, by length, shown plainly at the desk before you spend one.'}</p></div>
<div class="card"><div class="feature"><div>${owner ? photoImg(owner, '') : ''}</div>
<div style="flex:1;min-width:240px"><h2 style="margin:0">Steven E. Hall — founding author</h2>
<p class="small" style="margin:.4em 0">The writer behind the Daily Dread horror audiobooks and the Velvet After Midnight and Starlight Diner musicals. His storefront stands here with <b>${FLAGSHIP_CATALOG.length} of his audiobooks</b>, each buying through his own Payhip store.</p>
<p style="margin:.4em 0"><a href="/creator/${FLAGSHIP_SLUG}"><b>Visit his profile &amp; store →</b></a> · <a href="/creators">All creators</a></p>
<div class="ministrip">${strip}</div></div></div></div>
<h2 id="catalog">The public catalog</h2>
<p class="small">Every book on this wall is Steven E. Hall's own work, sold through his own Payhip store — tap a cover to open the book's page, read all about it, and buy it there. The Mint's own minted one-of-one books live on the <a href="/store">Community Shelf</a>.</p>
${searchMenu('', '', '')}
${catalogShelf(FLAGSHIP_CATALOG)}
${typesGallery('')}
<h2>How the foundry works</h2>
<div class="loop">
  <div><b>1 · Subscribe</b>Join the house and hold a membership.</div>
  <div><b>2 · Get credits</b>Your membership brings credits every month.</div>
  <div><b>3 · Make your book</b>Spend credits to commission an audiobook from your instructions.</div>
  <div><b>4 · Keep it</b>The finished book is delivered to your library, minted 1 of 1 in your name.</div>
  <div><b>5 · List it, if you want</b>Offer your book on the Community Shelf at your price.</div>
  <div><b>6 · Earn 50%</b>On a sale you earn half of what actually lands, after fees — on a ledger you can read.</div>
</div>
<div class="card"><h2>Membership</h2>${priceLine}
<p class="small">Book costs in credits: Short (about half an hour) — ${cfg.bookCosts.short} · Standard (about an hour) — ${cfg.bookCosts.standard} · Long (about ninety minutes) — ${cfg.bookCosts.long}. Production is worked by the house, to order — your commission joins a real queue, and its status on your profile is always the true one.</p></div>
<div class="card"><h2>One of one, provably</h2>
<p>When a book is delivered, the house takes the fingerprint (SHA-256) of its MP3 and strikes a <b>mint record</b> on its own hash-chained ledger — the same receipt-chain pattern that guards the other Hallsenterprise houses. Title, creator, fingerprint, edition <b>1 of 1</b>, and every change of owner after, each sealed into the chain. Anyone can check any book, any time, at <a href="/verify">Verify a Mint</a>. No wallet, no outside fees — each book's one-of-one certificate lives on the house's own ledger, recomputed end to end, and anyone can check it.</p>
<p class="small">The house ledger today: ${c.books} book(s) minted · ${c.members} member(s) · ${c.listings} book(s) on the Community Shelf · ${c.sales} sale(s) completed.</p></div>
<div class="card" id="join"><h2>Join the foundry</h2>
<form onsubmit="return joinUp(this)"><label>Your name</label><input name="name" required maxlength="80">
<label>Email</label><input name="email" type="email" required maxlength="120">
<label>Password</label><input name="password" type="password" required minlength="8" maxlength="200">
<p><button>Join the Mint</button></p><p class="small" id="joinMsg"></p></form>
${gkArmedCached() ? '<p class="small">Joining here mints the <b>one membership</b> — the same Gatekeeper account opens every Hallsenterprise house, this one included. You will land at the Gatekeeper for one moment while your sign-in is planted on this device, then come straight back here, signed in.</p>' : ''}
<p class="small">You will not need to remember a key to get in: this device remembers you, and Face ID at the Gatekeeper makes any new device one tap. A personal <b>recovery key</b> is minted when you join — shown once — for the day you are locked out of everything else.</p>
<p class="small">The moment you join, your <b>membership confirmation</b> stands ready on its own page: it tells you that you are a member, your standing, where your profiles live, and your personal referral link &amp; QR code.</p></div>
<div class="card" id="signin"><h2>Sign in</h2>
${gkArmedCached() ? '<p class="small">Your Gatekeeper membership signs you in here too.</p>' : ''}
<p><a class="btn" href="${GK_HUB_URL}/__gk/home">Sign in with Face ID</a></p>
<p class="small">One tap at the Gatekeeper — then every house is open on this device. Or sign in here with email + password:</p>
<form onsubmit="return signInPw(this)"><label>Email</label><input name="email" type="email" required>
<label>Password</label><input name="password" type="password" required>
<p><button>Sign in</button></p><p class="small" id="pwMsg"></p></form>
<details><summary class="small">Lost access?</summary>
<p class="small">There is no key form here — nobody types a key to get in. Your recovery key stands on your record as your identifier (its ID shows on your profile): if this device and your password both fail you, the keeper verifies it is you from that key and restores you from the deck. When the house mail is set up, a password reset by email will stand here too — until then, nothing here pretends otherwise.</p></details></div>
<script>
async function post(u,b){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return{st:r.status,j:await r.json().catch(()=>({}))}}
async function joinUp(f){const m=document.getElementById('joinMsg');const{st,j}=await post('/api/signup',{name:f.name.value,email:f.email.value,password:f.password.value});
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Join failed.')+'</span>';return false}
 if(j.gkLand){m.innerHTML='<span class="ok">Your one membership is minted at the Gatekeeper. Taking you there for one moment to plant your sign-in on this device… When you land back here, your membership confirmation — your standing, your profiles, and your referral link &amp; QR code — will be waiting at the top of the page.</span>';setTimeout(()=>location.href=j.gkLand,900);return false}
 m.innerHTML='<span class="ok">You are a member of The Mint now — this device remembers you. Your recovery key, shown once, for the day you are locked out of everything else:</span><br><span class="mono">'+j.keyValue+'</span><br><span class="small">Write it down. Then read your membership confirmation — it tells you that you are a member, your standing, where your profiles live, and your personal referral link &amp; QR code:</span><br><a class="btn" href="/joined">See my membership confirmation</a>';return false}
async function signInPw(f){const m=document.getElementById('pwMsg');const{j}=await post('/api/signin/password',{email:f.email.value,password:f.password.value});
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Sign-in failed.')+'</span>';return false} location.href=j.gkLand||'/profile';return false}
</script>`);
}
function bookCard(b, listing) {
  const creator = memberById(b.creatorId);
  return `<div class="book"><a href="/book/${b.id}"><img src="/cover/${b.id}" alt="Cover of ${esc(b.title)}"></a>
<p><a href="/book/${b.id}"><b>${esc(b.title)}</b></a><br><span class="small">by ${esc(creator ? creator.name : 'a member')} · ${mmss(b.runtimeSec)} · ${esc(b.genre || '')}</span></p>
<p><span class="badge">MINTED · 1 OF 1</span>${listing ? ` <span class="badge green">${money(listing.priceCents)}</span>` : ''}</p></div>`;
}
function storePage(member, q) {
  const approved = state.listings.filter(l => l.status === 'approved');
  const needle = String(q || '').trim().toLowerCase();
  const shown = needle ? approved.filter(l => { const b = state.books.find(x => x.id === l.bookId); return b && b.title.toLowerCase().includes(needle); }) : approved;
  const cards = shown.map(l => { const b = state.books.find(x => x.id === l.bookId); return b ? bookCard(b, l) : ''; }).join('');
  const searchBox = approved.length ? `<div class="searchbar"><form class="searchform" method="get" action="/store" role="search">
<input type="search" name="q" value="${esc(q || '')}" placeholder="Search the Community Shelf by title…" aria-label="Search the Community Shelf by title">
<button type="submit">Search</button></form></div>` : '';
  const body = !approved.length
    ? '<div class="card"><p>The shelf is empty today. The first member books will stand here as their creators list them and the house approves them.</p></div>'
    : shown.length
      ? `<div class="grid">${cards}</div>`
      : `<div class="card empty-state"><h2>No titles match “${esc(String(q || '').trim())}”</h2><p>No book on the Community Shelf carries that title. <a href="/store"><b>See the whole shelf →</b></a></p></div>`;
  return layout('The Community Shelf', member, `<h1>The Community Shelf</h1>
<p>Books made by members of this house, offered by their creators. Every book here is the only one of its kind — minted 1 of 1, and its mint record is open for anyone to <a href="/verify">verify</a>. When a book sells, ownership itself moves on the house ledger, and the creator earns ${state.config.splitPercent}% of what actually lands after fees.</p>
${searchBox}
${body}`);
}
function ownerHistory(bookId) {
  return state.receipts.filter(r => r.data && r.data.book === bookId && (r.kind === 'book-minted' || r.kind === 'ownership-transferred'));
}
function bookPage(member, b) {
  const creator = memberById(b.creatorId);
  const owner = memberById(b.ownerId);
  const listing = state.listings.find(l => l.bookId === b.id && l.status === 'approved');
  const heldSale = state.sales.find(s => s.bookId === b.id && s.status === 'held');
  const hist = ownerHistory(b.id).map(r => r.kind === 'book-minted'
    ? `<tr><td>${when(r.at)}</td><td>Minted — struck 1 of 1 for ${esc(creator ? creator.name : '')}</td><td class="mono">receipt #${r.seq}</td></tr>`
    : `<tr><td>${when(r.at)}</td><td>Ownership moved to a new keeper (sale #${esc(r.data.sale || '')})</td><td class="mono">receipt #${r.seq}</td></tr>`).join('');
  let buyBlock = '';
  if (listing) {
    if (member && member.id === b.ownerId) buyBlock = '<p><span class="badge green">This book is yours — and it is listed on the shelf.</span></p>';
    else if (heldSale) buyBlock = '<p><span class="badge">SALE PENDING</span> <span class="small">A keeper has claimed this book; the house is confirming the payment before it changes hands.</span></p>';
    else buyBlock = `<div class="original" style="margin:0 0 12px"><h3>YOU ARE BUYING THE ORIGINAL</h3><p style="margin:.2em 0"><b>You are buying the ORIGINAL — the only minted copy of this book.</b> There is no other. Its fingerprint is <span class="mono">${shortFp(b.fingerprint)}</span> and it is kept today by ${esc(owner ? owner.name : '')} — its whole history stands on the chain below. When the house confirms your payment, this very book moves to your library and the move is written on the ledger.</p></div><p><b>${money(listing.priceCents)}</b></p><p><button onclick="buyBook('${listing.id}')">Claim this book</button></p>
<p class="small">How buying works in this house: claiming records your order. Payment is arranged through PayPal with the house (${state.config.paypalEmail ? esc(state.config.paypalEmail) : 'address shown by the house at claim time'}); the moment the house confirms the payment landed, the book — the only copy — moves to your library on the ledger, and the creator's ${state.config.splitPercent}% is struck into their earnings. This page never takes card details and never pretends a payment happened before it did.</p><p class="small" id="buyMsg"></p>`;
  }
  return layout(b.title, member, `<h1>${esc(b.title)}</h1>
<div class="grid" style="grid-template-columns:1fr 2fr"><div><img src="/cover/${b.id}" style="width:100%;border-radius:10px" alt="Cover of ${esc(b.title)}"></div>
<div><p>${esc(b.description || '')}</p>
<table>
<tr><td>Creator</td><td>${esc(creator ? creator.name : '')}</td></tr>
${isAudioBook(b) ? `<tr><td>Running time</td><td>${mmss(b.runtimeSec)} (${Math.round(b.runtimeSec)} seconds, measured from the delivered file)</td></tr>` : `<tr><td>Format</td><td>${bookFormatLabel(b)} — minted byte for byte as delivered</td></tr>`}
<tr><td>Genre</td><td>${esc(b.genre || '')}</td></tr>
<tr><td>Edition</td><td><span class="badge">1 OF 1 — THE ONLY ONE</span></td></tr>
<tr><td>Minted</td><td>${when(b.mintedAt)} · receipt #${b.mintReceipt}</td></tr>
<tr><td>Current keeper</td><td>${esc(owner ? owner.name : '')}</td></tr>
<tr><td>Fingerprint (SHA-256)</td><td class="mono">${esc(b.fingerprint)}</td></tr>
</table>${buyBlock}
<p><a href="/verify?fp=${esc(b.fingerprint)}">Verify this mint on the house ledger →</a></p></div></div>
${(() => { const cr = memberById(b.creatorId); const tag = cr ? ensureRefTag(cr) : ''; const url = mintBaseUrl() + '/book/' + b.id + (tag ? '?ref=' + tag : ''); return qrBlock('/qr/book-' + b.id + '.png', url, b.title); })()}
${memberOriginalPanel(b, listing)}
${(() => { const d = cardData(b.id); return d ? mintCardHtml(d) : ''; })()}
${(() => { const ed = editionFor(b.id); if (!ed || !ed.copies.length) return ''; return `<div class="card"><h2>Numbered copies of this book (${ed.copies.length} of ${ed.size})</h2>
<table><tr><th>Copy</th><th>Keeper</th><th>Stamped file fingerprint</th><th></th></tr>${ed.copies.map(cp => `<tr class="copyrow"><td><b>Copy No. ${cp.n} of ${ed.size}</b></td><td>${esc(cp.ownerName)}</td><td class="mono">${esc(shortFp(cp.hash))}</td><td><a href="/card/${cp.id}">its Mint Card</a> · <a href="/verify?fp=${esc(cp.hash)}">verify</a></td></tr>`).join('')}</table>
<p class="small">Every numbered copy is a separate stamped file, struck here at The Mint and recorded on the ledger — <a href="/edition/${esc(ed.key)}">the edition registry</a> carries the whole run.</p></div>`; })()}
<div class="card"><h2>Ownership history — from the chain</h2><table>${hist || '<tr><td>No records.</td></tr>'}</table></div>
<script>async function buyBook(id){const m=document.getElementById('buyMsg');const r=await fetch('/api/buy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({listingId:id})});const j=await r.json().catch(()=>({}));
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Could not claim this book.')+'</span>';return} m.innerHTML='<span class="ok">'+j.message+'</span>';setTimeout(()=>location.reload(),2500)}</script>`);
}
function verifyPage(member, fp) {
  let result = '';
  if (fp) {
    const q = String(fp).trim().toLowerCase();
    const b = state.books.find(x => x.fingerprint === q) || state.books.find(x => x.id === String(fp).trim());
    const o = !b ? originalByFp(q) : null;
    const fc = (!b && !o) ? findCopy(fp) : null;
    if (fc) {
      const { ed, copy } = fc;
      const d = cardData(copy.id);
      result = `<div class="card"><p><span class="badge green">ON THE LEDGER · NUMBERED COPY</span></p>
<h2>COPY No. ${copy.n} of ${ed.size} of “${esc(editionTitle(ed))}”</h2>
<p><b>COPY No. ${copy.n} of ${ed.size}</b> of <a href="${esc(d.bookHref)}">${esc(editionTitle(ed))}</a> — stamped from the Original <span class="mono">${esc(shortFp(editionOriginalFp(ed)))}</span> — held by <b>${esc(copy.ownerName)}</b>.</p>
<table><tr><td>Creator</td><td>${esc(editionCreatorName(ed))}</td></tr>
<tr><td>Standing</td><td>Copy No. ${copy.n} of ${ed.size}${copy.spoken ? ' · with the spoken stamp' : ''}</td></tr>
<tr><td>Issued</td><td>${when(copy.at)} · chain receipt #${copy.receipt}</td></tr>
<tr><td>Stamped file fingerprint</td><td class="mono">${esc(copy.hash)}</td></tr>
<tr><td>The Original</td><td class="mono">${esc(editionOriginalFp(ed))}</td></tr>
<tr><td>Edition</td><td>${ed.copies.length} of ${ed.size} claimed · <a href="/edition/${esc(ed.key)}">the edition registry</a></td></tr></table>
<p><a href="/verify?fp=${esc(editionOriginalFp(ed))}">Verify the Original this copy was stamped from →</a> · <a href="/card/${copy.id}">This copy's Mint Card →</a></p>
<p class="small">This is a numbered, stamped copy struck at The Mint: its number lives inside the audio file itself (an ID3 stamp) and its file fingerprint stands on the ledger. Copies of this book sold anywhere else — Payhip included — are ordinary prints: not numbered, no stamp, and their fingerprints will not resolve here. The full chain verifies end to end: ${verifyChain().ok ? '<span class="ok">INTACT — ' + state.receipts.length + ' receipts, no breaks.</span>' : '<span class="err">BROKEN — see the house.</span>'}</p></div>`;
    }
    else if (o) {
      const standing = FLAGSHIP_CATALOG.some(x => x.code === o.code);
      result = `<div class="card"><p><span class="badge green">ON THE LEDGER · THE ORIGINAL</span></p>
<h2>${standing ? `<a href="/catalog/${o.code}">${esc(o.title)}</a>` : esc(o.title)}</h2>
<table><tr><td>Creator</td><td>Steven E. Hall</td></tr>
<tr><td>Current owner</td><td>${esc(o.ownerName)}</td></tr>
<tr><td>Edition</td><td>1 of 1 — THE ORIGINAL</td></tr>
<tr><td>Minted</td><td>${when(new Date(o.mintedAt).getTime())}</td></tr>
<tr><td>Running time</td><td>${mmss(o.runtimeSec)}</td></tr>
<tr><td>Fingerprint</td><td class="mono">${esc(o.fingerprint)}</td></tr></table>
<h3>Chain of keeping</h3><table>${o.history.map(h => `<tr><td>${when(new Date(h.at).getTime())}</td><td>${esc(h.event)}</td><td>${esc(h.holder)}</td></tr>`).join('')}</table>
<p class="small">This is a catalog original — the fingerprint of the book's master recording, struck on the house ledger.${o.assembly ? ' This Original is the volume itself: its books assembled in order into the single file The Mint delivers, and the fingerprint above is that assembled file\u2019s.' : ''} ${standing ? 'Copies of this book are sold on Payhip; the original lives here.' : 'This book was withdrawn from sale under the monthly singles law (2026-12-01): its Payhip page came down and the single’s record stands here in The Mint, which carries the catalog now. Withdrawing a book from sale does not unmint it — the Original\u2019s record stays on this ledger.'} The full chain verifies end to end: ${verifyChain().ok ? '<span class="ok">INTACT — ' + state.receipts.length + ' receipts, no breaks.</span>' : '<span class="err">BROKEN — see the house.</span>'}</p></div>`;
    }
    else if (!b) result = `<div class="card"><p><span class="badge red">NOT ON THE LEDGER</span></p><p>No mint record in this house carries that fingerprint. Either the file has been altered since it was minted, or it was never struck here. That is the check working as intended.</p></div>`;
    else {
      const creator = memberById(b.creatorId); const owner = memberById(b.ownerId);
      const hist = ownerHistory(b.id).map(r => `<tr><td>${when(r.at)}</td><td>${r.kind === 'book-minted' ? 'Minted 1 of 1' : 'Ownership transferred'}</td><td class="mono">#${r.seq} · ${esc(r.hash.slice(0, 16))}…</td></tr>`).join('');
      result = `<div class="card"><p><span class="badge green">ON THE LEDGER · ONE OF ONE</span></p>
<h2><a href="/book/${b.id}">${esc(b.title)}</a></h2>
<table><tr><td>Creator</td><td>${esc(creator ? creator.name : '')}</td></tr>
<tr><td>Current keeper</td><td>${esc(owner ? owner.name : '')}</td></tr>
<tr><td>Edition</td><td>1 of 1</td></tr><tr><td>Minted</td><td>${when(b.mintedAt)} · receipt #${b.mintReceipt}</td></tr>
<tr><td>Fingerprint</td><td class="mono">${esc(b.fingerprint)}</td></tr></table>
<h3>Chain of keeping</h3><table>${hist}</table>
<p class="small">The full chain verifies end to end: ${verifyChain().ok ? '<span class="ok">INTACT — ' + state.receipts.length + ' receipts, no breaks.</span>' : '<span class="err">BROKEN — see the house.</span>'}</p></div>`;
    }
  }
  return layout('Verify a Mint', member, `<h1>Verify a Mint</h1>
<p>Every book this house delivers is fingerprinted and struck onto its ledger. Paste a book's SHA-256 fingerprint below — or take a hash of your own copy of the MP3 file and compare — and the house will show you the mint record and every hand the book has passed through.</p>
<form method="GET" action="/verify"><label>Fingerprint (or book id)</label><input name="fp" value="${esc(fp || '')}" class="mono"><p><button>Check the ledger</button></p></form>${result}`);
}

/* Phase 8: the edition registry page — public, like /verify. Every
   number, keeper, and stamped-file fingerprint of one book's numbered
   edition, with the honesty line about prints sold elsewhere. */
function editionPage(member, ed) {
  const title = editionTitle(ed);
  const fp = editionOriginalFp(ed);
  const done = ed.copies.length >= ed.size;
  const bookHref = ed.kind === 'catalog' ? (FLAGSHIP_CATALOG.some(x => x.code === ed.code) ? '/catalog/' + ed.code : '/verify?fp=' + fp) : '/book/' + ed.bookId;
  return layout('Edition registry — ' + title, member, `<h1>The numbered edition</h1>
<p class="small"><a href="${bookHref}">← ${esc(title)}</a> · <a href="/verify?fp=${esc(fp)}">Verify the Original</a></p>
<div class="card"><h2>${esc(title)}</h2>
<p>by ${esc(editionCreatorName(ed))} · The Original: <span class="mono">${esc(shortFp(fp))}</span> — <a href="/verify?fp=${esc(fp)}">on the ledger</a></p>
<p><span class="badge${done ? ' green' : ''}">${ed.copies.length} OF ${ed.size} CLAIMED</span>${done ? ' <b>Edition complete — all ' + ed.size + ' copies claimed.</b> No further copies of this edition will ever be struck.' : ''}</p>
${ed.copies.length ? `<table><tr><th>Copy</th><th>Keeper</th><th>Issued</th><th>Stamped file fingerprint</th><th></th></tr>${ed.copies.map(cp => `<tr class="copyrow"><td><b>No. ${cp.n}</b></td><td>${esc(cp.ownerName)}</td><td>${when(cp.at)}</td><td class="mono">${esc(shortFp(cp.hash))}</td><td><a href="/card/${cp.id}">Mint Card</a> · <a href="/verify?fp=${esc(cp.hash)}">verify</a></td></tr>`).join('')}</table>` : '<p>No copies struck yet. The first numbered copy of this book will stand here the moment the house issues it.</p>'}
<p class="small">How a numbered copy comes to be: the house takes the book's master recording, stamps the copy's number inside the audio file itself (an ID3 stamp carrying the number and the Original's fingerprint — plus, where the deck has the spoken stamp on, a short spoken line at the very start), fingerprints the stamped file, and writes the copy on the ledger under its keeper's name. Numbers issue in order and are never reused.</p>
${ed.kind === 'catalog' && !FLAGSHIP_CATALOG.some(x => x.code === ed.code) ? '<p class="small"><b>Prints elsewhere:</b> this book is no longer sold on Payhip — it was withdrawn under the monthly singles law (2026-12-01) and its record stands here in The Mint, which carries the catalog now. Numbered, stamped copies exist only where The Mint itself delivers the file.</p>' : '<p class="small"><b>Prints elsewhere:</b> copies of this book sold on Payhip are ordinary prints — Payhip delivers one fixed file to every buyer, so those copies are not numbered and carry no stamp. Numbered, stamped copies exist only where The Mint itself delivers the file.</p>'}
</div>
${(() => { const d = cardData(ed.kind === 'catalog' ? 'orig-' + ed.code : ed.bookId); return d ? mintCardHtml(d) : ''; })()}`);
}
function cardPage(member, ref) {
  const d = cardData(ref);
  if (!d) return null;
  return layout('Mint Card — ' + d.title, member, `<h1>The Mint Card</h1>
<p class="small"><a href="${esc(d.bookHref)}">← ${esc(d.title)}</a> · <a href="/edition/${esc(d.editionKey)}">the edition registry</a> · <a href="/verify?fp=${esc(d.verifyRef)}">verify on the ledger</a></p>
${mintCardHtml(d, { standalone: true })}
<p class="small">This card is drawn from the house registry at the moment you open it — never a frozen print. When the item changes hands, the keeper named here changes with it. The card itself carries public facts only; the audiobook stays in its keeper's library.</p>`);
}

/* Phase 6: the commission desk — one fields renderer for both views, so a
   visitor sees the very desk a member uses (fields disabled, join offered)
   instead of a bare sign-in wall. Fields, costs, fence, and the submit
   script are byte-for-byte the Phase 1 mechanics; only the room changed. */
function makerDeskFields(dis, cfg) {
  return `<label>Working title</label><input name="workingTitle" required maxlength="120"${dis}>
<label>Genre</label><select name="genre"${dis}>${['Horror', 'Dark Fantasy', 'Science Fiction', 'Mystery & Thriller', 'Romance', 'Literary Fiction', 'History & True Story', 'Faith & Inspiration', 'Humor', 'Adventure', 'Other'].map(g => `<option>${g}</option>`).join('')}</select>
<label>Mood — the feel of it, in your words</label><input name="mood" maxlength="200" placeholder="e.g. cold, slow dread, a hopeful ending"${dis}>
<label>Length</label><select name="lengthTier"${dis}><option value="short">Short — about half an hour (${cfg.bookCosts.short} credit${cfg.bookCosts.short === 1 ? '' : 's'})</option><option value="standard" selected>Standard — about an hour (${cfg.bookCosts.standard} credits)</option><option value="long">Long — about ninety minutes (${cfg.bookCosts.long} credits)</option></select>
<label>Voices</label><select name="voices"${dis}><option>Single narrator</option><option>Narrator + character voices</option><option>Full cast</option></select>
<label>One-off or series?</label><select name="format" onchange="document.getElementById('sn').style.display=this.value==='series'?'block':'none'"${dis}><option value="one-off">One-off book</option><option value="series">Part of a series</option></select>
<span id="sn" style="display:none"><label>Series name</label><input name="seriesName" maxlength="120"${dis}></span>
<label>Your instructions — the story you want, the characters, what must happen, what must not</label><textarea name="notes" rows="7" required maxlength="6000"${dis}></textarea>`;
}
function makerCostsTable(cfg) {
  return `<table><tr><td>Short — about half an hour</td><td>${cfg.bookCosts.short} credit${cfg.bookCosts.short === 1 ? '' : 's'}</td></tr><tr><td>Standard — about an hour</td><td>${cfg.bookCosts.standard} credits</td></tr><tr><td>Long — about ninety minutes</td><td>${cfg.bookCosts.long} credits</td></tr></table>`;
}
/* Phase 6b: Steven's design law — "easy and simple enough a kid can use
   it, but it makes beautiful things." The member's road is five friendly
   steps of big tappable cards and plain words; the full desk form stands
   one tap away ("Prefer the full form?") with nothing lost. Both forms
   POST the identical fields to /api/commission — the wizard's cards only
   fill hidden inputs of the same names. Costs, fence, and queue behavior
   underneath are untouched. */
const MAKER_GENRES = [
  ['Horror', 'Chills, thrills & things in the dark'],
  ['Dark Fantasy', 'Magic — but darker'],
  ['Science Fiction', 'Stars, ships & tomorrow'],
  ['Mystery & Thriller', 'Puzzles, secrets & peril'],
  ['Romance', 'Love stories'],
  ['Literary Fiction', 'Beautiful & deep'],
  ['History & True Story', 'Real lives, real times'],
  ['Faith & Inspiration', 'Hope & light'],
  ['Humor', 'Made to make you laugh'],
  ['Adventure', 'Quests, maps & daring'],
  ['Other', 'Something else entirely']
];
const MAKER_VOICES = [
  ['Single narrator', 'The Warm Storyteller', 'One voice carries the whole tale, like a story by the fire.'],
  ['Narrator + character voices', 'Storyteller & Friends', 'The narrator, plus a voice of their own for each character.'],
  ['Full cast', 'The Full Company', 'A whole cast — every part played.']
];
const MAKER_STARTERS = [
  'A dragon who is afraid of heights…',
  'Grandma\u2019s house has one room that is always locked…',
  'A cat who runs the night train…',
  'Two grown sisters, one old map, and a town that is on no other map…'
];
function makerPage(member, preGenre) {
  const cfg = state.config;
  const head = `<div class="deskhead"><p class="hero-kicker">THE COMMISSION DESK</p><h1>The Maker</h1>
<p>Tell the foundry the book you dream of. It is written from your instructions, voiced to order, and minted <b>one of one</b> in your name — then delivered to your library, yours to keep, and yours to list in the store if you wish.</p></div>`;
  const fenceBox = `<div class="fencebox"><p class="small" style="margin:0"><b>One house rule, stated with love:</b> every character in a commissioned book is a grown-up, there is no sexual violence, and a book that breaks the rule is turned away at the door with no credits taken.</p></div>`;
  const doorStrip = `<div class="card" style="max-width:860px;margin:0 auto 14px"><p style="margin:0"><b>Upload your own work — already finished? Skip the maker.</b> Bring a book you made elsewhere — an MP3, EPUB, or PDF — and the house mints it the same way, on the same terms. <a href="/upload"><b>Open the upload door →</b></a></p></div>`;
  if (!member) return layout('The Maker', null, `${head}
${doorStrip}
<p style="text-align:center">Members make a book in <b>five easy steps</b>. Look the desk over first — every field, every cost, the house rule, all in the open — then join, and it is yours to use.</p>
<div class="makersteps" style="margin:18px auto 4px">
<div><b>1 · Pick a kind</b><span>Horror, romance, adventure — whatever you love.</span></div>
<div><b>2 · Tell the story</b><span>Who is in it, what happens — starter ideas help.</span></div>
<div><b>3 · Choose the sound</b><span>The feel of it, and who tells it.</span></div>
<div><b>4 · Pick a length</b><span>A short tale, a full story, a big adventure.</span></div>
<div><b>5 · Make my book</b><span>Check your recipe, and the foundry begins.</span></div>
</div>
<div class="desk"><div class="card deskform">${makerDeskFields(' disabled', cfg)}${fenceBox}
<p class="submitrow"><a class="btn bigcta" style="margin-top:0" href="/#join">Join the foundry</a> <a class="btn ghost" href="/#signin">Sign in</a></p>
<p class="small">Joining mints your personal recovery key — shown once, never a sign-in — and brings your first month of credits. ${cfg.testMode ? 'In test mode, joining costs nothing today and credits are granted free.' : 'Membership is ' + money(cfg.membershipPriceCents) + ' a month, paid through PayPal.'}</p></div>
<aside class="slip"><h3>How a commission runs</h3>
<p class="small">You describe the book in five easy steps. The foundry writes and voices it to order — a real commission in a real queue: <i>Queued → In production → Delivered</i>, and the status shown is always the true one. On delivery it is minted 1 of 1 in your name — a one-of-one certificate with your name on it — and lands in your library. List it in the store if you like: on a sale you earn ${cfg.splitPercent}% of what actually lands, after fees.</p>
<h3 style="margin-top:16px">The cost, plainly</h3>${makerCostsTable(cfg)}
<p class="small">Members receive ${cfg.creditsPerMonth} credits a month. The cost stands here and in the steps before a single credit moves — credits are spent only when a member commissions.</p></aside></div>`);
  const pre = MAKER_GENRES.some(([v]) => v === preGenre) ? preGenre : '';
  const genreCards = MAKER_GENRES.map(([v, s]) => `<button type="button" class="pickcard${v === pre ? ' on' : ''}" data-field="genre" data-value="${v}"><b>${v}</b><span>${s}</span></button>`).join('');
  const voiceCards = MAKER_VOICES.map(([v, l, s], i) => `<button type="button" class="pickcard${i === 0 ? ' on' : ''}" data-field="voices" data-value="${v}"><b>${l}</b><span>${s}</span></button>`).join('');
  const lengthCards = [['short', 'A Short Tale', 'About half an hour'], ['standard', 'A Full Story', 'About an hour'], ['long', 'A Big Adventure', 'About ninety minutes']].map(([v, l, s]) => `<button type="button" class="pickcard${v === 'standard' ? ' on' : ''}" data-field="lengthTier" data-value="${v}"><b>${l}</b><span>${s} · costs ${cfg.bookCosts[v]} credit${cfg.bookCosts[v] === 1 ? '' : 's'}</span></button>`).join('');
  const starterChips = MAKER_STARTERS.map(s => `<button type="button" class="starter" data-starter="${esc(s)}">${esc(s)}</button>`).join('');
  const moodChips = ['Cozy & warm', 'Dark & spooky', 'Funny', 'Tender & heartfelt', 'Wild & adventurous'].map(s => `<button type="button" class="starter" data-mood="${s}">${s}</button>`).join('');
  return layout('The Maker', member, `${head}
${doorStrip}
<p>Your balance: <b>${member.credits} credits</b>. Five easy steps, and the foundry begins. Your book's status will always be the true one: <i>Queued → In production → Delivered</i>.</p>
<div id="makerUI">
<p class="small" style="text-align:right;margin:4px 0"><a href="#" id="toFull">Prefer the full form?</a></p>
<div class="card deskform" style="max-width:860px;margin:0 auto"><form id="wizardForm" novalidate onsubmit="return commission(this)">
<p class="wprogress"><span class="wlabel" id="wStepLabel">Step 1 of 5</span><span class="wdots" id="wDots"><span class="on"></span><span></span><span></span><span></span><span></span></span></p>
<section class="wstep" data-step="1"><h3 class="wtitle">What kind of story?</h3><p class="small">Tap one — that is all this step asks.</p>
<div class="pickgrid">${genreCards}</div></section>
<section class="wstep" data-step="2" hidden><h3 class="wtitle">What's it about?</h3>
<label>Give it a working title</label><input name="workingTitle" maxlength="120" placeholder="The name on the cover, for now">
<label>Tell us the story — who is in it, what happens, how it should end</label>
<div class="starters"><span class="small" style="width:100%">No blank-page fear — tap a starter idea and make it yours, or write wholly your own:</span>${starterChips}</div>
<textarea name="notes" id="wNotes" rows="7" maxlength="6000" placeholder="A lighthouse keeper hears a bell under the ice, every night at the same hour…"></textarea></section>
<section class="wstep" data-step="3" hidden><h3 class="wtitle">How should it sound?</h3>
<p class="small">Who tells it?</p><div class="pickgrid">${voiceCards}</div>
<label>The feel of it</label><div class="moodchips">${moodChips}</div>
<input name="mood" id="wMood" maxlength="200" placeholder="…or write the feel in your own words — e.g. cold, slow dread, a hopeful ending"></section>
<section class="wstep" data-step="4" hidden><h3 class="wtitle">How long?</h3>
<div class="pickgrid">${lengthCards}</div>
<p class="costline" id="wCostLine">This book costs ${cfg.bookCosts.standard} credit${cfg.bookCosts.standard === 1 ? '' : 's'} — you have ${member.credits}.</p></section>
<section class="wstep" data-step="5" hidden><h3 class="wtitle">Make my book</h3>
<p class="small">Here is your recipe — the foundry works from exactly this:</p>
<div class="reviewcard"><p class="made-title" id="rvTitle">Your book</p>
<table><tr><td>Kind of story</td><td id="rvGenre">—</td></tr><tr><td>The feel</td><td id="rvMood">—</td></tr><tr><td>Told by</td><td id="rvVoices">—</td></tr><tr><td>Length</td><td id="rvLength">—</td></tr><tr><td>Yours alone</td><td>A one-of-one certificate with your name on it</td></tr></table></div>
<p class="small">One book, or part of a series?</p><div class="pickgrid" style="grid-template-columns:repeat(auto-fill,minmax(180px,1fr))">
<button type="button" class="pickcard on" data-field="format" data-value="one-off"><b>One book</b><span>A whole tale, all its own</span></button>
<button type="button" class="pickcard" data-field="format" data-value="series"><b>Part of a series</b><span>One chapter of a longer saga</span></button></div>
<span id="wSn" style="display:none"><label>Series name</label><input name="seriesName" maxlength="120"></span>
${fenceBox}
<p class="costline" id="wCostLine5">This book costs ${cfg.bookCosts.standard} credit${cfg.bookCosts.standard === 1 ? '' : 's'} — you have ${member.credits}.</p>
<p class="small">Our makers craft your book by hand — it will appear in your library when it's ready, and we'll show it here.</p>
<p class="submitrow"><button class="bigcta">Make my book</button></p><p class="small mkMsg wmsg"></p></section>
<input type="hidden" name="genre" value="${pre}">
<input type="hidden" name="voices" value="Single narrator">
<input type="hidden" name="lengthTier" value="standard">
<input type="hidden" name="format" value="one-off">
<div class="wnav"><button type="button" class="ghost" id="wBack" style="visibility:hidden">← Back</button><button type="button" id="wNext">Next →</button></div>
</form></div>
<div id="fullWrap" style="display:none">
<p class="small" style="text-align:right;margin:4px 0"><a href="#" id="toWizard">Prefer the simple steps?</a></p>
<div class="desk"><div class="card deskform"><form onsubmit="return commission(this)">${makerDeskFields('', cfg)}${fenceBox}
<p class="submitrow"><button>Spend the credits &amp; commission my book</button></p><p class="small mkMsg" id="mkMsg"></p></form></div>
<aside class="slip"><h3>Your commission slip</h3>
<table><tr><td>Your balance</td><td><b>${member.credits} credits</b></td></tr><tr><td>Monthly allotment</td><td>${cfg.creditsPerMonth} credits</td></tr></table>
<h3 style="margin-top:16px">The cost, plainly</h3>${makerCostsTable(cfg)}
<p class="small">Credits are spent when you commission — and only then. A commission the house rule refuses at intake costs nothing at all.</p>
<p class="small">On delivery your book is fingerprinted, minted <b>1 of 1</b> in your name, and placed in <a href="/profile">your library</a>. List it on the <a href="/store">Community Shelf</a> whenever you like — on a sale you earn ${cfg.splitPercent}% of what actually lands, after fees.</p></aside></div>
</div>
</div>
<div class="card" id="madePanel" style="display:none;max-width:860px;margin:14px auto"><p class="hero-kicker">IT'S UNDER WAY</p>
<h2 style="color:var(--copper2);margin:.1em 0">Your book is being made</h2>
<p class="made-title" id="madeTitle"></p>
<div class="reviewcard"><table><tr><td>Kind of story</td><td id="mdGenre"></td></tr><tr><td>The feel</td><td id="mdMood"></td></tr><tr><td>Told by</td><td id="mdVoices"></td></tr><tr><td>Length</td><td id="mdLength"></td></tr><tr><td>Yours alone</td><td>A one-of-one certificate with your name on it</td></tr></table></div>
<p>Our makers craft your book by hand — it will appear in your library when it's ready, and we'll show it here.</p>
<p><a class="btn bigcta" style="margin-top:6px" href="/profile">See it in my library</a></p>
<p class="small" id="madeMsg"></p></div>
<script>
var WCOST={short:${cfg.bookCosts.short},standard:${cfg.bookCosts.standard},long:${cfg.bookCosts.long}};
var WBAL=${member.credits};
var WVOICE={'Single narrator':'The Warm Storyteller','Narrator + character voices':'Storyteller & Friends','Full cast':'The Full Company'};
var WLEN={short:'A Short Tale — about half an hour',standard:'A Full Story — about an hour',long:'A Big Adventure — about ninety minutes'};
var wStep=1;
function wShow(n){wStep=n;document.querySelectorAll('#wizardForm .wstep').forEach(function(s){s.hidden=Number(s.dataset.step)!==n});
 document.getElementById('wStepLabel').textContent='Step '+n+' of 5';
 document.querySelectorAll('#wDots span').forEach(function(d,i){d.className=i<n?'on':''});
 document.getElementById('wBack').style.visibility=n===1?'hidden':'visible';
 document.getElementById('wNext').style.visibility=n===5?'hidden':'visible';
 if(n===5)wReview();}
function wCost(){var f=document.getElementById('wizardForm');var c=WCOST[f.lengthTier.value]||WCOST.standard;var line='This book costs '+c+' credit'+(c===1?'':'s')+' — you have '+WBAL+'.';
 document.getElementById('wCostLine').textContent=line;document.getElementById('wCostLine5').textContent=line;}
function wReview(){var f=document.getElementById('wizardForm');
 document.getElementById('rvTitle').textContent=f.workingTitle.value.trim()||'Your book';
 document.getElementById('rvGenre').textContent=f.genre.value||'—';
 document.getElementById('rvMood').textContent=f.mood.value.trim()||'—';
 document.getElementById('rvVoices').textContent=WVOICE[f.voices.value]||f.voices.value;
 document.getElementById('rvLength').textContent=WLEN[f.lengthTier.value]||f.lengthTier.value;wCost();}
document.querySelectorAll('#wizardForm .pickcard').forEach(function(b){b.addEventListener('click',function(){
 var f=document.getElementById('wizardForm');var field=b.dataset.field;f[field].value=b.dataset.value;
 b.closest('.pickgrid').querySelectorAll('.pickcard').forEach(function(x){x.classList.toggle('on',x===b)});
 if(field==='lengthTier')wCost();
 if(field==='format')document.getElementById('wSn').style.display=b.dataset.value==='series'?'block':'none';})});
document.querySelectorAll('#wizardForm .starter[data-starter]').forEach(function(b){b.addEventListener('click',function(){
 var ta=document.getElementById('wNotes');ta.value=ta.value.trim()?ta.value.replace(/\s+$/,'')+'\n'+b.dataset.starter:b.dataset.starter;ta.focus();})});
document.querySelectorAll('#wizardForm .starter[data-mood]').forEach(function(b){b.addEventListener('click',function(){
 document.getElementById('wMood').value=b.dataset.mood;})});
(function(){var ta=document.getElementById('wNotes');if(!ta)return;var phs=['A lighthouse keeper hears a bell under the ice, every night at the same hour…','A grandmother, a locked room, and the key nobody talks about…','The last train of the night, and the cat who runs it…','Two old friends, one promise, and a road that changes them…'];var i=0;
 if(!window.matchMedia||!matchMedia('(prefers-reduced-motion: reduce)').matches){setInterval(function(){if(document.activeElement!==ta&&!ta.value){i=(i+1)%phs.length;ta.placeholder=phs[i];}},4000);}})();
document.getElementById('wNext').addEventListener('click',function(){var f=document.getElementById('wizardForm');
 if(wStep===1&&!f.genre.value){alertPick();return}
 if(wStep===2&&(!f.workingTitle.value.trim()||!f.notes.value.trim())){showStepMsg('Give your book a title and tell us the story — a starter idea can help.');return}
 if(wStep<5)wShow(wStep+1);});
function alertPick(){var t=document.querySelector('#wizardForm .wstep[data-step="1"] .small');if(t)t.innerHTML='<span class="err">Pick the kind of story to start — any one you love.</span>';}
function showStepMsg(s){var steps=document.querySelectorAll('#wizardForm .wstep');var cur=steps[wStep-1];var p=cur.querySelector('.wstepmsg');if(!p){p=document.createElement('p');p.className='small wstepmsg';cur.appendChild(p);}p.innerHTML='<span class="err">'+s+'</span>';}
document.getElementById('wBack').addEventListener('click',function(){if(wStep>1)wShow(wStep-1);});
document.getElementById('toFull').addEventListener('click',function(e){e.preventDefault();document.getElementById('wizardForm').closest('.card').style.display='none';document.getElementById('fullWrap').style.display='block';document.getElementById('toFull').parentElement.style.display='none';});
document.getElementById('toWizard').addEventListener('click',function(e){e.preventDefault();document.getElementById('fullWrap').style.display='none';document.getElementById('wizardForm').closest('.card').style.display='block';document.getElementById('toFull').parentElement.style.display='block';});
async function commission(f){var m=f.querySelector('.mkMsg');var body={workingTitle:f.workingTitle.value,genre:f.genre.value,mood:f.mood.value,lengthTier:f.lengthTier.value,voices:f.voices.value,format:f.format.value,seriesName:f.seriesName.value,notes:f.notes.value};
const r=await fetch('/api/commission',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));
if(!j.ok){if(m)m.innerHTML='<span class="err">'+(j.error||'The commission could not be placed.')+'</span>';return false}
document.getElementById('makerUI').style.display='none';
document.getElementById('madeTitle').textContent=body.workingTitle;
document.getElementById('mdGenre').textContent=body.genre;
document.getElementById('mdMood').textContent=body.mood||'—';
document.getElementById('mdVoices').textContent=WVOICE[body.voices]||body.voices;
document.getElementById('mdLength').textContent=WLEN[body.lengthTier]||body.lengthTier;
document.getElementById('madeMsg').textContent=j.message||'';
var mp=document.getElementById('madePanel');mp.style.display='block';mp.scrollIntoView({behavior:'smooth',block:'start'});return false}
</script>`);
}
/* ---------------- BRING YOUR OWN WORK — the upload door page
   (build .27) ----------------
   Plain copy, honest mechanics: the file travels in pieces with a
   progress bar; if a piece breaks, the member retries it — the
   server appends in order and reports how much stands; nothing is
   minted until the whole file stands delivered. */
function uploadPage(member) {
  const cfg = state.config;
  const head = `<div class="deskhead"><p class="hero-kicker">BRING YOUR OWN WORK</p><h1>Upload your own work</h1>
<p>Already finished? Skip the maker. Upload a work you made elsewhere — an audiobook MP3, an EPUB ebook, or a PDF ebook — and the house mints it exactly like a book made here: fingerprinted with SHA-256, struck <b>one of one</b> in your name, with its numbered edition of 100, standing in your library. No commission, no credits, no production queue. List it on the Community Shelf at your own price, and on a sale you keep ${cfg.splitPercent}% of what actually lands — the same terms as every book in this house.</p></div>`;
  if (!member) return layout('Upload your own work', null, `${head}
<div class="card"><p>The upload door stands open to members — the same membership the Maker asks, nothing more. <a href="/#join"><b>Join</b></a> or <a href="/#signin"><b>sign in</b></a>, and this page becomes the door.</p>
<p class="small">What the door takes: one finished file — MP3 audiobook, EPUB, or PDF — up to 700 MB, plus its cover, its title, its story, and your price if you want it listed. The file travels in pieces with a progress bar, and nothing is minted until the whole file stands delivered.</p></div>`);
  const genreOptions = MAKER_GENRES.map(([v]) => `<option value="${esc(v)}">${esc(v)}</option>`).join('');
  return layout('Upload your own work', member, `${head}
<div class="card deskform" style="max-width:860px;margin:0 auto">
<form id="upForm" onsubmit="return startUpload(this)">
<label>The finished file — MP3 audiobook, EPUB, or PDF (up to 700 MB)</label>
<input type="file" id="upFile" accept=".mp3,.epub,.pdf,audio/mpeg,application/epub+zip,application/pdf" required>
<label>Title</label><input name="title" maxlength="160" required placeholder="The name on the cover">
<label>Kind of story</label><select name="genre">${genreOptions}</select>
<label>Description — what a reader should know</label><textarea name="description" rows="5" maxlength="4000"></textarea>
<label>Cover picture (optional — JPG or PNG, under 2 MB)</label><input type="file" id="upCover" accept="image/*">
<label>Your price (USD) — given a price, your Community Shelf listing is submitted at it for the house's approval, the same gate every made book passes. Leave blank to list later from your library.</label>
<input name="price" type="number" min="1" step="0.01" style="max-width:160px">
<div class="fencebox"><p class="small" style="margin:0"><b>One house rule, stated with love:</b> every character in a work is a grown-up, there is no sexual violence, and a work that breaks the rule is turned away at the door.</p></div>
<p class="submitrow"><button class="bigcta" id="upBtn">Upload &amp; mint my work</button></p>
<div id="upProgWrap" style="display:none"><div style="background:#100d0a;border:1px solid var(--line);border-radius:6px;height:22px;overflow:hidden"><div id="upBar" style="background:var(--copper);height:100%;width:0%"></div></div>
<p class="small" id="upProgText"></p></div>
<p class="small" id="upMsg"></p>
</form></div>
<div class="card" id="upDone" style="display:none;max-width:860px;margin:14px auto"><p class="hero-kicker">MINTED — ONE OF ONE</p>
<h2 style="color:var(--copper2);margin:.1em 0" id="upDoneTitle"></h2>
<p class="small" id="upDoneBody"></p>
<p><a class="btn bigcta" id="upDoneLink" href="/profile">See it in my library</a></p></div>
<script>
var UP_CHUNK = 8 * 1024 * 1024;
function upErr(msg){var m=document.getElementById('upMsg');m.innerHTML='';var s=document.createElement('span');s.className='err';s.textContent=msg;m.appendChild(s);}
async function startUpload(f){
  var fileEl = document.getElementById('upFile');
  var file = fileEl.files && fileEl.files[0];
  if(!file){upErr('Choose the finished file first.');return false}
  var name = file.name.toLowerCase();
  var format = name.endsWith('.mp3') ? 'mp3' : name.endsWith('.epub') ? 'epub' : name.endsWith('.pdf') ? 'pdf' : '';
  if(!format){upErr('That file is not an MP3, EPUB, or PDF — those are the three the door takes.');return false}
  if(file.size > 700*1024*1024){upErr('That file is over the 700 MB the door takes.');return false}
  var coverB64 = '';
  var covEl = document.getElementById('upCover');
  var cov = covEl.files && covEl.files[0];
  if(cov){ if(cov.size > 2000000){upErr('That cover picture is too large — keep it under 2 MB.');return false}
    coverB64 = await new Promise((res,rej)=>{var r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(cov)}); }
  var priceCents = f.price.value ? Math.round(parseFloat(f.price.value)*100) : 0;
  var btn = document.getElementById('upBtn'); btn.disabled = true;
  document.getElementById('upMsg').innerHTML = '';
  var wrap = document.getElementById('upProgWrap'); wrap.style.display = 'block';
  var bar = document.getElementById('upBar'), ptxt = document.getElementById('upProgText');
  function prog(sent){ var pct = file.size ? Math.floor(sent/file.size*100) : 100; bar.style.width = pct+'%'; ptxt.textContent = 'Uploading — ' + (sent/1048576).toFixed(1) + ' of ' + (file.size/1048576).toFixed(1) + ' MB (' + pct + '%)'; }
  try {
    var r = await fetch('/api/upload/begin',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({title:f.title.value,description:f.description.value,genre:f.genre.value,format:format,totalBytes:file.size,priceCents:priceCents,coverBase64:coverB64})});
    var j = await r.json().catch(()=>({}));
    if(!j.ok) throw new Error(j.error || 'The upload could not begin.');
    var upId = j.uploadId, sent = 0;
    prog(0);
    while(sent < file.size){
      var slice = file.slice(sent, Math.min(sent + UP_CHUNK, file.size));
      var cr = await fetch('/api/upload/chunk?u=' + encodeURIComponent(upId), {method:'POST', headers:{'Content-Type':'application/octet-stream'}, body: slice});
      var cj = await cr.json().catch(()=>({}));
      if(!cj.ok) throw new Error(cj.error || 'A piece of the file broke in transit.');
      sent = cj.received; prog(sent);
    }
    ptxt.textContent = 'The whole file stands delivered — the house is minting it…';
    var fr = await fetch('/api/upload/finish',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({uploadId:upId})});
    var fj = await fr.json().catch(()=>({}));
    if(!fj.ok) throw new Error(fj.error || 'The minting could not be finished.');
    document.getElementById('upForm').style.display = 'none';
    wrap.style.display = 'none';
    var d = document.getElementById('upDone'); d.style.display = 'block';
    document.getElementById('upDoneTitle').textContent = f.title.value;
    document.getElementById('upDoneBody').textContent = 'Minted 1 of 1 in your name. Fingerprint (SHA-256): ' + fj.fingerprint + (fj.listed ? ' Your Community Shelf listing stands submitted at your price, waiting for the house\u2019s approval — the same gate every made book passes.' : ' It stands in your library; list it on the Community Shelf from there whenever you are ready.');
    var link = document.getElementById('upDoneLink'); link.href = '/book/' + fj.bookId; link.textContent = 'See its book page';
    d.scrollIntoView({behavior:'smooth',block:'start'});
  } catch(e) {
    btn.disabled = false;
    upErr(e.message || 'The upload failed.');
    ptxt.textContent = 'The upload stopped. Nothing was minted — a partial upload leaves nothing behind in this house.';
  }
  return false;
}
</script>`);
}
function profilePage(member) {
  const owned = state.books.filter(b => b.ownerId === member.id);
  const mintedByMe = state.books.filter(b => b.creatorId === member.id);
  const myOrders = state.orders.filter(o => o.memberId === member.id).slice().reverse();
  const myListings = state.listings.filter(l => l.sellerId === member.id).slice().reverse();
  const myEarnings = state.earnings.filter(e => e.memberId === member.id).slice().reverse();
  const creditTrail = state.receipts.filter(r => r.data && r.data.member === member.id && (r.kind === 'credits-granted' || r.kind === 'credits-spent' || r.kind === 'credits-refunded')).slice().reverse();
  const earnedTotal = myEarnings.reduce((a, e) => a + e.cents, 0);
  const player = b => `<div class="card"><h3 style="margin-top:0"><a href="/book/${b.id}">${esc(b.title)}</a> <span class="badge">1 OF 1</span></h3>
${isAudioBook(b) ? `<audio controls preload="none" src="/stream/${b.id}"></audio>` : ''}
<p class="small">${isAudioBook(b) ? mmss(b.runtimeSec) : bookFormatLabel(b)} · minted ${when(b.mintedAt)} · fingerprint <span class="mono">${esc(b.fingerprint.slice(0, 20))}…</span> · <a href="/download/${b.id}">download</a> · <a href="/verify?fp=${esc(b.fingerprint)}">verify</a> · <a href="/card/${b.id}">Mint Card</a></p>
${b.ownerId === member.id ? `<form onsubmit="return listBook(this,'${b.id}')"><label>List it on the Community Shelf — your price (USD)</label><input name="price" type="number" min="1" step="0.01" required style="max-width:160px"> <button class="ghost">Offer it for sale</button> <span class="small" id="lb-${b.id}"></span></form>` : ''}</div>`;
  return layout('My Library', member, `<h1>${esc(member.name)} — My Library</h1>
<p><span class="badge">${member.membership.status === 'test' ? 'MEMBERSHIP · TEST MODE' : 'MEMBERSHIP · ' + esc(member.membership.status.toUpperCase())}</span>
<b>${member.credits} credits</b> in hand · Earned from sales: <b>${money(earnedTotal)}</b> · Member key ID <span class="mono">${esc(member.keyId)}</span></p>
${tapNudgeCard(member)}
${member.gkHubId ? `<div class="card"><h2>Your Gatekeeper standing</h2><p class="small">Your one membership lives at the Gatekeeper, and this house recognises the standing the hub last gave it: <b>${esc(member.gkRank || 'FREE')}</b>${member.gkRank === 'PAID' ? ' — at The Mint that is PAID standing: your monthly allotment lands at the hub multiplier (x' + (member.gkMult == null ? 10 : member.gkMult) + ')' : member.gkRank === 'HOST' ? ' — at The Mint that is HOST standing, at the hub multiplier (x' + (member.gkMult == null ? 10 : member.gkMult) + ')' : member.gkRank === 'ADMIN' ? ' — ADMIN standing at the hub; this house meters it at its top rate' : ' — FREE standing here until the hub says otherwise'}. Recognition is not enrollment: you chose to join The Mint, and your standing simply carried with you when you did. It changes only when the hub's word changes.</p></div>` : ''}
${(() => { const cfg = state.config; const active = member.membership && (member.membership.status === 'active' || member.membership.status === 'test'); if (member.role === 'owner' || active) return ''; const note = cfg.paypalEmail ? 'Paid membership is arranged through PayPal with the house (' + esc(cfg.paypalEmail) + ') — use the button and the house will tell you plainly where the payment stands; nothing is charged by this page itself.' : '<b>Paid checkout is not open yet.</b> The house has not set its PayPal address, so paid membership cannot be bought today and this page will not pretend otherwise. Your free account stands as it is; the paid door opens the moment the house sets its address.'; const btn = cfg.paypalEmail ? '<p><button onclick="return joinPaid()">Start paid membership</button></p><p class="small" id="paidMsg"></p>' : ''; return '<div class="card"><h2>Paid membership — ' + money(cfg.membershipPriceCents) + ' a month</h2><p class="small">A paid membership brings <b>' + cfg.creditsPerMonth + ' credits</b> every month. ' + note + '</p>' + btn + '</div>'; })()}
${(() => { const tag = ensureRefTag(member); const shelf = mintBaseUrl() + '/creator/' + ensureSlug(member); const link = shelf + '?ref=' + tag; const led = (member.affiliateLedger || []).slice().reverse(); const total = (member.affiliateLedger || []).reduce((a, e) => a + e.cents, 0); return `<div class="card"><h2>Your affiliate link &amp; QR</h2>
<p class="small">Share your link or your QR code and the house remembers that you brought whoever arrives through it. The terms, plainly: <b>one level only</b> — you earn on your own direct referrals, never on theirs. Rewards come <b>from the house's share, never the creator's cut</b>. When a member you brought buys a book on the Community Shelf, you earn <b>${state.config.affiliateSalePercent}% of the house's share</b> of that sale. When a member you brought becomes a paid member, you earn membership credit of <b>${state.config.affiliateMembershipPercent}% of the membership price</b>. That is the whole program — no levels below you, no income promised, amounts land here as they are struck on the chain.</p>
<p>Your link: <span class="mono">${esc(link)}</span></p>
<p><a class="btn ghost" href="/qr/creator-${esc(ensureSlug(member))}.png" download>Download your QR code (PNG)</a> <span class="small">It opens <span class="mono">${esc(shelf)}</span> with your tag on it.</span></p>
<h3>Your affiliate ledger — ${money(total)} earned</h3>
${led.length ? `<table><tr><th>When</th><th>What</th><th>Amount</th></tr>${led.map(e => `<tr><td>${when(e.at)}</td><td>${e.kind === 'membership' ? 'Membership credit — a member you brought went paid' : 'Sale share — a member you brought bought a book'}</td><td>${money(e.cents)}</td></tr>`).join('')}</table>` : '<p class="small">No affiliate earnings yet. When a sale or a paid membership traces back to your link, its entry is struck here.</p>'}
</div>`; })()}
${member.password ? '' : '<div class="card"><h2>Set your password</h2><p class="small">No password stands on this record yet. Your Gatekeeper sign-in is your normal way in; a password here adds email + password as a second door for this house.</p><form onsubmit="return setPw(this)"><label>New password</label><input name="password" type="password" minlength="8" required><p><button>Set password</button></p><p class="small" id="pwMsg"></p></form></div>'}
<div class="card"><h2 style="margin-top:0">Bring your own work</h2><p class="small">Already finished a book somewhere else? You don't have to use our maker — upload the finished work (MP3, EPUB, or PDF) and the house mints it 1 of 1, exactly like a book made here.</p><p><a class="btn ghost" href="/upload">Upload your own work</a></p></div>
<h2>Your books — the only copies there are</h2>
${owned.length ? owned.map(player).join('') : '<div class="card"><p>No books in your library yet. <a href="/make">Commission your first</a> — <a href="/upload">upload a finished book of your own</a> — or claim one from <a href="/store">the Community Shelf</a>.</p></div>'}
${(() => { const mine = []; for (const ed of (state.editions || [])) for (const cp of (ed.copies || [])) if (cp.ownerId === member.id) mine.push({ ed, cp }); if (!mine.length) return ''; return `<h2>Your numbered copies — stamped, and yours alone</h2>${mine.map(({ ed, cp }) => `<div class="card"><h3 style="margin-top:0"><a href="${ed.kind === 'catalog' ? '/catalog/' + ed.code : '/book/' + ed.bookId}">${esc(editionTitle(ed))}</a> <span class="badge">COPY NO. ${cp.n} OF ${ed.size}</span></h3>
<audio controls preload="none" src="/stream-copy/${cp.id}"></audio>
<p class="small">Stamped copy No. ${cp.n} of ${ed.size} · issued ${when(cp.at)} · its file fingerprint <span class="mono">${esc(cp.hash.slice(0, 20))}…</span> · <a href="/download-copy/${cp.id}">download</a> · <a href="/verify?fp=${esc(cp.hash)}">verify</a> · <a href="/card/${cp.id}">Mint Card</a> · <a href="/edition/${esc(ed.key)}">the edition registry</a></p></div>`).join('')}`; })()}
${mintedByMe.filter(b => b.ownerId !== member.id).length ? `<h2>Minted by you, kept by others now</h2>${mintedByMe.filter(b => b.ownerId !== member.id).map(b => `<div class="card"><p><a href="/book/${b.id}">${esc(b.title)}</a> — now kept by ${esc((memberById(b.ownerId) || {}).name || 'another keeper')}</p></div>`).join('')}` : ''}
<h2>Your commissions</h2>
${myOrders.length ? `<div class="card"><table><tr><th>When</th><th>Book</th><th>Status</th><th>Credits</th></tr>${myOrders.map(o => `<tr><td>${when(o.at)}</td><td>${o.bookId ? `<a href="/book/${o.bookId}">${esc(o.brief.workingTitle)}</a>` : esc(o.brief.workingTitle)}</td><td>${esc(o.status.toUpperCase())}${o.status === 'refused' ? ' — ' + esc(o.refusal || '') : ''}</td><td>${o.creditCost}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No commissions yet.</p></div>'}
<h2>Your listings</h2>
${myListings.length ? `<div class="card"><table><tr><th>Book</th><th>Price</th><th>Status</th></tr>${myListings.map(l => { const b = state.books.find(x => x.id === l.bookId); return `<tr><td>${b ? `<a href="/book/${b.id}">${esc(b.title)}</a>` : ''}</td><td>${money(l.priceCents)}</td><td>${esc(l.status.toUpperCase())}</td></tr>`; }).join('')}</table><p class="small">Every listing is approved by the house before it stands on the shelf — the quality gate is real, and it protects your name as much as the house's.</p></div>` : '<div class="card"><p>Nothing listed. Any book in your library can be offered from its card above.</p></div>'}
<h2>Your earnings ledger</h2>
${myEarnings.length ? `<div class="card"><table><tr><th>When</th><th>What</th><th>Amount</th></tr>${myEarnings.map(e => `<tr><td>${when(e.at)}</td><td>Creator's share — sale of a book you made</td><td>${money(e.cents)}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No sales yet. When a book you made sells, your half of what landed is struck here, on the chain.</p></div>'}
<h2>Your credit trail — from the chain</h2>
${creditTrail.length ? `<div class="card"><table><tr><th>When</th><th>Movement</th><th>Credits</th><th>Balance after</th></tr>${creditTrail.map(r => `<tr><td>${when(r.at)}</td><td>${esc(r.kind.replace('credits-', ''))}${r.data.reason ? ' — ' + esc(r.data.reason) : ''}</td><td>${r.kind === 'credits-spent' ? '-' : '+'}${r.data.credits}</td><td>${r.data.balance}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No credit movements yet.</p></div>'}
<div class="card"><h2>Your public creator profile</h2>
<p class="small">Your storefront stands at <a href="/creator/${esc(ensureSlug(member))}">/creator/${esc(ensureSlug(member))}</a> — your picture, your author description, and the books you offer. Your books may also list on Payhip as individual products through the house — never inside any subscription, membership, or pass.</p>
<form onsubmit="return saveProfile(this)"><label>Author description (shown on your public profile)</label><textarea name="bio" rows="4" maxlength="1200">${esc(member.bio || '')}</textarea>
<label>Profile picture (optional — a small square image works best)</label><input type="file" id="pfPhoto" accept="image/*">
<label>Your PayPal — where your 50% gets paid</label><input name="paypalEmail" type="email" value="${esc(member.paypalEmail || '')}" placeholder="you@example.com">
<p><button class="ghost">Save profile</button></p><p class="small" id="pfMsg"></p></form></div>
${member.gkHubId ? `<div class="card"><h2>Signing out</h2><p class="small">Signing out here ends your Mint session on this device only — your other houses stay as they are. To sign a whole device out of every house at once, use your profile at the Gatekeeper, where your devices are listed by name.</p></div>` : ''}
<div class="card"><h2>Account</h2><form onsubmit="return setPw(this)"><label>Change password</label><input name="password" type="password" minlength="8" required><p><button class="ghost">Set new password</button></p><p class="small" id="pwMsg2"></p></form>
<p class="small">Your recovery key (ID ${esc(member.keyId)}) stands on your record as your recovery identifier — it is never typed into a form; the key itself was shown once, at joining.</p></div>
<script>
async function setPw(f){const pw=f.password.value;const r=await fetch('/api/password/set',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})});const j=await r.json().catch(()=>({}));alert(j.ok?'Password set.':(j.error||'Could not set password.'));if(j.ok)location.reload();return false}
async function joinPaid(){const m=document.getElementById('paidMsg');const r=await fetch('/api/membership/checkout',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});const j=await r.json().catch(()=>({}));if(m)m.innerHTML=j.ok?'<span class="ok">'+j.message+'</span>':'<span class="err">'+(j.error||'Paid checkout is not open yet.')+'</span>';return false}
async function saveProfile(f){const m=document.getElementById('pfMsg');let photoB64='';const inp=document.getElementById('pfPhoto');
 if(inp.files&&inp.files[0]){if(inp.files[0].size>180000){m.innerHTML='<span class="err">That picture is too large — keep it under 180 KB.</span>';return false}
 photoB64=await new Promise((res,rej)=>{const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(inp.files[0])})}
 const r=await fetch('/api/profile/update',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bio:f.bio.value,photoB64,paypalEmail:f.paypalEmail.value})});const j=await r.json().catch(()=>({}));
 m.innerHTML=j.ok?'<span class="ok">Profile saved — see it at <a href="'+j.url+'">'+j.url+'</a></span>':'<span class="err">'+(j.error||'Could not save.')+'</span>';return false}
async function listBook(f,bookId){const m=document.getElementById('lb-'+bookId);const cents=Math.round(parseFloat(f.price.value)*100);const r=await fetch('/api/list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bookId,priceCents:cents})});const j=await r.json().catch(()=>({}));m.innerHTML=j.ok?'<span class="ok">'+j.message+'</span>':'<span class="err">'+(j.error||'Listing failed.')+'</span>';if(j.ok)setTimeout(()=>location.reload(),1800);return false}
</script>`);
}

/* ---------------- THE JOIN CONFIRMATION (build .26, Steven's
   addition to Leg A, 2026-12-02) ----------------
   Every join ENDS at this page. It tells the new member, in one
   place: (1) they are now a member; (2) their standing/rank —
   worded honestly about payment (while the house PayPal slot
   stands empty, paid checkout is not open, nothing has been
   charged, and no paid standing is claimed); (3) where their
   profiles live — the Mint profile and the hub master profile
   (My Gatekeeper — My Account), both linked; (4) their personal
   referral link + QR with the one-line affiliate truth. The same
   page serves a native join, a referral join (referrer named on
   it), and a hub-born join (whose browser rides the Gatekeeper
   landing and meets the welcome banner — layout() — on arrival;
   visiting this page clears the banner). */
function memberStandingLine(member) {
  const cfg = state.config;
  if (member.role === 'owner') return 'Your standing: <b>OWNER</b> of this house.';
  if (member.gkHubId) {
    const r = member.gkRank || 'FREE';
    const mult = member.gkMult == null ? 10 : member.gkMult;
    if (r === 'PAID') return 'Your standing: <b>PAID</b> — your one Gatekeeper membership carries PAID rank, and at The Mint your monthly allotment lands at the hub multiplier (x' + mult + '). No charge was made by this page; your paid standing is the hub\u2019s word, recognised here.';
    if (r === 'HOST') return 'Your standing: <b>HOST</b> — your one Gatekeeper membership carries HOST rank, and at The Mint your monthly allotment lands at the hub multiplier (x' + mult + ').';
    if (r === 'ADMIN') return 'Your standing: <b>ADMIN</b> at the Gatekeeper; this house meters it at its top rate.';
    return 'Your standing: <b>FREE</b> — your one Gatekeeper membership carries FREE rank, and this house recognises it exactly as it stands. The Mint\u2019s own paid membership is ' + money(cfg.membershipPriceCents) + ' a month and stands separately, in point 2 of your Mint profile.';
  }
  const st = member.membership && member.membership.status;
  if (st === 'active') return 'Your standing: <b>PAID MEMBER</b> of The Mint — your paid membership stands active at ' + money(cfg.membershipPriceCents) + ' a month.';
  if (st === 'test') return 'Your standing: <b>MEMBER (test standing)</b> of The Mint.';
  if (cfg.paypalEmail) return 'Your standing: <b>MEMBER</b> of The Mint — a free member today. Paid membership is ' + money(cfg.membershipPriceCents) + ' a month, arranged through PayPal with the house; joining here charged nothing, and your standing becomes PAID only when the house confirms a payment has landed.';
  return 'Your standing: <b>MEMBER</b> of The Mint — a free member today. Paid membership is ' + money(cfg.membershipPriceCents) + ' a month, but <b>paid checkout is not open yet</b>: the house has not set its PayPal address, so <b>nothing has been charged</b> and no paid standing is claimed. Your membership is recorded and stands exactly as it is; the paid door opens the moment the house sets its address.';
}
function joinedPage(member) {
  const cfg = state.config;
  const tag = ensureRefTag(member);
  const slug = ensureSlug(member);
  const shelf = mintBaseUrl() + '/creator/' + slug;
  const link = shelf + '?ref=' + tag;
  const referrer = member.referredBy ? memberById(member.referredBy) : null;
  const hubNote = member.gkHubId
    ? 'That is the home of the one membership across every Hallsenterprise house — your standing, your houses, and your devices stand there, and this Mint membership is one of them.'
    : 'That page is the home of the one membership across every Hallsenterprise house. Your Mint membership stands on this house\u2019s own roll today; the master profile stands ready for you there whenever the one membership is yours.';
  return layout('Welcome — you are a member', member, `<h1>Welcome to The Mint, ${esc(member.name)} — you are a member now.</h1>
<p>Your join is complete and your membership is recorded on this house's ledger. This page is your confirmation. It tells you four things, plainly:</p>
<div class="card"><h2 style="margin-top:0">1 · You are a member</h2>
<p><b>${esc(member.name)}</b> is now a member of The Mint — joined ${when(member.createdAt)}. This device remembers you: you are signed in, and your library stands ready below.</p>
${referrer ? `<p>You came to us through <b>${esc(referrer.name)}</b>'s referral link, and they stand recorded as your referrer. The confirmation that stands for you is the same one every member gets — in full.</p>` : ''}
<p class="small">Your recovery key (ID <span class="mono">${esc(member.keyId)}</span>) was shown once, at the moment you joined. It is your recovery identifier for the day every other door fails you; it is never typed into a form.</p></div>
<div class="card"><h2 style="margin-top:0">2 · Your standing</h2>
<p>${memberStandingLine(member)}</p>
<p>You hold <b>${member.credits} credits</b> in hand — your joining allotment, granted on the chain.</p></div>
<div class="card"><h2 style="margin-top:0">3 · Where your profiles live</h2>
<p>Your Mint profile — your library, your credits, your listings and your ledgers — is <a href="/profile"><b>My Library</b></a>, at <span class="mono">${esc(mintBaseUrl())}/profile</span>.</p>
<p>Your master profile is <a href="${GK_HUB_URL}/__gk/me"><b>My Gatekeeper — My Account</b></a>. ${hubNote}</p></div>
<div class="card"><h2 style="margin-top:0">4 · Your referral link &amp; QR code</h2>
<p>Your personal referral link: <span class="mono">${esc(link)}</span></p>
<p><img src="/qr/creator-${esc(slug)}.png?inline=1" alt="Your personal referral QR code" width="220" height="220" style="background:#fff"> <a class="btn ghost" href="/qr/creator-${esc(slug)}.png" download>Download your QR code (PNG)</a></p>
<p>Share your link or your QR code: when a member you brought becomes a paid member, you earn membership credit of <b>${cfg.affiliateMembershipPercent}% of the membership price</b>, and when they buy on the Community Shelf you earn <b>${cfg.affiliateSalePercent}% of the house's share</b> of the sale — <b>one level only, paid by the house, never from the creator's cut, and no income is promised</b>. What you earn lands in the affiliate ledger on <a href="/profile">your profile</a>, struck on the chain as it happens.</p></div>
<p><a class="btn" href="/profile">Go to my library</a> <a class="btn ghost" href="/store">Browse the Community Shelf</a> <a class="btn ghost" href="/make">Commission a book</a></p>`);
}

/* ---------------- creator profiles & stores ---------------- */
function slugify(name) {
  return String(name || 'creator').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'creator';
}
function ensureSlug(m) {
  if (m.slug) return m.slug;
  let base = m.role === 'owner' ? FLAGSHIP_SLUG : slugify(m.name);
  let slug = base, i = 2;
  while (state.members.some(x => x.id !== m.id && x.slug === slug)) slug = base + '-' + (i++);
  m.slug = slug;
  return slug;
}
function memberBySlug(slug) { return state.members.find(m => m.slug === slug); }
function photoImg(m, cls) {
  if (m.role === 'owner') return `<img class="avatar ${cls || ''}" src="/photo/${m.id}" alt="Photo of ${esc(m.name)}">`;
  if (m.photoB64) return `<img class="avatar ${cls || ''}" src="/photo/${m.id}" alt="Photo of ${esc(m.name)}">`;
  return `<div class="monogram" aria-label="Monogram for ${esc(m.name)}">${esc((m.name || '?').trim().charAt(0).toUpperCase())}</div>`;
}
function catalogCard(c) {
  const d = catData(c.code);
  return `<a class="bookcard" href="/catalog/${c.code}">${catalogCoverImg(c)}
<span class="bc-title">${esc(c.title)}</span>
<span class="bc-meta">${esc(c.genre)}${d.runtime ? ' · ' + esc(d.runtime) : ''}</span>
<span class="price">${money(c.priceCents)}</span>${volumeStrip(c)}</a>`;
}
/* ---------------- Phase 7: THE ORIGINAL panel + every kind of story ---------------- */
function originalPanel(c) {
  const o = originalFor(c.code);
  if (!o) return `<div class="original" id="original"><h3>THE ORIGINAL</h3>
<p style="margin:.2em 0"><b>Original not yet minted.</b></p>
<p class="small" style="margin:.2em 0">When this book's master recording is minted at The Mint, its one-of-one certificate — fingerprint, edition, and keeper — will stand on this page. Nothing stands here until it is real.</p></div>`;
  return `<div class="original" id="original"><h3>THE ORIGINAL · 1 OF 1</h3>
<p style="margin:.2em 0">The minted original of this book lives at The Mint. Every copy sold anywhere traces back to this one.</p>
${o.assembly ? `<p class="small" style="margin:.2em 0">This Original is the volume itself — its books assembled in order into the single file The Mint delivers; the fingerprint below is that assembled file's.</p>` : ''}
<table>
<tr><td>Edition</td><td><span class="badge">1 OF 1 — THE ORIGINAL</span></td></tr>
<tr><td>Current owner</td><td>${esc(o.ownerName)}</td></tr>
<tr><td>Status</td><td>Held by the creator</td></tr>
<tr><td>Fingerprint (SHA-256)</td><td class="mono">${esc(shortFp(o.fingerprint))}</td></tr>
</table>
${(() => { const ed = editionFor(c.code); if (!ed) return ''; const done = ed.copies.length >= ed.size; return `<p class="editionline"><b>Numbered edition: ${ed.copies.length} of ${ed.size} claimed</b> · <a href="/edition/${esc(ed.key)}">the edition registry →</a>${done ? '<br><span class="badge green">EDITION COMPLETE — ALL ' + ed.size + ' COPIES CLAIMED</span>' : ''}</p>
<p class="small">This original also carries a numbered edition of ${ed.size}: copies struck and delivered only here at The Mint, each one stamped with its number inside its own audio file and recorded on the ledger. Copies of this book sold on Payhip are ordinary prints — they are not numbered and carry no stamp.</p>`; })()}
<details><summary class="small">The full fingerprint</summary><p class="mono">${esc(o.fingerprint)}</p></details>
<p style="margin:.7em 0 0"><a class="btn ghost" href="/verify?fp=${esc(o.fingerprint)}">Verify this original on the ledger →</a></p></div>`;
}
function memberOriginalPanel(b, listing) {
  const owner = memberById(b.ownerId);
  return `<div class="original" id="original"><h3>THE ORIGINAL · 1 OF 1</h3>
<p style="margin:.2em 0">This book is itself a minted original — the only copy this house will ever strike of it.</p>
<table>
<tr><td>Edition</td><td><span class="badge">1 OF 1 — THE ORIGINAL</span></td></tr>
<tr><td>Current keeper</td><td>${esc(owner ? owner.name : '')}</td></tr>
<tr><td>Status</td><td>${listing ? 'On the Community Shelf — the original itself is offered for sale' : 'Held by its keeper'}</td></tr>
<tr><td>Fingerprint (SHA-256)</td><td class="mono">${esc(shortFp(b.fingerprint))}</td></tr>
</table>
${(() => { const ed = editionFor(b.id); if (!ed) return ''; const done = ed.copies.length >= ed.size; return `<p class="editionline"><b>Numbered edition: ${ed.copies.length} of ${ed.size} claimed</b> · <a href="/edition/${esc(ed.key)}">the edition registry →</a>${done ? '<br><span class="badge green">EDITION COMPLETE — ALL ' + ed.size + ' COPIES CLAIMED</span>' : ''}</p>
<p class="small">This original also carries a numbered edition of ${ed.size}: copies struck and delivered only here at The Mint, each one stamped with its number inside its own audio file and recorded on the ledger. Any copy of this book sold on Payhip is an ordinary print — not numbered, and it carries no stamp.</p>`; })()}
<details><summary class="small">The full fingerprint</summary><p class="mono">${esc(b.fingerprint)}</p></details>
<p style="margin:.7em 0 0"><a class="btn ghost" href="/verify?fp=${esc(b.fingerprint)}">Verify this original on the ledger →</a></p></div>`;
}
const SHELF_GLYPHS = { horror: '☾', erotic: '♥', starlight: '★', velvet: '◆', volumes: '❦', bundles: '✦' };
function typesGallery(base) {
  const counts = {};
  for (const c of FLAGSHIP_CATALOG) { const s = catMeta(c)[0]; counts[s] = (counts[s] || 0) + 1; }
  const shelf = CATALOG_SECTIONS.map(s => `<a class="typecard" href="${base}#sec-${s.key}"><span class="typeglyph">${SHELF_GLYPHS[s.key] || '✦'}</span><b>${esc(s.name)}</b><span class="small">${counts[s.key] || 0} on the shelf</span></a>`).join('');
  const make = MAKER_GENRES.map(([v]) => `<a class="typecard" href="/make?genre=${encodeURIComponent(v)}"><span class="typeglyph">${esc(v.slice(0, 1))}</span><b>${esc(v)}</b><span class="small">Made to order</span></a>`).join('');
  return `<h2>Every kind of story</h2>
<h3 class="shelfhead"><span class="secname">On the shelf</span></h3><div class="types">${shelf}</div>
<h3 class="shelfhead"><span class="secname">Made to order</span></h3>
<p class="small">Kinds the foundry makes to order at the Maker — tap one and the desk opens with that kind already picked. A kind with nothing on the shelf yet is an invitation to commission, never a stocked shelf.</p>
<div class="types">${make}</div>`;
}
function catalogBookPage(member, c) {
  const d = catData(c.code);
  const m = catMeta(c);
  const ths = metaThemes(c);
  const vol = c.inVolume ? FLAGSHIP_CATALOG_SEED.find(x => x.code === c.inVolume) : null;
  const paras = d.blurb
    ? d.blurb.split(/\n\n+/).map(p => `<p>${esc(p.trim())}</p>`).join('')
    : `<p>${esc(c.genre)} by Steven E. Hall — an audiobook from the founding author's own catalog, sold through his Payhip store.</p>`;
  return layout(c.title, member, `<p class="small"><a href="/creator/${FLAGSHIP_SLUG}">← Steven E. Hall's store</a> · <a href="/#catalog">The public catalog</a> · <a href="/search">Search</a></p>
<div class="detail">
<div class="detail-cover">${catalogCoverImg(c, '')}</div>
<div class="detail-body"><h1>${esc(c.title)}</h1>
<p class="byline">by <a href="/creator/${FLAGSHIP_SLUG}">Steven E. Hall</a> · ${esc(c.genre)}</p>
<p class="small">Filed under <a href="/creator/${FLAGSHIP_SLUG}">${esc(sectionName(m[0]))}</a>${ths.length ? ' · ' + ths.map(t => `<a class="tagchip" href="/search?theme=${t}">${esc(THEME_NAMES[t] || t)}</a>`).join(' ') : ''}</p>
${paras}
<table>
<tr><td>Author</td><td>Steven E. Hall</td></tr>
<tr><td>Format</td><td>Audiobook download — sold on Payhip</td></tr>
${d.runtime ? `<tr><td>Running time</td><td>${esc(d.runtime)}</td></tr>` : ''}
${vol ? `<tr><td>Price</td><td><span class="price" style="margin-top:0">${money(vol.priceCents)}</span> <span class="small">— the volume this book now lives in</span></td></tr>` : `<tr><td>Price</td><td><span class="price" style="margin-top:0">${money(c.priceCents)}</span></td></tr>`}
</table>
${vol ? `<p style="margin-top:16px"><b>No longer sold on its own.</b> This single has come down from Payhip — the book now lives in <a href="/catalog/${esc(vol.code)}">${esc(vol.title)}</a>, the complete volume, ${money(vol.priceCents)} on Payhip.</p>
<p style="margin-top:10px"><a href="${esc(vol.payhipUrl)}" target="_blank" rel="noopener"><button type="button">Buy the volume on Payhip</button></a></p>
<p class="small">Checkout on Payhip — Payhip settles to the author's PayPal.</p>` : `<p style="margin-top:16px"><a href="${esc(c.payhipUrl)}" target="_blank" rel="noopener"><button type="button">Buy on Payhip</button></a></p>
<p class="small">Checkout on Payhip — Payhip settles to the author's PayPal. This is one of the founding author's own catalog titles, sold as an ordinary Payhip product — the Mint's own one-of-one minted books live on the <a href="/store">Community Shelf</a>.</p>`}
${originalFor(c.code)
  ? '<p class="small"><b>This is a copy.</b> The minted original lives at The Mint — <a href="#original">see THE ORIGINAL below</a>.</p>'
  : '<p class="small"><b>This is a copy</b>, sold on Payhip. The original of this book has not been minted yet.</p>'}
</div></div>
${volumeContentsSection(c)}
${(() => { const ow = state.members.find(m => m.role === 'owner'); const tag = ow ? ensureRefTag(ow) : ''; const url = mintBaseUrl() + '/catalog/' + c.code + (tag ? '?ref=' + tag : ''); return qrBlock('/qr/catalog-' + c.code + '.png', url, c.title); })()}
${originalPanel(c)}
${originalFor(c.code) ? mintCardHtml(cardData('orig-' + c.code)) : ''}
${typesGallery('/creator/' + FLAGSHIP_SLUG)}`);
}
function creatorPage(member, c, q) {
  const isOwner = c.role === 'owner';
  const bio = isOwner ? FLAGSHIP_BIO : (c.bio || '');
  const needle = String(q || '').trim().toLowerCase();
  const titleHit = b => !needle || b.title.toLowerCase().includes(needle);
  const minted = state.books.filter(b => b.creatorId === c.id);
  const myListings = state.listings.filter(l => l.sellerId === c.id && l.status === 'approved');
  const listedBooks = myListings.filter(l => { const b = state.books.find(x => x.id === l.bookId); return b && titleHit(b); }).map(l => { const b = state.books.find(x => x.id === l.bookId); return b ? bookCard(b, l) : ''; }).join('');
  const memberSearch = !isOwner && (myListings.length || minted.length) ? `<div class="searchbar"><form class="searchform" method="get" action="/creator/${esc(ensureSlug(c))}" role="search">
<input type="search" name="q" value="${esc(q || '')}" placeholder="Search ${esc(c.name)}'s books by title…" aria-label="Search this creator's books by title">
<button type="submit">Search</button></form></div>${needle && !listedBooks ? `<div class="card empty-state"><h2>No titles match “${esc(String(q || '').trim())}”</h2><p><a href="/creator/${esc(ensureSlug(c))}"><b>See all of ${esc(c.name)}'s books →</b></a></p></div>` : ''}` : '';
  let store = '';
  if (isOwner) {
    store = searchMenu('', '', '') + catalogShelf(FLAGSHIP_CATALOG)
      + (listedBooks ? `<h3 class="shelfhead">Also minted at THE MINT</h3><div class="grid">${listedBooks}</div>` : '');
  } else if (listedBooks) {
    store = memberSearch + `<div class="grid">${listedBooks}</div>`;
  } else {
    store = memberSearch + '<div class="card"><p>This creator has no books on the shelf yet. Books they mint at THE MINT and offer for sale will stand here.</p></div>';
  }
  return layout(c.name + ' — Creator', member, `<div class="card"><div class="phead"><div>${photoImg(c, 'avatar-lg')}</div>
<div><h1 style="margin:0">${esc(c.name)}</h1>
<p>${isOwner ? '<span class="badge green">FOUNDING AUTHOR</span> <span class="badge">FLAGSHIP STORE</span>' : '<span class="badge">CREATOR</span>'} <span class="small">Member since ${when(c.createdAt).slice(0, 10)}</span></p>
${bio ? `<p style="max-width:640px">${esc(bio)}</p>` : '<p class="small">This creator has not written an author description yet.</p>'}
</div></div></div>
${(() => { const tag = ensureRefTag(c); const url = mintBaseUrl() + '/creator/' + ensureSlug(c) + '?ref=' + tag; return `<div class="card"><h2 style="margin-top:0">${esc(c.name)}'s referral QR</h2><p class="small">This QR code opens ${esc(c.name)}'s shelf at The Mint with their referral tag on it — share it anywhere. <a href="/qr/creator-${esc(ensureSlug(c))}.png" download>Download the QR code (PNG)</a> · <span class="mono">${esc(url)}</span></p></div>`; })()}
<h2>${isOwner ? 'The flagship store' : esc(c.name) + "'s store"}</h2>
${isOwner ? `<p class="small">Every book below is Steven E. Hall's own work, sold through his own Payhip store — the Buy button takes you to that book's Payhip page, where checkout happens and Payhip settles to his PayPal. <b>${FLAGSHIP_CATALOG.length} books</b> stand on this shelf: every title in his catalog whose Payhip page is on record. Member and community books are never sold through Payhip — they sell only here at THE MINT.</p>` : `<p class="small">Books minted at THE MINT and offered by their creator. A member book may also stand as an individual product on Payhip — never as part of any subscription, membership, or pass.</p>`}
${store}
${isOwner ? typesGallery('') : ''}
${minted.length && !isOwner ? `<h2>Minted by ${esc(c.name)}</h2><div class="grid">${minted.filter(titleHit).map(b => bookCard(b, null)).join('')}</div>` : ''}`);
}
function creatorsIndex(member) {
  const creators = state.members.slice().sort((a, b) => (a.role === 'owner' ? -1 : b.role === 'owner' ? 1 : a.createdAt - b.createdAt));
  return layout('Creators', member, `<h1>Creators</h1>
<p>Every creator at THE MINT keeps a public profile and a store. The flagship store belongs to the founding author.</p>
<div class="grid">${creators.map(c => `<div class="book"><a href="/creator/${esc(ensureSlug(c))}">${photoImg(c, '')}</a>
<p><a href="/creator/${esc(ensureSlug(c))}"><b>${esc(c.name)}</b></a>${c.role === 'owner' ? ' <span class="badge green">FOUNDING AUTHOR</span>' : ''}<br><span class="small">${c.role === 'owner' ? FLAGSHIP_CATALOG.length + ' books on the flagship shelf' : state.books.filter(b => b.creatorId === c.id).length + ' book(s) minted'}</span></p></div>`).join('')}</div>`);
}
function masterSigninPage() {
  return layout('Command Deck', null, `<h1>Command Deck</h1><p>This deck belongs to the house's owner. Sign in with the owner member key.</p>
<div class="card"><form onsubmit="return deckIn(this)"><label>Owner member key</label><input name="key" required autocomplete="off"><p><button>Open the deck</button></p><p class="small" id="dMsg"></p></form></div>
<script>async function deckIn(f){const m=document.getElementById('dMsg');const r=await fetch('/api/signin/key',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:f.key.value})});const j=await r.json().catch(()=>({}));if(!j.ok){m.innerHTML='<span class="err">That key does not open this deck.</span>';return false}location.href='/master';return false}</script>`);
}

/* The deck's persistence note — worded for the vault's true state,
   never better than the truth (build .16). */
function vaultDeckNote() {
  const st = vault.status();
  if (st.enabled) return `<p class=\"small\"><b>The member vault is ON.</b> This house still lives on a free, diskless Render service, but the member side no longer dies with the disk: the state file and the member book files are backed up to the house's PRIVATE vault repo after every change (and once more on shutdown), and a genesis boot restores them whole before anything seeds — members, books, listings, sales and the chain survive redeploys. Last backup: ${esc(st.last.state)} ${st.last.at ? '(' + when(st.last.at) + ')' : ''}. The catalog registry below never needed the vault — it is seed-pinned and returns whole on its own. Member data goes ONLY to the private vault repo, never to the public code repo.\</p>`;
  return `<p class=\"small\"><b>Read this plainly:</b> on a free, diskless Render service the state file and the book files live on an ephemeral disk and a redeploy restarts the house from its seed — owner and settings return (the owner key is pinned by the MINT_OWNER_KEY environment value and reconciled every boot; settings fall back to the house defaults below), but members, books, and the chain begin again from a named genesis receipt. That is the SERUM .11 wound, documented here on day one instead of discovered later — and proven again in the 2026-12-01 audit, when a test member and its queued commission vanished across the .15 redeploy. <b>The cure is built and standing by (build .16 — the member vault):</b> the house already carries the vault code; it wakes the moment MINT_STATE_TOKEN is set in this service's Render environment — a fine-grained GitHub token scoped to the private the-mint-state repo, Contents read &amp; write, nothing else. From that moment every change is backed up to the private vault and any genesis boot restores the member side whole. Until then: download the audit bundle after any day with real mints in it — the bundle is the house's memory, restorable whole.\</p>`;
}

function masterPage(owner) {
  const cfg = state.config;
  const chain = verifyChain();
  const queue = state.orders.filter(o => o.status === 'queued' || o.status === 'in-production');
  const refused = state.orders.filter(o => o.status === 'refused');
  const pendingListings = state.listings.filter(l => l.status === 'pending');
  const heldSales = state.sales.filter(s => s.status === 'held');
  const doneSales = state.sales.filter(s => s.status === 'completed').slice().reverse();
  const unsent = state.outbox.filter(e => e.status === 'UNSENT').slice().reverse();
  const memberName = id => esc((memberById(id) || {}).name || id);
  return layout('Command Deck', owner, `<h1>Command Deck — THE MINT</h1>
<p>Build ${BUILD} · ${esc(RELEASE)} · Chain: ${chain.ok ? '<span class="ok">INTACT</span>' : '<span class="err">BROKEN at #' + chain.breakAt + '</span>'} — ${state.receipts.length} receipts · head <span class="mono">${esc(state.chainHead.slice(0, 16))}…</span> · <a href="/api/master/audit-bundle">Download the audit bundle (full state + chain)</a></p>
<div class="card"><h2>House state &amp; the persistence truth</h2>
<p class="small">State file: <span class="mono">${esc(STATE_FILE)}</span> · House seeded: ${state.seededAt ? when(state.seededAt) : 'not yet'} · Members: ${state.members.length} · Books minted: ${state.books.length} · Files on disk: ${fs.existsSync(FILES_DIR) ? fs.readdirSync(FILES_DIR).length : 0}</p>
${vaultDeckNote()}</div>
<div class="card"><h2>The originals registry (${(state.originals || []).length})</h2>
<p class="small">Phase 7 struck the singles' originals from their real master recordings (2026-11-29); build 2026.12.01.17 completed the registry on Steven's order — every assembly (volumes, bundles, box sets) minted from its actual assembled volume file, its books in order in one file, and the last cover-only singles minted from their masters. Every standing catalog entry now carries a minted 1-of-1 ORIGINAL, owner Steven E. Hall, and every fingerprint is pinned in the boot seed, so the registry restores whole after every reseed. Each catalog page shows its original; verify any fingerprint at <a href="/verify">Verify a Mint</a>.</p></div>
<div class="card"><h2>Numbered editions — the stamp desk (${(state.editions || []).length})</h2>
<p class="small">Phase 8: every minted original carries a numbered edition (default ${EDITION_DEFAULT_SIZE} — Steven's number). Issuing a copy takes the next number in order (never reused), stamps it <b>inside the delivered MP3</b> (ID3 COMM + the dedicated MINT-COPY frame, carrying the number and the Original's fingerprint), fingerprints the stamped file, and writes the copy on the chain under its keeper. The size may be set any time before copies exist; afterwards it may grow but never shrink below the issued count (every change is struck on the chain). The <b>spoken stamp</b> is a per-book toggle (default OFF): when ON, an issue must attach the short rendered line — "Copy number N." in the house voices — and the house prepends it before the book proper; the stamped fingerprint covers the final file. For a catalog book the issue desk takes the master MP3 upload and <b>refuses any file that does not hash to the minted Original</b>; for a member book the master already stands in the house. Persistence, plainly: catalog editions + pinned copies restore from the seed whole; copies issued here beyond the seed live in state + house files under the house's documented free-tier limit — pin the important ones into the seed by build, and keep the audit bundle.</p>
${(() => { const memOpts = sel => state.members.map(m => `<option value="${m.id}"${m.id === sel ? ' selected' : ''}>${esc(m.name)}</option>`).join('');
  const eds = (state.editions || []).slice().sort((a, b) => (a.kind === b.kind ? editionTitle(a).localeCompare(editionTitle(b)) : a.kind === 'member' ? -1 : 1));
  if (!eds.length) return '<p>No editions yet.</p>';
  return `<table><tr><th>Book</th><th>Edition size</th><th>Spoken stamp</th><th>Claimed</th><th>Issue the next copy</th></tr>${eds.map(ed => `<tr><td><a href="/edition/${esc(ed.key)}">${esc(editionTitle(ed))}</a><br><span class="small">${ed.kind === 'catalog' ? 'catalog original' : 'member book'} · Original <span class="mono">${esc(shortFp(editionOriginalFp(ed)))}</span></span></td>
<td><input id="esz-${esc(ed.key)}" type="number" min="1" max="10000" value="${ed.size}" style="max-width:80px"> <button class="ghost" onclick="edSetSize('${esc(ed.key)}')">Set</button></td>
<td>${ed.spoken ? '<span class="badge green">ON</span>' : '<span class="badge">OFF</span>'} <button class="ghost" onclick="edToggleSpoken('${esc(ed.key)}',${ed.spoken ? 'false' : 'true'})">${ed.spoken ? 'Turn off' : 'Turn on'}</button></td>
<td>${ed.copies.length} of ${ed.size}${ed.copies.length >= ed.size ? '<br><span class="badge green">COMPLETE</span>' : ''}</td>
<td>${ed.copies.length >= ed.size ? '<span class="small">Edition complete.</span>' : `<details><summary class="small">Issue copy No. ${nextCopyNo(ed)}</summary>
<label>To member</label><select id="eto-${esc(ed.key)}">${memOpts(owner.id)}</select>
${ed.kind === 'catalog' ? `<label>Master MP3 (must hash to the Original)</label><input id="emaster-${esc(ed.key)}" type="file" accept=".mp3,audio/mpeg">` : ''}
${ed.spoken ? `<label>Spoken line — "Copy number ${nextCopyNo(ed)}." (rendered, MP3)</label><input id="espoken-${esc(ed.key)}" type="file" accept=".mp3,audio/mpeg">` : ''}
<p><button onclick="edIssue('${esc(ed.key)}','${ed.kind}')">Stamp &amp; issue copy No. ${nextCopyNo(ed)}</button></p><p class="small" id="emsg-${esc(ed.key)}"></p></details>`}</td></tr>
${ed.copies.length ? `<tr><td colspan="5"><table><tr><th>Copy</th><th>Keeper</th><th>Stamped fingerprint</th><th>Card</th><th>Transfer to</th></tr>${ed.copies.map(cp => `<tr class="copyrow"><td>No. ${cp.n}</td><td>${esc(cp.ownerName)}</td><td class="mono">${esc(shortFp(cp.hash))}</td><td><a href="/card/${cp.id}">Mint Card</a></td><td><select id="tcp-${cp.id}">${memOpts(cp.ownerId)}</select> <button class="ghost" onclick="edTransfer('${cp.id}')">Transfer</button></td></tr>`).join('')}</table></td></tr>` : ''}`).join('')}</table>`; })()}
</div>
<div class="card"><h2>Production queue (${queue.length})</h2>
${queue.length ? `<table><tr><th>When</th><th>Member</th><th>Brief</th><th>Cost</th><th>Status</th><th>Work it</th></tr>${queue.map(o => { const m = memberById(o.memberId); return `<tr><td>${when(o.at)}</td><td>${esc(m ? m.name : '')}<br><span class="small">${esc(m ? m.email : '')}</span></td>
<td><b>${esc(o.brief.workingTitle)}</b> · ${esc(o.brief.genre)} · ${esc(o.brief.lengthTier)} · ${esc(o.brief.voices)} · ${esc(o.brief.format)}${o.brief.seriesName ? ' · series: ' + esc(o.brief.seriesName) : ''}<br><span class="small">Mood: ${esc(o.brief.mood || '—')}</span><br><span class="small">${esc(o.brief.notes || '')}</span></td>
<td>${o.creditCost}</td><td>${esc(o.status.toUpperCase())}</td>
<td>${o.status === 'queued' ? `<button class="ghost" onclick="orderAct('start','${o.id}')">Start production</button>` : `<span class="badge">IN PRODUCTION</span>`}
<details><summary class="small">Deliver the finished book</summary>
<label>Final title</label><input id="dt-${o.id}" value="${esc(o.brief.workingTitle)}">
<label>Description (public, with the book's exact running time added by the house)</label><textarea id="dd-${o.id}" rows="4"></textarea>
<label>Finished MP3</label><input id="df-${o.id}" type="file" accept=".mp3,audio/mpeg">
<label>Cover (optional, jpg/png)</label><input id="dc-${o.id}" type="file" accept="image/*">
<p><button onclick="deliver('${o.id}')">Deliver, mint 1 of 1 &amp; send to their library</button></p><p class="small" id="dm-${o.id}"></p></details>
<button class="danger" onclick="orderAct('refund','${o.id}')">Refuse &amp; refund credits</button></td></tr>`; }).join('')}</table>`
: '<p>The queue is empty. Commissions land here the moment a member spends credits.</p>'}
${refused.length ? `<h3>Refused at intake / refused by the deck (${refused.length})</h3><table><tr><th>When</th><th>Title</th><th>Why</th></tr>${refused.slice().reverse().map(o => `<tr><td>${when(o.at)}</td><td>${esc(o.brief.workingTitle)}</td><td>${esc(o.refusal || '')}</td></tr>`).join('')}</table>` : ''}
</div>
<div class="card"><h2>Listings awaiting approval (${pendingListings.length})</h2>
${pendingListings.length ? `<table><tr><th>Book</th><th>Creator</th><th>Price</th><th>Decide</th></tr>${pendingListings.map(l => { const b = state.books.find(x => x.id === l.bookId); return `<tr><td>${b ? `<a href="/book/${b.id}">${esc(b.title)}</a>` : ''}</td><td>${memberName(l.sellerId)}</td><td>${money(l.priceCents)}</td><td><button onclick="listingAct('approve','${l.id}')">Approve to the shelf</button> <button class="danger" onclick="listingAct('reject','${l.id}')">Reject</button></td></tr>`; }).join('')}</table>` : '<p>Nothing waiting. No book stands on the Community Shelf unapproved — ever.</p>'}</div>
<div class="card"><h2>Held sales — payment not yet confirmed (${heldSales.length})</h2>
<p class="small">A held sale means a keeper claimed a book and payment is being arranged through PayPal. <b>The house never completes a sale on a promise:</b> when the money has actually landed in PayPal, enter what landed (after PayPal's fee) and confirm — only then does ownership move on the chain and the creator's ${cfg.splitPercent}% get struck. If the payment never comes, cancel and the book returns to the shelf.</p>
${heldSales.length ? `<table><tr><th>When</th><th>Book</th><th>Buyer</th><th>Seller</th><th>Seller's PayPal</th><th>Price</th><th>Confirm landing</th></tr>${heldSales.map(s => { const b = state.books.find(x => x.id === s.bookId); return `<tr><td>${when(s.at)}</td><td>${b ? esc(b.title) : ''}</td><td>${memberName(s.buyerId)}</td><td>${memberName(s.sellerId)}</td><td>${(() => { const sm = state.members.find(x => x.id === s.sellerId); return sm && sm.paypalEmail ? esc(sm.paypalEmail) : '<b>NOT ON FILE</b>'; })()}</td><td>${money(s.priceCents)}</td>
<td><input id="land-${s.id}" type="number" step="0.01" min="0" value="${(s.priceCents / 100).toFixed(2)}" style="max-width:110px"> <button onclick="saleConfirm('${s.id}')">Confirm landed &amp; complete</button> <button class="ghost" onclick="saleCancel('${s.id}')">Cancel</button></td></tr>`; }).join('')}</table>` : '<p>No held sales.</p>'}
${doneSales.length ? `<h3>Completed sales &amp; splits</h3><table><tr><th>When</th><th>Book</th><th>Price</th><th>Landed</th><th>Creator ${cfg.splitPercent}%</th><th>House</th></tr>${doneSales.map(s => { const b = state.books.find(x => x.id === s.bookId); return `<tr><td>${when(s.completedAt || s.at)}</td><td>${b ? esc(b.title) : ''}</td><td>${money(s.priceCents)}</td><td>${money(s.landedCents)}</td><td>${money(s.creatorCents)} → ${memberName(s.sellerId)}${s.payoutPaypal ? ' (' + esc(s.payoutPaypal) + ')' : ''}</td><td>${money(s.houseCents)}</td></tr>`; }).join('')}</table>` : ''}</div>
<div class="card"><h2>Members (${state.members.length})</h2>
<table><tr><th>Name</th><th>Email</th><th>PayPal (payout)</th><th>Role</th><th>Membership</th><th>Credits</th><th>Key ID</th><th>Grant credits</th></tr>
${state.members.map(m => `<tr><td>${esc(m.name)}</td><td>${esc(m.email)}</td><td>${m.paypalEmail ? esc(m.paypalEmail) : 'not on file'}</td><td>${esc(m.role)}</td><td>${esc(m.membership.status)}</td><td>${m.credits}</td><td class="mono">${esc(m.keyId)}</td><td>${m.role !== 'owner' ? `<input id="gr-${m.id}" type="number" value="5" style="max-width:70px"> <button class="ghost" onclick="grant('${m.id}')">Grant</button> <button class="danger" onclick="memberRemove('${m.id}')">Remove</button>` : ''}</td></tr>`).join('')}</table></div>
<div class="card"><h2>The Mint roll — every book struck (${state.books.length})</h2>
${state.books.length ? `<table><tr><th>Title</th><th>Fingerprint</th><th>Creator</th><th>Keeper</th><th>Minted</th></tr>${state.books.map(b => `<tr><td><a href="/book/${b.id}">${esc(b.title)}</a></td><td class="mono">${esc(b.fingerprint.slice(0, 20))}…</td><td>${memberName(b.creatorId)}</td><td>${memberName(b.ownerId)}</td><td>${when(b.mintedAt)}</td></tr>`).join('')}</table>` : '<p>No books minted yet. The first delivery from the queue strikes the first mint.</p>'}</div>
<div class="card"><h2>Flagship profile &amp; store</h2>
<p class="small">Steven E. Hall — founding author — <a href="/creator/${FLAGSHIP_SLUG}">/creator/${FLAGSHIP_SLUG}</a> · photo: embedded profile reference (verified JPEG) · catalog: <b>${FLAGSHIP_CATALOG.length} books standing</b> of ${FLAGSHIP_CATALOG_SEED.length} in the seed — every standing route was audited against its live Payhip page on 2026-11-29 (Phase 5); seed entries whose route verified DEAD or MISMATCH stand off the shelf, marked in the seed with verdict + date, and return only when a true link verifies; entries marked REMOVED were withdrawn from sale under the monthly singles law (2026-12-01) \u2014 their Payhip pages came down by the author\u2019s own order and the singles’ records stand here in The Mint, which carries the catalog now; their minted Originals stay on the registry below. The eighteen volumes, bundles and box sets added on 2026-12-01 (build .14) were each verified live on Payhip that night before they were shelved here. Real covers, blurbs, and running times ride in catalog-data.js and serve from /catcover/&lt;code&gt;. The seed is boot-pinned: it returns whole after any genesis reseed.</p></div>
<div class="card"><h2>Payhip Bridge — Steven's catalog only</h2>
<p class="small"><b>Steven's reconciled law (2026-11-29):</b> member books MAY list on Payhip as <b>individual products</b> through this bridge — the creator is credited in every pack, and their ${'${state.config.splitPercent}'}% of what lands is tracked on the chain and struck through the held-sale/confirm flow when a Payhip sale is recorded here. What NEVER happens: member books are <b>never part of any Payhip subscription, membership, or pass</b> — subscriptions carry Steven's own catalog only. For a flagship book the bridge builds a small pack (description with the book's Payhip page + pack.json). <b>What the bridge does not do:</b> Payhip has no product API, so listing itself stays a browser step for a human hand.</p>
<h3>Member books — individual Payhip listings</h3>
${state.books.length ? `<table><tr><th>Book</th><th>Creator</th><th>Pack</th></tr>${state.books.map(b => `<tr><td>${esc(b.title)}</td><td>${memberName(b.creatorId)}</td><td><button class="ghost" onclick="makePack('${b.id}')">Generate listing pack</button> <span class="small" id="pk-${b.id}"></span></td></tr>`).join('')}</table>` : '<p>No member books minted yet.</p>'}
<table><tr><th>Flagship book</th><th>Payhip page</th><th>Pack</th></tr>${FLAGSHIP_CATALOG.map(c => `<tr><td>${esc(c.title)}</td><td><a href="${esc(c.payhipUrl)}" target="_blank" rel="noopener">${esc(c.payhipUrl)}</a></td><td><button class="ghost" onclick="makeCatalogPack('${c.code}')">Generate pack</button> <span class="small" id="cpk-${c.code}"></span></td></tr>`).join('')}</table></div>
<div class="card"><h2>Outbox — mail the house owes (${unsent.length} unsent)</h2>
<p class="small">House mail (SMTP) is not configured for THE MINT, so delivery notices queue here as <b>UNSENT</b> — visible, with their download links, never reported as sent. When mail is wired, this queue drains for real.</p>
${unsent.length ? `<table><tr><th>When</th><th>To</th><th>Subject</th><th>Status</th></tr>${unsent.map(e => `<tr><td>${when(e.at)}</td><td>${esc(e.to)}</td><td>${esc(e.subject)}</td><td><span class="badge red">UNSENT</span></td></tr>`).join('')}</table>` : '<p>The outbox is empty.</p>'}</div>
<div class="card"><h2>House settings</h2>
<form onsubmit="return saveSettings(this)">
<label>Test mode (memberships free, no charge — OFF since build .25 by Steven's order; turn back ON only deliberately)</label><select name="testMode"><option value="true" ${cfg.testMode ? 'selected' : ''}>ON — test mode</option><option value="false" ${!cfg.testMode ? 'selected' : ''}>OFF — live pricing</option></select>
<label>Membership price (USD/month) — $9.99 set by Steven's order, 2026-12-02</label><input name="membershipPrice" type="number" step="0.01" min="0" value="${(cfg.membershipPriceCents / 100).toFixed(2)}">
<label>Credits per month</label><input name="creditsPerMonth" type="number" min="0" value="${cfg.creditsPerMonth}">
<label>Book cost — Short / Standard / Long (credits)</label><input name="costShort" type="number" min="0" value="${cfg.bookCosts.short}" style="max-width:90px"> <input name="costStandard" type="number" min="0" value="${cfg.bookCosts.standard}" style="max-width:90px"> <input name="costLong" type="number" min="0" value="${cfg.bookCosts.long}" style="max-width:90px">
<label>Creator split (% of what lands)</label><input name="splitPercent" type="number" min="0" max="100" value="${cfg.splitPercent}">
<label>Affiliate — sale rate (% of the HOUSE share paid to a buyer's direct referrer)</label><input name="affiliateSalePercent" type="number" min="0" max="100" value="${cfg.affiliateSalePercent}">
<label>Affiliate — membership rate (% of the membership price credited when a referred member goes paid)</label><input name="affiliateMembershipPercent" type="number" min="0" max="100" value="${cfg.affiliateMembershipPercent}">
<label>PayPal address payments are arranged with</label><input name="paypalEmail" type="email" value="${esc(cfg.paypalEmail)}">
<p><button>Save settings (struck on the chain)</button></p><p class="small" id="setMsg"></p></form>
<p class="small">The house is <b>out of test mode</b> (build .25): membership stands at the price above. Live PayPal capture is still not wired — while the PayPal address above stands <b>empty</b>, paid checkout degrades honestly (the member is told plainly that paid checkout is not open yet, and no one is charged). Sales still complete only on confirmed landings, in this deck. Affiliate rewards are one level only and come out of the house share, never the creator's cut.</p></div>
<script>
async function jpost(u,b){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})});return r.json().catch(()=>({}))}
async function orderAct(act,id){const j=await jpost('/api/master/order/'+act,{orderId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function listingAct(act,id){const j=await jpost('/api/master/listing/'+act,{listingId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function saleConfirm(id){const v=parseFloat(document.getElementById('land-'+id).value);const j=await jpost('/api/master/sale/confirm',{saleId:id,landedCents:Math.round(v*100)});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function saleCancel(id){const j=await jpost('/api/master/sale/cancel',{saleId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function grant(mid){const v=parseInt(document.getElementById('gr-'+mid).value||'0',10);const j=await jpost('/api/master/grant',{memberId:mid,credits:v,reason:'deck-grant'});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function memberRemove(mid){if(!confirm('Remove this member from the roll? The removal is struck on the chain.'))return;const j=await jpost('/api/master/member/remove',{memberId:mid});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function makeCatalogPack(code){const j=await jpost('/api/master/catalog-pack',{code});document.getElementById('cpk-'+code).textContent=j.ok?('pack ready: '+(j.files||[]).join(', ')):(j.error||'Failed.')}
async function makePack(id){const j=await jpost('/api/master/pack',{bookId:id});document.getElementById('pk-'+id).textContent=j.ok?('pack ready: '+(j.files||[]).join(', ')):(j.error||'Failed.');if(j.ok)setTimeout(()=>location.reload(),1200)}
function readFileB64(input){return new Promise((res,rej)=>{if(!input.files||!input.files[0])return res(null);const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(input.files[0])})}
async function deliver(id){const m=document.getElementById('dm-'+id);m.textContent='Reading the file…';
 const mp3=await readFileB64(document.getElementById('df-'+id)); if(!mp3){m.innerHTML='<span class="err">Choose the finished MP3 first.</span>';return}
 const cover=await readFileB64(document.getElementById('dc-'+id));
 m.textContent='Delivering & minting…';
 const j=await jpost('/api/master/deliver',{orderId:id,title:document.getElementById('dt-'+id).value,description:document.getElementById('dd-'+id).value,mp3Base64:mp3,coverBase64:cover});
 if(j.ok){m.innerHTML='<span class="ok">Delivered & minted. Fingerprint '+j.fingerprint.slice(0,20)+'…</span>';setTimeout(()=>location.reload(),1500)}else m.innerHTML='<span class="err">'+(j.error||'Delivery failed.')+'</span>'}
async function edSetSize(key){const v=parseInt(document.getElementById('esz-'+key).value||'0',10);const j=await jpost('/api/master/edition/size',{key,size:v});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function edToggleSpoken(key,on){const j=await jpost('/api/master/edition/spoken',{key,on});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function edIssue(key,kind){const m=document.getElementById('emsg-'+key);m.textContent='Stamping…';
 const body={key,toMemberId:document.getElementById('eto-'+key).value};
 if(kind==='catalog'){const mf=document.getElementById('emaster-'+key);const mb=await readFileB64(mf);if(!mb){m.innerHTML='<span class="err">Choose the master MP3 first — a catalog copy is stamped from the book\'s true master.</span>';return}body.masterBase64=mb}
 const sf=document.getElementById('espoken-'+key);if(sf){const sb=await readFileB64(sf);if(sb)body.spokenBase64=sb}
 const j=await jpost('/api/master/copy/issue',body);
 if(j.ok){m.innerHTML='<span class="ok">Copy No. '+j.n+' issued — stamped fingerprint '+j.hash.slice(0,20)+'…</span>';setTimeout(()=>location.reload(),1600)}else m.innerHTML='<span class="err">'+(j.error||'Issue failed.')+'</span>'}
async function edTransfer(copyId){const sel=document.getElementById('tcp-'+copyId);const j=await jpost('/api/master/copy/transfer',{copyId,toMemberId:sel.value});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function saveSettings(f){const body={testMode:f.testMode.value==='true',membershipPriceCents:Math.round(parseFloat(f.membershipPrice.value||'0')*100),creditsPerMonth:parseInt(f.creditsPerMonth.value||'0',10),bookCosts:{short:parseInt(f.costShort.value||'0',10),standard:parseInt(f.costStandard.value||'0',10),long:parseInt(f.costLong.value||'0',10)},splitPercent:parseInt(f.splitPercent.value||'50',10),paypalEmail:f.paypalEmail.value,affiliateSalePercent:parseInt(f.affiliateSalePercent.value||'10',10),affiliateMembershipPercent:parseInt(f.affiliateMembershipPercent.value||'10',10)};
 const j=await jpost('/api/master/settings',body);document.getElementById('setMsg').innerHTML=j.ok?'<span class="ok">Saved — receipt #'+j.receipt+'.</span>':'<span class="err">'+(j.error||'Failed.')+'</span>';return false}
</script>`);
}

/* ---------------- Payhip Bridge pack builder ----------------
   Steven's final word (2026-11-29): Payhip listing is the STANDARD store
   route for member books. Every deck-approved member book gets its pack:
   MP3 named exactly after the book, cover, description carrying the
   creator's name, the exact runtime, and the mint fingerprint — plus the
   standing line that the book is an INDIVIDUAL product only, never part
   of any Payhip subscription/membership/pass. A Payhip sale is recorded
   in the deck (held-sale/confirm) so the creator's 50% is struck. */
/* Book-file format helpers (build .27): made books are always MP3;
   uploaded works may be EPUB or PDF ebooks. Everything format-aware
   in the house reads through these, so an ebook is never dressed as
   an audiobook. */
function bookExt(b) { return (path.extname((b && b.file) || '') || '.mp3').toLowerCase(); }
function isAudioBook(b) { return bookExt(b) === '.mp3'; }
function bookContentType(b) { const e = bookExt(b); return e === '.mp3' ? 'audio/mpeg' : e === '.epub' ? 'application/epub+zip' : e === '.pdf' ? 'application/pdf' : 'application/octet-stream'; }
function bookFormatLabel(b) { const e = bookExt(b); return e === '.mp3' ? 'Audiobook (MP3)' : e === '.epub' ? 'Ebook (EPUB)' : e === '.pdf' ? 'Ebook (PDF)' : 'Digital work'; }
/* Streamed file hashing + copying (build .27): a 700 MB upload is
   never held whole in memory — its fingerprint is measured by
   walking the file, the same SHA-256 the registry carries. */
function hashFileStream(file) {
  return new Promise((resolve, reject) => {
    const h = crypto.createHash('sha256');
    const rs = fs.createReadStream(file);
    rs.on('data', c => h.update(c));
    rs.on('end', () => resolve(h.digest('hex')));
    rs.on('error', reject);
  });
}
function pipeToFile(rs, ws) { return new Promise((resolve, reject) => { rs.on('error', reject); ws.on('error', reject); ws.on('finish', resolve); rs.pipe(ws); }); }
function buildMemberPack(b) {
  const dir = path.join(PACKS_DIR, b.id);
  fs.mkdirSync(dir, { recursive: true });
  const ext = bookExt(b);
  const mp3Name = safeFileName(b.title) + ext;
  fs.copyFileSync(path.join(FILES_DIR, b.file), path.join(dir, mp3Name));
  const files = [mp3Name];
  if (b.coverFile && fs.existsSync(path.join(FILES_DIR, b.coverFile))) { const cn = 'cover' + path.extname(b.coverFile); fs.copyFileSync(path.join(FILES_DIR, b.coverFile), path.join(dir, cn)); files.push(cn); }
  const creator = memberById(b.creatorId);
  const formatLine = isAudioBook(b) ? 'Running time: ' + mmss(b.runtimeSec) : 'Format: ' + bookFormatLabel(b) + '.';
  const desc = (b.description || '') + '\n\n' + formatLine + '\nWritten by ' + (creator ? creator.name : 'a member of THE MINT') + ' — minted one of one at THE MINT, the audiobook foundry by Hallsenterprise. Mint fingerprint (SHA-256): ' + b.fingerprint + '\n\nSold as an individual product only — never part of any subscription, membership, or pass.' + originalBlockText(b.fingerprint);
  fs.writeFileSync(path.join(dir, 'description.txt'), desc);
  files.push('description.txt');
  const packJson = { title: b.title, creator: creator ? creator.name : '', runtimeSec: b.runtimeSec, runtime: mmss(b.runtimeSec), fingerprint: b.fingerprint, splitPercent: state.config.splitPercent, note: 'INDIVIDUAL PRODUCT LISTING ONLY — never add this book to any Payhip subscription, membership, or pass (subscriptions carry Steven\'s own catalog only). Upload the ' + (isAudioBook(b) ? 'MP3' : 'ebook file') + ' + cover to Payhip as a single product, paste description.txt, set the price. Payhip has no product API, so listing is a manual browser step. When this book sells on Payhip, record the sale in the Command Deck held-sale/confirm flow so the creator\'s ' + state.config.splitPercent + '% of what landed is struck on the chain.' };
  if (isAudioBook(b)) packJson.mp3 = mp3Name; else packJson.file = mp3Name;
  fs.writeFileSync(path.join(dir, 'pack.json'), JSON.stringify(packJson, null, 2));
  files.push('pack.json');
  receipt('payhip-pack-made', { book: b.id, files });
  return files;
}

/* ---------------- HTTP plumbing ---------------- */
function send(res, code, type, body, headers) {
  res.writeHead(code, Object.assign({ 'Content-Type': type + '; charset=utf-8' }, headers || {}));
  res.end(body);
}
function sendJson(res, code, obj, headers) { send(res, code, 'application/json', JSON.stringify(obj), headers); }
function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    const chunks = []; let total = 0;
    req.on('data', c => { total += c.length; if (total > (limit || 1048576)) { reject(new Error('Body too large')); req.destroy(); } else chunks.push(c); });
    req.on('end', () => resolve(Buffer.concat(chunks)));
    req.on('error', reject);
  });
}
async function readJson(req, limit) {
  const buf = await readBody(req, limit);
  try { return JSON.parse(buf.toString('utf8') || '{}'); } catch (e) { return {}; }
}
function sessionCookie(token) { return 'mint_session=' + token + '; HttpOnly; Path=/; SameSite=Lax; Max-Age=' + (90 * 86400); }

/* ---------------- the house ---------------- */
/* ================= THE MEMBERSHIP PASS (build 2026.12.01.20) =================
   Steven's ONE MEMBERSHIP order (2026-12-01) reaches The Mint last,
   with its audit handed off: the same device-cookie pass the other
   houses carry. The hub (Gatekeeper) is the only roll; this house
   keeps a LINK record per hub member (gkHubId) the way its siblings
   do. Everything below is INERT until GK_MEMBERSHIP_SECRET stands
   in this service's environment AND the hub's signed terms answer
   carries the device-cookie features — until then every door in
   this house behaves exactly as it did before this build, and the
   standing door answers 401. The Mint's payments stay SEPARATE
   (Steven's standing exception): nothing here touches them. */
const GK_HUB_URL = (process.env.GK_HUB_URL || 'https://gatekeeper-gd3n.onrender.com').replace(/\/$/, '');
const GK_HOUSE_ID = 'mint';
const GK_BOUNCE_ROUTES = ['/', '/make', '/profile'];
function gkSecret() { return String(process.env.GK_MEMBERSHIP_SECRET || ''); }
function gkPublicBase(req) {
  if (PUBLIC_BASE) return PUBLIC_BASE;
  const host = (req && req.headers && req.headers.host) || 'the-mint.onrender.com';
  return 'https://' + host;
}
function gkStable(x) {
  if (x === null || typeof x !== 'object') return JSON.stringify(x);
  if (Array.isArray(x)) return '[' + x.map(gkStable).join(',') + ']';
  return '{' + Object.keys(x).sort().map(k => JSON.stringify(k) + ':' + gkStable(x[k])).join(',') + '}';
}
function gkSign(obj) { return crypto.createHmac('sha256', gkSecret()).update(gkStable(obj)).digest('hex'); }
function gkAnswerTrusted(j) {
  if (!j || !j.sig || !gkSecret()) return false;
  const rest = Object.assign({}, j); const sig = rest.sig; delete rest.sig;
  const want = gkSign(rest);
  return sig.length === want.length && crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want));
}
async function gkFetch(pathname, opts) {
  const ctl = new AbortController();
  const to = setTimeout(() => ctl.abort(), 3000);
  try {
    const r = await fetch(GK_HUB_URL + pathname, Object.assign({}, opts || {}, { signal: ctl.signal, redirect: 'manual' }));
    return r;
  } finally { clearTimeout(to); }
}
/* The hub terms, read live and cached briefly; the arm verdict
   rides on the signed answer's feature block, exactly as designed —
   a house arms only when the hub it faces speaks the new doors. */
let gkTermsCache = { at: 0, armed: false, terms: null };
async function gkTerms() {
  if (!gkSecret()) { gkTermsCache = { at: Date.now(), armed: false, terms: null }; return gkTermsCache; }
  if (Date.now() - gkTermsCache.at < 60000) return gkTermsCache;
  try {
    const r = await gkFetch('/__gk/api/membership/terms', { headers: { 'x-gk-house-secret': gkSecret() } });
    const j = await r.json().catch(() => null);
    const f = j && j.features;
    const armed = !!(j && j.ok && gkAnswerTrusted(j) && f && (f.deviceCookie === true || f.authRelay === true));
    gkTermsCache = { at: Date.now(), armed, terms: armed ? j.terms : null };
  } catch (e) { gkTermsCache = { at: Date.now(), armed: false, terms: null }; }
  return gkTermsCache;
}
function gkArmedCached() { return !!gkSecret() && gkTermsCache.armed; }
/* MY MEMBERSHIP — FIRST-VISIT PANEL (Phase 2E, build .21): the
   house's rules live at the hub (one registry, every house) and
   are read signed from its rules door; this house's own words
   stand as the fallback when the hub cannot be reached, so the
   panel never renders empty. The Mint has no priced pass of its
   own — its panel is rules + Enter, stated plainly. */
const GK_RULES_FALLBACK = {
  rules: [
    'The Mint makes audiobooks — commissions in the Maker, minted books in the Store.',
    'Every book here is minted: a one-of-one Original and a numbered edition of 100, on this house\u2019s own ledger.',
    'Members get a monthly commission allotment — free members \u00d71, paid members \u00d710 — read live from the Gatekeeper, never guessed here.',
    'Creators keep 50% of every Community Shelf sale of their work, tracked on the chain.',
    'The Mint\u2019s own payments stay with the Mint (its store runs on Payhip). Your Gatekeeper membership is your key here, not your wallet.'
  ],
  pass: null
};
let gkRulesCache = { at: 0, data: null };
async function gkHouseRules() {
  if (gkSecret() && Date.now() - gkRulesCache.at >= 300000) {
    try {
      const r = await gkFetch('/__gk/api/membership/house-rules?house=' + GK_HOUSE_ID, { headers: { 'x-gk-house-secret': gkSecret() } });
      const j = await r.json().catch(() => null);
      if (j && j.ok && gkAnswerTrusted(j) && Array.isArray(j.rules) && j.rules.length) gkRulesCache = { at: Date.now(), data: { rules: j.rules.map(x => String(x).slice(0, 300)), pass: j.pass || null } };
      else gkRulesCache.at = Date.now();
    } catch (e) { gkRulesCache.at = Date.now(); }
  }
  return gkRulesCache.data || GK_RULES_FALLBACK;
}
function rulesPanelPage(member, rulesData, to) {
  const dest = (to && to.startsWith('/') && !to.startsWith('//')) ? to : '/';
  const passBlock = rulesData.pass
    ? `<div class="card"><h2 style="margin-top:0">This house's pass — ${esc(rulesData.pass.name)}</h2><p>${esc(rulesData.pass.blurb || '')}</p><p><b>${rulesData.pass.priceCents ? money(rulesData.pass.priceCents) + (rulesData.pass.per || '') : 'Price at the house\u2019s own door'}</b></p><p class="small">Passes are bought through the Gatekeeper checkout — the hub is the houses' one cashier. Checkout opens the moment PayPal is connected at the hub; until then this house shows its pass honestly and takes no money for it.</p></div>`
    : '';
  return layout('Welcome to the Mint', member, `<h1>Welcome to the Mint</h1>
<p class="small">First visit on your one membership — before you enter, the house rules, the same for every member:</p>
<div class="card"><ul>${rulesData.rules.map(r => `<li>${esc(r)}</li>`).join('')}</ul></div>
${passBlock}
<form onsubmit="return rulesSeen(this)"><input type="hidden" name="to" value="${esc(dest)}"><p><button>Enter the Mint</button></p></form>
<script>async function rulesSeen(f){const to=f.to.value||'/';try{await fetch('/api/rules/seen',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify({to})});}catch(e){}location.href=to;return false}</script>
<p class="small">Your membership itself lives at the Gatekeeper — <a href="${GK_HUB_URL}/__gk/me">My Membership</a> shows everything you belong to, in every house.</p>`);
}
/* The auth relay: this house never checks a hub password — it
   relays the credential server-to-server and trusts only the
   hub's signed answer. */
async function gkAuthRelay(method, creds) {
  try {
    const r = await gkFetch('/__gk/api/membership/auth', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-gk-house-secret': gkSecret() },
      body: JSON.stringify(Object.assign({ house: GK_HOUSE_ID, method }, creds || {}))
    });
    const j = await r.json().catch(() => null);
    if (!j || !gkAnswerTrusted(j)) return null;
    return j;
  } catch (e) { return null; }
}
function gkLandUrl(ticket) { return GK_HUB_URL + '/__gk/sso/land?ticket=' + encodeURIComponent(ticket || ''); }
/* Find-or-create the local LINK record for a hub member. The hub
   record is the account; this row is the house's shelf for it —
   its local member key is minted here and never shown (the hub
   key is the member's recovery way in, as at every sibling). */
function gkLinkMember(hubMember, deviceId) {
  const email = String((hubMember && hubMember.email) || '').trim().toLowerCase();
  if (!email) return null;
  let m = memberByEmail(email);
  if (!m) {
    const nm = email.split('@')[0].replace(/[._-]+/g, ' ').trim() || 'Member';
    const made = createMember(nm.charAt(0).toUpperCase() + nm.slice(1), email, 'member');
    m = made.member;
    receipt('member-born', { member: m.id, keyId: m.keyId, role: 'member', via: 'gatekeeper' });
  }
  m.gkHubId = hubMember.id;
  m.gkRank = hubMember.rank || 'FREE';
  m.gkMult = (hubMember.paidMultiplier === undefined ? 1 : hubMember.paidMultiplier);
  affiliateMembershipIfDue(m);
  save();
  return m;
}
const gkSeenJti = new Map();
function gkJtiSeen(jti) {
  const now = Date.now();
  for (const [k, exp] of gkSeenJti) if (exp < now) gkSeenJti.delete(k);
  if (!jti || gkSeenJti.has(jti)) return true;
  gkSeenJti.set(jti, now + 120000);
  return false;
}
function gkPassPayload(token, kind, maxAgeMs) {
  if (!gkSecret()) return null;
  const t = String(token || '');
  const i = t.lastIndexOf('.');
  if (i < 0) return null;
  const data = t.slice(0, i), sig = t.slice(i + 1);
  const want = crypto.createHmac('sha256', gkSecret()).update(kind + data).digest('hex');
  if (sig.length !== want.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(want))) return null;
  let pl = null;
  try { pl = JSON.parse(Buffer.from(data, 'base64url').toString('utf8')); } catch (e) { return null; }
  if (!pl || pl.house !== GK_HOUSE_ID) return null;
  if (!pl.iat || Date.now() - pl.iat > maxAgeMs || pl.iat - Date.now() > 30000) return null;
  return pl;
}
function gkCookieVal(req, name) {
  const c = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith(name + '='));
  return c ? c.slice(name.length + 1) : '';
}
function gkRedirect(res, url, cookies) {
  const h = { Location: url };
  if (cookies && cookies.length) h['Set-Cookie'] = cookies;
  res.writeHead(302, h);
  res.end();
}
/* The device re-check: a hub-born session whose device the hub
   says is dead dies here too. Only a SIGNED death kills; an
   unreachable or untrusted answer fails open with a short grace,
   the fail-open law every sibling keeps. */
async function gkDeviceAlive(sessRec) {
  if (!sessRec || !sessRec.gkHub || !sessRec.gkDeviceId) return true;
  try {
    const r = await gkFetch('/__gk/api/membership/verify', {
      method: 'POST', headers: { 'Content-Type': 'application/json', 'x-gk-house-secret': gkSecret() },
      body: JSON.stringify({ device: sessRec.gkDeviceId })
    });
    const j = await r.json().catch(() => null);
    if (!j || !gkAnswerTrusted(j) || !j.device) { sessRec.gkHalfLifeAt = Date.now() + 5 * 60 * 1000; save(); return true; }
    if (j.device.alive) { sessRec.gkHalfLifeAt = Date.now() + 15 * DAY; save(); return true; }
    return false;
  } catch (e) { sessRec.gkHalfLifeAt = Date.now() + 5 * 60 * 1000; save(); return true; }
}
function gkKillSession(req, res, dest) {
  const rec = sessionRecord(req);
  if (rec) { state.sessions = state.sessions.filter(s => s.tokenHash !== rec.tokenHash); save(); }
  gkRedirect(res, dest || '/#signin', ['mint_session=; HttpOnly; Path=/; Max-Age=0']);
}
/* The standing door: the hub's profile reads this house's numbers
   for a member from here, house-secret gated, answer signed with
   the same scheme the hub signs with. 401 without the secret. */
function gkStanding(req, res, u) {
  const s = gkSecret();
  const given = req.headers['x-gk-house-secret'] || '';
  const okSecret = !!s && given.length === s.length && crypto.timingSafeEqual(Buffer.from(given), Buffer.from(s));
  if (!okSecret) return sendJson(res, 401, { ok: false, error: 'house secret required' });
  const mid = u.searchParams.get('member') || '';
  const m = state.members.find(x => x.gkHubId && x.gkHubId === mid) || null;
  let copies = 0;
  if (m) for (const ed of (state.editions || [])) for (const cp of (ed.copies || [])) if (cp.ownerId === m.id) copies++;
  const ans = { ok: true, house: GK_HOUSE_ID, member: mid, linked: !!m,
    credits: m ? m.credits : 0, copies, books: m ? state.books.filter(b => b.ownerId === m.id).length : 0,
    rank: m ? (m.gkRank || null) : null, multiplier: m ? (m.gkMult == null ? null : m.gkMult) : null };
  ans.sig = gkSign(ans);
  return sendJson(res, 200, ans);
}
/* The gate: runs before routing. Answers the standing door, the
   hub's landing passes, and the one-bounce SSO check; gives the
   half-life re-check its moment on member pages; everything else
   falls through untouched. */
async function gkGate(req, res, u) {
  const p = u.pathname;
  if (p === '/__gk/standing' && req.method === 'GET') { gkStanding(req, res, u); return true; }
  if (req.method !== 'GET') return false;
  const mintTok = u.searchParams.get('gk_mint'), guestTok = u.searchParams.get('gk_guest');
  if (mintTok || guestTok) {
    const clean = new URL(u.toString()); clean.searchParams.delete('gk_mint'); clean.searchParams.delete('gk_guest');
    const dest = clean.pathname + (clean.search || '');
    const cookies = ['gk_checked=1; HttpOnly; Path=/; SameSite=Lax; Max-Age=900', 'gk_probe=; HttpOnly; Path=/; Max-Age=0'];
    if (mintTok) {
      const pl = gkPassPayload(mintTok, 'gk-mint.', 60000);
      if (pl && !gkJtiSeen(pl.jti)) {
        const m = gkLinkMember({ id: pl.mid, email: pl.email, rank: pl.rank, paidMultiplier: pl.mult }, pl.device);
        if (m) {
          maybeMonthlyGrant(m);
          const tok = startSession(m.id, { deviceId: pl.device });
          cookies.push(sessionCookie(tok));
          /* First visit on the one membership (Phase 2E): a member
             with no standing here yet is shown the house rules
             before entry — once, marked on their link record. A
             member who already holds standing in this house (a
             book, a copy, a commission) is never panelled. */
          const hasStanding = state.books.some(b => b.ownerId === m.id) || state.orders.some(o => o.memberId === m.id) || (state.editions || []).some(e => (e.copies || []).some(c => c.ownerId === m.id));
          const dest2 = (pl.first && !m.gkPanelSeen && !hasStanding) ? '/welcome?to=' + encodeURIComponent(dest) : dest;
          gkRedirect(res, dest2, cookies);
          return true;
        }
      }
      gkRedirect(res, dest, cookies);
      return true;
    }
    const gp = gkPassPayload(guestTok, 'gk-guest.', 5 * 60 * 1000);
    if (gp) { gkRedirect(res, dest, cookies); return true; }
    gkRedirect(res, dest, cookies);
    return true;
  }
  const m = sessionMember(req);
  if (m) {
    if ((p === '/profile' || p === '/make')) {
      const rec = sessionRecord(req);
      if (rec && rec.gkHub && rec.gkHalfLifeAt && rec.gkHalfLifeAt <= Date.now()) {
        if (!(await gkDeviceAlive(rec))) { gkKillSession(req, res); return true; }
      }
    }
    return false;
  }
  if (!GK_BOUNCE_ROUTES.includes(p)) return false;
  const dest0 = req.headers['sec-fetch-dest'];
  const accept = req.headers.accept || '';
  if (dest0 && dest0 !== 'document') return false;
  if (!dest0 && accept && !accept.includes('text/html')) return false;
  if (!gkArmedCached()) { gkTerms(); return false; }
  if (gkCookieVal(req, 'gk_checked')) {
    if (gkCookieVal(req, 'gk_probe')) {
      /* A bounce went out and came back with neither pass nor
         marker: do not bounce this browser again for a day — one
         clean reload plants the long guard, then it is served. */
      gkRedirect(res, p, ['gk_checked=1; HttpOnly; Path=/; SameSite=Lax; Max-Age=86400', 'gk_probe=; HttpOnly; Path=/; Max-Age=0']);
      return true;
    }
    return false;
  }
  const ret = gkPublicBase(req) + p;
  const check = GK_HUB_URL + '/__gk/sso/check?house=' + GK_HOUSE_ID + '&return=' + encodeURIComponent(ret);
  gkRedirect(res, check, ['gk_checked=1; HttpOnly; Path=/; SameSite=Lax; Max-Age=900', 'gk_probe=1; HttpOnly; Path=/; SameSite=Lax; Max-Age=900']);
  return true;
}
/* ================= END OF THE MEMBERSHIP PASS BRIDGE ================= */

const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const p = u.pathname;
  try {
    /* ----- AFFILIATE first-touch capture (build .25): a visit
       carrying ?ref=<tag> plants a 30-day mint_ref cookie — only
       if none stands (first touch wins) — and redirects to the
       same page without the tag, so links stay clean and a later
       signup or purchase credits the right referrer. ----- */
    if (req.method === 'GET' && u.searchParams.get('ref') && !p.startsWith('/qr/')) {
      const tag = u.searchParams.get('ref');
      const clean = new URL(u.toString()); clean.searchParams.delete('ref');
      const dest = clean.pathname + (clean.search || '');
      const headers = { Location: dest };
      if (memberByRefTag(tag) && !refCookieTag(req)) headers['Set-Cookie'] = 'mint_ref=' + encodeURIComponent(tag) + '; HttpOnly; Path=/; SameSite=Lax; Max-Age=' + (30 * 86400);
      res.writeHead(302, headers);
      return res.end();
    }
    /* ----- the membership pass gate (build .20) ----- */
    if (await gkGate(req, res, u)) return;
    /* ----- public pages ----- */
    if (p === '/' && req.method === 'GET') return send(res, 200, 'text/html', frontDoor(sessionMember(req)));
    if (p === '/welcome' && req.method === 'GET') {
      const m = sessionMember(req);
      if (!m) return gkRedirect(res, '/', []);
      if (!m.gkHubId || m.gkPanelSeen) return gkRedirect(res, '/', []);
      const rd = await gkHouseRules();
      return send(res, 200, 'text/html', rulesPanelPage(m, rd, u.searchParams.get('to') || '/'));
    }
    if (p === '/joined' && req.method === 'GET') {
      const m = sessionMember(req);
      if (!m) return gkRedirect(res, '/#join', []);
      if (m.welcomePending) { m.welcomePending = false; save(); }
      return send(res, 200, 'text/html', joinedPage(m));
    }
    if (p === '/search' && req.method === 'GET') return send(res, 200, 'text/html', searchPage(sessionMember(req), u.searchParams.get('q') || '', u.searchParams.get('theme') || '', u.searchParams.get('sort') || ''));
    if (p === '/store' && req.method === 'GET') return send(res, 200, 'text/html', storePage(sessionMember(req), u.searchParams.get('q') || ''));
    if (p === '/creators' && req.method === 'GET') return send(res, 200, 'text/html', creatorsIndex(sessionMember(req)));
    if (p.startsWith('/creator/') && req.method === 'GET') {
      const c = memberBySlug(decodeURIComponent(p.slice('/creator/'.length)));
      if (!c) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That creator is not in this house.</p>'));
      return send(res, 200, 'text/html', creatorPage(sessionMember(req), c, u.searchParams.get('q') || ''));
    }
    if (p.startsWith('/photo/') && req.method === 'GET') {
      const c = state.members.find(x => x.id === p.slice('/photo/'.length));
      const b64 = c ? (c.role === 'owner' ? FLAGSHIP_PHOTO_B64 : c.photoB64) : '';
      if (!b64) return sendJson(res, 404, { ok: false });
      const buf = Buffer.from(b64, 'base64');
      res.writeHead(200, { 'Content-Type': buf[0] === 0x89 ? 'image/png' : 'image/jpeg', 'Cache-Control': 'public, max-age=3600', 'Content-Length': buf.length });
      return res.end(buf);
    }
    if (p === '/verify' && req.method === 'GET') return send(res, 200, 'text/html', verifyPage(sessionMember(req), u.searchParams.get('fp') || ''));
    if (p.startsWith('/catalog/') && req.method === 'GET') {
      const c = FLAGSHIP_CATALOG.find(x => x.code === p.slice('/catalog/'.length));
      if (!c) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That book is not in the catalog.</p>'));
      return send(res, 200, 'text/html', catalogBookPage(sessionMember(req), c));
    }
    if (p.startsWith('/catcover/') && req.method === 'GET') {
      const cc = p.slice('/catcover/'.length);
      if (!FLAGSHIP_CATALOG.some(x => x.code === cc) && !VOLUME_ONLY_TITLES[cc] && !VOLUME_MEMBER_CODES.has(cc)) return send(res, 404, 'text/plain', 'No cover on record for that book.');
      const buf = catalogCoverBuffer(cc);
      if (!buf) return send(res, 404, 'text/plain', 'No cover on record for that book.');
      res.writeHead(200, { 'Content-Type': 'image/jpeg', 'Cache-Control': 'public, max-age=86400', 'Content-Length': buf.length });
      return res.end(buf);
    }
    if (p.startsWith('/book/') && req.method === 'GET') {
      const b = state.books.find(x => x.id === p.slice('/book/'.length));
      if (!b) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That book is not in this house.</p>'));
      return send(res, 200, 'text/html', bookPage(sessionMember(req), b));
    }
    if (p.startsWith('/edition/') && req.method === 'GET') {
      const ed = editionFor(decodeURIComponent(p.slice('/edition/'.length)));
      if (!ed) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That edition is not on this registry.</p>'));
      return send(res, 200, 'text/html', editionPage(sessionMember(req), ed));
    }
    if (p.startsWith('/qr/') && req.method === 'GET') {
      const raw = decodeURIComponent(p.slice('/qr/'.length)).replace(/\.png$/, '');
      let target = null;
      if (raw.startsWith('catalog-')) {
        const c = FLAGSHIP_CATALOG.find(x => x.code === raw.slice('catalog-'.length));
        const ow = state.members.find(m => m.role === 'owner');
        if (c && ow) target = mintBaseUrl() + '/catalog/' + c.code + '?ref=' + ensureRefTag(ow);
      } else if (raw.startsWith('book-')) {
        const b = state.books.find(x => x.id === raw.slice('book-'.length));
        const cr = b ? memberById(b.creatorId) : null;
        if (b && cr) target = mintBaseUrl() + '/book/' + b.id + '?ref=' + ensureRefTag(cr);
      } else if (raw.startsWith('creator-')) {
        const c = memberBySlug(raw.slice('creator-'.length));
        if (c) target = mintBaseUrl() + '/creator/' + ensureSlug(c) + '?ref=' + ensureRefTag(c);
      }
      if (!target) return send(res, 404, 'text/plain', 'No QR code stands for that page.');
      const png = qrPngFor(target);
      res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': png.length, 'Content-Disposition': (u.searchParams.get('inline') ? 'inline' : 'attachment') + '; filename="the-mint-qr.png"', 'Cache-Control': 'no-cache' });
      return res.end(png);
    }
    if (p.startsWith('/card/') && req.method === 'GET') {
      const raw = decodeURIComponent(p.slice('/card/'.length));
      if (raw.endsWith('.png')) {
        const d = cardData(raw.slice(0, -4));
        if (!d) return send(res, 404, 'text/plain', 'No such Mint Card.');
        const png = await renderCardPng(d);
        res.writeHead(200, { 'Content-Type': 'image/png', 'Content-Length': png.length, 'Cache-Control': 'no-cache' });
        return res.end(png);
      }
      const page = cardPage(sessionMember(req), raw);
      if (!page) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That Mint Card does not exist — no such item stands on the registry.</p>'));
      return send(res, 200, 'text/html', page);
    }
    if (p.startsWith('/cover/') && req.method === 'GET') {
      const b = state.books.find(x => x.id === p.slice('/cover/'.length));
      if (b && b.coverFile && fs.existsSync(path.join(FILES_DIR, b.coverFile))) {
        const data = fs.readFileSync(path.join(FILES_DIR, b.coverFile));
        res.writeHead(200, { 'Content-Type': b.coverFile.endsWith('.png') ? 'image/png' : 'image/jpeg', 'Cache-Control': 'public, max-age=86400' });
        return res.end(data);
      }
      const title = b ? b.title : 'THE MINT';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800"><rect width="800" height="800" fill="#221b16"/><rect x="30" y="30" width="740" height="740" fill="none" stroke="#d08a3e" stroke-width="4"/><text x="400" y="380" fill="#f0b269" font-family="Georgia" font-size="44" text-anchor="middle">${esc(title.slice(0, 40))}</text><text x="400" y="450" fill="#b8a888" font-family="Georgia" font-size="26" text-anchor="middle">THE MINT · 1 OF 1</text></svg>`;
      res.writeHead(200, { 'Content-Type': 'image/svg+xml', 'Cache-Control': 'public, max-age=3600' });
      return res.end(svg);
    }
    if (p === '/api/version' && req.method === 'GET') {
      const chain = verifyChain();
      return sendJson(res, 200, { ok: true, build: BUILD, release: RELEASE, chain: { ok: chain.ok, receipts: state.receipts.length }, counts: counts(), testMode: state.config.testMode, membership: { priceCents: state.config.membershipPriceCents, paypalSet: !!state.config.paypalEmail }, affiliate: { salePercent: state.config.affiliateSalePercent, membershipPercent: state.config.affiliateMembershipPercent }, vault: { enabled: vault.enabled(), restored: vault.status().restored, lastBackup: vault.status().last.state, lastBackupAt: vault.status().last.at || null } });
    }
    /* ----- member pages ----- */
    if (p === '/make' && req.method === 'GET') return send(res, 200, 'text/html', makerPage(sessionMember(req), u.searchParams.get('genre') || ''));
    if (p === '/upload' && req.method === 'GET') return send(res, 200, 'text/html', uploadPage(sessionMember(req)));
    if (p === '/profile' && req.method === 'GET') {
      const m = sessionMember(req);
      if (!m) return send(res, 302, 'text/html', '<script>location.href="/#signin"</script>');
      maybeMonthlyGrant(m);
      return send(res, 200, 'text/html', profilePage(m));
    }
    if (p === '/master' && req.method === 'GET') {
      const m = sessionMember(req);
      if (!m || m.role !== 'owner') return send(res, 200, 'text/html', masterSigninPage());
      return send(res, 200, 'text/html', masterPage(m));
    }
    /* ----- audio: stream (current keeper only) & download (keeper or email token) ----- */
    if (p.startsWith('/stream/') && req.method === 'GET') {
      const m = sessionMember(req);
      const b = state.books.find(x => x.id === p.slice('/stream/'.length));
      if (!b) return sendJson(res, 404, { ok: false });
      if (!isAudioBook(b)) return sendJson(res, 400, { ok: false, error: 'An ebook does not stream — its keeper downloads it whole.' });
      if (!m || b.ownerId !== m.id) return sendJson(res, 403, { ok: false, error: 'Only this book\'s keeper can stream it.' });
      const file = path.join(FILES_DIR, b.file);
      if (!fs.existsSync(file)) return sendJson(res, 404, { ok: false, error: 'The book file is missing from the house.' });
      const stat = fs.statSync(file);
      const range = req.headers.range;
      if (range) {
        const parts = /bytes=(\d*)-(\d*)/.exec(range);
        const start = parts && parts[1] ? parseInt(parts[1], 10) : 0;
        const end = parts && parts[2] ? Math.min(parseInt(parts[2], 10), stat.size - 1) : stat.size - 1;
        res.writeHead(206, { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
        return fs.createReadStream(file, { start, end }).pipe(res);
      }
      res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': stat.size });
      return fs.createReadStream(file).pipe(res);
    }
    /* ----- numbered copies: stream + download (the copy's keeper only) ----- */
    if (p.startsWith('/stream-copy/') && req.method === 'GET') {
      const m = sessionMember(req);
      const fc = findCopy(p.slice('/stream-copy/'.length));
      if (!fc) return sendJson(res, 404, { ok: false });
      if (!m || fc.copy.ownerId !== m.id) return sendJson(res, 403, { ok: false, error: 'Only this copy\'s keeper can stream it.' });
      const file = path.join(FILES_DIR, fc.copy.file);
      if (!fs.existsSync(file)) return sendJson(res, 404, { ok: false, error: 'The copy file is missing from the house.' });
      const stat = fs.statSync(file);
      const range = req.headers.range;
      if (range) {
        const parts = /bytes=(\d*)-(\d*)/.exec(range);
        const start = parts && parts[1] ? parseInt(parts[1], 10) : 0;
        const end = parts && parts[2] ? Math.min(parseInt(parts[2], 10), stat.size - 1) : stat.size - 1;
        res.writeHead(206, { 'Content-Type': 'audio/mpeg', 'Content-Range': `bytes ${start}-${end}/${stat.size}`, 'Accept-Ranges': 'bytes', 'Content-Length': end - start + 1 });
        return fs.createReadStream(file, { start, end }).pipe(res);
      }
      res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Accept-Ranges': 'bytes', 'Content-Length': stat.size });
      return fs.createReadStream(file).pipe(res);
    }
    if (p.startsWith('/download-copy/') && req.method === 'GET') {
      const fc = findCopy(p.slice('/download-copy/'.length));
      if (!fc) return send(res, 404, 'text/html', 'Not found');
      const m = sessionMember(req);
      if (!m || fc.copy.ownerId !== m.id) return send(res, 403, 'text/html', layout('Held', m, '<h1>This download is not yours</h1><p>A numbered copy downloads only for its own keeper.</p>'));
      const file = path.join(FILES_DIR, fc.copy.file);
      if (!fs.existsSync(file)) return send(res, 404, 'text/html', 'The copy file is missing from the house.');
      res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Content-Disposition': 'attachment; filename="' + headerFileName(safeFileName(editionTitle(fc.ed)) + ' - Copy No. ' + fc.copy.n) + '.mp3"', 'Content-Length': fs.statSync(file).size });
      return fs.createReadStream(file).pipe(res);
    }
    if (p.startsWith('/download/') && req.method === 'GET') {
      const b = state.books.find(x => x.id === p.slice('/download/'.length));
      if (!b) return send(res, 404, 'text/html', 'Not found');
      const m = sessionMember(req);
      const tokenOk = u.searchParams.get('t') && u.searchParams.get('t') === b.deliveryToken;
      if (!tokenOk && (!m || b.ownerId !== m.id)) return send(res, 403, 'text/html', layout('Held', m, '<h1>This download is not yours</h1><p>Downloads belong to the book\'s keeper, or to whoever holds the delivery link from the house\'s email.</p>'));
      const file = path.join(FILES_DIR, b.file);
      if (!fs.existsSync(file)) return send(res, 404, 'text/html', 'The book file is missing from the house.');
      res.writeHead(200, { 'Content-Type': bookContentType(b), 'Content-Disposition': 'attachment; filename="' + headerFileName(safeFileName(b.title)) + bookExt(b) + '"', 'Content-Length': fs.statSync(file).size });
      return fs.createReadStream(file).pipe(res);
    }
    /* ----- auth ----- */
    if (p === '/api/signup' && req.method === 'POST') {
      const bd = await readJson(req);
      const name = String(bd.name || '').trim(), email = String(bd.email || '').trim().toLowerCase();
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return sendJson(res, 400, { ok: false, error: 'A name and a real email are needed to join.' });
      if (bd.password && String(bd.password).length < 8) return sendJson(res, 400, { ok: false, error: 'Passwords run at least 8 characters in this house.' });
      /* Membership pass (build .20) — JOIN FROM ANY SITE: while the
         hub wiring is armed, joining here mints the ONE hub account
         (the hub is the only roll; no house-local account is made).
         The browser then rides the hub landing bounce, which plants
         the device cookie and lands back here signed in. A hub that
         cannot be reached falls through to the native join below —
         the fail-open law — but a hub that answered is obeyed. */
      {
        const gkT = await gkTerms();
        if (gkT.armed && bd.password) {
          let loc = null, relayFailed = false;
          try {
            const form = new URLSearchParams({ email, password: String(bd.password) });
            const r = await gkFetch('/__gk/signup', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: form.toString() });
            loc = r.headers.get('location') || '';
          } catch (e) { relayFailed = true; }
          if (!relayFailed && loc) {
            if (decodeURIComponent(loc).includes('already has an account')) return sendJson(res, 400, { ok: false, error: 'That email already holds the one membership — sign in instead.' });
            if (loc.includes('/__gk/deck')) {
              const ans = await gkAuthRelay('password', { email, password: String(bd.password) });
              if (ans && ans.ok && ans.ticket) return sendJson(res, 200, { ok: true, gkLand: gkLandUrl(ans.ticket), via: 'gatekeeper' });
              return sendJson(res, 200, { ok: true, gkLand: GK_HUB_URL + '/__gk/home', via: 'gatekeeper' });
            }
          }
        }
      }
      if (memberByEmail(email)) return sendJson(res, 400, { ok: false, error: 'That email already holds a membership. Sign in instead.' });
      const made = createMember(name, email, 'member');
      { const refBy = memberByRefTag(refCookieTag(req)); if (refBy && refBy.id !== made.member.id) { made.member.referredBy = refBy.id; receipt('affiliate-attributed', { member: made.member.id, referrer: refBy.id, via: 'signup' }); } }
      if (bd.password) made.member.password = hashPassword(bd.password);
      receipt('member-born', { member: made.member.id, keyId: made.member.keyId, role: 'member' });
      made.member.membership.grantedMonth = monthKey(new Date());
      grantCredits(made.member, state.config.creditsPerMonth, state.config.testMode ? 'joining-allotment (test mode)' : 'joining-allotment');
      const token = startSession(made.member.id);
      saveNow();
      return sendJson(res, 200, { ok: true, keyValue: made.keyValue, keyId: made.member.keyId, credits: made.member.credits, joined: '/joined', standing: made.member.membership.status, referredBy: made.member.referredBy || null }, { 'Set-Cookie': sessionCookie(token) });
    }
    if (p === '/api/signin/password' && req.method === 'POST') {
      const bd = await readJson(req);
      /* Membership pass (build .20): while armed, the credential is
         relayed to the hub first — the hub checks its own roll and
         answers signed, with a landing ticket. A signed refusal
         falls through to the native check below, so a house-only
         account keeps its native door (the fail-open law). */
      {
        const gkT = await gkTerms();
        if (gkT.armed) {
          const ans = await gkAuthRelay('password', { email: String(bd.email || '').trim().toLowerCase(), password: String(bd.password || '') });
          if (ans && ans.ok && ans.ticket) return sendJson(res, 200, { ok: true, gkLand: gkLandUrl(ans.ticket), via: 'gatekeeper' });
        }
      }
      const m = memberByEmail(bd.email);
      const refusal = { ok: false, error: 'Those details do not match our records.' };
      if (!m || !m.password) { if (m) checkPassword(m, bd.password); return sendJson(res, 401, refusal); }
      if (pwGuardCheck(m)) return sendJson(res, 401, refusal);
      if (!checkPassword(m, bd.password)) { pwGuardFail(m); save(); return sendJson(res, 401, refusal); }
      pwGuardPass(m);
      maybeMonthlyGrant(m);
      const token = startSession(m.id);
      return sendJson(res, 200, { ok: true, promptPassword: false }, { 'Set-Cookie': sessionCookie(token) });
    }
    if (p === '/api/signin/key' && req.method === 'POST') {
      const bd = await readJson(req);
      /* Membership pass (build .20): a Gatekeeper Member Key is
         relayed to the hub first while armed; the house's own keys
         (including the keeper's deck key) fall through to the
         native check on the hub's signed refusal. */
      {
        const gkT = await gkTerms();
        if (gkT.armed) {
          const ans = await gkAuthRelay('key', { key: String(bd.key || '').trim() });
          if (ans && ans.ok && ans.ticket) return sendJson(res, 200, { ok: true, gkLand: gkLandUrl(ans.ticket), via: 'gatekeeper' });
        }
      }
      const kh = sha(String(bd.key || '').trim());
      const m = state.members.find(x => x.keyHash === kh);
      if (!m) return sendJson(res, 401, { ok: false, error: 'That key does not open this house.' });
      maybeMonthlyGrant(m);
      const token = startSession(m.id);
      return sendJson(res, 200, { ok: true, promptPassword: !m.password }, { 'Set-Cookie': sessionCookie(token) });
    }
    if (p === '/api/nudge/seen' && req.method === 'POST') {
      const m = sessionMember(req);
      if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      if (!m.gkTapNudgeSeen) { m.gkTapNudgeSeen = true; save(); }
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/rules/seen' && req.method === 'POST') {
      const m = sessionMember(req);
      if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      if (!m.gkPanelSeen) { m.gkPanelSeen = true; save(); }
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/signout' && req.method === 'POST') {
      const cookie = (req.headers.cookie || '').split(';').map(s => s.trim()).find(s => s.startsWith('mint_session='));
      if (cookie) { const th = sha(cookie.slice('mint_session='.length)); state.sessions = state.sessions.filter(s => s.tokenHash !== th); save(); }
      return sendJson(res, 200, { ok: true }, { 'Set-Cookie': 'mint_session=; HttpOnly; Path=/; Max-Age=0' });
    }
    if (p === '/api/password/set' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req);
      if (!bd.password || String(bd.password).length < 8) return sendJson(res, 400, { ok: false, error: 'Passwords run at least 8 characters in this house.' });
      m.password = hashPassword(bd.password);
      receipt('password-set', { member: m.id });
      saveNow();
      return sendJson(res, 200, { ok: true });
    }
    /* ----- the maker ----- */
    if (p === '/api/commission' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      /* Membership pass (build .20): spending is rank-sensitive —
         a hub-born session proves its device still stands at the
         hub before a credit moves. Only a signed death refuses. */
      { const rec = sessionRecord(req); if (rec && rec.gkHub && !(await gkDeviceAlive(rec))) { state.sessions = state.sessions.filter(s => s.tokenHash !== rec.tokenHash); save(); return sendJson(res, 401, { ok: false, error: 'This device was signed out at the Gatekeeper — sign in again.' }, { 'Set-Cookie': 'mint_session=; HttpOnly; Path=/; Max-Age=0' }); } }
      const bd = await readJson(req);
      const brief = {
        workingTitle: String(bd.workingTitle || '').trim().slice(0, 120), genre: String(bd.genre || 'Other').slice(0, 40),
        mood: String(bd.mood || '').slice(0, 200), lengthTier: ['short', 'standard', 'long'].includes(bd.lengthTier) ? bd.lengthTier : 'standard',
        voices: String(bd.voices || 'Single narrator').slice(0, 60), format: bd.format === 'series' ? 'series' : 'one-off',
        seriesName: String(bd.seriesName || '').slice(0, 120), notes: String(bd.notes || '').slice(0, 6000)
      };
      if (!brief.workingTitle || !brief.notes) return sendJson(res, 400, { ok: false, error: 'A working title and your instructions are the commission. Both are needed.' });
      const fenceHit = fenceScreen(brief.workingTitle + ' ' + brief.mood + ' ' + brief.seriesName + ' ' + brief.notes);
      if (fenceHit) {
        const order = { id: newId('o'), memberId: m.id, at: Date.now(), status: 'refused', brief, creditCost: 0, bookId: null, refusal: 'Refused at intake by the house law (' + fenceHit + '). No credits moved. The owner reviews every refusal on the Command Deck.' };
        state.orders.push(order);
        receipt('commission-refused', { order: order.id, member: m.id, category: fenceHit });
        saveNow();
        return sendJson(res, 400, { ok: false, error: 'This commission breaks the law of the house (' + fenceHit + ') and was refused at intake. No credits were spent. The refusal is recorded for the owner\'s review.' });
      }
      const cost = state.config.bookCosts[brief.lengthTier];
      if (m.credits < cost) return sendJson(res, 400, { ok: false, error: 'That book costs ' + cost + ' credits and you hold ' + m.credits + '. Your next monthly allotment brings ' + state.config.creditsPerMonth + '.' });
      m.credits -= cost; state.counters.creditsSpent += cost;
      const order = { id: newId('o'), memberId: m.id, at: Date.now(), status: 'queued', brief, creditCost: cost, bookId: null, refusal: null };
      state.orders.push(order); state.counters.commissions += 1;
      receipt('credits-spent', { member: m.id, credits: cost, reason: 'commission ' + order.id, balance: m.credits });
      receipt('commission-queued', { order: order.id, member: m.id, title: brief.workingTitle, tier: brief.lengthTier });
      saveNow();
      return sendJson(res, 200, { ok: true, message: 'Your commission is in the production queue — ' + cost + ' credits spent, ' + m.credits + ' in hand. Watch its status on your profile; the book lands in your library the moment it is delivered and minted.' });
    }
    /* ----- creator profile update ----- */
    if (p === '/api/profile/update' && req.method === 'POST') {
      const m = sessionMember(req);
      if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req, 400000);
      if (bd.bio != null) m.bio = String(bd.bio).slice(0, 1200);
      if (bd.paypalEmail != null) { const pe = String(bd.paypalEmail).trim().slice(0, 120); if (pe && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(pe)) return sendJson(res, 400, { ok: false, error: 'That does not look like a PayPal email address.' }); m.paypalEmail = pe; }
      if (bd.photoB64) { if (String(bd.photoB64).length > 260000) return sendJson(res, 400, { ok: false, error: 'That picture is too large.' }); m.photoB64 = String(bd.photoB64); }
      ensureSlug(m);
      receipt('profile-updated', { member: m.id, slug: m.slug });
      saveNow();
      return sendJson(res, 200, { ok: true, url: '/creator/' + m.slug });
    }
    /* ----- BRING YOUR OWN WORK: chunked upload -> mint (build .27) -----
       begin -> chunk* -> finish. State is touched ONLY at the end of
       finish, after the file stands whole, verified, and hashed; any
       failure before that point removes the scratch file and leaves
       the house exactly as it was. */
    if (p === '/api/upload/begin' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req, 4 * 1024 * 1024);
      const title = String(bd.title || '').trim().slice(0, 160);
      const description = String(bd.description || '').trim().slice(0, 4000);
      const genre = String(bd.genre || 'Other').trim().slice(0, 40) || 'Other';
      const format = String(bd.format || '').toLowerCase();
      const totalBytes = Math.floor(Number(bd.totalBytes) || 0);
      const priceCents = Math.round(Number(bd.priceCents) || 0);
      if (!title) return sendJson(res, 400, { ok: false, error: 'Your work needs its title.' });
      if (!UPLOAD_FORMATS[format]) return sendJson(res, 400, { ok: false, error: 'The upload door takes an audiobook MP3, an EPUB ebook, or a PDF ebook.' });
      if (!(totalBytes > 0)) return sendJson(res, 400, { ok: false, error: 'The file size did not arrive — try again.' });
      if (totalBytes > UPLOAD_CAP_BYTES) return sendJson(res, 400, { ok: false, error: 'That file runs ' + (totalBytes / 1048576).toFixed(1) + ' MB — the door takes up to 700 MB.' });
      if (priceCents !== 0 && priceCents < 100) return sendJson(res, 400, { ok: false, error: 'Shelf prices run at least $1.00 — or leave the price blank and list it later from your library.' });
      const fenceHit = fenceScreen(title + ' ' + description);
      if (fenceHit) return sendJson(res, 400, { ok: false, error: 'This work breaks the law of the house (' + fenceHit + ') and cannot be taken in. Nothing was uploaded and nothing was recorded.' });
      const now = Date.now();
      for (const [id, up] of uploadsInFlight) if (now - up.at > 12 * 3600 * 1000) { try { fs.unlinkSync(up.tmpPath); } catch (e) {} uploadsInFlight.delete(id); }
      if ([...uploadsInFlight.values()].filter(x => x.memberId === m.id).length >= 3) return sendJson(res, 400, { ok: false, error: 'Three uploads are already in flight for you — finish or abandon one first.' });
      fs.mkdirSync(UPLOADS_DIR, { recursive: true });
      const uploadId = newId('up');
      const tmpPath = path.join(UPLOADS_DIR, uploadId + '.part');
      fs.writeFileSync(tmpPath, '');
      uploadsInFlight.set(uploadId, { id: uploadId, memberId: m.id, at: now, title, description, genre, format, totalBytes, priceCents, coverB64: bd.coverBase64 ? String(bd.coverBase64).slice(0, 2800000) : '', received: 0, tmpPath });
      return sendJson(res, 200, { ok: true, uploadId, capBytes: UPLOAD_CAP_BYTES, chunkMax: UPLOAD_CHUNK_MAX });
    }
    if (p === '/api/upload/status' && req.method === 'GET') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const up = uploadsInFlight.get(String(u.searchParams.get('u') || ''));
      if (!up || up.memberId !== m.id) return sendJson(res, 404, { ok: false, error: 'That upload is not standing — begin again.' });
      return sendJson(res, 200, { ok: true, received: up.received, totalBytes: up.totalBytes });
    }
    if (p === '/api/upload/chunk' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const up = uploadsInFlight.get(String(u.searchParams.get('u') || ''));
      if (!up || up.memberId !== m.id) return sendJson(res, 404, { ok: false, error: 'That upload is not standing — begin again.' });
      let buf;
      try { buf = await readBody(req, UPLOAD_CHUNK_MAX); } catch (e) { return sendJson(res, 400, { ok: false, error: 'That piece was too large or broke in transit — send it again.' }); }
      if (up.received + buf.length > up.totalBytes) return sendJson(res, 400, { ok: false, error: 'More bytes arrived than the file holds — begin the upload again.' });
      fs.appendFileSync(up.tmpPath, buf);
      up.received += buf.length;
      return sendJson(res, 200, { ok: true, received: up.received, totalBytes: up.totalBytes });
    }
    if (p === '/api/upload/abort' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req);
      const up = uploadsInFlight.get(String(bd.uploadId || ''));
      if (up && up.memberId === m.id) { try { fs.unlinkSync(up.tmpPath); } catch (e) {} uploadsInFlight.delete(up.id); }
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/upload/finish' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req);
      const up = uploadsInFlight.get(String(bd.uploadId || ''));
      if (!up || up.memberId !== m.id) return sendJson(res, 404, { ok: false, error: 'That upload is not standing — begin again.' });
      const fail = (msg) => { try { fs.unlinkSync(up.tmpPath); } catch (e) {} uploadsInFlight.delete(up.id); return sendJson(res, 400, { ok: false, error: msg }); };
      const st = fs.existsSync(up.tmpPath) ? fs.statSync(up.tmpPath) : null;
      if (!st || st.size !== up.totalBytes || up.received !== up.totalBytes) return fail('The file did not arrive whole (' + up.received + ' of ' + up.totalBytes + ' bytes). Nothing was minted — begin again.');
      const head = Buffer.alloc(16);
      const fd = fs.openSync(up.tmpPath, 'r'); fs.readSync(fd, head, 0, 16, 0); fs.closeSync(fd);
      const looksMp3 = head.toString('ascii', 0, 3) === 'ID3' || (head[0] === 0xff && (head[1] & 0xe0) === 0xe0);
      const looksEpub = head[0] === 0x50 && head[1] === 0x4b && head[2] === 0x03 && head[3] === 0x04;
      const looksPdf = head.toString('ascii', 0, 4) === '%PDF';
      if ((up.format === 'mp3' && !looksMp3) || (up.format === 'epub' && !looksEpub) || (up.format === 'pdf' && !looksPdf)) return fail('That file is not the ' + up.format.toUpperCase() + ' it claims to be — its first bytes say otherwise. Nothing was minted.');
      const bookId = newId('bk');
      const ext = UPLOAD_FORMATS[up.format];
      const finalPath = path.join(FILES_DIR, bookId + ext);
      try {
        fs.mkdirSync(FILES_DIR, { recursive: true });
        if (up.format === 'mp3') {
          /* the house title-card stamp, exactly as a made book receives it */
          let skip = 0;
          if (head.toString('ascii', 0, 3) === 'ID3') skip = 10 + (((head[6] & 0x7f) << 21) | ((head[7] & 0x7f) << 14) | ((head[8] & 0x7f) << 7) | (head[9] & 0x7f));
          const ws = fs.createWriteStream(finalPath);
          ws.write(id3Tag(up.title, m.name));
          await pipeToFile(fs.createReadStream(up.tmpPath, { start: skip }), ws);
        } else {
          fs.copyFileSync(up.tmpPath, finalPath);
        }
      } catch (e) {
        try { fs.unlinkSync(finalPath); } catch (e2) {}
        return fail('The house could not take the file in — nothing was minted. (' + ((e && e.message) || e) + ')');
      }
      const fingerprint = await hashFileStream(finalPath);
      let runtimeSec = 0, runtimeSource = 'ebook — no running time';
      if (up.format === 'mp3') {
        const probed = await probeRuntime(finalPath);
        if (probed != null) { runtimeSec = probed; runtimeSource = 'ffprobe — measured from the delivered file'; }
        else runtimeSource = 'the file could not be probed';
      }
      let coverFile = null;
      if (up.coverB64) {
        const cbuf = Buffer.from(up.coverB64, 'base64');
        if (cbuf.length > 0) { coverFile = bookId + (cbuf[0] === 0x89 ? '.png' : '.jpg'); fs.writeFileSync(path.join(FILES_DIR, coverFile), cbuf); }
      }
      const description = up.description + (up.format === 'mp3'
        ? '\n\nRunning time: ' + mmss(runtimeSec) + '. Brought to the house already finished by ' + m.name + ' — the house stamped its title card into the file and minted it one of one at THE MINT, the audiobook foundry by Hallsenterprise.'
        : '\n\nBrought to the house already finished by ' + m.name + ' and minted one of one at THE MINT, the audiobook foundry by Hallsenterprise — byte for byte as delivered.');
      const book = { id: bookId, title: up.title, creatorId: m.id, description, genre: up.genre, runtimeSec, runtimeSource, file: bookId + ext, coverFile, fingerprint, deliveryToken: crypto.randomBytes(16).toString('hex'), mintedAt: Date.now(), mintReceipt: 0, ownerId: m.id, edition: '1 of 1', format: up.format === 'mp3' ? 'audiobook' : 'ebook', source: 'upload' };
      state.books.push(book);
      state.editions.push({ key: bookId, kind: 'member', code: null, bookId, size: EDITION_DEFAULT_SIZE, spoken: false, copies: [] });
      const mr = receipt('book-minted', { book: bookId, fingerprint, creator: m.id, owner: m.id, title: up.title, source: 'upload', format: book.format });
      book.mintReceipt = mr.seq;
      state.counters.booksMinted += 1;
      let listingId = null;
      if (up.priceCents >= 100) {
        const listing = { id: newId('l'), bookId, sellerId: m.id, priceCents: up.priceCents, status: 'pending', at: Date.now(), decidedAt: 0 };
        state.listings.push(listing);
        receipt('listing-submitted', { listing: listing.id, book: bookId, member: m.id, priceCents: up.priceCents });
        listingId = listing.id;
      }
      try { fs.unlinkSync(up.tmpPath); } catch (e) {}
      uploadsInFlight.delete(up.id);
      queueEmail(m.email, 'Your work is minted at The Mint: ' + up.title,
        'Your finished work is minted — one of one, in your name.\n\nTitle: ' + up.title + '\nFormat: ' + bookFormatLabel(book) + '\nFingerprint (SHA-256): ' + fingerprint + '\n\nIt stands in your library at ' + (PUBLIC_BASE || '') + '/profile — and on its own page at ' + (PUBLIC_BASE || '') + '/book/' + bookId + '.' + (listingId ? '\nYour Community Shelf listing stands submitted at your price, waiting for the house\u2019s approval — the same gate every book in this house passes.' : '') + '\n\nVerify its mint record: ' + (PUBLIC_BASE || '') + '/verify?fp=' + fingerprint + '\n\n— THE MINT, the audiobook foundry by Hallsenterprise');
      saveNow();
      return sendJson(res, 200, { ok: true, bookId, fingerprint, runtimeSec, listed: !!listingId, message: 'Minted — one of one, in your name.' });
    }
    /* ----- listings & buying ----- */
    if (p === '/api/list' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      const bd = await readJson(req);
      const b = state.books.find(x => x.id === bd.bookId);
      if (!b || b.ownerId !== m.id) return sendJson(res, 400, { ok: false, error: 'Only a book\'s keeper can list it.' });
      if (state.listings.some(l => l.bookId === b.id && (l.status === 'pending' || l.status === 'approved' || l.status === 'held'))) return sendJson(res, 400, { ok: false, error: 'This book already stands in the listing flow.' });
      const priceCents = Math.round(Number(bd.priceCents) || 0);
      if (priceCents < 100) return sendJson(res, 400, { ok: false, error: 'Shelf prices run at least $1.00.' });
      const listing = { id: newId('l'), bookId: b.id, sellerId: m.id, priceCents, status: 'pending', at: Date.now(), decidedAt: 0 };
      state.listings.push(listing);
      receipt('listing-submitted', { listing: listing.id, book: b.id, member: m.id, priceCents });
      saveNow();
      return sendJson(res, 200, { ok: true, message: 'Your listing waits for the house\'s approval — nothing stands on the Community Shelf unapproved. You will see it here the moment it is decided.' });
    }
    if (p === '/api/buy' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first — claiming a book needs a keeper.' });
      const bd = await readJson(req);
      const listing = state.listings.find(l => l.id === bd.listingId && l.status === 'approved');
      if (!listing) return sendJson(res, 400, { ok: false, error: 'That listing is not standing on the shelf.' });
      if (listing.sellerId === m.id) return sendJson(res, 400, { ok: false, error: 'The book is already yours.' });
      if (!m.referredBy) { const refBy = memberByRefTag(refCookieTag(req)); if (refBy && refBy.id !== m.id) { m.referredBy = refBy.id; receipt('affiliate-attributed', { member: m.id, referrer: refBy.id, via: 'purchase' }); } }
      const sale = { id: newId('s'), listingId: listing.id, bookId: listing.bookId, buyerId: m.id, sellerId: listing.sellerId, priceCents: listing.priceCents, status: 'held', at: Date.now(), landedCents: 0, creatorCents: 0, houseCents: 0, completedAt: 0 };
      state.sales.push(sale);
      listing.status = 'held';
      receipt('sale-held', { sale: sale.id, book: sale.bookId, buyer: m.id, seller: sale.sellerId, priceCents: sale.priceCents });
      saveNow();
      return sendJson(res, 200, { ok: true, message: 'Claimed. Your order is held in the house: arrange the ' + money(sale.priceCents) + ' payment through PayPal with the house' + (state.config.paypalEmail ? ' (' + state.config.paypalEmail + ')' : '') + ' and the moment the house confirms it landed, the book moves to your library on the ledger. Nothing has been charged by this page.' });
    }
    /* ----- paid membership (build .25): checkout degrades
       honestly while the house PayPal address slot stands empty;
       the deck activation is the house's confirmed-landing door,
       the same pattern as a held sale: money first, then standing. ----- */
    if (p === '/api/membership/checkout' && req.method === 'POST') {
      const m = sessionMember(req); if (!m) return sendJson(res, 401, { ok: false, error: 'Sign in first.' });
      if (!state.config.paypalEmail) return sendJson(res, 200, { ok: false, error: 'Paid checkout is not open yet. The house has not set its PayPal address, so a paid membership (' + money(state.config.membershipPriceCents) + ' a month) cannot be bought today — nothing has been charged, and this page will not pretend otherwise.' });
      return sendJson(res, 200, { ok: true, message: 'Paid membership is ' + money(state.config.membershipPriceCents) + ' a month, arranged through PayPal with the house (' + state.config.paypalEmail + '). The house confirms each landing from its Command Deck before a membership is marked paid — nothing is charged by this page itself.' });
    }
    if (p === '/api/master/membership/activate' && req.method === 'POST') {
      const om = sessionMember(req); if (!om || om.role !== 'owner') return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const mem = memberById(String(bd.memberId || ''));
      if (!mem || mem.role === 'owner') return sendJson(res, 400, { ok: false, error: 'A member of the house is needed.' });
      mem.membership.status = 'active';
      const aff = affiliateMembershipIfDue(mem);
      receipt('membership-activated', { member: mem.id, priceCents: state.config.membershipPriceCents, affiliateCents: aff ? aff.cents : 0 });
      saveNow();
      return sendJson(res, 200, { ok: true, affiliateCents: aff ? aff.cents : 0 });
    }
    /* ----- command deck ----- */
    const ownerOnly = () => { const m = sessionMember(req); return (m && m.role === 'owner') ? m : null; };
    if (p === '/api/master/order/start' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const o = state.orders.find(x => x.id === bd.orderId && x.status === 'queued');
      if (!o) return sendJson(res, 400, { ok: false, error: 'That order is not queued.' });
      o.status = 'in-production';
      receipt('production-started', { order: o.id });
      saveNow();
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/master/order/refund' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const o = state.orders.find(x => x.id === bd.orderId && (x.status === 'queued' || x.status === 'in-production'));
      if (!o) return sendJson(res, 400, { ok: false, error: 'That order cannot be refunded from its current status.' });
      const mem = memberById(o.memberId);
      o.status = 'refused'; o.refusal = 'Refused by the house from the Command Deck; credits refunded in full.';
      if (mem && o.creditCost > 0) { mem.credits += o.creditCost; receipt('credits-refunded', { member: mem.id, credits: o.creditCost, reason: 'commission ' + o.id + ' refused', balance: mem.credits }); }
      receipt('commission-refused', { order: o.id, member: o.memberId, category: 'deck-decision' });
      saveNow();
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/master/deliver' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req, 160 * 1024 * 1024);
      const o = state.orders.find(x => x.id === bd.orderId && (x.status === 'queued' || x.status === 'in-production'));
      if (!o) return sendJson(res, 400, { ok: false, error: 'That order is not in the production queue.' });
      if (!bd.mp3Base64) return sendJson(res, 400, { ok: false, error: 'The finished MP3 is the delivery. Attach it.' });
      const creator = memberById(o.memberId);
      const title = String(bd.title || o.brief.workingTitle).trim().slice(0, 160);
      const bookId = newId('bk');
      fs.mkdirSync(FILES_DIR, { recursive: true });
      let audio = Buffer.from(String(bd.mp3Base64), 'base64');
      audio = Buffer.concat([id3Tag(title, creator ? creator.name : 'A member of THE MINT'), stripId3(audio)]);
      const fileName = bookId + '.mp3';
      fs.writeFileSync(path.join(FILES_DIR, fileName), audio);
      let runtimeSec = await probeRuntime(path.join(FILES_DIR, fileName));
      let runtimeSource = 'ffprobe — measured from the delivered file';
      if (runtimeSec == null) { runtimeSec = Math.round(Number(bd.runtimeSec) || 0); runtimeSource = 'entered at the deck (the file could not be probed)'; }
      let coverFile = null;
      if (bd.coverBase64) {
        const cbuf = Buffer.from(String(bd.coverBase64), 'base64');
        coverFile = bookId + (cbuf[0] === 0x89 ? '.png' : '.jpg');
        fs.writeFileSync(path.join(FILES_DIR, coverFile), cbuf);
      }
      const fingerprint = shaFile(audio);
      const baseDesc = String(bd.description || '').trim().slice(0, 4000);
      const description = baseDesc + '\n\nRunning time: ' + mmss(runtimeSec) + '. Minted one of one at THE MINT — the audiobook foundry by Hallsenterprise. Created by ' + (creator ? creator.name : 'a member') + ' from their own instructions.';
      const book = { id: bookId, title, creatorId: o.memberId, description, genre: o.brief.genre, runtimeSec, runtimeSource, file: fileName, coverFile, fingerprint, deliveryToken: crypto.randomBytes(16).toString('hex'), mintedAt: Date.now(), mintReceipt: 0, ownerId: o.memberId, edition: '1 of 1' };
      state.books.push(book);
      state.editions.push({ key: bookId, kind: 'member', code: null, bookId, size: EDITION_DEFAULT_SIZE, spoken: false, copies: [] });
      const mr = receipt('book-minted', { book: bookId, fingerprint, creator: o.memberId, owner: o.memberId, order: o.id, title });
      book.mintReceipt = mr.seq;
      o.status = 'delivered'; o.bookId = bookId;
      state.counters.booksMinted += 1;
      const link = (PUBLIC_BASE || '') + '/download/' + bookId + '?t=' + book.deliveryToken;
      queueEmail(creator ? creator.email : '', 'Your audiobook is ready: ' + title,
        'Your book is finished and minted — one of one, in your name.\n\nTitle: ' + title + '\nRunning time: ' + mmss(runtimeSec) + '\nFingerprint (SHA-256): ' + fingerprint + '\n\nDownload it here: ' + link + '\nIt also stands in your library at ' + (PUBLIC_BASE || '') + '/profile — stream it any time.\n\nVerify its mint record: ' + (PUBLIC_BASE || '') + '/verify?fp=' + fingerprint + '\n\n— THE MINT, the audiobook foundry by Hallsenterprise');
      saveNow();
      return sendJson(res, 200, { ok: true, bookId, fingerprint, runtimeSec, mintReceipt: mr.seq });
    }
    if (p === '/api/master/listing/approve' || p === '/api/master/listing/reject') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const l = state.listings.find(x => x.id === bd.listingId && x.status === 'pending');
      if (!l) return sendJson(res, 400, { ok: false, error: 'That listing is not waiting.' });
      l.status = p.endsWith('approve') ? 'approved' : 'rejected';
      l.decidedAt = Date.now();
      receipt(l.status === 'approved' ? 'listing-approved' : 'listing-rejected', { listing: l.id, book: l.bookId });
      let packFiles = null;
      if (l.status === 'approved') { const bk2 = state.books.find(x => x.id === l.bookId); if (bk2) { try { packFiles = buildMemberPack(bk2); } catch (e) { packFiles = null; } } }
      saveNow();
      return sendJson(res, 200, { ok: true, packFiles });
    }
    if (p === '/api/master/sale/confirm' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const s = state.sales.find(x => x.id === bd.saleId && x.status === 'held');
      if (!s) return sendJson(res, 400, { ok: false, error: 'That sale is not held.' });
      const landed = Math.max(0, Math.round(Number(bd.landedCents) || 0));
      const b = state.books.find(x => x.id === s.bookId);
      s.landedCents = landed;
      s.creatorCents = Math.floor(landed * state.config.splitPercent / 100);
      s.houseCents = landed - s.creatorCents;
      s.status = 'completed'; s.completedAt = Date.now();
      if (b) b.ownerId = s.buyerId;
      const listing = state.listings.find(l => l.id === s.listingId);
      if (listing) listing.status = 'sold';
      const sellerRec = memberById(s.sellerId); s.payoutPaypal = sellerRec && sellerRec.paypalEmail ? sellerRec.paypalEmail : '';
      state.earnings.push({ id: newId('er'), memberId: s.sellerId, at: Date.now(), cents: s.creatorCents, kind: 'sale-split', saleId: s.id, bookId: s.bookId, payoutPaypal: s.payoutPaypal });
      { const buyer = memberById(s.buyerId); if (buyer && buyer.referredBy && buyer.referredBy !== s.sellerId) creditAffiliate(buyer.referredBy, 'sale', s.houseCents, { fromMember: s.buyerId, saleId: s.id }); else if (buyer && buyer.referredBy) creditAffiliate(buyer.referredBy, 'sale', s.houseCents, { fromMember: s.buyerId, saleId: s.id }); }
      state.counters.salesCompleted += 1;
      receipt('sale-completed', { sale: s.id, book: s.bookId, priceCents: s.priceCents, landedCents: landed, creatorCents: s.creatorCents, houseCents: s.houseCents, payoutPaypal: s.payoutPaypal });
      receipt('ownership-transferred', { book: s.bookId, from: s.sellerId, to: s.buyerId, sale: s.id });
      const seller = memberById(s.sellerId), buyer = memberById(s.buyerId);
      if (buyer) queueEmail(buyer.email, 'Your book has changed hands: ' + (b ? b.title : ''), 'The house has confirmed your payment landed. "' + (b ? b.title : '') + '" — the only copy — now stands in your library at ' + (PUBLIC_BASE || '') + '/profile.\n\nIts mint record: ' + (PUBLIC_BASE || '') + '/verify?fp=' + (b ? b.fingerprint : '') + '\n\n— THE MINT');
      if (seller) queueEmail(seller.email, 'Your book sold: ' + (b ? b.title : ''), '"' + (b ? b.title : '') + '" sold for ' + money(s.priceCents) + '; ' + money(landed) + ' landed after fees, and your creator share — ' + money(s.creatorCents) + ' — is struck in your earnings ledger on your profile.' + (s.payoutPaypal ? ' It will be paid to your PayPal on file: ' + s.payoutPaypal + '.' : ' You have no PayPal address on file — add it on your profile, under "Your PayPal — where your 50% gets paid", so the house can pay you.') + '\n\n— THE MINT');
      saveNow();
      return sendJson(res, 200, { ok: true, creatorCents: s.creatorCents, houseCents: s.houseCents, payoutPaypal: s.payoutPaypal, payoutMissing: !s.payoutPaypal });
    }
    if (p === '/api/master/sale/cancel' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const s = state.sales.find(x => x.id === bd.saleId && x.status === 'held');
      if (!s) return sendJson(res, 400, { ok: false, error: 'That sale is not held.' });
      s.status = 'cancelled';
      const listing = state.listings.find(l => l.id === s.listingId);
      if (listing) listing.status = 'approved';
      receipt('sale-cancelled', { sale: s.id, book: s.bookId });
      saveNow();
      return sendJson(res, 200, { ok: true });
    }
    if (p === '/api/master/grant' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const mem = memberById(bd.memberId);
      const n = Math.round(Number(bd.credits) || 0);
      if (!mem || n <= 0) return sendJson(res, 400, { ok: false, error: 'A member and a positive credit count are needed.' });
      const r = grantCredits(mem, n, String(bd.reason || 'deck-grant').slice(0, 80));
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq, balance: mem.credits });
    }
    /* ----- Member removal (finishing run, 2026-12-03): the owner may
       strike a member from the roll through the deck. The owner record
       itself can never be removed. The removal is struck on the chain
       and the member's sessions die with the record. Books the member
       created or keeps are NOT touched — their records stand on the
       chain exactly as struck. ----- */
    if (p === '/api/master/member/remove' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const mem = memberById(String(bd.memberId || ''));
      if (!mem) return sendJson(res, 400, { ok: false, error: 'No such member.' });
      if (mem.role === 'owner') return sendJson(res, 400, { ok: false, error: 'The owner record cannot be removed.' });
      state.members = state.members.filter(x => x.id !== mem.id);
      state.sessions = state.sessions.filter(s => s.memberId !== mem.id);
      const r = receipt('member-removed', { member: mem.id, email: mem.email, name: mem.name, keyId: mem.keyId });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq });
    }
    /* ----- Phase 8: numbered editions — set size, spoken toggle, issue, transfer ----- */
    if (p === '/api/master/edition/size' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const ed = editionFor(String(bd.key || ''));
      const size = Math.round(Number(bd.size) || 0);
      if (!ed) return sendJson(res, 400, { ok: false, error: 'No such edition.' });
      if (!(size >= 1 && size <= 10000)) return sendJson(res, 400, { ok: false, error: 'An edition size runs from 1 to 10,000.' });
      if (size < ed.copies.length) return sendJson(res, 400, { ok: false, error: 'Edition size may not shrink below the copies already issued (' + ed.copies.length + ' claimed). Numbers are never un-struck.' });
      const before = ed.size;
      ed.size = size;
      const r = receipt('edition-set', { edition: ed.key, size, before, copies: ed.copies.length });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq, size });
    }
    if (p === '/api/master/edition/spoken' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const ed = editionFor(String(bd.key || ''));
      if (!ed) return sendJson(res, 400, { ok: false, error: 'No such edition.' });
      ed.spoken = !!bd.on;
      const r = receipt('edition-set', { edition: ed.key, spoken: ed.spoken });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq, spoken: ed.spoken });
    }
    if (p === '/api/master/copy/issue' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req, 160 * 1024 * 1024);
      const ed = editionFor(String(bd.key || ''));
      if (!ed) return sendJson(res, 400, { ok: false, error: 'No such edition.' });
      const to = memberById(String(bd.toMemberId || ''));
      if (!to) return sendJson(res, 400, { ok: false, error: 'A copy is issued to a member of the house — pick its keeper.' });
      const n = nextCopyNo(ed);
      if (n > ed.size) return sendJson(res, 400, { ok: false, error: 'Edition complete — all ' + ed.size + ' copies claimed. No further copies of this edition will ever be struck.' });
      let master = null;
      if (ed.kind === 'catalog') {
        if (!bd.masterBase64) return sendJson(res, 400, { ok: false, error: 'A catalog copy is stamped from the book\'s master recording — attach the master MP3. The house holds catalog fingerprints, not catalog audio.' });
        master = Buffer.from(String(bd.masterBase64), 'base64');
        const want = editionOriginalFp(ed);
        if (shaFile(master) !== want) return sendJson(res, 400, { ok: false, error: 'That file does not hash to the minted Original (' + shortFp(want) + '). A copy is stamped only from the true master — nothing was issued.' });
      } else {
        const b = state.books.find(x => x.id === ed.bookId);
        if (!b) return sendJson(res, 400, { ok: false, error: 'That edition\'s book is not in this house.' });
        if (!isAudioBook(b)) return sendJson(res, 400, { ok: false, error: 'This edition belongs to an ebook — numbered copies are struck in audio, stamped inside an MP3, and an ebook cannot carry that stamp. The edition stands registered at ' + ed.size + '; no copy was issued.' });
        const mp = path.join(FILES_DIR, b.file);
        if (!fs.existsSync(mp)) return sendJson(res, 400, { ok: false, error: 'The book\'s audio file is missing from the house, so no honest stamp can be struck. Nothing was issued.' });
        master = fs.readFileSync(mp);
      }
      let spokenBuf = null;
      if (ed.spoken) {
        if (!bd.spokenBase64) return sendJson(res, 400, { ok: false, error: 'The spoken stamp is ON for this book: attach the rendered line — "Copy number ' + n + '." in the house voices — and the house will prepend it. Nothing was issued.' });
        spokenBuf = Buffer.from(String(bd.spokenBase64), 'base64');
      }
      const copyId = newId('cp');
      const stamped = stampCopyAudio(master, { title: editionTitle(ed), artist: editionCreatorName(ed), n, size: ed.size, originalFp: editionOriginalFp(ed), copyId }, spokenBuf);
      fs.mkdirSync(FILES_DIR, { recursive: true });
      fs.writeFileSync(path.join(FILES_DIR, copyId + '.mp3'), stamped);
      const hash = shaFile(stamped);
      const r = receipt('copy-issued', { edition: ed.key, copy: copyId, n, hash, originalFp: editionOriginalFp(ed), owner: to.id, spoken: !!spokenBuf, kind: ed.kind, code: ed.code || undefined, book: ed.bookId || undefined });
      const cp = { id: copyId, n, hash, ownerId: to.id, ownerName: to.name, at: Date.now(), receipt: r.seq, spoken: !!spokenBuf, file: copyId + '.mp3' };
      ed.copies.push(cp); ed.copies.sort((a, b2) => a.n - b2.n);
      saveNow();
      return sendJson(res, 200, { ok: true, copyId, n, hash, editionComplete: ed.copies.length >= ed.size });
    }
    if (p === '/api/master/copy/transfer' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const fc = findCopy(String(bd.copyId || ''));
      const to = memberById(String(bd.toMemberId || ''));
      if (!fc) return sendJson(res, 400, { ok: false, error: 'No such copy.' });
      if (!to) return sendJson(res, 400, { ok: false, error: 'A copy transfers to a member of the house.' });
      if (fc.copy.ownerId === to.id) return sendJson(res, 400, { ok: false, error: 'That member already keeps this copy.' });
      const from = fc.copy.ownerId;
      fc.copy.ownerId = to.id; fc.copy.ownerName = to.name;
      const r = receipt('copy-transferred', { edition: fc.ed.key, copy: fc.copy.id, n: fc.copy.n, from, to: to.id });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq });
    }
    /* STEVEN'S VOLUME RULE (2026-12-01 ~21:10 ET, build .20): a
       volume buyer receives a minted copy of the volume PLUS a
       minted copy of every book inside it, listed in the registry
       and shown with the buyer's holdings. Volume sales land on
       Payhip, so the deck records the sale here: for each book in
       the volume (and the volume itself) whose true master is
       attached — hash-proven against the minted Original, the
       house's standing law — a numbered copy is stamped and issued
       to the buyer on the spot. Any book whose master is missing,
       mismatched, or waiting on its spoken line is reported back
       as pending, never faked; the sale receipt names both lists. */
    if (p === '/api/master/volume-sale' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req, 160 * 1024 * 1024);
      const buyer = memberById(String(bd.toMemberId || ''));
      const volEntry = FLAGSHIP_CATALOG.find(x => x.code === String(bd.volumeCode || ''));
      const contents = volEntry ? volumeContents(volEntry) : null;
      if (!buyer) return sendJson(res, 400, { ok: false, error: 'A volume sale is recorded to a member of the house — pick its buyer.' });
      if (!volEntry || !contents) return sendJson(res, 400, { ok: false, error: 'That code is not a standing volume or bundle in this catalog.' });
      const masters = bd.masters || {}, spokens = bd.spoken || {}, masterPaths = bd.masterPaths || {};
      const issued = [], pending = [];
      const tryIssue = (code) => {
        const ed = (state.editions || []).find(e => e.code === code);
        if (!ed) { pending.push({ code, why: 'no-edition' }); return; }
        if (ed.copies.length >= ed.size) { pending.push({ code, why: 'edition-complete' }); return; }
        /* Masters ride two ways: attached base64 (book-sized, the
           copy door's standing pattern), or — for a volume's own
           oversized assembled master, which no request body should
           carry — a path inside this house's own tree (the
           assembled-volumes staging), fenced to the tree and
           hash-verified exactly the same way. A path that is not
           in the house reports pending, never a guess. */
        let master = null;
        const b64 = masters[code];
        if (b64) master = Buffer.from(String(b64), 'base64');
        else if (masterPaths[code]) {
          const rp = path.resolve(String(masterPaths[code]));
          const fence = path.resolve(ROOT, '..') + path.sep;
          if (!rp.startsWith(fence) || !fs.existsSync(rp)) { pending.push({ code, why: 'master-not-in-house' }); return; }
          master = fs.readFileSync(rp);
        }
        if (!master) { pending.push({ code, why: 'master-not-attached' }); return; }
        if (shaFile(master) !== editionOriginalFp(ed)) { pending.push({ code, why: 'master-mismatch' }); return; }
        if (ed.spoken && !spokens[code]) { pending.push({ code, why: 'spoken-line-required' }); return; }
        const n = nextCopyNo(ed);
        const copyId = newId('cp');
        const stamped = stampCopyAudio(master, { title: editionTitle(ed), artist: editionCreatorName(ed), n, size: ed.size, originalFp: editionOriginalFp(ed), copyId }, spokens[code] ? Buffer.from(String(spokens[code]), 'base64') : null);
        fs.mkdirSync(FILES_DIR, { recursive: true });
        fs.writeFileSync(path.join(FILES_DIR, copyId + '.mp3'), stamped);
        const hash = shaFile(stamped);
        const r2 = receipt('copy-issued', { edition: ed.key, copy: copyId, n, hash, originalFp: editionOriginalFp(ed), owner: buyer.id, spoken: !!spokens[code], kind: ed.kind, code: ed.code || undefined, via: 'volume-sale', volume: volEntry.code });
        const cp = { id: copyId, n, hash, ownerId: buyer.id, ownerName: buyer.name, at: Date.now(), receipt: r2.seq, spoken: !!spokens[code], file: copyId + '.mp3' };
        ed.copies.push(cp); ed.copies.sort((a, b2) => a.n - b2.n);
        issued.push({ code, copyId, n });
      };
      tryIssue(volEntry.code);
      for (const c of contents) tryIssue(c);
      const r = receipt('volume-sale', { buyer: buyer.id, volume: volEntry.code, orderRef: bd.orderRef ? String(bd.orderRef).slice(0, 80) : null, landedCents: Math.max(0, Math.round(Number(bd.landedCents) || 0)), issued: issued.map(i => i.code), pending: pending.map(x => x.code + ':' + x.why) });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq, issued, pending });
    }
    if (p === '/api/master/settings' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const before = JSON.parse(JSON.stringify(state.config));
      if (typeof bd.testMode === 'boolean') state.config.testMode = bd.testMode;
      if (bd.membershipPriceCents != null) state.config.membershipPriceCents = Math.max(0, Math.round(Number(bd.membershipPriceCents) || 0));
      if (bd.creditsPerMonth != null) state.config.creditsPerMonth = Math.max(0, Math.round(Number(bd.creditsPerMonth) || 0));
      if (bd.bookCosts) for (const k of ['short', 'standard', 'long']) if (bd.bookCosts[k] != null) state.config.bookCosts[k] = Math.max(0, Math.round(Number(bd.bookCosts[k]) || 0));
      if (bd.splitPercent != null) state.config.splitPercent = Math.min(100, Math.max(0, Math.round(Number(bd.splitPercent) || 0)));
      if (bd.paypalEmail != null) state.config.paypalEmail = String(bd.paypalEmail).slice(0, 120);
      if (bd.affiliateSalePercent != null) state.config.affiliateSalePercent = Math.min(100, Math.max(0, Math.round(Number(bd.affiliateSalePercent) || 0)));
      if (bd.affiliateMembershipPercent != null) state.config.affiliateMembershipPercent = Math.min(100, Math.max(0, Math.round(Number(bd.affiliateMembershipPercent) || 0)));
      const r = receipt('settings-changed', { keys: Object.keys(bd), before: { testMode: before.testMode, membershipPriceCents: before.membershipPriceCents, creditsPerMonth: before.creditsPerMonth }, after: { testMode: state.config.testMode, membershipPriceCents: state.config.membershipPriceCents, creditsPerMonth: state.config.creditsPerMonth } });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq });
    }
    if (p === '/api/master/pack' && req.method === 'POST') {
      /* STEVEN'S RECONCILED LAW (2026-11-29): member books MAY list on
         Payhip as INDIVIDUAL PRODUCTS through this bridge (deck approval
         is this endpoint being owner-only), with the creator's 50% of
         what lands tracked on the chain exactly as with on-Mint sales.
         Member books are NEVER part of any Payhip subscription,
         membership, or pass — subscriptions carry Steven's catalog only. */
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const bk = state.books.find(x => x.id === bd.bookId);
      if (!bk) return sendJson(res, 400, { ok: false, error: 'No such book.' });
      const dir2 = path.join(PACKS_DIR, bk.id);
      fs.mkdirSync(dir2, { recursive: true });
      const mp3Name2 = safeFileName(bk.title) + bookExt(bk);
      fs.copyFileSync(path.join(FILES_DIR, bk.file), path.join(dir2, mp3Name2));
      const files2 = [mp3Name2];
      if (bk.coverFile && fs.existsSync(path.join(FILES_DIR, bk.coverFile))) { const cn2 = 'cover' + path.extname(bk.coverFile); fs.copyFileSync(path.join(FILES_DIR, bk.coverFile), path.join(dir2, cn2)); files2.push(cn2); }
      const creator2 = memberById(bk.creatorId);
      const desc2 = (bk.description || '') + '\n\n' + (isAudioBook(bk) ? 'Running time: ' + mmss(bk.runtimeSec) : 'Format: ' + bookFormatLabel(bk) + '.') + '\nWritten by ' + (creator2 ? creator2.name : 'a member of THE MINT') + ' — minted one of one at THE MINT, the audiobook foundry by Hallsenterprise. Mint fingerprint (SHA-256): ' + bk.fingerprint + '\n\nSold as an individual product only — never part of any subscription, membership, or pass.' + originalBlockText(bk.fingerprint);
      fs.writeFileSync(path.join(dir2, 'description.txt'), desc2);
      files2.push('description.txt');
      fs.writeFileSync(path.join(dir2, 'pack.json'), JSON.stringify({ title: bk.title, creator: creator2 ? creator2.name : '', runtimeSec: bk.runtimeSec, runtime: mmss(bk.runtimeSec), fingerprint: bk.fingerprint, ...(isAudioBook(bk) ? { mp3: mp3Name2 } : { file: mp3Name2 }), splitPercent: state.config.splitPercent, note: 'INDIVIDUAL PRODUCT LISTING ONLY — never add this book to any Payhip subscription, membership, or pass (subscriptions carry Steven\'s own catalog only). Upload the ' + (isAudioBook(bk) ? 'MP3' : 'ebook file') + ' + cover to Payhip as a single product, paste description.txt, set the price. Payhip has no product API, so listing is a manual browser step. When this book sells on Payhip, record the sale in the Command Deck held-sale/confirm flow so the creator\'s ' + state.config.splitPercent + '% of what landed is struck on the chain.' }, null, 2));
      files2.push('pack.json');
      receipt('payhip-pack-made', { book: bk.id, files: files2 });
      saveNow();
      return sendJson(res, 200, { ok: true, files: files2 });
    }
    if (p === '/api/master/catalog-pack' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const c = FLAGSHIP_CATALOG.find(x => x.code === bd.code);
      if (!c) return sendJson(res, 400, { ok: false, error: 'No such flagship book.' });
      const dir = path.join(PACKS_DIR, 'catalog-' + c.code);
      fs.mkdirSync(dir, { recursive: true });
      const catOrig = originalFor(c.code);
      const desc = c.title + '\nby Steven E. Hall\n\n' + c.genre + ' — from the flagship store at THE MINT, the audiobook foundry by Hallsenterprise.\n\nBuy on Payhip: ' + c.payhipUrl + ' (' + money(c.priceCents) + ') — checkout on Payhip; Payhip settles to the author\'s PayPal.\n' + (catOrig ? originalBlockText(catOrig.fingerprint) : '\n\nTHE ORIGINAL\nThe original of this book has not been minted at The Mint yet — when it is, its fingerprint and certificate will stand here and on the book\'s page at The Mint.');
      fs.writeFileSync(path.join(dir, 'description.txt'), desc);
      fs.writeFileSync(path.join(dir, 'pack.json'), JSON.stringify({ title: c.title, creator: 'Steven E. Hall', genre: c.genre, priceCents: c.priceCents, payhipUrl: c.payhipUrl, coverFolder: c.coverFolder, note: "Steven's own catalog only. Payhip has no product API; any listing step is a manual browser step." }, null, 2));
      receipt('payhip-pack-made', { catalog: c.code, files: ['description.txt', 'pack.json'] });
      saveNow();
      return sendJson(res, 200, { ok: true, files: ['description.txt', 'pack.json'] });
    }
    if (false && p === '/api/master/pack-legacy' && req.method === 'POST') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bd = await readJson(req);
      const b = state.books.find(x => x.id === bd.bookId);
      if (!b) return sendJson(res, 400, { ok: false, error: 'No such book.' });
      const dir = path.join(PACKS_DIR, b.id);
      fs.mkdirSync(dir, { recursive: true });
      const mp3Name = safeFileName(b.title) + '.mp3';
      fs.copyFileSync(path.join(FILES_DIR, b.file), path.join(dir, mp3Name));
      const files = [mp3Name];
      if (b.coverFile && fs.existsSync(path.join(FILES_DIR, b.coverFile))) { const cn = 'cover' + path.extname(b.coverFile); fs.copyFileSync(path.join(FILES_DIR, b.coverFile), path.join(dir, cn)); files.push(cn); }
      const creator = memberById(b.creatorId);
      const desc = b.description + '\n\nWritten by ' + (creator ? creator.name : 'a member of THE MINT') + ' — minted one of one at THE MINT, the audiobook foundry by Hallsenterprise. Mint fingerprint (SHA-256): ' + b.fingerprint;
      fs.writeFileSync(path.join(dir, 'description.txt'), desc);
      files.push('description.txt');
      fs.writeFileSync(path.join(dir, 'pack.json'), JSON.stringify({ title: b.title, creator: creator ? creator.name : '', runtimeSec: b.runtimeSec, runtime: mmss(b.runtimeSec), fingerprint: b.fingerprint, mp3: mp3Name, note: 'Upload the MP3 + cover to Payhip, paste description.txt, set the price. Payhip listing itself is a manual browser step — Payhip has no product API.' }, null, 2));
      files.push('pack.json');
      receipt('payhip-pack-made', { book: b.id, files });
      saveNow();
      return sendJson(res, 200, { ok: true, files });
    }
    if (p.startsWith('/api/master/packfile/') && req.method === 'GET') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const rest = p.slice('/api/master/packfile/'.length);
      const slash = rest.indexOf('/');
      const bookId = rest.slice(0, slash), file = decodeURIComponent(rest.slice(slash + 1));
      if (file.includes('/') || file.includes('..')) return sendJson(res, 400, { ok: false });
      const fp = path.join(PACKS_DIR, bookId, file);
      if (!fs.existsSync(fp)) return sendJson(res, 404, { ok: false });
      res.writeHead(200, { 'Content-Type': 'application/octet-stream', 'Content-Disposition': 'attachment; filename="' + file + '"', 'Content-Length': fs.statSync(fp).size });
      return fs.createReadStream(fp).pipe(res);
    }
    if (p === '/api/master/audit-bundle' && req.method === 'GET') {
      if (!ownerOnly()) return sendJson(res, 403, { ok: false });
      const bundle = { house: 'THE MINT', build: BUILD, exportedAt: new Date().toISOString(), chainVerify: verifyChain(), howToVerify: 'Start from prev = GENESIS. For each receipt in order, recompute sha256(prev + "|" + seq + "|" + at + "|" + kind + "|" + JSON.stringify(data)) and confirm it equals the receipt hash. The final hash must equal chainHead. Restoring this house = placing this state back at the state file path and rebooting; the owner key reconciles from the environment.', state };
      res.writeHead(200, { 'Content-Type': 'application/json', 'Content-Disposition': 'attachment; filename="the-mint-audit-bundle.json"' });
      return res.end(JSON.stringify(bundle, null, 2));
    }
    return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That door does not exist in this house.</p>'));
  } catch (e) {
    return sendJson(res, 500, { ok: false, error: 'The house stumbled: ' + e.message });
  }
});

/* ---------------- keeper loop: session sweep + monthly allotments ---------------- */
setInterval(() => {
  try {
    const now = Date.now();
    state.sessions = state.sessions.filter(s => s.expiresAt > now);
    for (const m of state.members) maybeMonthlyGrant(m);
    save();
  } catch (e) { /* the keeper never dies on a bad loop */ }
}, 5 * 60 * 1000);

/* ---------------- boot seed — KEEP THE ROLL discipline ----------------
   The owner follows the MINT_OWNER_KEY environment value on EVERY boot
   (the SERUM fix), so a redeploy can never lock the owner out or strand
   the house under a forgotten key. A fresh seed (wiped disk) restores the
   owner + house-default settings and names itself in a genesis receipt.
   What a diskless restart cannot restore — members, books, files, chain —
   is documented in the Command Deck, not hidden. */
function bootSeed() {
  /* BUILD .25 ONE-TIME LANDING: a living state's stored config
     predates this build (test mode ON, price placeholder 0). On
     the first .25 boot only, land Steven's 2026-12-02 order —
     test mode OFF, $9.99/month, affiliate rates at their defaults —
     and strike it on the chain. The legA25 flag makes it one-time:
     later deck changes stand untouched. Fresh genesis states get
     the same values from defaultConfig() itself. */
  if (state.config && !state.config.legA25) {
    state.config.testMode = false;
    state.config.membershipPriceCents = 999;
    if (state.config.affiliateSalePercent == null) state.config.affiliateSalePercent = 10;
    if (state.config.affiliateMembershipPercent == null) state.config.affiliateMembershipPercent = 10;
    state.config.legA25 = true;
    receipt('settings-changed', { keys: ['testMode', 'membershipPriceCents', 'affiliateSalePercent', 'affiliateMembershipPercent'], note: 'Build .25 landing (Steven order 2026-12-02): out of test mode, membership $9.99/month, affiliate program live at 10%/10% of house-side amounts. PayPal address slot untouched — it stands as it stood (empty unless the deck set it).' });
  }
  for (const m of state.members) ensureRefTag(m);
  const envKey = process.env.MINT_OWNER_KEY;
  const existingOwner = state.members.find(m => m.role === 'owner');
  if (envKey && existingOwner && existingOwner.keyHash !== sha(envKey)) {
    existingOwner.keyHash = sha(envKey);
    existingOwner.keyId = sha(envKey).slice(0, 10);
  }
  if (existingOwner) {
    let touched = false;
    if (existingOwner.name !== FLAGSHIP_NAME) { existingOwner.name = FLAGSHIP_NAME; touched = true; }
    if (existingOwner.slug !== FLAGSHIP_SLUG) { existingOwner.slug = FLAGSHIP_SLUG; touched = true; }
    if (!existingOwner.bio) { existingOwner.bio = FLAGSHIP_BIO; touched = true; }
    if (touched) saveNow();
  }
  for (const m of state.members) ensureSlug(m);
  if (!Array.isArray(state.originals) || state.originals.length !== ORIGINALS_SEED.length) {
    state.originals = buildOriginals();
    if (state.seededAt) { receipt('originals-seeded', { count: state.originals.length, restored: true, note: 'The catalog originals registry restored whole from the pinned seed (Phase 7).' }); restoreEditions(existingOwner); saveNow(); return; }
  }
  if (state.seededAt) { if (existingOwner) { if (existingOwner.email !== OWNER_EMAIL) { existingOwner.email = OWNER_EMAIL; receipt('owner-email-tied', { member: existingOwner.id, note: 'The owner record\u2019s email re-tied to the Gatekeeper account email so the hub arrival lands on the owner record.' }); } restorePinnedBooks(existingOwner); restoreEditions(existingOwner); } saveNow(); return; }
  let owner = existingOwner;
  if (!owner) {
    if (envKey) {
      owner = { id: newId('m'), name: OWNER_NAME, email: OWNER_EMAIL, keyId: sha(envKey).slice(0, 10), keyHash: sha(envKey), role: 'owner', status: 'OWNER', createdAt: Date.now(), credits: 0, membership: { status: 'active', grantedMonth: '' } };
      state.members.push(owner);
    } else {
      const made = createMember(OWNER_NAME, OWNER_EMAIL, 'owner');
      made.member.membership = { status: 'active', grantedMonth: '' };
      owner = made.member;
      console.log('THE MINT owner key (shown once): ' + made.keyValue);
    }
    receipt('member-born', { member: owner.id, keyId: owner.keyId, role: 'owner' });
  }
  owner.name = FLAGSHIP_NAME; owner.slug = FLAGSHIP_SLUG; owner.bio = FLAGSHIP_BIO;
  /* The owner's house identity is tied to his Gatekeeper account
     email (build .21): the membership pass links a hub arrival to
     a house record BY EMAIL, so the owner record must carry that
     email on every boot — if a restored state ever drifted, the
     tie is re-struck here, and his one hub sign-in is his Mint
     owner sign-in. No credential is touched by this line. */
  if (owner.email !== OWNER_EMAIL) { owner.email = OWNER_EMAIL; receipt('owner-email-tied', { member: owner.id, note: 'The owner record\u2019s email re-tied to the Gatekeeper account email so the hub arrival lands on the owner record.' }); }
  receipt('house-seeded', { owner: owner.keyId, note: 'THE MINT opened. Settings at house defaults; membership in test mode until Steven sets the price and PayPal is live.' });
  receipt('flagship-seeded', { slug: FLAGSHIP_SLUG, name: FLAGSHIP_NAME, catalog: FLAGSHIP_CATALOG.length, note: "Steven E. Hall's flagship profile + catalog seed — boot-pinned, returns whole after any genesis reseed. Catalog lists only books whose Payhip URL is on record." });
  restorePinnedBooks(owner);
  restoreEditions(owner);
  receipt('originals-seeded', { count: state.originals.length, note: 'The catalog originals stand on the registry from genesis — every fingerprint computed from the real master recording and pinned in the seed, so every reseed restores the registry whole (Phase 7, completed 2026-12-01: the assemblies minted from their assembled volume files and the last cover-only singles from their masters — every standing entry is minted).' });
  state.seededAt = Date.now();
  saveNow();
}

/* Boot: the vault gets first look at a wiped disk — if it holds a
   backup, the state file (and member files) are restored BEFORE
   loadState reads anything, and the house wakes with its members
   whole. With the vault off this is the boot it always was. */
(async () => {
  try { await vault.restore(); } catch (e) { console.error('[vault] restore threw:', (e && e.message) || e); }
  loadState();
  bootSeed();
  vault.start();
  server.listen(PORT, () => console.log('THE MINT build ' + BUILD + ' listening on ' + PORT + ' · members ' + state.members.length + ' · receipts ' + state.receipts.length + ' · chain ' + (verifyChain().ok ? 'INTACT' : 'BROKEN')));
  /* Membership pass (build .20): warm the hub-terms cache so the
     front door can speak its armed copy from the first visit. */
  gkTerms();
})();
process.on('SIGTERM', async () => {
  try { await vault.finalBackup(10000); } catch (e) { /* exit regardless */ }
  process.exit(0);
});
