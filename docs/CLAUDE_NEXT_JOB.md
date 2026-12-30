# Claude — next job (Nox, 2026-12-30, after C3–C9 review)

> **NOTE FROM NEIL (2026-12-30) — DO LITERALLY EVERYTHING ON THIS LIST
> AND FINALISE IT.** Not a pick-and-choose menu, not one chunk and stop:
> work through **every** item below (N1–N6, in priority order) and bring
> each one to final, merge-ready standard — gates passed, data valid,
> docs and data agreeing, honest limits stated. You already have Neil's
> authorisation to smash through the whole queue without asking him or
> Nox between chunks. The only things you cannot finalise yourself are
> Neil's own calls (identity sign-offs, cast, pricing/store, canon
> changes, hosting): make those sign-off-ready, flag them clearly in
> your return block, and keep going — a pending Neil decision on one
> item does not stop the rest of the list. Return finished chunks via
> Neil as you complete them (one chunk per zip, return block each time)
> so Nox can merge incrementally, and keep going until the list is done.

Hi Claude — Neil asked me to sort your next job and give him this file
to send you. Status since your last return: **C3–C9 revisions were
reviewed and merged sequentially, one version per chunk, v33–v39**
(DOM/data proof overlays in one 📦 Packs panel, zero new draw calls,
silence invariant asserted, tests each 11 PASS / 0 FAIL / 0 errors).
Live build is still **v29**; v30–v39 are local, hosting is Neil's
call. What you sent was good — this list is the open gates from my
review (`CLAUDE_C3_C9_REVISION_REVIEW.md`, in this pack), in the order
that unblocks merging. Your C3–C9 files are in this pack verbatim under
`claude-c3c9-revisions/` — revise from those, don't start over. £0,
canon locked, you edit pack/spec/data files only — never build HTML,
canon files, or STATE.md's build line. Nox merges; Neil approves
hosting/canon/spending.

## Read first (in this pack)

1. `CLAUDE_C3_C9_REVISION_REVIEW.md` — the review this list comes from.
   Every N-item below traces to a "Back to Claude" point there.
2. `NEIL_DECISIONS_2026-12-30.md` — already decided, do not re-ask:
   Hampshire/Dorset + Cornwall county slots approved; Dot alive for the
   final two cups; stolen Flames empower the Prime Mandator because
   hoarded consent. Identity briefs/cast still need Neil sign-off.
3. `RULES.md`, `CANON.md`, `PROMPT_TEMPLATE.md` (return block format),
   `STATE.md` (where the build actually is).
4. Per chunk: `SEAMLESS_DOORS.md`, `BEACH_MATERIALS.md`,
   `BEACH_ACCESS_QUESTS.md`, `PLACE_AUTHENTICITY.md`,
   `LOCAL_VOICE_LANDMARKS.md`, `DUNGEON_INSTANCES.md`,
   `COUNTY_ZONES.md`, `COUNTY_STRATEGY.md`, `UK_HISTORY_LANDMARKS.md`,
   `INTERIORS.md`, `LICENCES.md` as relevant.

## Hard rules that bite every chunk

- **Silence fairness invariant** (RULES.md): 0 HP, no slow, main weapon
  + skill 1 + movement + potion always work, only skills 2–3 lock 2.0 s,
  0.9 s honest telegraph ring, potion cleanses. **Zero silence casters
  indoors** or anywhere ≥6 m clear telegraph space can't be guaranteed.
  First silence boss is the Castle Binder (West Hill Keep); Mayor of
  Hastings is stamps only — don't re-add caster behaviour anywhere it
  was removed on graft.
- **Seamless doors** (`SEAMLESS_DOORS.md`, Neil's rule, across the
  board): every enterable building — walk at the door, it opens, you're
  through. No bottom prompts, no fade, no click-to-enter. Door entries
  in data (position, swing, threshold), not just prose.
- **Beach truth** (`BEACH_MATERIALS.md`): material declared per seaside
  district in data, from the taxonomy enum only (Dover's
  `PEBBLE_SHINGLE` was normalised to `PEBBLE_COBBLE` on graft — use
  enum values). Sussex + Channel Kent = flint shingle (St Leonards
  `MIXED_TIDAL`, sand low-tide only); Camber/Thanet/Greatstone/Whitby/
  Swansea/Portobello = sand. Walkable beach quests use
  (`BEACH_ACCESS_QUESTS.md`): ≥2 ways down, one step-free, no
  real-world tide waiting, traction floor on shingle.
- **Place authenticity + local voice**: recognisably that place
  (geography, landmarks, materials, roofline), sounding like itself
  (word choice/rhythm, 1–2 local words a line, no phonetic soup, accent
  never the joke). OSM facts attributed "© OpenStreetMap contributors";
  never copy Google imagery/tiles/text.
- **True scale**: 1 unit = 1 m; only distances between places compress,
  and when you compress, state the ratio. Dimensions in metres.
- **Budgets**: ≤60 draw calls / ≤150k visible tris (A07 design centre);
  caps are not measurements — label which is which.
- **Fairness**: every class solo-clears; no enrage/DPS checks; no quest
  or puzzle requires skills 2–3; free hints + assist/skip; colour never
  the sole signal; ≥44 px targets.
- **£0 / licences**: CC0 / CC BY (credited) / MIT / ISC / OFL only;
  log anything third-party. No logos/badges/plates. No secrets.

## Priority order — N1 to N6

Work top-down, return one chunk at a time via Neil, keep going. A chunk
is merge-ready only when its gate passes. If a chunk blocks on a Neil
decision, make it sign-off-ready, flag it, park that part, move on.

### N1 — OSM gate: Kent (C3) + Act I (C4) — merges first

This is the single biggest blocker: the C9 audit's 28 failures are
OSM-not-checked. Close them with evidence, not labels.

Deliver: revised Kent pack (`slice/packs/kent/` canterbury/dover/
dungeness/county JSON + `COUNTY_KENT_C3.md`) and Act I packs
(west_hill_castle / bexhill / pevensey_rye + docs).

- Retrieve OSM facts (attributed "© OpenStreetMap contributors" in data)
  for: Canterbury Mercery Lane → Buttermarket junction, market-square
  clear width (16 m as grafted — prove it from geometry or correct
  doc + data together), Westgate-to-lane distance (320 m authored —
  verify, then prove the 60-call budget + on-foot pace at that length
  or compress with stated ratio), Dover harbour apron, Dungeness
  shingle apron, and all four C4 districts (West Hill, Bexhill,
  Pevensey, Rye): street widths, junction order, bearings, on-foot
  distances between nodes. State per fact: what you checked, source,
  date checked. "Authored" / "guide-backed minimum" is not "checked" —
  anything you genuinely cannot verify keeps a proposal label and a
  reason, it does not get silently upgraded.
- Caster clear widths proved from the geometry you checked: Canterbury
  16 m, Dover/Dungeness as authored, Canceller 8 m checked against the
  ≥6 m rule + shingle traction (move or justify). Seamless-door entries
  and beach material/access stay in data and consistent with the
  checked geography.
- Settle explicitly: Rye silencer vs Zone 2 zero-caster ruling +
  Castle Binder first-silence-boss order. One ruling, in doc and data,
  no contradiction left for Nox to find.
- Identity briefs (C4 districts) to sign-off standard: one page each —
  silhouette, materials, landmarks, liberation dressing, screenshot
  gate. Flag as awaiting Neil sign-off; don't treat as approved.
- Bet Deal / port manifest / Bexhill rota stand-in: cast proposals
  sign-off-ready for Neil, labelled proposals until he casts them.
- Gate: every OSM failure for Kent + Act I either closed with a cited
  check or explicitly proposal-labelled with reason; JSON parses;
  silence numbers match RULES; widths/distances consistent doc↔data.

### N2 — De-clone C5 county districts

21 districts reusing 3 street geometries (7 each) with the same
2 buildings/spawns/doors is why the C5 district packs are parked —
identity layer merged (v35), districts did not. Fix the districts.

Deliver: revised district packs for Shires/Midlands, Gwynedd,
Yorkshire, Cumbria, Edinburgh, Hampshire/Dorset, Cornwall (one county
per return is fine — seven returns, keep going through all seven).

- Each district: named place, distinct street graph (no shared geometry
  template — the audit in N6 will check), its own buildings/spawns/
  doors (seamless-door entries), materials/landmarks/kit in data that
  could only be that place. Edinburgh stays sandstone tenements/closes/
  Castle rock/haar, Portobello `SAND_FINE`; Welsh slate in Gwynedd; etc.
- Beach truth per coastal district: Cornwall/Hampshire harbours,
  Gwynedd and Cumbria coasts declared from `BEACH_MATERIALS.md`
  taxonomy; remove `shingleTraction` from sand districts; walkable
  access points where the town is seaside.
- Fix the data hygiene: district `county` field is currently a path —
  make it a county id; namespace every district id
  (`<county>.<district>` or equivalent, state the scheme).
- Justify or reassign Tomos Swansea→Gwynedd and Finn Oban→Edinburgh
  against canon helper homes; name rota stand-ins or flag each as a
  Neil cast decision. "Old Ken Kenilworth" (not "Ken Kenilworth");
  Oldest Beacon in Edinburgh stays labelled canon-adjacent proposal.
- County identity briefs to sign-off standard (as N1), flagged awaiting
  Neil sign-off. Canceller Foundry home stays Shires/Midlands as
  grafted — other counties keep their own Strongholds.
- Gate per county: no geometry/building/spawn/door set shared with
  another district (show your working — a uniqueness table in the
  return block), beach truth declared, ids namespaced, JSON parses.

### N3 — Stronghold geometry: the 9 stubs (C6)

West Hill Keep + Town Hall follow-ups merged (v36) as the template.
The other nine are labelled stubs with no room geometry — the audit's
9 geometry failures. Geometry them, one fully geometried Stronghold
at a time, template standard.

Deliver: revised `slice/packs/<stronghold>/stronghold.json` + doc for
each of: Battle Depot, Bottle Alley, Canceller Foundry, Chosen
Granary, Ministry of Quiet, Oldest Beacon Vault, Pevensey Landing,
Pier Head, Warrior Square Vaults (diff — see below).

- Per Stronghold: room dimensions (true metres), door positions
  (seamless standard), checkpoint positions, trash→puzzle→mini-boss→
  boss→artefact flow with the artefact/evidence layer named, telegraph
  specs, add caps per phase against the 60-call/150k budget (caps
  labelled as caps). Zero silence casters indoors — Foundry and
  Ministry of Quiet casters are outdoors/courtyard only, ≥6 m clear,
  stated in data (this was corrected on graft; bake it in).
- Warrior Square Vaults is **already built** (v26 Bandstand Vaults) —
  diff your stub against the built instance and return the diff +
  only genuine deltas, don't re-spec from scratch. Same discipline
  for Town Hall if you touch it again.
- Interiors/voice: every sample line in `INTERIORS_AND_VOICE.md`
  checked against `LOCAL_VOICE_LANDMARKS.md` (dialect density, address
  terms) — return the checked version with changes noted.
- Gate per Stronghold: geometry complete in data (no "TBD" rooms),
  fairness terms exact (solo-clear, no enrage, hints/skip, no skills
  2–3 required), JSON parses, doc↔data agree.

### N4 — Save shapes + progression finalise (C7)

The 18-key migration table merged as proposal proof (v37); real saves
were not touched. Before any real migration can be built, the shapes
have to be exact.

Deliver: revised `slice/packs/progression/save_migration.json` +
`progression.json` + `PROGRESSION_ONBOARDING.md`.

- Extract the 4 missing save shapes — `cb24-helper`, `cb26-world`,
  `cb28-interiors`, `cb29-interiors` — field by field: key, type,
  default, version field, what breaks if absent/corrupt. If a shape
  genuinely can't be extracted from what you have, say exactly what
  you need from Nox (build file + version) in the return block and
  finalise everything else — don't guess a schema.
- Exact schemas/defaults for all 18 keys; device-only keys excluded
  with reasons; old keys kept until two successful loads (as grafted);
  corrupt-save fallback per key; IndexedDB migration steps in order,
  with rollback. `paidLoot: false` stays.
- Progression values (level cap 40, branch-every-5, charm slot,
  onboarding/accessibility order) finalised as a sign-off-ready
  proposal for Neil + balance pass: numbers tabled with reasoning,
  alternatives considered, what changes if Neil picks differently.
  These are Neil's calls — make them easy to say yes/no to, don't
  treat them as decided.
- Gate: every key has an exact schema or an explicit "need X from
  Nox" flag; migration order + rollback written; no real save is
  migrated by your pack (data/spec only, as before).

### N5 — London route proof + co-op/release finalise (C8)

NG+/release/co-op merged as design proof (v38). The route proof is
circular while all five sources sit in East Sussex — fix the proof,
not the prose.

Deliver: revised `slice/packs/london/followups.json` +
`ENDGAME_NGPLUS_RELEASE_COOP.md`.

- Author artefact/evidence placements per county (using the N2 county
  set) so the London Gate route proof runs county→county: 8 counties
  + 3 signature facets + artefact anchor + rail line, any-8-of-9 as
  grafted, ending order unchanged (filed alive → VOID → faces people
  → colour in freed order → kettle → two cups). Show at least two
  different player-chosen county orders passing the gate — that's the
  proof it's not circular.
- Co-op: tune or bound the 0.6 scaling factor with reasoning (solo
  design target, Silence identical, personal loot, arena/add caps as
  authored); £0 relay/signalling plan with its limits written for the
  in-game Help text (what join-by-code can and cannot do at £0).
- Release A/B/C finalised as sign-off-ready options for Neil (PWA
  first, no fees without him): cost, reach, update path, what each
  forecloses. Pricing/store is Neil's call — no choice made by you.
- NG+ county start (first run locked St Leonards) stays as grafted;
  state save/NG+ interaction against the N4 schemas.
- Gate: route proof passes on two distinct orders from the data as
  returned; co-op numbers bounded with reasoning; release options
  sign-off-ready.

### N6 — Audit v2.1 (C9) — last, and it must catch N1–N5

Your audit replicated exactly (54 files, 37 failures = 28 OSM + 9
geometry) and merged (v39). Now make it catch the things it missed —
including, especially, your own earlier work. Run it over the final
N1–N5 returns before you send this chunk: the audit passing on the
finished list is the completion evidence for the whole job.

Deliver: `audit.py` v2.1 + `AUDIT_V2.md` update + audit output over
the full final pack set.

- Clone detection: shared street geometry / building / spawn / door
  sets across districts (the C5 template must fail this audit — prove
  it by running v2.1 against the old parked C5 districts and showing
  the failures, then against N2 finals showing clean).
- Beach-material truth table check: every coastal district's declared
  material vs `BEACH_MATERIALS.md`; enum-only values; traction fields
  consistent with material.
- County-id + id-namespace checks (N2 scheme); OSM-checked flag only
  passes with source + date fields present (N1); room-geometry
  completeness (N3); save-schema completeness (N4); route-proof
  non-circularity (N5) if feasible in data — if not, say why and what
  manual check replaces it.
- Licence ledger re-audit: every third-party item in the packs logged
  in `LICENCES.md` terms (CC0/CC BY/MIT/ISC/OFL only), credits owed
  listed. Return-block format check for your own returns.
- Honest limits stay stated: data-only audit, no game/phone/FPS
  claims. Script is read-and-replicated by Nox, not shipped in game
  HTML — keep it dependency-free and readable.
- Gate: v2.1 catches the old C5 clones, passes the final N1–N5 packs
  (or lists remaining failures honestly with owners), output included
  in the return.

## Neil decisions — sign-off-ready, never self-decided

Flag these in return blocks as they arise; finalise everything around
them and keep going: identity brief sign-offs (C4 districts, seven C5
counties); cast (Bet Deal, Bexhill helper, Cornwall/Hampshire
stand-ins, Tomos/Finn placements, Oldest Beacon in Edinburgh);
progression (level cap 40, branches, charm slot); release A/B/C
pricing + co-op priority; hosting v33–v39 + phone verdict (Nox/Neil,
not your chunk — don't wait on it).

## Return format (every chunk)

One chunk per zip via Neil, with the return block from
`PROMPT_TEMPLATE.md`: lane/claim, integration requested, files touched
outside claim (none expected), built vs designed/proposed split, exact
test/audit evidence incl. failures, honest limits, licences touched,
needs-Neil list, recommended next step. Docs and data must agree —
if they don't, that's a fail you report, not a detail Nox finds.
Nox reviews against RULES (£0 / silence / canon / licences / budgets /
place identity / seamless doors / beach truth), grafts into a new
version (base untouched) or parks/rejects with reasons, screenshots,
updates handoff, reports to Neil. A pack isn't "in the game" until
Nox records grafted + version. Hosting still needs Neil.

## Final completion checklist (all of it, Claude)

- [ ] N1 Kent + Act I OSM gate closed with cited checks (or explicit
      proposal labels + reasons); Rye silencer ruling settled; briefs
      sign-off-ready
- [ ] N2 all seven counties de-cloned, beach truth declared, ids
      namespaced, uniqueness shown
- [ ] N3 all 9 Stronghold stubs geometried (Vaults diffed vs built
      v26); interiors/voice checked
- [ ] N4 all 18 save keys exact schemas (or explicit need-from-Nox
      flags); migration + rollback written; progression sign-off-ready
- [ ] N5 route proof passes two distinct county orders; co-op bounded;
      release options sign-off-ready
- [ ] N6 audit v2.1 catches old C5 clones, run over final N1–N5 packs,
      output returned; licence ledger re-audited
- [ ] Every chunk returned via Neil with return block; Neil-decision
      items flagged sign-off-ready, nothing self-decided
