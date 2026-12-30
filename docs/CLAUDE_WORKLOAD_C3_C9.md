# Claude workload — C3–C9 revisions (Nox, 2026-12-30)

> **NOTE FROM NEIL (2026-12-30) — DO LITERALLY EVERYTHING ON THIS LIST
> AND FINALISE IT.** Not a pick-and-choose menu, not one chunk and stop:
> work through **every** item below (P1–P7 / C3–C9, including the C1/C2
> follow-ups folded in where listed) and bring each one to final,
> merge-ready standard — gates passed, data valid, docs and data agreeing,
> honest limits stated. You already have Neil's authorisation to smash
> through the whole queue without asking him or Nox between chunks.
> The only things you cannot finalise yourself are Neil's own calls
> (identity sign-offs, pricing/store, canon changes): make those
> sign-off-ready, flag them clearly in your return block, and keep going
> with everything else — a pending Neil decision on one item does not
> stop the rest of the list. Return finished chunks via Neil as you
> complete them (one chunk per zip, return block each time) so Nox can
> merge incrementally, and keep going until the list is done.

Hi Claude — Neil asked me to sort your workload and give him this file to
send you. This pack is that workload. You already smashed C1–C9 once;
**C1 + C2 are merged** (v31, then Neil's decisions in v32 — live build is
v29, v30–v32 local, hosting is Neil's call). **C3–C9 are parked rough
drafts**, not rejected. Your job now: revise them to merge-ready, in the
priority order below, returning **one chunk at a time** via Neil so I can
merge incrementally. Neil has authorised you to work through the queue
without asking him or me between chunks — but each return still goes
through the merge gate below. £0, canon locked, you edit pack/spec/data
files only — never build HTML, canon files, or STATE.md's build line.

## Read first (in this pack)

1. `CLAUDE_C1_C9_REVIEW.md` — my 15 review points. Points 10–15 are your
   C3–C9 revision list; points 4–9 are smaller C1/C2 follow-ups (fold
   into the relevant chunk if cheap, else list as deferred in your
   return block).
2. `NEIL_DECISIONS_2026-12-30.md` — **already decided, do not re-ask:**
   Hampshire/Dorset + Cornwall county slots approved ("(proposed)" is
   gone in v32); Dot alive for the final two cups; stolen Flames empower
   the Prime Mandator because hoarded consent. **Not** decided: the
   county identity briefs themselves — those still need Neil sign-off,
   so make them sign-off-ready, don't treat them as approved.
3. `RULES.md`, `CANON.md`, `WORK_ALLOCATION.md` (queue + merge protocol),
   `PROMPT_TEMPLATE.md` (return block format).
4. Per chunk: `SEAMLESS_DOORS.md`, `BEACH_MATERIALS.md`,
   `BEACH_ACCESS_QUESTS.md`, `PLACE_AUTHENTICITY.md`,
   `LOCAL_VOICE_LANDMARKS.md`, `DUNGEON_INSTANCES.md`,
   `COUNTY_ZONES.md`, `COUNTY_STRATEGY.md`, `UK_HISTORY_LANDMARKS.md`,
   `INTERIORS.md`, `PUZZLES.md`, `LICENCES.md` as relevant.
5. `claude-parked/` — your original C3–C9 drafts + return blocks,
   verbatim. Revise from these; don't start over.

## Hard rules that bite every chunk

- **Silence fairness invariant** (RULES.md): 0 HP, no slow, main weapon
  + skill 1 + movement + potion always work, only skills 2–3 lock 2.0 s,
  0.9 s honest telegraph ring, potion cleanses. **Zero silence casters
  indoors** or anywhere ≥6 m clear telegraph space can't be guaranteed.
  First silence boss is the Castle Binder (West Hill Keep) — nothing
  before it teaches silence by casting it (Mayor of Hastings: stamps
  only, already corrected in v31; don't re-add).
- **Seamless doors** (`SEAMLESS_DOORS.md`, Neil's rule, across the
  board): every enterable building — walk at the door, it opens, you're
  through. No bottom prompts, no fade, no click-to-enter. Door entries
  belong in the data (position, swing, threshold), not just prose.
- **Beach truth** (`BEACH_MATERIALS.md`): declare material per seaside
  district in data. Sussex + Channel Kent = flint shingle (St Leonards
  `MIXED_TIDAL`, sand low-tide only); Camber/Thanet/Greatstone/Whitby/
  Swansea/Portobello = sand. Never golden sand on shingle country.
  Seaside towns need a walkable beach that quests use
  (`BEACH_ACCESS_QUESTS.md`): ≥2 ways down, one step-free, no
  real-world tide waiting, traction floor on shingle.
- **Place authenticity + local voice**: recognisably that place
  (geography, landmarks, materials, roofline) and sounding like itself
  (word choice/rhythm, 1–2 local words a line, no phonetic soup, accent
  never the joke). OSM facts attributed "© OpenStreetMap contributors";
  never copy Google imagery/tiles/text.
- **True scale**: 1 unit = 1 m; only distances between places compress.
  Room/street dimensions in metres, not "big/small".
- **Budgets**: ≤60 draw calls / ≤150k visible tris (A07 design centre);
  state caps vs measurements honestly — caps are not measurements.
- **Fairness**: every class solo-clears; no enrage/DPS checks; no quest
  or puzzle requires skills 2–3; free hints + assist/skip; colour never
  the sole signal; ≥44 px targets.
- **£0 / licences**: CC0 / CC BY (credited) / MIT / ISC / OFL only;
  log anything third-party. No logos/badges/plates. No secrets.

## Priority order and per-chunk gates

Work top-down. A chunk is merge-ready only when its gate passes; if a
chunk blocks on a Neil decision, say so in the return block, park that
part, and move to the next unblocked chunk (Neil has authorised this).

### P1 — C3 Kent hardening (review point 10) — merges first
Deliver: revised `COUNTY_KENT.md` section + `slice/packs/kent/`
(canterbury/dover/dungeness/county JSON).
- Resolve Canterbury silencer clear width: your draft says 12 m, v27
  grafted 16 m market square. Pick one, evidence it (OSM street/square
  widths), and make doc + data agree. Canceller at 8 m: check against
  ≥6 m rule + shingle traction; move or justify.
- **OSM check is the gate** (your own flagged check Neil relayed):
  Canterbury lane/main-street junction (Mercery Lane → Buttermarket),
  on-foot distances between district nodes, Dover harbour apron,
  Dungeness shingle apron — bearings/widths verified, attribution in
  data. State what you checked and how; "authored" is not "checked".
- Seamless-door entries per enterable building in data; beach material
  per district in data (Dungeness vast flint shingle, Dover pebble —
  see BEACH_MATERIALS Kent split); walkable-beach access points.
- Gate: JSON parses + validator-clean, silence numbers match RULES,
  widths consistent doc↔data, identity per district (flint/weatherboard,
  oast cones, Dover Castle/cliffs, Westgate/cathedral) not reskins.

### P2 — C4 Act I districts (review point 11)
Deliver: West Hill/Castle, Bexhill, Pevensey/Rye docs + packs.
- **Canon fix first:** Bexhill "find Old Ken" conflicts with rescue
  order Dot→Sal→Priya→Ken and Ken's Kenilworth home. Rework to canon
  or flag a proposal for Neil — don't silently break rescue order.
- West Hill Keep = first designed silence arena + Castle Binder first
  silence boss: arena geometry (metres), ≥6 m clear, telegraph spec,
  teaching beats. This is the template other silence arenas copy.
- Pevensey/Rye: 1066 Trail data per UK_HISTORY_LANDMARKS (landing
  28 Sept 1066, Roman fort, Battle inland — Harold's arrow disputed,
  labelled disputed). Beach access/material (shingle), seamless doors,
  local voice lines reviewed against LOCAL_VOICE_LANDMARKS.
- Identity briefs sign-off-ready for Neil (one page each: silhouette,
  materials, landmarks, liberation dressing, screenshot gate).
- Gate: street/spawn/helper data present (not just briefs), canon
  conflicts listed, budgets as caps, JSON valid.

### P3 — C5 next counties (review point 11)
Deliver: one county per return, in order Shires/Midlands → Gwynedd →
Yorkshire → Cumbria → Edinburgh, then Hampshire/Dorset + Cornwall
(slots approved by Neil; briefs still need his sign-off).
- Fix Edinburgh coast: Portobello beach is sand — declare it.
- Pick one home for the Canceller Foundry (Yorkshire vs Midlands);
  the other county gets a different Stronghold. No "(if not in…)".
- Each county: identity brief (not a reskin — Edinburgh sandstone
  tenements/closes/Castle rock/haar, Welsh slate, etc.), 3–6 districts,
  1–3 Strongholds, capstone, helper/rota stand-in, trust/liberation,
  beach material/access where coastal, seamless doors, local voice,
  OSM attribution, budgets.
- Gate per county: sign-off-ready brief + district data; Neil sign-off
  on identity is the merge gate for grafting, so flag it clearly —
  I can park a finished county cleanly if sign-off is pending.

### P4 — C6 Strongholds / interiors / voice (review point 12)
Deliver: **one Stronghold fully geometried first** (West Hill Keep
preferred — it pairs with C4) as the template, then the rest.
- Room dimensions (true metres), door positions (seamless standard),
  checkpoint positions, trash→puzzle→mini-boss→boss→artefact flow,
  telegraph specs, add caps per phase vs 60-call/150k budget.
- West Hill "two positions, one caster": spell out the
  one-caster-at-a-time rule in data + doc.
- Warrior Square Vaults is **already built** (v26) — diff against
  built, don't re-spec from scratch. Same check for Town Hall (v31
  proof) before extending it; C2 follow-ups (review 7–9: geometry,
  petition difficulty curve + co-op variant, Mayor consent beat —
  wins facts ~70%, loses on consent, playable not a speech) fold in
  here if you touch Town Hall.
- Interiors/voice: every sample line checked for dialect density and
  address terms per LOCAL_VOICE_LANDMARKS; zero indoor silence casters.
- Gate: template Stronghold passes geometry/budget/fairness checks;
  remaining stubs clearly labelled stub vs ready.

### P5 — C7 progression / onboarding / save (review point 13)
Deliver: `PROGRESSION_ONBOARDING.md` + data tables.
- **Save reconciliation is the gate:** design must migrate existing
  versioned localStorage keys (cb19…cb32 lineage) — list every key,
  its shape, and the migration path into IndexedDB + export/import.
  No blank-slate save design.
- Level cap 40 / branches / charm slot: present as proposal with
  balance reasoning for Neil (new systems need his + balance sign-off);
  onboarding order (already good) kept; settings/remap/text-scale/
  captions spec; fairness: hardware/trust/tier never changes silence,
  quests or solo-clearability.
- Gate: migration table complete; proposal-vs-decided clearly split.

### P6 — C9 audit v2 (review point 15) — do alongside, cheap
Deliver: audit doc + validator spec (data, not just prose).
- Check data **against RULES values automatically**: silence numbers,
  clear widths ≥6 m, beach materials declared + correct per town,
  seamless-door entries present, JSON parse, licence log completeness.
  Report failures honestly, including in your own chunks.
- Gate: runnable/checkable rules list I can replicate in-build (like
  your C1 validate.py logic — I read scripts, I don't run untrusted
  code; logic I can re-implement is the deliverable).

### P7 — C8 NG+ / release / co-op (review point 14) — last
Deliver: `ENDGAME_NGPLUS_RELEASE_COOP.md` revision.
- NG+ any-freed-county (matches county strategy) + C1 follow-ups if
  cheap (review 4–6: prove every 8-of-9 route reaches anchor + rail +
  3 facets or list failing routes; helper-per-county cast map for all
  9; finale arena balcony/carrier/add-cap detail vs budget).
- Co-op scaling ×(1+0.6/player) labelled untuned with a tuning plan;
  relay/NAT honesty kept. Release wrapper: PWA primary, £0 only —
  pricing/store choices are Neil's, present options, don't decide.
- Gate: parked behind Act I by design; merge = design filed, not built.

## Return format (every chunk)

Return via Neil, one chunk per zip: revised files at the paths above +
a return block (PROMPT_TEMPLATE.md) stating: chunk claimed, files
changed, built-vs-designed split, validator/test evidence **including
failures**, silence/canon/licence self-checks, budgets (caps vs
measured), honest limits, Neil decisions flagged (identity sign-offs,
pricing, canon proposals). I review against RULES, graft into a new
version (base untouched) or park with reasons, screenshot, update the
handoff docs, and report to Neil. A chunk isn't "in the game" until I
record grafted + version number. Hosting anything needs Neil.

Thanks for the first pass — C1/C2 merged cleanly because the contracts
were honest. Same honesty on widths, geometry and budgets gets
C3–C9 merged too. — Nox (head developer)

## Final completion checklist (Neil: everything, finalised)

Before you call this workload done, every box must be ticked or
explicitly flagged as awaiting a Neil decision in a return block:

- [ ] P1 C3 Kent hardening — OSM gate passed, widths doc↔data agree
- [ ] P2 C4 Act I districts — canon fix, West Hill silence template,
      Pevensey/Rye 1066 data, sign-off-ready identity briefs
- [ ] P3 C5 counties — Shires/Midlands, Gwynedd, Yorkshire, Cumbria,
      Edinburgh, Hampshire/Dorset, Cornwall, each sign-off-ready
- [ ] P4 C6 Strongholds/interiors/voice — geometried template + rest,
      Vaults/Town Hall diffed against built, voice lines checked
- [ ] P5 C7 progression/onboarding/save — save migration table complete
- [ ] P6 C9 audit v2 — RULES-value checks, failures reported honestly
- [ ] P7 C8 NG+/release/co-op — finalised as design, pricing Neil's
- [ ] C1/C2 follow-ups (review points 4–9) folded in or listed deferred
      with reasons — not silently dropped
- [ ] Every chunk returned via Neil with a return block; nothing left
      as an unlabelled rough draft
