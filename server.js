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

const BUILD = '2026.11.29.1';
const RELEASE = 'THE MINT — Phase 1: The Foundry Opens';
const PORT = process.env.PORT || 3216;
const ROOT = __dirname;
const RUNTIME = process.env.MINT_RUNTIME_DIR || path.join(ROOT, 'data', 'runtime');
const STATE_FILE = path.join(RUNTIME, 'state.json');
const FILES_DIR = path.join(RUNTIME, 'files');
const PACKS_DIR = path.join(RUNTIME, 'packs');
const DAY = 86400000;
const PUBLIC_BASE = (process.env.MINT_PUBLIC_URL || '').replace(/\/$/, '');
const OWNER_EMAIL = process.env.MINT_OWNER_EMAIL || 'stevenh18818@gmail.com';
const OWNER_NAME = process.env.MINT_OWNER_NAME || 'Steven Hall';

/* ---------------- state ---------------- */
function defaultConfig() {
  return {
    testMode: true,               // Phase 1: memberships run in test mode — no charge is taken by this house
    membershipPriceCents: 0,      // PLACEHOLDER — Steven sets the real monthly price before the doors open
    creditsPerMonth: 10,          // PLACEHOLDER — Steven sets the monthly credit allotment
    bookCosts: { short: 1, standard: 3, long: 5 }, // credits per length tier — deck-settable
    splitPercent: 50,             // creator's share of what actually lands on a sale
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
    credits: 0, membership: { status: state.config.testMode ? 'test' : 'none', grantedMonth: '' }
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
function startSession(memberId) {
  const token = crypto.randomBytes(32).toString('hex');
  const now = Date.now();
  state.sessions.push({ tokenHash: sha(token), memberId, createdAt: now, expiresAt: now + 90 * DAY });
  save();
  return token;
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
/* Monthly allotment: granted once per calendar month to members whose
   membership is active or in test mode — checked at sign-in and on the keeper loop. */
function maybeMonthlyGrant(m) {
  if (!m || m.role === 'owner') return;
  if (!(m.membership && (m.membership.status === 'active' || m.membership.status === 'test'))) return;
  const mk = monthKey(new Date());
  if (m.membership.grantedMonth === mk) return;
  m.membership.grantedMonth = mk;
  grantCredits(m, state.config.creditsPerMonth, 'monthly-allotment');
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
`;
function layout(title, member, body) {
  const nav = member
    ? `<a href="/store">The Store</a><a href="/make">The Maker</a><a href="/profile">My Library</a><a href="/verify">Verify a Mint</a>${member.role === 'owner' ? '<a href="/master">Command Deck</a>' : ''}<a href="#" onclick="fetch('/api/signout',{method:'POST'}).then(()=>location.href='/')">Sign out (${esc(member.name)})</a>`
    : `<a href="/store">The Store</a><a href="/verify">Verify a Mint</a><a href="/#signin">Sign in</a><a href="/#join">Join</a>`;
  return `<!DOCTYPE html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)} — THE MINT</title><style>${CSS}</style></head><body>
<header class="top"><div class="wrap"><a class="brand" href="/">THE MINT</a><nav>${nav}</nav></div></header>
<div class="wrap">${body}</div>
<footer><div class="wrap"><p>THE MINT by Hallsenterprise — the audiobook foundry. Every book one of one, minted on this house's own ledger. Build ${BUILD}.</p></div></footer>
</body></html>`;
}
function counts() {
  return {
    members: state.members.filter(m => m.role !== 'owner').length,
    books: state.books.length,
    listings: state.listings.filter(l => l.status === 'approved').length,
    sales: state.counters.salesCompleted
  };
}
function frontDoor(member) {
  const c = counts();
  const cfg = state.config;
  const priceLine = cfg.testMode
    ? `<p><span class="badge">TEST MODE</span> Membership is running in test mode: joining costs nothing today and credits are granted free while the foundry is proven. The monthly price will be set by the house before any charge ever exists — nothing is billed by this page.</p>`
    : `<p>Membership is <b>${money(cfg.membershipPriceCents)} a month</b>, paid through PayPal, and brings <b>${cfg.creditsPerMonth} credits</b> every month.</p>`;
  return layout('The Audiobook Foundry', member, `
<h1>THE MINT</h1>
<p><i>The audiobook foundry.</i> Describe the book you wish existed. The foundry writes it, voices it, and mints it — one of one, yours, provably.</p>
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
<p>When a book is delivered, the house takes the fingerprint (SHA-256) of its MP3 and strikes a <b>mint record</b> on its own hash-chained ledger — the same receipt-chain pattern that guards the other Hallsenterprise houses. Title, creator, fingerprint, edition <b>1 of 1</b>, and every change of owner after, each sealed into the chain. Anyone can check any book, any time, at <a href="/verify">Verify a Mint</a>. No outside blockchain, no gas fees, no wallet — the house's own chain, recomputed end to end.</p>
<p class="small">The house ledger today: ${c.books} book(s) minted · ${c.members} member(s) · ${c.listings} book(s) on the Community Shelf · ${c.sales} sale(s) completed.</p></div>
<div class="card" id="join"><h2>Join the foundry</h2>
<form onsubmit="return joinUp(this)"><label>Your name</label><input name="name" required maxlength="80">
<label>Email</label><input name="email" type="email" required maxlength="120">
<label>Password (you may also sign in later with your member key)</label><input name="password" type="password" required minlength="8" maxlength="200">
<p><button>Join &amp; receive my member key</button></p><p class="small" id="joinMsg"></p></form>
<p class="small">Joining mints your personal <b>member key</b> — shown to you once, on the next screen. Keep it: it is your recovery way in if you ever lose your password.</p></div>
<div class="card" id="signin"><h2>Sign in</h2>
<form onsubmit="return signInPw(this)"><label>Email</label><input name="email" type="email" required>
<label>Password</label><input name="password" type="password" required>
<p><button>Sign in</button></p><p class="small" id="pwMsg"></p></form>
<details><summary class="small">Sign in with your member key instead</summary>
<form onsubmit="return signInKey(this)"><label>Member key</label><input name="key" required autocomplete="off">
<p><button class="ghost">Sign in with key</button></p><p class="small" id="keyMsg"></p></form></details></div>
<script>
async function post(u,b){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)});return{st:r.status,j:await r.json().catch(()=>({}))}}
async function joinUp(f){const m=document.getElementById('joinMsg');const{st,j}=await post('/api/signup',{name:f.name.value,email:f.email.value,password:f.password.value});
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Join failed.')+'</span>';return false}
 m.innerHTML='<span class="ok">You are in. Your member key — shown once, keep it safe:</span><br><span class="mono">'+j.keyValue+'</span><br><span class="small">Taking you to your library…</span>';setTimeout(()=>location.href='/profile',1800);return false}
async function signInPw(f){const m=document.getElementById('pwMsg');const{j}=await post('/api/signin/password',{email:f.email.value,password:f.password.value});
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Sign-in failed.')+'</span>';return false} location.href='/profile';return false}
async function signInKey(f){const m=document.getElementById('keyMsg');const{j}=await post('/api/signin/key',{key:f.key.value});
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Sign-in failed.')+'</span>';return false} location.href='/profile';return false}
</script>`);
}
function bookCard(b, listing) {
  const creator = memberById(b.creatorId);
  return `<div class="book"><a href="/book/${b.id}"><img src="/cover/${b.id}" alt="Cover of ${esc(b.title)}"></a>
<p><a href="/book/${b.id}"><b>${esc(b.title)}</b></a><br><span class="small">by ${esc(creator ? creator.name : 'a member')} · ${mmss(b.runtimeSec)} · ${esc(b.genre || '')}</span></p>
<p><span class="badge">MINTED · 1 OF 1</span>${listing ? ` <span class="badge green">${money(listing.priceCents)}</span>` : ''}</p></div>`;
}
function storePage(member) {
  const approved = state.listings.filter(l => l.status === 'approved');
  const cards = approved.map(l => { const b = state.books.find(x => x.id === l.bookId); return b ? bookCard(b, l) : ''; }).join('');
  return layout('The Community Shelf', member, `<h1>The Community Shelf</h1>
<p>Books made by members of this house, offered by their creators. Every book here is the only one of its kind — minted 1 of 1, and its mint record is open for anyone to <a href="/verify">verify</a>. When a book sells, ownership itself moves on the house ledger, and the creator earns ${state.config.splitPercent}% of what actually lands after fees.</p>
${approved.length ? `<div class="grid">${cards}</div>` : '<div class="card"><p>The shelf is empty today. The first member books will stand here as their creators list them and the house approves them.</p></div>'}`);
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
    else buyBlock = `<p><b>${money(listing.priceCents)}</b></p><p><button onclick="buyBook('${listing.id}')">Claim this book</button></p>
<p class="small">How buying works in this house: claiming records your order. Payment is arranged through PayPal with the house (${state.config.paypalEmail ? esc(state.config.paypalEmail) : 'address shown by the house at claim time'}); the moment the house confirms the payment landed, the book — the only copy — moves to your library on the ledger, and the creator's ${state.config.splitPercent}% is struck into their earnings. This page never takes card details and never pretends a payment happened before it did.</p><p class="small" id="buyMsg"></p>`;
  }
  return layout(b.title, member, `<h1>${esc(b.title)}</h1>
<div class="grid" style="grid-template-columns:1fr 2fr"><div><img src="/cover/${b.id}" style="width:100%;border-radius:10px" alt="Cover of ${esc(b.title)}"></div>
<div><p>${esc(b.description || '')}</p>
<table>
<tr><td>Creator</td><td>${esc(creator ? creator.name : '')}</td></tr>
<tr><td>Running time</td><td>${mmss(b.runtimeSec)} (${Math.round(b.runtimeSec)} seconds, measured from the delivered file)</td></tr>
<tr><td>Genre</td><td>${esc(b.genre || '')}</td></tr>
<tr><td>Edition</td><td><span class="badge">1 OF 1 — THE ONLY ONE</span></td></tr>
<tr><td>Minted</td><td>${when(b.mintedAt)} · receipt #${b.mintReceipt}</td></tr>
<tr><td>Current keeper</td><td>${esc(owner ? owner.name : '')}</td></tr>
<tr><td>Fingerprint (SHA-256)</td><td class="mono">${esc(b.fingerprint)}</td></tr>
</table>${buyBlock}
<p><a href="/verify?fp=${esc(b.fingerprint)}">Verify this mint on the house ledger →</a></p></div></div>
<div class="card"><h2>Ownership history — from the chain</h2><table>${hist || '<tr><td>No records.</td></tr>'}</table></div>
<script>async function buyBook(id){const m=document.getElementById('buyMsg');const r=await fetch('/api/buy',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({listingId:id})});const j=await r.json().catch(()=>({}));
 if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'Could not claim this book.')+'</span>';return} m.innerHTML='<span class="ok">'+j.message+'</span>';setTimeout(()=>location.reload(),2500)}</script>`);
}
function verifyPage(member, fp) {
  let result = '';
  if (fp) {
    const b = state.books.find(x => x.fingerprint === String(fp).trim().toLowerCase()) || state.books.find(x => x.id === String(fp).trim());
    if (!b) result = `<div class="card"><p><span class="badge red">NOT ON THE LEDGER</span></p><p>No mint record in this house carries that fingerprint. Either the file has been altered since it was minted, or it was never struck here. That is the check working as intended.</p></div>`;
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

function makerPage(member) {
  if (!member) return layout('The Maker', null, '<h1>The Maker</h1><p><a href="/#signin">Sign in</a> to commission a book.</p>');
  const cfg = state.config;
  return layout('The Maker', member, `<h1>The Maker</h1>
<p>Your balance: <b>${member.credits} credits</b>. Describe the book. The foundry produces to order — your commission joins the production queue, and its status here is always the true one: <i>Queued → In production → Delivered</i>.</p>
<div class="card"><form onsubmit="return commission(this)">
<label>Working title</label><input name="workingTitle" required maxlength="120">
<label>Genre</label><select name="genre">${['Horror', 'Dark Fantasy', 'Science Fiction', 'Mystery & Thriller', 'Romance', 'Literary Fiction', 'History & True Story', 'Faith & Inspiration', 'Humor', 'Adventure', 'Other'].map(g => `<option>${g}</option>`).join('')}</select>
<label>Mood — the feel of it, in your words</label><input name="mood" maxlength="200" placeholder="e.g. cold, slow dread, a hopeful ending">
<label>Length</label><select name="lengthTier"><option value="short">Short — about half an hour (${cfg.bookCosts.short} credit${cfg.bookCosts.short === 1 ? '' : 's'})</option><option value="standard" selected>Standard — about an hour (${cfg.bookCosts.standard} credits)</option><option value="long">Long — about ninety minutes (${cfg.bookCosts.long} credits)</option></select>
<label>Voices</label><select name="voices"><option>Single narrator</option><option>Narrator + character voices</option><option>Full cast</option></select>
<label>One-off or series?</label><select name="format" onchange="document.getElementById('sn').style.display=this.value==='series'?'block':'none'"><option value="one-off">One-off book</option><option value="series">Part of a series</option></select>
<span id="sn" style="display:none"><label>Series name</label><input name="seriesName" maxlength="120"></span>
<label>Your instructions — the story you want, the characters, what must happen, what must not</label><textarea name="notes" rows="7" required maxlength="6000"></textarea>
<p class="small"><b>The house law, stated at the door:</b> all characters in commissioned books are adults; no minors in any role; no sexual violence. A commission that breaks the law of the house is refused at intake — no credits move — and the refusal waits for the owner's review. Public shelves are clean-genre by default.</p>
<p><button>Spend the credits &amp; commission my book</button></p><p class="small" id="mkMsg"></p></form></div>
<script>async function commission(f){const m=document.getElementById('mkMsg');const body={workingTitle:f.workingTitle.value,genre:f.genre.value,mood:f.mood.value,lengthTier:f.lengthTier.value,voices:f.voices.value,format:f.format.value,seriesName:f.seriesName.value,notes:f.notes.value};
const r=await fetch('/api/commission',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});const j=await r.json().catch(()=>({}));
if(!j.ok){m.innerHTML='<span class="err">'+(j.error||'The commission could not be placed.')+'</span>';return false}
m.innerHTML='<span class="ok">'+j.message+'</span>';setTimeout(()=>location.href='/profile',2000);return false}</script>`);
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
<audio controls preload="none" src="/stream/${b.id}"></audio>
<p class="small">${mmss(b.runtimeSec)} · minted ${when(b.mintedAt)} · fingerprint <span class="mono">${esc(b.fingerprint.slice(0, 20))}…</span> · <a href="/download/${b.id}">download</a> · <a href="/verify?fp=${esc(b.fingerprint)}">verify</a></p>
${b.ownerId === member.id ? `<form onsubmit="return listBook(this,'${b.id}')"><label>List it on the Community Shelf — your price (USD)</label><input name="price" type="number" min="1" step="0.01" required style="max-width:160px"> <button class="ghost">Offer it for sale</button> <span class="small" id="lb-${b.id}"></span></form>` : ''}</div>`;
  return layout('My Library', member, `<h1>${esc(member.name)} — My Library</h1>
<p><span class="badge">${member.membership.status === 'test' ? 'MEMBERSHIP · TEST MODE' : 'MEMBERSHIP · ' + esc(member.membership.status.toUpperCase())}</span>
<b>${member.credits} credits</b> in hand · Earned from sales: <b>${money(earnedTotal)}</b> · Member key ID <span class="mono">${esc(member.keyId)}</span></p>
${member.password ? '' : '<div class="card"><h2>Set your password</h2><p class="small">You signed in with your member key. Set a password and the front door will let you in with email + password from now on.</p><form onsubmit="return setPw(this)"><label>New password</label><input name="password" type="password" minlength="8" required><p><button>Set password</button></p><p class="small" id="pwMsg"></p></form></div>'}
<h2>Your books — the only copies there are</h2>
${owned.length ? owned.map(player).join('') : '<div class="card"><p>No books in your library yet. <a href="/make">Commission your first</a> — or claim one from <a href="/store">the Community Shelf</a>.</p></div>'}
${mintedByMe.filter(b => b.ownerId !== member.id).length ? `<h2>Minted by you, kept by others now</h2>${mintedByMe.filter(b => b.ownerId !== member.id).map(b => `<div class="card"><p><a href="/book/${b.id}">${esc(b.title)}</a> — now kept by ${esc((memberById(b.ownerId) || {}).name || 'another keeper')}</p></div>`).join('')}` : ''}
<h2>Your commissions</h2>
${myOrders.length ? `<div class="card"><table><tr><th>When</th><th>Book</th><th>Status</th><th>Credits</th></tr>${myOrders.map(o => `<tr><td>${when(o.at)}</td><td>${o.bookId ? `<a href="/book/${o.bookId}">${esc(o.brief.workingTitle)}</a>` : esc(o.brief.workingTitle)}</td><td>${esc(o.status.toUpperCase())}${o.status === 'refused' ? ' — ' + esc(o.refusal || '') : ''}</td><td>${o.creditCost}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No commissions yet.</p></div>'}
<h2>Your listings</h2>
${myListings.length ? `<div class="card"><table><tr><th>Book</th><th>Price</th><th>Status</th></tr>${myListings.map(l => { const b = state.books.find(x => x.id === l.bookId); return `<tr><td>${b ? `<a href="/book/${b.id}">${esc(b.title)}</a>` : ''}</td><td>${money(l.priceCents)}</td><td>${esc(l.status.toUpperCase())}</td></tr>`; }).join('')}</table><p class="small">Every listing is approved by the house before it stands on the shelf — the quality gate is real, and it protects your name as much as the house's.</p></div>` : '<div class="card"><p>Nothing listed. Any book in your library can be offered from its card above.</p></div>'}
<h2>Your earnings ledger</h2>
${myEarnings.length ? `<div class="card"><table><tr><th>When</th><th>What</th><th>Amount</th></tr>${myEarnings.map(e => `<tr><td>${when(e.at)}</td><td>Creator's share — sale of a book you made</td><td>${money(e.cents)}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No sales yet. When a book you made sells, your half of what landed is struck here, on the chain.</p></div>'}
<h2>Your credit trail — from the chain</h2>
${creditTrail.length ? `<div class="card"><table><tr><th>When</th><th>Movement</th><th>Credits</th><th>Balance after</th></tr>${creditTrail.map(r => `<tr><td>${when(r.at)}</td><td>${esc(r.kind.replace('credits-', ''))}${r.data.reason ? ' — ' + esc(r.data.reason) : ''}</td><td>${r.kind === 'credits-spent' ? '-' : '+'}${r.data.credits}</td><td>${r.data.balance}</td></tr>`).join('')}</table></div>` : '<div class="card"><p>No credit movements yet.</p></div>'}
<div class="card"><h2>Account</h2><form onsubmit="return setPw(this)"><label>Change password</label><input name="password" type="password" minlength="8" required><p><button class="ghost">Set new password</button></p><p class="small" id="pwMsg2"></p></form>
<p class="small">Your member key (ID ${esc(member.keyId)}) remains your recovery way in — the key itself was shown once, at joining.</p></div>
<script>
async function setPw(f){const pw=f.password.value;const r=await fetch('/api/password/set',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({password:pw})});const j=await r.json().catch(()=>({}));alert(j.ok?'Password set.':(j.error||'Could not set password.'));if(j.ok)location.reload();return false}
async function listBook(f,bookId){const m=document.getElementById('lb-'+bookId);const cents=Math.round(parseFloat(f.price.value)*100);const r=await fetch('/api/list',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({bookId,priceCents:cents})});const j=await r.json().catch(()=>({}));m.innerHTML=j.ok?'<span class="ok">'+j.message+'</span>':'<span class="err">'+(j.error||'Listing failed.')+'</span>';if(j.ok)setTimeout(()=>location.reload(),1800);return false}
</script>`);
}
function masterSigninPage() {
  return layout('Command Deck', null, `<h1>Command Deck</h1><p>This deck belongs to the house's owner. Sign in with the owner member key.</p>
<div class="card"><form onsubmit="return deckIn(this)"><label>Owner member key</label><input name="key" required autocomplete="off"><p><button>Open the deck</button></p><p class="small" id="dMsg"></p></form></div>
<script>async function deckIn(f){const m=document.getElementById('dMsg');const r=await fetch('/api/signin/key',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({key:f.key.value})});const j=await r.json().catch(()=>({}));if(!j.ok){m.innerHTML='<span class="err">That key does not open this deck.</span>';return false}location.href='/master';return false}</script>`);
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
<p class="small"><b>Read this plainly:</b> on a free, diskless Render service the state file and the book files live on an ephemeral disk and a redeploy restarts the house from its seed — owner and settings return (the owner key is pinned by the MINT_OWNER_KEY environment value and reconciled every boot; settings fall back to the house defaults below), but members, books, and the chain begin again from a named genesis receipt. That is the SERUM .11 wound, documented here on day one instead of discovered later. The durable cures, when Steven orders them: a paid persistent disk, or the Postgres state path. Until then: download the audit bundle after any day with real mints in it — the bundle is the house's memory, restorable whole.</p></div>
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
<button class="ghost" onclick="orderAct('refund','${o.id}')">Refuse &amp; refund credits</button></td></tr>`; }).join('')}</table>`
: '<p>The queue is empty. Commissions land here the moment a member spends credits.</p>'}
${refused.length ? `<h3>Refused at intake / refused by the deck (${refused.length})</h3><table><tr><th>When</th><th>Title</th><th>Why</th></tr>${refused.slice().reverse().map(o => `<tr><td>${when(o.at)}</td><td>${esc(o.brief.workingTitle)}</td><td>${esc(o.refusal || '')}</td></tr>`).join('')}</table>` : ''}
</div>
<div class="card"><h2>Listings awaiting approval (${pendingListings.length})</h2>
${pendingListings.length ? `<table><tr><th>Book</th><th>Creator</th><th>Price</th><th>Decide</th></tr>${pendingListings.map(l => { const b = state.books.find(x => x.id === l.bookId); return `<tr><td>${b ? `<a href="/book/${b.id}">${esc(b.title)}</a>` : ''}</td><td>${memberName(l.sellerId)}</td><td>${money(l.priceCents)}</td><td><button onclick="listingAct('approve','${l.id}')">Approve to the shelf</button> <button class="ghost" onclick="listingAct('reject','${l.id}')">Reject</button></td></tr>`; }).join('')}</table>` : '<p>Nothing waiting. No book stands on the Community Shelf unapproved — ever.</p>'}</div>
<div class="card"><h2>Held sales — payment not yet confirmed (${heldSales.length})</h2>
<p class="small">A held sale means a keeper claimed a book and payment is being arranged through PayPal. <b>The house never completes a sale on a promise:</b> when the money has actually landed in PayPal, enter what landed (after PayPal's fee) and confirm — only then does ownership move on the chain and the creator's ${cfg.splitPercent}% get struck. If the payment never comes, cancel and the book returns to the shelf.</p>
${heldSales.length ? `<table><tr><th>When</th><th>Book</th><th>Buyer</th><th>Seller</th><th>Price</th><th>Confirm landing</th></tr>${heldSales.map(s => { const b = state.books.find(x => x.id === s.bookId); return `<tr><td>${when(s.at)}</td><td>${b ? esc(b.title) : ''}</td><td>${memberName(s.buyerId)}</td><td>${memberName(s.sellerId)}</td><td>${money(s.priceCents)}</td>
<td><input id="land-${s.id}" type="number" step="0.01" min="0" value="${(s.priceCents / 100).toFixed(2)}" style="max-width:110px"> <button onclick="saleConfirm('${s.id}')">Confirm landed &amp; complete</button> <button class="ghost" onclick="saleCancel('${s.id}')">Cancel</button></td></tr>`; }).join('')}</table>` : '<p>No held sales.</p>'}
${doneSales.length ? `<h3>Completed sales &amp; splits</h3><table><tr><th>When</th><th>Book</th><th>Price</th><th>Landed</th><th>Creator ${cfg.splitPercent}%</th><th>House</th></tr>${doneSales.map(s => { const b = state.books.find(x => x.id === s.bookId); return `<tr><td>${when(s.completedAt || s.at)}</td><td>${b ? esc(b.title) : ''}</td><td>${money(s.priceCents)}</td><td>${money(s.landedCents)}</td><td>${money(s.creatorCents)} → ${memberName(s.sellerId)}</td><td>${money(s.houseCents)}</td></tr>`; }).join('')}</table>` : ''}</div>
<div class="card"><h2>Members (${state.members.length})</h2>
<table><tr><th>Name</th><th>Email</th><th>Role</th><th>Membership</th><th>Credits</th><th>Key ID</th><th>Grant credits</th></tr>
${state.members.map(m => `<tr><td>${esc(m.name)}</td><td>${esc(m.email)}</td><td>${esc(m.role)}</td><td>${esc(m.membership.status)}</td><td>${m.credits}</td><td class="mono">${esc(m.keyId)}</td><td>${m.role !== 'owner' ? `<input id="gr-${m.id}" type="number" value="5" style="max-width:70px"> <button class="ghost" onclick="grant('${m.id}')">Grant</button>` : ''}</td></tr>`).join('')}</table></div>
<div class="card"><h2>The Mint roll — every book struck (${state.books.length})</h2>
${state.books.length ? `<table><tr><th>Title</th><th>Fingerprint</th><th>Creator</th><th>Keeper</th><th>Minted</th></tr>${state.books.map(b => `<tr><td><a href="/book/${b.id}">${esc(b.title)}</a></td><td class="mono">${esc(b.fingerprint.slice(0, 20))}…</td><td>${memberName(b.creatorId)}</td><td>${memberName(b.ownerId)}</td><td>${when(b.mintedAt)}</td></tr>`).join('')}</table>` : '<p>No books minted yet. The first delivery from the queue strikes the first mint.</p>'}</div>
<div class="card"><h2>Payhip Bridge</h2>
<p class="small">For any minted book, the bridge builds a <b>listing pack</b>: the MP3 named exactly after the book (house file law — ID3 title + creator already in the file), the cover, and a description carrying the book's exact running time, ready to upload into Steven's Payhip store — whose payouts already settle to his PayPal. Community books credit their creator in the pack. <b>What the bridge does not do:</b> Payhip has no product API, so the listing itself — uploading the pack and pressing Publish — stays a browser step for a human hand. The bridge never pretends otherwise.</p>
${state.books.length ? `<table><tr><th>Book</th><th>Pack</th></tr>${state.books.map(b => `<tr><td>${esc(b.title)}</td><td><button class="ghost" onclick="makePack('${b.id}')">Generate listing pack</button> <span class="small" id="pk-${b.id}">${fs.existsSync(path.join(PACKS_DIR, b.id)) ? 'pack ready — see files below' : ''}</span><br>${fs.existsSync(path.join(PACKS_DIR, b.id)) ? fs.readdirSync(path.join(PACKS_DIR, b.id)).map(f => `<a href="/api/master/packfile/${b.id}/${encodeURIComponent(f)}">${esc(f)}</a>`).join(' · ') : ''}</td></tr>`).join('')}</table>` : '<p>No books to pack yet.</p>'}</div>
<div class="card"><h2>Outbox — mail the house owes (${unsent.length} unsent)</h2>
<p class="small">House mail (SMTP) is not configured for THE MINT, so delivery notices queue here as <b>UNSENT</b> — visible, with their download links, never reported as sent. When mail is wired, this queue drains for real.</p>
${unsent.length ? `<table><tr><th>When</th><th>To</th><th>Subject</th><th>Status</th></tr>${unsent.map(e => `<tr><td>${when(e.at)}</td><td>${esc(e.to)}</td><td>${esc(e.subject)}</td><td><span class="badge red">UNSENT</span></td></tr>`).join('')}</table>` : '<p>The outbox is empty.</p>'}</div>
<div class="card"><h2>House settings</h2>
<form onsubmit="return saveSettings(this)">
<label>Test mode (memberships free, no charge — turn OFF only when PayPal is truly live)</label><select name="testMode"><option value="true" ${cfg.testMode ? 'selected' : ''}>ON — test mode</option><option value="false" ${!cfg.testMode ? 'selected' : ''}>OFF — live pricing</option></select>
<label>Membership price (USD/month) — placeholder until Steven sets it</label><input name="membershipPrice" type="number" step="0.01" min="0" value="${(cfg.membershipPriceCents / 100).toFixed(2)}">
<label>Credits per month</label><input name="creditsPerMonth" type="number" min="0" value="${cfg.creditsPerMonth}">
<label>Book cost — Short / Standard / Long (credits)</label><input name="costShort" type="number" min="0" value="${cfg.bookCosts.short}" style="max-width:90px"> <input name="costStandard" type="number" min="0" value="${cfg.bookCosts.standard}" style="max-width:90px"> <input name="costLong" type="number" min="0" value="${cfg.bookCosts.long}" style="max-width:90px">
<label>Creator split (% of what lands)</label><input name="splitPercent" type="number" min="0" max="100" value="${cfg.splitPercent}">
<label>PayPal address payments are arranged with</label><input name="paypalEmail" type="email" value="${esc(cfg.paypalEmail)}">
<p><button>Save settings (struck on the chain)</button></p><p class="small" id="setMsg"></p></form>
<p class="small">Live PayPal capture (subscriptions + checkout) is <b>not</b> wired in Phase 1 — it waits on Steven's PayPal-side steps. Until then the house runs honestly: test-mode memberships, claims held in this deck, sales completed only on confirmed landings.</p></div>
<script>
async function jpost(u,b){const r=await fetch(u,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b||{})});return r.json().catch(()=>({}))}
async function orderAct(act,id){const j=await jpost('/api/master/order/'+act,{orderId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function listingAct(act,id){const j=await jpost('/api/master/listing/'+act,{listingId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function saleConfirm(id){const v=parseFloat(document.getElementById('land-'+id).value);const j=await jpost('/api/master/sale/confirm',{saleId:id,landedCents:Math.round(v*100)});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function saleCancel(id){const j=await jpost('/api/master/sale/cancel',{saleId:id});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function grant(mid){const v=parseInt(document.getElementById('gr-'+mid).value||'0',10);const j=await jpost('/api/master/grant',{memberId:mid,credits:v,reason:'deck-grant'});if(j.ok)location.reload();else alert(j.error||'Failed.')}
async function makePack(id){const j=await jpost('/api/master/pack',{bookId:id});document.getElementById('pk-'+id).textContent=j.ok?('pack ready: '+(j.files||[]).join(', ')):(j.error||'Failed.');if(j.ok)setTimeout(()=>location.reload(),1200)}
function readFileB64(input){return new Promise((res,rej)=>{if(!input.files||!input.files[0])return res(null);const r=new FileReader();r.onload=()=>res(String(r.result).split(',')[1]);r.onerror=rej;r.readAsDataURL(input.files[0])})}
async function deliver(id){const m=document.getElementById('dm-'+id);m.textContent='Reading the file…';
 const mp3=await readFileB64(document.getElementById('df-'+id)); if(!mp3){m.innerHTML='<span class="err">Choose the finished MP3 first.</span>';return}
 const cover=await readFileB64(document.getElementById('dc-'+id));
 m.textContent='Delivering & minting…';
 const j=await jpost('/api/master/deliver',{orderId:id,title:document.getElementById('dt-'+id).value,description:document.getElementById('dd-'+id).value,mp3Base64:mp3,coverBase64:cover});
 if(j.ok){m.innerHTML='<span class="ok">Delivered & minted. Fingerprint '+j.fingerprint.slice(0,20)+'…</span>';setTimeout(()=>location.reload(),1500)}else m.innerHTML='<span class="err">'+(j.error||'Delivery failed.')+'</span>'}
async function saveSettings(f){const body={testMode:f.testMode.value==='true',membershipPriceCents:Math.round(parseFloat(f.membershipPrice.value||'0')*100),creditsPerMonth:parseInt(f.creditsPerMonth.value||'0',10),bookCosts:{short:parseInt(f.costShort.value||'0',10),standard:parseInt(f.costStandard.value||'0',10),long:parseInt(f.costLong.value||'0',10)},splitPercent:parseInt(f.splitPercent.value||'50',10),paypalEmail:f.paypalEmail.value};
 const j=await jpost('/api/master/settings',body);document.getElementById('setMsg').innerHTML=j.ok?'<span class="ok">Saved — receipt #'+j.receipt+'.</span>':'<span class="err">'+(j.error||'Failed.')+'</span>';return false}
</script>`);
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
const server = http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  const p = u.pathname;
  try {
    /* ----- public pages ----- */
    if (p === '/' && req.method === 'GET') return send(res, 200, 'text/html', frontDoor(sessionMember(req)));
    if (p === '/store' && req.method === 'GET') return send(res, 200, 'text/html', storePage(sessionMember(req)));
    if (p === '/verify' && req.method === 'GET') return send(res, 200, 'text/html', verifyPage(sessionMember(req), u.searchParams.get('fp') || ''));
    if (p.startsWith('/book/') && req.method === 'GET') {
      const b = state.books.find(x => x.id === p.slice('/book/'.length));
      if (!b) return send(res, 404, 'text/html', layout('Not found', sessionMember(req), '<h1>404</h1><p>That book is not in this house.</p>'));
      return send(res, 200, 'text/html', bookPage(sessionMember(req), b));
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
      return sendJson(res, 200, { ok: true, build: BUILD, release: RELEASE, chain: { ok: chain.ok, receipts: state.receipts.length }, counts: counts(), testMode: state.config.testMode });
    }
    /* ----- member pages ----- */
    if (p === '/make' && req.method === 'GET') return send(res, 200, 'text/html', makerPage(sessionMember(req)));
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
    if (p.startsWith('/download/') && req.method === 'GET') {
      const b = state.books.find(x => x.id === p.slice('/download/'.length));
      if (!b) return send(res, 404, 'text/html', 'Not found');
      const m = sessionMember(req);
      const tokenOk = u.searchParams.get('t') && u.searchParams.get('t') === b.deliveryToken;
      if (!tokenOk && (!m || b.ownerId !== m.id)) return send(res, 403, 'text/html', layout('Held', m, '<h1>This download is not yours</h1><p>Downloads belong to the book\'s keeper, or to whoever holds the delivery link from the house\'s email.</p>'));
      const file = path.join(FILES_DIR, b.file);
      if (!fs.existsSync(file)) return send(res, 404, 'text/html', 'The book file is missing from the house.');
      res.writeHead(200, { 'Content-Type': 'audio/mpeg', 'Content-Disposition': 'attachment; filename="' + safeFileName(b.title) + '.mp3"', 'Content-Length': fs.statSync(file).size });
      return fs.createReadStream(file).pipe(res);
    }
    /* ----- auth ----- */
    if (p === '/api/signup' && req.method === 'POST') {
      const bd = await readJson(req);
      const name = String(bd.name || '').trim(), email = String(bd.email || '').trim().toLowerCase();
      if (!name || !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return sendJson(res, 400, { ok: false, error: 'A name and a real email are needed to join.' });
      if (bd.password && String(bd.password).length < 8) return sendJson(res, 400, { ok: false, error: 'Passwords run at least 8 characters in this house.' });
      if (memberByEmail(email)) return sendJson(res, 400, { ok: false, error: 'That email already holds a membership. Sign in instead.' });
      const made = createMember(name, email, 'member');
      if (bd.password) made.member.password = hashPassword(bd.password);
      receipt('member-born', { member: made.member.id, keyId: made.member.keyId, role: 'member' });
      made.member.membership.grantedMonth = monthKey(new Date());
      grantCredits(made.member, state.config.creditsPerMonth, state.config.testMode ? 'joining-allotment (test mode)' : 'joining-allotment');
      const token = startSession(made.member.id);
      saveNow();
      return sendJson(res, 200, { ok: true, keyValue: made.keyValue, keyId: made.member.keyId, credits: made.member.credits }, { 'Set-Cookie': sessionCookie(token) });
    }
    if (p === '/api/signin/password' && req.method === 'POST') {
      const bd = await readJson(req);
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
      const kh = sha(String(bd.key || '').trim());
      const m = state.members.find(x => x.keyHash === kh);
      if (!m) return sendJson(res, 401, { ok: false, error: 'That key does not open this house.' });
      maybeMonthlyGrant(m);
      const token = startSession(m.id);
      return sendJson(res, 200, { ok: true, promptPassword: !m.password }, { 'Set-Cookie': sessionCookie(token) });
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
      const sale = { id: newId('s'), listingId: listing.id, bookId: listing.bookId, buyerId: m.id, sellerId: listing.sellerId, priceCents: listing.priceCents, status: 'held', at: Date.now(), landedCents: 0, creatorCents: 0, houseCents: 0, completedAt: 0 };
      state.sales.push(sale);
      listing.status = 'held';
      receipt('sale-held', { sale: sale.id, book: sale.bookId, buyer: m.id, seller: sale.sellerId, priceCents: sale.priceCents });
      saveNow();
      return sendJson(res, 200, { ok: true, message: 'Claimed. Your order is held in the house: arrange the ' + money(sale.priceCents) + ' payment through PayPal with the house' + (state.config.paypalEmail ? ' (' + state.config.paypalEmail + ')' : '') + ' and the moment the house confirms it landed, the book moves to your library on the ledger. Nothing has been charged by this page.' });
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
      saveNow();
      return sendJson(res, 200, { ok: true });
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
      state.earnings.push({ id: newId('er'), memberId: s.sellerId, at: Date.now(), cents: s.creatorCents, kind: 'sale-split', saleId: s.id, bookId: s.bookId });
      state.counters.salesCompleted += 1;
      receipt('sale-completed', { sale: s.id, book: s.bookId, priceCents: s.priceCents, landedCents: landed, creatorCents: s.creatorCents, houseCents: s.houseCents });
      receipt('ownership-transferred', { book: s.bookId, from: s.sellerId, to: s.buyerId, sale: s.id });
      const seller = memberById(s.sellerId), buyer = memberById(s.buyerId);
      if (buyer) queueEmail(buyer.email, 'Your book has changed hands: ' + (b ? b.title : ''), 'The house has confirmed your payment landed. "' + (b ? b.title : '') + '" — the only copy — now stands in your library at ' + (PUBLIC_BASE || '') + '/profile.\n\nIts mint record: ' + (PUBLIC_BASE || '') + '/verify?fp=' + (b ? b.fingerprint : '') + '\n\n— THE MINT');
      if (seller) queueEmail(seller.email, 'Your book sold: ' + (b ? b.title : ''), '"' + (b ? b.title : '') + '" sold for ' + money(s.priceCents) + '; ' + money(landed) + ' landed after fees, and your creator share — ' + money(s.creatorCents) + ' — is struck in your earnings ledger on your profile.\n\n— THE MINT');
      saveNow();
      return sendJson(res, 200, { ok: true, creatorCents: s.creatorCents, houseCents: s.houseCents });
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
      const r = receipt('settings-changed', { keys: Object.keys(bd), before: { testMode: before.testMode, membershipPriceCents: before.membershipPriceCents, creditsPerMonth: before.creditsPerMonth }, after: { testMode: state.config.testMode, membershipPriceCents: state.config.membershipPriceCents, creditsPerMonth: state.config.creditsPerMonth } });
      saveNow();
      return sendJson(res, 200, { ok: true, receipt: r.seq });
    }
    if (p === '/api/master/pack' && req.method === 'POST') {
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
  const envKey = process.env.MINT_OWNER_KEY;
  const existingOwner = state.members.find(m => m.role === 'owner');
  if (envKey && existingOwner && existingOwner.keyHash !== sha(envKey)) {
    existingOwner.keyHash = sha(envKey);
    existingOwner.keyId = sha(envKey).slice(0, 10);
  }
  if (state.seededAt) { saveNow(); return; }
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
  receipt('house-seeded', { owner: owner.keyId, note: 'THE MINT opened. Settings at house defaults; membership in test mode until Steven sets the price and PayPal is live.' });
  state.seededAt = Date.now();
  saveNow();
}

loadState();
bootSeed();
server.listen(PORT, () => console.log('THE MINT build ' + BUILD + ' listening on ' + PORT + ' · members ' + state.members.length + ' · receipts ' + state.receipts.length + ' · chain ' + (verifyChain().ok ? 'INTACT' : 'BROKEN')));
