'use strict';
/* THE MEMBER VAULT — The Mint (built 2026-12-01, build .16, on
   Steven's order: "make sure that the mint works correctly... test
   everything out"). Member state must survive redeploys on this
   free, diskless Render service, WITHOUT ever touching the public
   code repository: the house state file and the member book files
   are backed up to a PRIVATE GitHub repo (default
   4bdvxy984j-pixel/the-mint-state) through the Contents API, using
   a token that lives only in this service's environment
   (MINT_STATE_TOKEN) and is scoped to that one private repo. The
   pattern is the Velvet Reel's member vault, widened from the roll
   to the whole member side of the house.

   - Boot: if the token is set and NO local state file exists (a
     genesis boot on a wiped disk), mint-state.json is fetched from
     the private repo, written to the runtime dir, and the member
     book/copy files it names are fetched into the files dir —
     before the house loads state or seeds anything. A living disk
     is NEVER overwritten: if a local state file stands, restore
     steps aside. A 404 means no backup exists yet — a normal
     first run, not an error.
   - Change: every house save marks the vault dirty. A watcher
     waits out a quiet debounce (~15s after the last change) and
     pushes the state file (create-or-update with the current
     SHA); a max-dirty bound (~60s) caps how long a busy streak
     can sit unbacked. Member files are immutable once minted, so
     each is pushed once, by name.
   - Shutdown: on SIGTERM (a redeploy's first knock) the vault
     attempts one final backup before the process exits.
   - Failure: logged honestly, retried on the next change/tick. A
     failed backup NEVER breaks the member's own action.
   - Env absent: the vault is off and the house behaves exactly as
     it did before — the deck says so plainly, and /api/version
     reports vault.enabled: false.

   HARD RULE: member data (names, emails, password hashes, member
   keys, credits, orders, book files) is NEVER written to the
   public the-mint repo or to any file in this tree. The only copy
   this module writes goes to the private state repo, over the
   API. The pinned flagship book (bk35d7aa42f17f) is excluded from
   the file vault — its files restore from the pinned-media seed
   in this tree, as they always have. */
const fs = require('fs');
const path = require('path');

const STATE_NAME = 'mint-state.json';
const PINNED_BOOK_ID = 'bk35d7aa42f17f';
let paths = null;          // { stateFile, runtimeDir, filesDir, getState }
let fetcher = null;        // tests may inject a fetch implementation
let stateSha = null;       // SHA of mint-state.json as last seen in the vault
let vaultedFiles = new Set();
let filesListed = false;
let dirty = false, firstDirtyAt = 0, lastChangeAt = 0, backingUp = false;
let restoredFlag = false;
let timer = null;
let last = { state: 'not started' };

function cfg() {
  const token = process.env.MINT_STATE_TOKEN || '';
  if (!token) return null;
  return {
    token,
    repo: process.env.MINT_STATE_REPO || '4bdvxy984j-pixel/the-mint-state',
    api: (process.env.MINT_STATE_API || 'https://api.github.com').replace(/\/$/, '')
  };
}
function enabled() { return !!cfg(); }
function debounceMs() { const n = parseInt(process.env.MINT_STATE_DEBOUNCE_MS || '15000', 10); return isFinite(n) && n >= 0 ? n : 15000; }
function maxDirtyMs() { const n = parseInt(process.env.MINT_STATE_MAX_DIRTY_MS || '60000', 10); return isFinite(n) && n > 0 ? n : 60000; }
function setFetcher(fn) { fetcher = fn; }
function doFetch(url, opts) { return (fetcher || fetch)(url, opts); }
function headers(c) {
  return { Authorization: 'Bearer ' + c.token, Accept: 'application/vnd.github+json', 'X-GitHub-Api-Version': '2022-11-28', 'User-Agent': 'the-mint-vault' };
}
function init(p) { paths = p; }
function status() { return { enabled: enabled(), restored: restoredFlag, last }; }

/* The member-side files worth vaulting: every delivered member
   book's audio + cover, and every stamped copy file of a member
   edition. Catalog-edition copies and the pinned book restore
   from this tree's pinned seeds and are excluded by design. */
function memberFiles(st) {
  const names = new Set();
  if (!st) return names;
  for (const b of (st.books || [])) {
    if (b.id === PINNED_BOOK_ID) continue;
    if (b.file) names.add(b.file);
    if (b.coverFile) names.add(b.coverFile);
  }
  for (const ed of (st.editions || [])) {
    if (ed.kind !== 'member') continue;
    for (const cp of (ed.copies || [])) if (cp.file) names.add(cp.file);
  }
  return names;
}

/* Restore on a genesis boot only — never overwrite a living house. */
async function restore() {
  const c = cfg();
  if (!c) { last = { state: 'off', reason: 'vault not configured (MINT_STATE_TOKEN unset)' }; return last; }
  if (!paths) { last = { state: 'failed', reason: 'vault not initialised' }; return last; }
  if (fs.existsSync(paths.stateFile)) { last = { state: 'skipped', reason: 'living disk — local state present, never overwritten' }; return last; }
  try {
    const r = await doFetch(c.api + '/repos/' + c.repo + '/contents/' + STATE_NAME, { headers: headers(c) });
    if (r.status === 404) { last = { state: 'empty', reason: 'no backup in the vault yet (first run)' }; return last; }
    if (!r.ok) { last = { state: 'failed', reason: 'vault read HTTP ' + r.status }; console.error('[vault] restore failed: HTTP', r.status); return last; }
    const j = await r.json();
    stateSha = j.sha || null;
    const raw = Buffer.from(String(j.content || '').replace(/\s/g, ''), 'base64');
    let st = null;
    try { st = JSON.parse(raw.toString('utf8')); } catch (e) { /* handled below */ }
    if (!st || !Array.isArray(st.members)) { last = { state: 'failed', reason: 'vault state unreadable — house will genesis-seed instead' }; console.error('[vault] restore: vault state unreadable'); return last; }
    fs.mkdirSync(paths.runtimeDir, { recursive: true });
    fs.writeFileSync(paths.stateFile, raw);
    restoredFlag = true;
    const want = memberFiles(st);
    let got = 0; const missed = [];
    fs.mkdirSync(paths.filesDir, { recursive: true });
    for (const name of want) {
      const dest = path.join(paths.filesDir, name);
      if (fs.existsSync(dest)) { vaultedFiles.add(name); got++; continue; }
      const fr = await doFetch(c.api + '/repos/' + c.repo + '/contents/files/' + encodeURIComponent(name), { headers: headers(c) });
      if (fr.ok) {
        const fj = await fr.json();
        fs.writeFileSync(dest, Buffer.from(String(fj.content || '').replace(/\s/g, ''), 'base64'));
        vaultedFiles.add(name); got++;
      } else missed.push(name);
    }
    filesListed = true;
    last = { state: 'restored', members: st.members.length, books: (st.books || []).length, files: got, missed };
    console.log('[vault] state restored from the vault — members ' + st.members.length + ', books ' + (st.books || []).length + ', files ' + got + (missed.length ? ', MISSED: ' + missed.join(', ') : ''));
    return last;
  } catch (e) {
    last = { state: 'failed', reason: String((e && e.message) || e) };
    console.error('[vault] restore error:', last.reason);
    return last;
  }
}

function noteDirty() {
  if (!enabled()) return;
  const now = Date.now();
  if (!dirty) firstDirtyAt = now;
  dirty = true; lastChangeAt = now;
}

async function listVaultFiles(c) {
  try {
    const r = await doFetch(c.api + '/repos/' + c.repo + '/contents/files', { headers: headers(c) });
    if (r.ok) { const arr = await r.json(); for (const f of (Array.isArray(arr) ? arr : [])) if (f && f.name) vaultedFiles.add(f.name); }
  } catch (e) { /* a failed listing only means some files re-check next cycle */ }
}

async function putFile(c, vaultPath, data, message) {
  return doFetch(c.api + '/repos/' + c.repo + '/contents/' + vaultPath, {
    method: 'PUT', headers: headers(c),
    body: JSON.stringify({ message, content: data.toString('base64') })
  });
}

async function backupNow() {
  const c = cfg();
  if (!c || !paths || backingUp) return last;
  if (!fs.existsSync(paths.stateFile)) return last;
  backingUp = true;
  try {
    if (!filesListed) { await listVaultFiles(c); filesListed = true; }
    const raw = fs.readFileSync(paths.stateFile);
    const body = { message: 'mint vault backup — ' + new Date().toISOString(), content: raw.toString('base64') };
    if (stateSha) body.sha = stateSha;
    let r = await doFetch(c.api + '/repos/' + c.repo + '/contents/' + STATE_NAME, { method: 'PUT', headers: headers(c), body: JSON.stringify(body) });
    if (r.status === 409 || r.status === 422) {
      const g = await doFetch(c.api + '/repos/' + c.repo + '/contents/' + STATE_NAME, { headers: headers(c) });
      if (g.ok) { const gj = await g.json(); body.sha = gj.sha; r = await doFetch(c.api + '/repos/' + c.repo + '/contents/' + STATE_NAME, { method: 'PUT', headers: headers(c), body: JSON.stringify(body) }); }
    }
    if (!r.ok) { last = { state: 'failed', reason: 'state backup HTTP ' + r.status, at: Date.now() }; console.error('[vault] backup failed: HTTP', r.status); return last; }
    const j = await r.json();
    if (j && j.content && j.content.sha) stateSha = j.content.sha;
    const st = paths.getState ? paths.getState() : null;
    const want = memberFiles(st);
    let pushed = 0;
    for (const name of want) {
      if (vaultedFiles.has(name)) continue;
      const fp = path.join(paths.filesDir, name);
      if (!fs.existsSync(fp)) continue;
      const fr = await putFile(c, 'files/' + encodeURIComponent(name), fs.readFileSync(fp), 'mint vault file — ' + name);
      if (fr.ok || fr.status === 422) { vaultedFiles.add(name); if (fr.ok) pushed++; }
      else console.error('[vault] file backup failed for ' + name + ': HTTP ' + fr.status);
    }
    dirty = false; firstDirtyAt = 0;
    last = { state: 'ok', at: Date.now(), filesPushed: pushed };
    return last;
  } catch (e) {
    last = { state: 'failed', reason: String((e && e.message) || e), at: Date.now() };
    console.error('[vault] backup error:', last.reason);
    return last;
  } finally { backingUp = false; }
}

function start() {
  if (!enabled() || timer) return;
  timer = setInterval(() => {
    if (!dirty || backingUp) return;
    const now = Date.now();
    if (now - lastChangeAt >= debounceMs() || now - firstDirtyAt >= maxDirtyMs()) backupNow();
  }, 5000);
  if (timer.unref) timer.unref();
}

/* One last backup attempt on the way down (redeploys knock first). */
async function finalBackup(timeoutMs) {
  if (!enabled() || !dirty) return last;
  await Promise.race([backupNow(), new Promise(res => setTimeout(res, timeoutMs || 10000))]);
  return last;
}

module.exports = { init, enabled, status, restore, noteDirty, start, backupNow, finalBackup, setFetcher, memberFiles };
