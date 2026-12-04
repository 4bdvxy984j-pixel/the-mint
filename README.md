# THE MINT — the audiobook foundry (Hallsenterprise)

A single-file Node house (zero dependencies, Node >= 18). Members subscribe,
earn monthly credits, and commission audiobooks from written instructions.
Production is worked by the house from the owner Command Deck (`/master`).
Every delivered book is minted one-of-one: the SHA-256 fingerprint of its
MP3 is struck onto the house's hash-chained receipt ledger with its creator,
its edition (1 of 1), and every later change of owner. Anyone can verify a
mint at `/verify`. Members may list books on the Community Shelf (`/store`);
listings need owner approval; a claim holds the sale in the deck until the
owner confirms the PayPal payment actually landed — only then does ownership
transfer on the chain and the creator's 50% of the landed amount accrue.

VELVET REQUIEM PREMIERE (build 2026.12.04.31, 2026-12-04):
a new musical takes its shelf. Hold Still — Velvet
Requiem: Season 1, Episode 1 (18+), Steven's erotic
horror musical, published on Payhip at $5 and verified
live — is minted here as a 1-of-1 Original from its
real master (SHA-256 cfcbb128…, 45:03) with its numbered
edition of 100 and its real cover, opening an eighth
shelf section for the new show. The catalog stands at
87; the registry at 106 Originals and 107 editions.
Nothing else moved.

CATALOG COMPLETENESS, CORRECTED (build 2026.12.03.30, 2026-12-03):
one field from build .29 set right the same night. Where the
Toro Warms joined the shelf carrying the inVolume mark — the
build .19 repair switch that presents a single as living only
in its volume — but its own Payhip page is verified live at $5,
so the mark came off: its page now sells the single itself, at
its own price, through its own route, like every other live
single on the shelf. Its place inside Kanawa Volume One stands
untouched in the volume's own contents and gallery. Nothing
else moved.

CATALOG COMPLETENESS (build 2026.12.03.29, 2026-12-03, Steven's
order — "Make sure all of my audiobooks are listed under here"):
a full recount of the flagship shelf against the house's sources
of truth (the November production manifest, the horror and erotic
topics logs, the production folders, and the live Payhip store).
Two verified-live singles take their shelf places. WHERE THE
TORO WARMS (qgfWM, Kanawa Book 1) — live on Payhip at $5, its
Original minted in build .17, standing until now only as a cover
inside Kanawa Volume One; it joins the catalog as a single with
its blurb from its production record — the shelving builds .14
and .17 named as the weekly update's work, completed tonight on
Steven's order. STAY THE NIGHT (iQGSy) — the Crimson Cabaret's
premiere episode, live on Payhip at $5 since 2026-12-01 and
never shelved here; minted tonight as a 1-of-1 Original from
its real master (SHA-256 74228720…, 65,209,920 bytes, 45:17)
with its numbered edition of 100 and its real cover, opening a
seventh catalog section for the new show. The catalog stands
at 86 (Horror 25, Erotic 26, Starlight 6, Velvet 5, Cabaret 1,
Volumes 20, Bundles 3); the registry at 105 Originals and 106
editions. Ten further candidates stand UNRESOLVED in the
completeness record (~/workspace/the-mint/catalog-completeness-
2026-12-03.md): the text fetcher serves only pre-deletion
crawls for their Payhip pages, so no live verdict could be
taken from here — each carries its drafted shelf entry and the
exact live-page check that settles it. Nothing else moved: no
price on any standing listing changed, the $9.99 membership
and the 50% creator split stand, the upload door and the Maker
are untouched.

CREATOR PAYPAL PAYOUTS (build 2026.12.03.28, 2026-12-03, Steven's
order): every creator record carries the creator's own PayPal
address, set on their profile under the plain words "Your PayPal
— where your 50% gets paid". When the owner confirms a sale, the
payout record (the sale, its earnings entry, and the
sale-completed chain receipt) names that address; the Command
Deck shows it beside the member and beside the held sale. A sale
confirmed for a creator with no address on file records the
payout as missing — plainly, never invented.

MEMBER REMOVAL DOOR (finishing run, 2026-12-03): the Command Deck
can strike a member from the roll — owner-only, refused for the
owner record itself, struck on the chain as a member-removed
receipt, with the member's sessions ended in the same stroke.
First used to remove the vault drill's test member.

Every member also keeps a public creator profile (`/creator/<slug>`):
profile picture (uploadable, or a monogram), an author description, and
their store — their listed Mint books with covers, prices, and mint
badges. The flagship profile (`/creator/steven-e-hall`) is Steven
E. Hall's, boot-seeded with his verified photo and his own catalog:
every one of his books whose Payhip page is on record in the house's
logs, each buying through its own Payhip page (checkout on Payhip;
Payhip settles to his PayPal).

STEVEN'S PAYHIP LAW (2026-11-29, final word): Payhip listing is the
standard store route for member books — every deck-approved member book
gets a Bridge pack (creator credited by name, mint fingerprint in the
pack, title-named MP3); a Payhip sale is recorded in the deck so the
creator's 50% of what lands is struck on the chain. The one standing
fence: member books are INDIVIDUAL Payhip products only — never inside
any Payhip subscription/membership/pass (those carry Steven's catalog
only).

BRING YOUR OWN WORK — THE UPLOAD DOOR (build 2026.12.03.27,
2026-12-03, Steven's order): a second creator door beside the
Maker. A signed-in creator uploads a work they finished
elsewhere — an audiobook MP3, an EPUB ebook, or a PDF ebook,
up to 700 MB — and it skips the production queue entirely: no
commission, no credits, no wait. The file travels in chunks
(POST /api/upload/begin → /api/upload/chunk → /api/upload/finish,
with /api/upload/status for resume and /api/upload/abort), is
verified whole and by its first bytes, and only then is state
touched: an MP3 first receives the same house title-card stamp
every made book carries; an ebook is minted byte for byte as
delivered. The mint is the house's own — SHA-256 fingerprint,
a book struck 1 of 1, its numbered edition of 100, a
'book-minted' receipt with source 'upload'. At the creator's
own price the work enters the Community Shelf listing flow
exactly like a made book (house approval, then the Payhip pack
from buildMemberPack, format-aware since this build), on the
standing terms (the creator keeps the house split of what
lands). A failed, short, mislabelled, or abandoned upload
leaves nothing behind: no book, no listing, no file. The door
stands at /upload, linked from the nav, the Maker, and My
Library, in Steven's words: "Upload your own work — already
finished? Skip the maker." Numbered copies are struck in audio
only; an ebook edition stands registered but refuses copy
issue in plain words. Proof: proofs/proof-mint.mjs carries a
39-assertion upload section (334 passed / 3 pre-existing
Payhip-URL failures).

THE JOIN CONFIRMATION (build 2026.12.02.26, 2026-12-02, Steven's
addition to Leg A): every join now ENDS at a member-facing
confirmation page (`/joined`) that tells the new member, in one
place, four things: (1) they are now a member of The Mint;
(2) their standing/rank — hub rank for a Gatekeeper-linked
member, or this house's own membership standing — worded
honestly about payment: while the house PayPal address slot
stands empty, paid checkout is not open, nothing has been
charged, and the confirmation says exactly that instead of
claiming a paid membership; (3) where their profiles live —
their Mint profile (My Library, `/profile`) and their master
profile, My Gatekeeper — My Account, both linked; (4) their
personal referral link and QR code, with the one-line affiliate
truth (one level only, house-funded, no income promised). A
member who joins through a referral link lands on the same
confirmation, with their referrer named on it. A welcome banner
stands on every page until the member has seen their
confirmation, so a hub-born join — whose browser rides the
Gatekeeper landing — is greeted by it on arrival. The QR route
gained an `?inline=1` mode so the confirmation can show the QR
image itself, not only the download.

QR CODES + THE AFFILIATE PROGRAM + OUT OF TEST MODE
(build 2026.12.02.25, 2026-12-02, Steven's order): every catalog
book page and every member book page carries a downloadable QR
code (PNG, drawn by the house's own vendored encoder in qr.js —
zero new dependencies) encoding that book's Mint URL with the
book owner's referral tag appended (?ref=<tag>); every member
and creator carries a personal QR encoding their Mint shelf URL
with their own tag, downloadable from their profile and their
creator page. THE AFFILIATE PROGRAM: one level only — a referrer
earns on their own direct referrals, never on
referrals-of-referrals — and every reward comes from the HOUSE
share, never the creator's cut. A sale a referred member drives
pays the referrer 10% of the house's share of that sale; a
referred member going paid pays the referrer membership credit
of 10% of the membership price; both rates live in ONE config
constant each (affiliateSalePercent / affiliateMembershipPercent,
deck-changeable) and every credit is an entry in the affiliate
ledger on the referrer's member record, struck on the chain as
affiliate-credit. Attribution is first-touch: a ?ref= visit
plants a 30-day mint_ref cookie (redirecting to the clean URL);
a later signup or purchase reads it. The public copy states the
one-level, house-funded terms plainly — no pyramid language, no
income promises. OUT OF TEST MODE: membership stands at
$9.99/month (membershipPriceCents 999, deck-changeable in the
one config slot), landed on living states by a one-time boot
migration (config.legA25) that strikes a settings-changed
receipt. The Mint's own PayPal address slot stands EMPTY as it
stood — while it is empty, POST /api/membership/checkout and the
profile's paid card degrade honestly: the member is told plainly
that paid checkout is not open yet, and no charge is faked. The
deck's POST /api/master/membership/activate is the
confirmed-landing door (money first, then standing — the
held-sale pattern) and fires the membership affiliate credit.
HUB STANDING: a signed-in hub member's Gatekeeper rank is
recognised and displayed on their Mint profile (PAID shows as
PAID standing with its multiplier); recognition is NOT
auto-enrollment — the first-visit rules panel still stands
between a hub arrival and entry, per Steven's ruling that
members live where they choose. Proofs: the suite grew 14 Leg A
assertions (286 passed against 272 at the .24 baseline; the same
3 pre-existing buy-route failures stand, untouched).

PUSH-BUTTON SIGN-IN (build 2026.12.01.22, 2026-12-01): the
sign-in standard Steven ordered — nobody is expected to
remember a member key. The sign-in card headlines Face ID /
passkey at the Gatekeeper (one tap, then this device is simply
in), email + password stands second, and the member key is
RECOVERY ONLY: its form lives behind "Lost access? Use your
member key", its join-time showing is framed as a recovery key,
and after a join or first sign-in a hub-linked member is
offered the one-tap nudge ("Make this device one-tap") with a
dismissal that sticks. Keys still mint, still work, still
re-mint on revocation — they are just never the front door.

MY MEMBERSHIP (build 2026.12.01.21, 2026-12-01): the standard
My Membership button stands in the nav on every page — signed
out it leads to the Gatekeeper sign-in, signed in to the
member's master profile. A hub member arriving with no standing
here is shown the house rules once, before entry: the rules are
read signed from the hub's registry, with this house's own words
as the fallback; the Mint has no priced pass, so its panel is
rules + Enter, stated plainly. The owner record's email is
re-tied to the Gatekeeper account email at every boot, so the
owner's hub arrival lands on his owner record — no duplicate
member is ever minted for him, and no credential is touched.

THE MEMBERSHIP PASS (build 2026.12.01.20, 2026-12-01): the one
Gatekeeper membership reaches The Mint, last of the houses, in
the same shape its siblings carry. While GK_MEMBERSHIP_SECRET
stands in this service's environment AND the hub's signed terms
answer carries the device-cookie features, the house arms:
sign-in (password and Member Key) relays server-to-server to
the hub's auth door and the browser lands back here through the
hub's device-cookie landing; the join form relays to the hub's
signup door — joining here mints the ONE hub account, never a
house-local one, and a duplicate email is refused cleanly;
signed-out visits to member pages bounce once through the hub's
SSO check and arrive signed in on the device cookie (or carry a
guest marker and are served as guests); hub-born sessions carry
a device id and a 15-day half-life re-check, with a forced
re-check before a credit spends — a device signed out at the hub
dies here too; the monthly allotment for a hub-linked member is
the house base times the multiplier the hub's terms gave their
rank (read live, never hard-coded; the hub's ADMIN null lands at
the top meter, x10, and the receipt says so); GET /__gk/standing
answers the hub's profile read, house-secret gated and signed.
Unarmed, every door behaves exactly as before this build.
Steven's volume rule rides in the same build: POST
/api/master/volume-sale (keeper only) records a volume sale and
mints the buyer a numbered copy of the volume plus a copy of
every book inside it — each stamped only from a hash-proven true
master (attached, or by fenced path for a volume's oversized
assembled master) and reported honestly per book (issued /
master-not-attached / master-mismatch / no-edition /
edition-complete / spoken-line-required). Copies land in the
registry and the buyer's library like any other copy. Known
registry gap, named not hidden: 39 codes inside standing
volumes hold no minted Original (dead October singles,
volume-only titles, Chain parts, pulled episodes) and so hold
no edition — their copies report no-edition until the registry
mints those Originals from their masters. The Mint's payments
stay SEPARATE (Steven's standing exception): this pass touches
membership only; config.paypalEmail stands prepared and empty,
for Steven to set, exactly as before.

LINK REPAIR (build 2026.12.01.19, 2026-12-01): the evening
all-sites link sweep found 45 standing singles whose Payhip
pages are gone — 31 deleted by the Dec 1 store launch running
on stale wording, 14 by the October cleanup — while their Mint
catalog pages still offered a $5.00 "Buy on Payhip" button
into Payhip's 404. Each of the 45 seed entries now carries an
"inVolume" mark naming the live volume the book lives in;
those pages say plainly that the single is no longer sold on
its own, show the volume's real price ($9.99), and their buy
button buys the volume. The seed keeps each single's own
record, dead Payhip URL and all, in the audit-mark pattern.
No other page or link changed; the other 39 Payhip links on
the house were verified live the same evening.

VOLUME COVERS — ALL OF THEM, ALWAYS (build 2026.12.01.18,
2026-12-01): Steven's phone screenshot caught broken cover slots
in the Kanawa V1 gallery ("Nine Covers" and the fifth slot
rendering empty) and his order followed: a volume shows EVERY
cover it holds, complete and actually loading, wherever it is
presented. The defect: /catcover served only standing codes and
volume-only titles, so 38 member covers — withdrawn November
singles, the dead October books inside the October and Lady's
Feet volumes, the Chain parts inside their bundle, pulled
musical episodes inside the box sets — answered 404 inside their
own volumes' galleries while the volume is sold as holding those
books. The route now also serves any code a standing assembly
holds (VOLUME_MEMBER_CODES). A withdrawn single's own catalog
page stays withdrawn — 404, unlinked, unsearchable; only its
cover art serves, inside the standing volume that holds it. The
proof suite now sweeps all 25 assemblies: every gallery renders
every member cover (113) and every cover loads as a JPEG.
Proofs: 275 passed, 0 failed.

EVERYTHING MINTED (build 2026.12.01.17, 2026-12-01): Steven's order
that day — "Make everything on the mint be minted." The registry
is complete: 104 Originals, 105 editions, and every one of the 84
standing catalog entries carries a minted 1-of-1 Original and its
numbered edition of 100. The 25 assemblies (five Lady's Feet
volumes, five October horror volumes, five November horror
volumes, five Kanawa volumes, the Halloween and Thanksgiving
bundles, the Chain bundle, and the two Season 1 box sets) were
minted from the actual assembled volume file: each volume's books'
master recordings assembled in order into the single file The Mint
delivers (one ID3 head — the volume's title, artist Steven E. Hall
— over the books' tag-stripped audio, the house's own construction),
SHA-256 fingerprinted, the assembled files kept in
~/workspace/the-mint/assembled-volumes/. Registry entries for
assemblies are flagged (a: 1) and their pages and /verify panels
say plainly that the Original is the volume itself. The five
November singles that stood only as covers (Where the Toro Warms,
Do Not Stir, The Hour She Stopped Listening, The Murmur She Would
Not Name, Seven Miles Inland) were minted from their real masters;
they still stand only as covers — shelving them as singles remains
the weekly update's work. Every master behind an existing Original
was re-verified by hash where the seed carried one (four were found
by byte-size + hash after title matching failed; the last eleven
October masters were proven by their folders' own title cards and
runtimes matching the catalog to the second). The standing gap
named in the Phase 7/8 and build .14 entries below is CLOSED.
Proofs: 272 passed, 0 failed.

THE MEMBER VAULT (build 2026.12.01.16, 2026-12-01): the cure for
the house's oldest wound, built on Steven's audit order. The .15
redeploy proved the wound once more, on the record: a test member
with a queued commission stood on the live house before the push
(members 1) and was gone after it (members 0; its key and password
both refused). The vault (vault.js, the Velvet Reel's pattern
widened to the whole member side) backs the state file and every
member book/copy file up to a PRIVATE GitHub repo after every
change — debounced, with a shutdown backup on SIGTERM — and a
genesis boot restores them whole before anything seeds, so
members, books, listings, sales and the chain survive redeploys.
Member data goes ONLY to the private vault repo, never to this
public repo. The vault is env-gated: it wakes when
MINT_STATE_TOKEN is set in this service's Render environment (a
fine-grained GitHub token scoped to the private the-mint-state
repo, Contents read & write, nothing else; MINT_STATE_REPO may
override the repo name). Until Steven sets it, /api/version
reports vault.enabled: false and the house behaves exactly as
before — the deck's persistence note says all of this plainly, in
both states. Proven locally end to end before shipping: against a
stub GitHub Contents API over real HTTP, a member + commissioned,
delivered, listed book survived a full runtime-dir wipe and
restored whole (signin, library, streaming audio hashing to the
mint fingerprint, listing, chain intact).

AUDIT & REPAIR (build 2026.12.01.15, 2026-12-01): on Steven's order
("make sure that the mint works correctly... test everything out"),
a full audit of the public surface and member flows ran against the
live house. One copy fault found and fixed house-wide: the fifteen
withdrawn November singles still said the singles "live only in
Ember" — stale since Steven's Dec 1 amendment (The Mint carries the
catalog now; Ember's audiobook side is closed). The seed audit
notes, the /verify panel, the edition registry, and the deck's
flagship card now say the record stands in The Mint, which carries
the catalog now. The redeploy this build rode in on also served as
the persistence test: see the build record — member state did not
survive it (the known free-tier wound), and the cure is built as
build .16 (the member vault), awaiting Steven's vault credentials.

THE VOLUMES LAND (build 2026.12.01.14, 2026-12-01): on Steven's
order ("And the mint too"), tonight's Payhip volumes join this
shelf — November's five Daily Horror volumes and five Kanawa
volumes, What the Silence Filed — The Complete Chain bundle, and
the Starlight Diner and Velvet After Midnight Season 1 box sets —
plus the five October horror volumes that were live on Payhip but
had never been shelved here. Every one of the eighteen routes was
verified live on Payhip (title, price, in-stock, running time)
before it was added. The catalog stands at 84 (Horror 25, Erotic
25, Starlight 6, Velvet 5, Volumes 20, Bundles 3) of 123 in the
seed. Each volume shows all its books' covers — on its card and
in its "Inside this volume" gallery — including books that stand
only inside a volume: fourteen cover-only records join the two
the house already held, among them The Hollow Tithe — Author's
Edition, which never had a standalone product and carries a data
key, not a code. Inside Kanawa Volume One, the book at DntoX
stands under its true name, Do Not Stir — the name its live page
carries (the seed's MISMATCH record is untouched). The volumes
section is renamed "Collections & Volumes": it now holds four
lines, not one collection. The registry is untouched (74
originals, 75 editions): no volume carries an Original — no
assembled single-file volume master exists on record for any of
them, so each reads "Original not yet minted," the standing gap,
named not filled. Five November singles live on Payhip stand
here only as covers inside their volumes (Where the Toro Warms,
Do Not Stir, The Hour She Stopped Listening, The Murmur She
Would Not Name, Seven Miles Inland); shelving them as singles
is the weekly update's work. Proofs: 262 passed, 0 failed.

SINGLES-LAW CORRECTION (build 2026.12.01.13, 2026-12-01): Steven's
monthly singles law — a month's singles stand everywhere during
their month; at month's end they come down from Payhip and from
this shelf, and Ember is their only home; singles linked by any
promo ever drafted stay live. Fifteen November singles carried no
promo link; their Payhip pages were deleted on 2026-12-01 (store
230 → 213) and they are marked REMOVED in the catalog seed, in the
Phase 5 audit-mark pattern: off the shelf, out of the sections and
search, /catalog and /catcover answering honest 404s, the seed
keeping their full record. The catalog stands at 66 (Horror 25,
Erotic 25, Starlight 5, Velvet 4, Volumes 5, Bundles 2) of 105 in
the seed. Their minted Originals and numbered editions STAY on the
registry (74 originals, 75 editions) — withdrawing a book from sale
does not unmint it — but their /verify, card, and edition surfaces
no longer link to the withdrawn catalog page or claim Payhip
sales; the withdrawal is named on each. Two further Payhip
deletions (pLkfU, StWeD) were never in this catalog. Proofs:
249 passed, 0 failed.

PHASE 8 (build 2026.11.29.9): NUMBERED EDITIONS OF 100, THE STAMP
& THE MINT CARD. Every book with a minted Original now carries a
NUMBERED EDITION of 100 copies (Steven's chosen default; the deck
can set a size before copies issue, and afterwards it may grow but
never shrink below the issued count — every change chain-logged).
Copies issue only from the Command Deck, in order, never reused:
the house stamps the copy's number INSIDE the delivered MP3 (an
ID3 COMM frame + a dedicated MINT-COPY frame, both carrying the
number and the Original's fingerprint), fingerprints the stamped
file, and writes the copy on the chain under its keeper. An
optional spoken stamp (per-book deck toggle, default OFF) prepends
a rendered "Copy number N." line; the stamped hash covers the
final file. /verify resolves copy hashes ("COPY No. N of 100 of
'<title>' — stamped from the Original — held by <keeper>"), and
every edition has a public registry page at /edition/<key>.
Catalog editions live in the pinned seed (EDITIONS_SEED), so a
reseed restores them whole — pinned copies return with their
stamped files and are never re-issued. THE MINT CARD: every
Original and every copy wears a certificate card rendered from
the registry (cover, title, creator, standing in gold,
fingerprint, minted date + receipt, CURRENT keeper, /verify
address) on its book page, in its keeper's library, and at
/card/<ref> — downloadable as a PNG the house draws itself
(zero-dependency PNG encoder + ffmpeg-decoded cover art).
Honesty fence, stated on the edition surfaces: numbered, stamped
copies exist only where THE MINT delivers the file — Payhip
copies remain ordinary, unnumbered prints.
ADDED ORDER (Steven, same night, from his phone): A BEAUTIFUL
BOTTOM — the shared footer is now the house's floor on every
page: a deepened panel tone, the brass wordmark, the house line,
the footer links as ghost pills on the house button system
(44px targets, copper on hover, tidy wrap on phone), a quiet
Gatekeeper note (the house is enrolled on its own gate), the
build stamp small and quiet, and generous bottom padding.

PHASE 9 (build 2026.11.29.10): THE CARD IN ELEGANT SERIF. The
Mint Card PNG's lettering — drawn until now in an engraved 5×7
hand font — is set in Gelasio, the metric twin of Georgia (the
serif the house's own pages wear), rasterized by the house's
own TrueType engine in card-type.js: real glyph outlines,
coverage-accurate anti-aliasing, GPOS kerning as the font
carries it, Bold display for the brand, title, and the gold
standing line, letterspaced caps for the labels, clean Regular
values — same canvas, same frame, same registry-drawn data.
Gelasio is Copyright 2022 The Gelasio Project Authors, SIL
Open Font License 1.1 (CARD-FONT-LICENSE.txt); the subsets
embedded in card-type.js were made with fontTools from the
project's official static TTFs. The 5×7 engine remains in
server.js only as a fallback should card-type.js fail to load.

WEEKLY CATALOG UPDATE 1 (builds 2026.11.30.11–.12, 2026-11-30): THE
FIRST RUN OF THE WEEKLY LAW. Steven's standing order (2026-11-30):
the catalog recounts against the live Payhip store every week; new
singles join in release order inside their lines, a month's volume
follows its singles, and singles AND volumes are limited — numbered
editions of 100. Seven books verified live on Payhip joined this run:
What the Silence Filed — Part 1 (xqNYe, Horror #47), Starlight
Diner Episodes 7–8 (Nx1mk, XhT9D), Velvet After Midnight Episodes
7–8 (lKpLz, A5NSt), and The Sunday Train (YWMjV, found live on a
fresh crawl during the recount — it had never been added). Later
the same night, What the Silence Filed — Part 2 (HY5Nu, Horror
#48) joined it — pulled forward from its December 1 staging and
verified live the hour it published, so The Chain stands complete
in two parts. Each was
hashed from its real master on this machine and minted as a 1-of-1
ORIGINAL with its own true mint date (the seed's new `m` field), so
the registry stands at 74 originals and 74 numbered editions of 100;
the catalog stands at 81 (Horror 29, Erotic 29, Starlight 8,
Velvet 8, Volumes 5, Bundles 2) of 105 in the seed. THE VOLUME
SHOWS ALL THE COVERS: every volume and bundle now displays the
covers of all the books inside it — a strip on its catalog card and
an "Inside this volume" gallery on its page — contents taken from
each volume's own blurb, never guessed. Two held books are not
catalog singles anymore (mJd7l "What the Chalk Remembers", lwKs6
"One Sandal for the Crossing"); their covers stand in their volumes
from catalog-data.js alone, and /catcover serves a cover only for a
standing book or a volume-held one — a removed book's own cover
still does not serve. THE VOLUME-EDITION GAP, NAMED: no assembled
single-file volume master exists on record for any of the seven
volumes/bundles (each download is its books' separate MP3s), so no
volume Original or edition could be struck — the volumes' pages
keep reading "Original not yet minted" until an assembled volume
file exists. Also this run: The Coast That Would Not Close (FqLd6)
running time corrected to its master's true measured 58:09 (it read
5:56; its fingerprint and seconds were already right), and the
fourteen UNVERIFIABLE routes from the Phase 5 audit were re-checked
— the fetcher still serves only its Oct 29–31 crawls for every one,
so no fresh verdict could be taken and their marks stand unchanged.

PHASE 7 (build 2026.11.29.7): EVERY COPY SHOWS ITS ORIGINAL — PLUS
ONE BUTTON LANGUAGE AND EVERY KIND OF STORY. Steven's order: wherever
a copy is, the minted original is listed beside it. 67 of the 74
standing catalog books had a real master MP3 on this machine; each was
hashed (SHA-256) and minted as a 1-of-1 ORIGINAL on the house chain,
owner Steven E. Hall, from a pinned boot seed (ORIGINALS_SEED) so the
registry restores whole after every reseed. The 7 with no single
master file (the five Lady's Feet volumes, the two Complete Bundles)
carry no fingerprint and honestly read "Original not yet minted."
Every catalog page carries a THE ORIGINAL panel (fingerprint, edition,
owner, status, Verify link); member book pages carry the same panel,
and a buyable original states "YOU ARE BUYING THE ORIGINAL" with
fingerprint + keeper + history before purchase; Payhip buy areas say
plainly "This is a copy." Payhip Bridge packs now include a standard
THE ORIGINAL block (fingerprint + verify URL) — packs only; no live
Payhip product was edited. Buttons: ONE system house-wide (copper
gradient primary, ghost secondary, danger for destructive deck
actions, hover lift, active press, visible focus rings, 44px targets,
52px wizard nav). And "Every kind of story": a browse-by-kind gallery
(shelf kinds with true live counts + the Maker's 11 made-to-order
kinds, preselecting at /make?genre=) on every book page, the door,
and the flagship store.
URGENT ADDITION (build 2026.11.29.8): THE FIRST MINTING IS PINNED
TO THE SEED. The flagship's own commissioned book (minted live on
build .6, fingerprint bace688d…, listed on the Community Shelf at
$5.00) was born on a diskless life; it now stands in PINNED_BOOKS in
server.js with its masters in pinned-media.js, and every reseed
restores the order, the book with its true mint fingerprint, the
owner's library holding, the approved listing, and the delivered
audio + cover files themselves — the delivered file rebuilt by the
house's own ID3 construction and hash-checked against the mint
fingerprint at restore time.

PHASE 6 (build 2026.11.29.6): THE MAKER, BEAUTIFULLY PLACED — AND
SIMPLE. Steven's design law: "easy and simple enough a kid can use it,
but it makes beautiful things." The Maker is now the heart of the
house: a spotlight section on the front door (above the catalog) and a
copper pill in the nav on every page, for members and visitors alike.
At `/make` a member is met by five easy steps of big tappable cards —
1 What kind of story? (genre cards) · 2 What's it about? (working
title + the big story box, with tappable starter ideas and rotating
plain-words placeholders so nobody faces a blank page) · 3 How should
it sound? (voices in plain names — The Warm Storyteller, Storyteller
& Friends, The Full Company — plus the feel, in chips or your own
words) · 4 How long? (A Short Tale / A Full Story / A Big Adventure,
in the house's own stated lengths, mapped to the same credit tiers) ·
5 Make my book (a recipe-card review: the cost as a sentence — "This
book costs 3 credits — you have 10" — the honest wait as a sentence,
the one-of-one certificate in plain words, and the house rule as one
warm sentence). Submitting lands on a beautiful "Your book is being
made" page with the member's title in display type and their recipe.
The cards only fill hidden inputs of the same field names — the POST
to /api/commission is byte-identical in shape to Phase 1, and the
full desk form stands one tap away ("Prefer the full form?") with
nothing lost. Visitors see the same desk beautifully (fields
disabled) with the five steps previewed and a join invitation —
never a bare wall. The word "blockchain" appears nowhere on the
member surface. Proofs: 141/141.

PHASE 5 (build 2026.11.29.5): THE BUY-ROUTE AUDIT. Every one of the 98
seed routes was checked against its live Payhip page on 2026-11-29
(fresh crawl: page resolves, title matches, price + InStock). Verdicts:
60 LIVE-VERIFIED, 23 DEAD (404, each confirmed twice), 1 MISMATCH (the
route's live page is a different book), 14 UNVERIFIABLE (the fetcher
returns only its Oct 29–31 cached crawl for them; a fresh crawl could
not be obtained — a failed check is not a death verdict, so they stay
standing). DEAD and MISMATCH entries stand OFF the live catalog: the
seed in server.js is now FLAGSHIP_CATALOG_SEED, each removed entry
marked with its verdict + date, and the live catalog (74 books:
Horror 27, Erotic 28, Starlight 6, Velvet 6, Volumes 5, Bundles 2;
theme chips now Cosmic Horror 8, Lady's Feet 14, Food 19, the rest
unchanged) is the seed filtered on those marks — a removed book
returns the day a true link verifies. Full per-book table in
BUILD-RECORD-2026-11-29.md.

PHASE 4 (build 2026.11.29.4): SECTIONS, SEARCH & THE FULL SHINE. The
public catalog (front door + flagship store) stands in six headed
sections by type — Horror — Daily Dread (39), Erotic (40), Starlight
Diner — The Musical (6), Velvet After Midnight — The Musical (6),
Collections & Volumes — The Lady's Feet Collection (5), Complete
Bundles (2) — each with its count, series in episode/volume order,
horror and erotic newest first by the record's date/number. A public
search menu (no sign-in) offers text search across titles, themes, and
the books' own record blurbs, tap-to-filter theme chips drawn only
from themes on record (Halloween 3, Thanksgiving 3, Cosmic Horror 20,
Sound Horror 21, Lady's Feet 25, Food 20, Musicals 12), and sorting
(shelf order / newest / A–Z / price). Section, date, number, and theme
for every book live in CATALOG_META in server.js, sourced from the
production records (the horror and erotic topics logs, the horror
monthly-theme file, the musical run log) — never invented. The
Community Shelf and member stores carry title search in the same
pattern. A beauty pass refined the whole house on Phase 3's art
direction.

PHASE 3 (build 2026.11.29.3): REAL COVERS + THE PUBLIC CATALOG + THE
BEAUTIFUL DOOR. The flagship catalog stands at 98 books (the 90 from the
house logs + 8 verified on their live Payhip pages on 2026-11-29: the
five Lady's Feet Collection volumes and three November erotic singles).
Every catalog book carries its REAL cover — a thumbnail of the book's
own cover.jpg from its production folder — served by this house from
/catcover/<code> (no hotlinking: Payhip's pages sit behind bot
protection, so the covers ship in catalog-data.js, a generated data
file beside server.js holding base64 thumbnails, blurbs, and running
times from the production folders' description.txt files, the topics
logs, and the books' live Payhip pages). The front door is a showcase:
hero, the featured flagship profile, and the full public catalog in a
cover grid — every card click-to-opens its book page (/catalog/<code>:
big cover, description from the record, running time, exact Payhip buy
route). Creator stores use the same shelf; the Community Shelf grid
matches the same standard.

Run: `node server.js` (PORT env, default 3216).
Owner: set `MINT_OWNER_KEY` in the environment — the owner's member key
follows it on every boot. Without it, first boot mints a key and prints it
once in the logs.
State: `data/runtime/state.json` (+ book files under `data/runtime/files/`).
On a diskless host a redeploy re-seeds owner + settings; members/books/chain
restart from a named genesis. The Command Deck carries an audit-bundle
export — the house's restorable memory. See the deck for the full truth.

NO-KEY STANDARD COMPLETED (build 2026.12.02.23, 2026-12-02): the
"Lost access? Use your member key" form is REMOVED entirely — no
member-key field stands on any Mint surface. Lost access is now
formless honest copy: the recovery key stands on the member's
record as the identifier the keeper verifies for a deck-assisted
restore; an email reset joins it when the house mail is set up.
The sign-in card's hub button carries Steven's named label,
"Sign in with Face ID". The /api/signin/key endpoint and the
owner Command Deck door stand (no member surface points at them),
as on the hub.

OWNER NAME (build 2026.12.02.24, 2026-12-02): the OWNER_NAME
default now reads "Steven E. Hall" — Steven's order that
everything in the Mint stand in his account name. The audit
behind it: every live attribution already read "Steven E. Hall"
(catalog + flagship store, the originals registry, editions and
their claimed copies, the minted book and the Community Shelf,
/creators) because the boot tie forces the owner record's name
to FLAGSHIP_NAME on every boot; this change removes the one
stale default so a genesis birth is right before the tie runs.

<!-- vault drill redeploy trigger — 2026-12-03 (no content change) -->
