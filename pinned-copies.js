/* THE MINT — Phase 8 pinned copy media (assembler).
   The stamped file of the pinned numbered copy (Copy No. 1 of
   "The Last Face She Carved — Halloween Edition, Part 1", issued
   live on build 2026.11.29.9 to the owner himself), carried in
   base64 chunks so the copy survives every reseed whole — the
   house restores it and hash-checks it against the registry
   record before it serves. */
const fileB64 =
  require('./pinned-copies-a.js') +
  require('./pinned-copies-b.js') +
  require('./pinned-copies-c.js') +
  require('./pinned-copies-d.js') +
  require('./pinned-copies-e.js');
module.exports = { cp5528a3060f74: { fileB64 } };
