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
