# L8 — Endgame / co-op contracts (v54, Lane E)

Lane E, 2026-12-30. **Proposal-grade contracts, canon locked, £0,
nothing hosted.** Latest local build v47, live hosted build v29.
This doc + `slice/v54-l8-endgame-coop-overlay.js` (`window.CB54`)
close the L8 items from `CLAUDE_LARGE_JOB.md` / `CLAUDE_N1_N6_REVIEW.md`
point 8. Data/contracts only: no networking is built, no build HTML
or shared doc was edited, zero new draw calls. Neil signs canon,
pricing and hosting; everything below is sign-off-ready, not signed.

Sources: `RULES.md`, `CANON.md`, `ENDGAME_LONDON.md`,
`COUNTY_STRATEGY.md` §5–6, `ARTEFACT_REVEAL_CHAIN.md`,
N5 `claude-n1n6/N5/C8/docs/ENDGAME_NGPLUS_RELEASE_COOP.md` +
`slice/packs/london/followups.json`, CB31 finale data (v31 overlay),
CB44 gate notes (v44 overlay).

---

## 1. London gate — any-8 routes proof (not East Sussex + 7)

**Gate (Neil, 2026-12-30):** 8 counties freed of the 9 named, at
least 3 signature facets, at least one artefact anchor, Jess's
London rail line reopened. Never time-limited; a short board sends
the player to a marked county, never a dead end.

**What was wrong:** the N5 `routes` field enumerated only
East Sussex + any 7 of the other 8, and CB31 data carries
`mandatory:["east_sussex"]`. Neither proves the gate Neil approved
("8 of 9, so one can be skipped" — `ENDGAME_LONDON.md` §2).
**Contract:** there is **no mandatory county in the gate**. The
locked St Leonards start is canon for where a first run begins; it
is not a gate-counting requirement, and NG+ county choice must
never be able to soft-lock London.

Placements are inherited unchanged from N5 `followups.json`.
`CB54.routesProof()` enumerates **all C(9,8) = 9 skip-one sets**
(set check, so liberation order cannot change the result) plus the
full 9. Verified by running the overlay (16 PASS / 0 FAIL):

| Skipped county | Distinct facets | Anchor | Rail | Gate |
|---|---:|---|---|---|
| east_sussex | 6 | yes | yes | **pass** |
| kent | 7 | yes | yes | pass |
| shires_midlands | 7 | yes | yes | pass |
| gwynedd | 7 | yes | yes | pass |
| yorkshire | 7 | yes | yes | pass |
| cumbria | 6 | yes | yes | pass |
| edinburgh | 7 | yes | yes | pass |
| hampshire_dorset | 7 | yes | yes | pass |
| cornwall | 6 | yes | yes | pass |
| (none — all 9) | 7 | yes | yes | pass |

Why it holds, structurally (so future placement edits know what not
to break):

- **Anchor is redundant:** placed in kent *and* yorkshire — skipping
  either still leaves one. The gate anchor is "at least one artefact
  anchor", not specifically the Pevensey agreement; requiring
  Pevensey by name would reintroduce East Sussex as mandatory and
  break any-8. (In a normal first run Act I still guarantees
  Pevensey — that is story order, not gate logic.)
- **Rail is redundant:** placed in shires_midlands *and*
  hampshire_dorset.
- **Facets are deep:** worst case is 6 distinct facets against a
  requirement of 3. Singleton facets (`landing_agreement` in
  east_sussex, `fog_whisper` in cumbria, `harbour_tags` in cornwall)
  can each be skipped without endangering the gate.
- **Duplicates corroborate, never double-count:** `redacted_authoriser`
  (east_sussex/kent), `office_clasp` (east_sussex/shires_midlands),
  `renewal_letters` (shires_midlands/yorkshire) and `clerk_register`
  (gwynedd/edinburgh) each count once on the evidence board; a second
  copy is a corroborating source, shown as such, not a second facet.

**Regression rule for the coordinator:** any future placement edit
must re-run `CB54.validate()`; the audit tool (`slice/audit-v55.mjs`)
re-checks the any-8 proof independently.

## 2. Facet names — final vs proposal

| Facet id | Display | Status |
|---|---|---|
| `redacted_authoriser` | Authorised by: [redacted] | canon signature thread |
| `office_clasp` | Chain of Office, London clasp | canon signature thread |
| `landing_agreement` | Pevensey Landing Agreement | canon signature thread |
| `renewal_letters` | Renewal Letters | canon signature thread |
| `clerk_register` | Oldest Beacon Keeper's Register | canon signature thread |
| `fog_whisper` | The Fog Whisper | **proposal name — Neil to sign or rename** |
| `harbour_tags` | Harbour Tags | **proposal name — Neil to sign or rename** |

The five canon-thread ids follow the locked signature thread
(redacted authoriser → office clasp → landing agreement → renewal
letters → clerk register → original order VOID). `fog_whisper` and
`harbour_tags` are N5 inventions outside that thread: their **ids
are kept stable** (save/evidence-board compatibility) but their
**display names are not final** and are labelled proposal in data,
panel text and this doc until Neil signs or renames them. Renaming
later is a display-string change only; ids must not change once a
save can contain them. Neither proposal facet is load-bearing for
the gate (see §1), so Neil can rename, retheme or cut either
without breaking any route.

## 3. Arena and carriers

Beneath the Great Beacon (`ENDGAME_LONDON.md` §4, unchanged):
30 m clear diameter, balcony at 5 m outside the circle, no pillars
in telegraph space, 8 carrier paths × 3 m. Phases: 1 His horde
(add cap 10, no Silence), 2 His officials (cap 8, no Silence —
VOID/FREED floor stamps, walk the Compliant out), 3 His harvested
Flames (cap 6, Silence from the balcony, standard ring per RULES).
No enrage, no damage race, no kill prompt. Wipe restarts the
current phase and keeps Flames already delivered. The Prime
Mandator never shouts: *"Remain where you are. Help is being
administered."*

**Carriers:** one Flame per freed county (8 at the minimum gate);
counties freed beyond 8 add escorts (fewer enemies reach carriers);
skipped counties send nobody. A carrier who is hit sits down, then
gets up — carriers cannot die and there is no escort fail state.
Canon homes are never reassigned by the carrier table: where the
canon helper's home is not that county, or they are not yet
rescued, the county's rota stand-in carries.

| County | Carrier | Basis |
|---|---|---|
| east_sussex | Dot Dover | canon home (Sussex) |
| kent | Bet Deal or rota stand-in | **proposal** — Bet Deal's role beyond quest-only is unconfirmed (N1 review point 3) |
| shires_midlands | Old Ken Kenilworth | canon home (Shires) |
| gwynedd | rota stand-in (Tomos Swansea only if recruited and travelling) | approved covering (Neil, N1–N6 approvals); canon home Swansea — not reassigned |
| yorkshire | Priya York (Sal Whitby escorts if recruited) | canon home (York) |
| cumbria | Ruth Kendal | canon home (Kendal) |
| edinburgh | rota stand-in (Finn Oban only if recruited and travelling) | approved covering (Neil, N1–N6 approvals); canon home Oban — not reassigned; oldest Beacon is Edinburgh |
| hampshire_dorset | rota stand-in: harbour hand | stand-in (N5) |
| cornwall | rota stand-in: pump keeper | stand-in (N5) |

This corrects the N5 cast map where it implied home moves
(Finn→Edinburgh, Tomos→Gwynedd): travelling helpers are fine,
quiet canon reassignment is not.

## 4. Ending order (contractual)

Exactly this order, order-checked by `CB54.validate()`:

1. **Filed alive** — placed in the file room he built, then brought
   out. No kill prompt, no execution, no martyr.
2. **VOID** — helpers and neighbours each add a hand to one stamp;
   the player presses last. The people stamp it, not the hero alone
   and not a bigger signature.
3. **Faces the people** — plain scene, no taunts; Ken may speak; no
   personal name for the Mandator unless Neil approves one.
4. **Colour in freed order** — colour returns across Britain
   replaying the recorded `freedOrder` array verbatim, in the order
   *this* player freed counties. Skipped counties stay grey in the
   sequence (post-game/NG+ pressure) — never faked as freed.
5. **Kettle** — walk home through restored colour to the repaired
   Broken House.
6. **Two cups** — hero and Dot (alive), both drunk. Final shot
   after the cups: lamp in the window. Evidence board complete on
   the wall; unearned cards are not faked.

Skippable cutscenes, captions, no timed choices, taunts off in
serious beats. After the credits the board stays complete.

## 5. Co-op contracts

Co-op is **unbuilt** (scaling maths only in the current build);
this section is the contract a build must satisfy. Party size 1–4.
Transport at £0: join-by-code direct connection (offer/answer
codes, copy or QR), public discovery only, **no relay**. Player-
facing help text (from N5, kept verbatim): *"Join by code connects
phones directly. Some mobile or work networks block this, and
there is no relay to get round it. If the host leaves, the session
ends."*

### 5.1 Silence in co-op — identical, one caster, honest targeting

Silence numbers are **not restated here**: `RULES.md` is the single
source and the invariant is identical at every party size. The
co-op-specific contract is about *who* is targeted and *who decides*:

- **One caster, globally.** `maxActiveCasters: 1` for the whole
  party — not per player, not per add pack. One active cast
  instance at a time, host-issued id; clients render it, never
  originate it. No stacking, no refresh, no overlapping ring on any
  party member while a cast is active.
- **Single named target.** Each cast names one target player; the
  ring is centred on that player at cast start and does not track.
  Bystanders standing in the ring see the shared telegraph and are
  warned, but are **not locked** by that cast — only the named
  target can be. (An area lock would multiply Silence by party
  density and punish standing together to help a carrier.)
- **Telegraph honesty for everyone.** The ring renders identically
  on every client and is guaranteed on-screen for the target; the
  traction floor applies in co-op exactly as solo, so wet/shingle
  physics can never make escape unfair on any client.
- **LOS and range, host-checked.** The host checks caster→target
  line of sight and range at cast start; no cast through walls. A
  cast that loses LOS before the ring appears is cancelled with no
  lock and no cooldown consumed on whiff.
- **Caster rooted** while casting, per RULES; cooldown is global
  (one caster), grace is **per player** — one player's grace window
  never makes another player targetable early and never extends the
  caster's cooldown.
- **Host resolves, clients predict warnings only.** The host
  validates the target's position against the ring at the detonate
  tick. Client prediction may warn but cannot apply or remove a
  lock. Main weapon, skill 1, movement and potion stay responsive
  locally and are never gated by latency or by Silence.
- **Placement unchanged:** zero Silence casters indoors or anywhere
  telegraph space can't be guaranteed; in the finale, Silence only
  in phase 3, from the balcony, into the 30 m clear circle.

### 5.2 Host authority and disconnect ownership

**Host is authoritative for:** world/liberation state and
`freedOrder`; spawns, add caps, enemy HP and damage resolution;
Silence caster selection, cast instance, LOS and detonate
validation; carrier NPC simulation and Flame delivery; ending
sequence trigger and phase restarts; personal loot rolls (rolled
by host, owned by the player).

**Clients are authoritative for:** input intent and movement
prediction (host reconciles), and the always-works actions above.

**Ownership on disconnect:**

- **Guest leaves:** their character is removed at the next
  checkpoint-safe moment. Personal XP/loot/class progress is
  already theirs and is kept. No host world rollback.
- **Liberation credit:** a guest present for a liberation beat keeps
  that county credit in their own save; a guest who was absent does
  **not** gain it from the host's save.
- **Host leaves:** the session ends — no host migration at £0.
  Every player keeps personal progress; world progress remains in
  the host's save; guests are told plainly, never silently merged.
- **Reconnect:** rejoin by code into the host's current
  checkpoint/phase state; no duplicate Flame, loot or liberation
  credit on rejoin.
- **Loot is personal**, never divided, never host-owned. Wipe =
  checkpoint respawn, no penalties, delivered Flames kept.

### 5.3 Bounds and tuning rationale

| Knob | Contract | Why |
|---|---|---|
| Enemy HP per extra player | start **0.6**, tunable range **[0.6, 0.85]**, labelled untuned | see maths below |
| Enemy damage per hit | **no scaling** | per-hit fairness (and Silence-adjacent pressure) must feel identical solo and co-op, especially on a phone |
| Add caps | **no scaling** | same capped packs; also protects the draw-call/triangle budget |
| Caster count | **no scaling** | one caster at every party size — Silence fairness is invariant |
| Silence itself | **no scaling** | RULES.md invariant, full stop |
| Loot | personal, undivided | joining friends must never dilute rewards |

Maths: HP ×(1 + k(n−1)) against roughly n-fold party damage gives
clear-time ratio (1 + k(n−1))/n versus solo. At k = 0.6: **0.80 /
0.73 / 0.70** for 2/3/4 players — groups are favoured and co-op
feels generous. At k = 0.85: **0.93 / 0.90 / 0.89** — near solo
parity. **Start at 0.6** so joining friends is never a punishment;
tune upward only on measured clear times, targeting a ratio band
of **0.75–0.95**, and never by touching Silence, telegraphs, add
caps or per-hit damage. These are bounds with reasoning, not tuned
values: no co-op build exists yet to measure, and the overlay
labels them `untuned: true`.

## 6. Free web app release — sign-off-ready (pricing is Neil's)

Route: **free web app** (Neil-approved direction). Donation link
and paid store are **deferred to Neil**; store fees would break £0
until he decides otherwise, and no pricing is set by this contract.
Nothing is hosted, published or shared publicly without Neil's
explicit approval for that build — live remains v29, latest local
v47.

Sign-off checklist for Neil / coordinator (each box is a decision
or a verification, not done by this lane):

- [ ] **Pricing/route:** free web app confirmed for release;
      donation and/or paid store explicitly deferred or approved
      by Neil (his call, recorded with date).
- [ ] **Hosting:** the exact release build approved by Neil for
      hosting; service-worker cache name bumped; live title/manifest
      verified after push; rollback build identified.
- [ ] **Licence ledger clean:** `LICENCES.md` and the in-game
      Software Build credits in sync; CC BY credits present
      (100STYLE gaits, game-icons.net HUD icons); OSM credit
      "© OpenStreetMap contributors" shown; streetlist.co.uk Rye
      data still on HOLD or replaced with OSM-derived; `art/`
      generated images provenance cleared or replaced (prototype-
      only until then); no poison-list material shipped.
- [ ] **Canon labels honest:** proposal facet names (§2), Bet Deal
      carrier (§3), Deputy Registrar and any other provisional names
      either signed by Neil or still labelled proposal in-game.
- [ ] **Fairness gates green:** Silence regression, any-8 proof
      (`CB54.validate()`), audit v2.2 (`slice/audit-v55.mjs`) run
      over the final packs with failures fixed or explicitly gated.
- [ ] **Phone gate:** Neil's Samsung A07 verdict on the release
      candidate (boot, landscape, touch, FPS/thermal) — headless
      results are smoke tests only.
- [ ] **Player-facing honesty:** co-op help text (§5) shown before
      join-by-code; no account/password collection; save behaviour
      (including NG+ writing beside, never over, a finished save)
      described in-game.
- [ ] **Credits:** Noob Tech Limited working name confirmed or
      replaced by Neil for the release build.

## 7. Gates left open by this lane

1. `fog_whisper` / `harbour_tags` display names — Neil sign/rename.
2. Bet Deal carrier role beyond quest-only — Neil/lane L1 cast truth.
3. Co-op implementation and bound tuning on measured clear times.
4. Pricing, donation/store, and hosting of any new build — Neil.
5. Coordinator graft of CB54 into a versioned build (base untouched)
   and phone verdict — not done here, by design.
