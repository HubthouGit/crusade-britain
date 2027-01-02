# Crusade Britain — MODELLING: ENEMIES & NPCs

For Neil (boss, final word) and the modelling / graphics / build agents.
£0 only, licence-clean, canon untouched, **no game files edited by this
document, nothing hosted**. 2026-12-30.

Scope: shamblers, hecklers, officials, silence casters, mayors, the Prime
Mandator, Dot Dover and the named helpers, the queueing Compliant, and
ambient crowd variants. Hero classes are covered by `CHARACTER_MODELS.md`
and `GRAPHICS_BIBLE.md`; where this document disagrees with the bible on
palette, budgets or the ledger, **the bible wins** until Neil rules
otherwise.

**The one-sentence brief:** every enemy and NPC is a recognisably rounded
British person on one shared rig, told apart at phone size by silhouette,
posture, one signature prop and palette — never by a new skeleton, never
by reverting to boxes, and never by spending draw calls the ledger has
not got.

---

## 1. Non-negotiables

1. **Neil is boss.** New enemy types, new named NPCs, a dedicated
   Canceller body, mayor scale changes and any Prime Mandator face reveal
   are proposals here, not decisions. Story files are canon where they
   differ from this document.
2. **Rounded / bevelled, always** (`CHARACTER_MODELS.md` §3): capsules,
   ellipsoids, lathe profiles, tubes and bevelled extrusions; smooth or
   creased normals; tapered limbs; a joint ball / deformation loop at
   every pivot; parts overlap, never abut. No visible `BoxGeometry`, no
   flat shading, no limb under the segment floor for its tier. The one
   in-fiction box — a binder/clipboard — is still bevelled (radius
   0.005–0.02 m, 2–3 bevel segments).
3. **Menace, comedy and pathos come from mass, posture, palette and
   props.** The Mandate's people are rounded humans who have been
   *filed*, not robots or spiky monsters. That is both the satire and
   the horror. No spikes, no angular skulls, no claw hands.
4. **One rig, one body family, overlay kits.** §2. A new character is a
   profile edit + hair/headwear + coat shell + one prop + palette, in
   that order of preference. A new rig needs Neil's approval and a
   budget case.
5. **Silhouette first.** If a character cannot be named from its black
   shape at 740×360 in a grey street, fix proportion/posture/prop before
   touching texture. Detail that does not survive that screenshot is
   decoration the phone budget cannot afford.
6. **£0 pipeline only:** procedural rounded primitives now; MPFB /
   MakeHuman CC0 body or Mixamo body + mocap (royalty-free, ship inside
   the game only, no raw redistribution, Neil's own free Adobe ID);
   Quaternius / KayKit CC0 for crowd fallback; Blender + Krita for
   re-dress, bevels and AO bake. Log source, licence and date per asset;
   re-check pack pages / Adobe FAQ before any paid release.
7. **Phone budgets are law:** low-end phone-class (Mali-G57), stable 30fps
   floor at minute 10 thermal, ≤60 draw calls and ≤150k visible tris in
   the worst frame, ≤8 bound textures, transparency <30%. §8–§9.

---

## 2. Shared rig and body family (reuse, do not fork)

### 2.1 One skeleton

- Mixamo-compatible bone names, never renamed, **≤60 bones** after
  pruning fingers/toes (mitten hand + thumb, finger grooves painted).
  Max 4 skin influences per vertex, aim 2 on coat/kit; joint-ball
  vertices weighted ~50/50 across the joint so bends fold, not tear.
- Origin at ground between feet, facing +Z, metres. Hero reference
  height ~1.75 m, Style 2 proportions (head ≈1/6.5 of height, hands
  slightly large) under Style 1 gritty cinematic light.
- Sockets (empty bones / `Object3D`, no geometry of their own):
  `socket_hand_R`, `socket_hand_L`, `socket_back`, `socket_hip_R`,
  `socket_head` (cap/goggles/head torch), `socket_chest` (chain of
  office, medallion, lanyard). Every prop in §4–§6 attaches to one of
  these; a prop that needs a new bone is redesigned, not rigged.
- Coat skirt = lower panels weighted to thigh/shin + shared `uWind`
  sway. No cloth simulation, no per-character wind. Long coats exist
  for Breakwater, Dot, mayors and the Prime Mandator; everyone else
  wears a shorter shell so coat-panel cost is paid only where it reads.
- No facial rig, no morph targets. Face = rounded skull + jaw mass +
  painted features in the atlas; expression is head pitch, posture and
  dialogue. The Prime Mandator and Mags Rye get hero segment counts for
  close framing, not a face rig.

### 2.2 Three body profiles, same rig

Variety is lathe-profile edits baked into geometry, **not** runtime
non-uniform node scale (which skews normals). Three profiles cover the
whole cast; height jitter ±4% and shoulder jitter ±6% (seeded, §7) do
the rest.

| Profile | Build | Who uses it |
|---|---|---|
| **A — Standard** | Hero proportions, elliptical torso (Z ×0.72), waist taper | Heckler, Binder, Auditor/Canceller, most helpers, crowd base |
| **B — Broad / short** | Lower waist, wider pelvis and chest, shorter legs, belly option | Dot Dover, Enforcer, mayors, Sal Whitby, queue/crowd variant |
| **C — Tall / thin** | Narrow chest, longer limbs, slight stoop baked into rest pose | Old Ken, Mags Rye (stoop variant), Ruth Kendal, shambler base, Prime Mandator (upright variant) |

Gender, age and build read through profile + hair mass + palette + prop.
Do **not** build separate male/female/old bodies; that is the scope trap
the bible already rejected. Skin tone, stubble, Mandate pallor and
age lines are atlas / vertex colour on the same rounded head.

### 2.3 Posture is a modelling input, not just animation

Rest-pose posture is baked as an additive pose layer over shared clips
(§7.2), so one walk cycle serves the whole cast:

| Posture layer | Spine / head / arms | Reads as |
|---|---|---|
| **Hunched** | Spine pitched ~25°, head low and tilted, arms long and hanging, shoulders asymmetric | Shambler |
| **Thrown-back** | Head back, jaw dropped, chest inflated | Screecher |
| **Chin-up** | Spine straight, chin raised, elbows tucked, prop held like a shield | Officials |
| **Rooted cast** | Feet planted, one/both arms raised, head up, utterly still legs | Silence caster (§4.3) |
| **Performative** | Chest out, arms wide, gestures overshoot, chin to the crowd | Mayors |
| **Reassuring** | Perfectly upright, hands calmly clasped or open, no wasted motion | Prime Mandator |
| **Bowed** | Head down ~30°, shoulders rounded, hands holding a form/bag | Compliant queue |
| **Neighbourly** | Relaxed, weight on one hip, head up, hands busy with a prop | Helpers, freed crowd |

Posture layers must survive the bend gate (no gap/pinch at shoulder,
elbow, hip, knee in extreme poses) and must not be so extreme that
shared clips clip coat panels through legs.

---

## 3. Silhouette language (the cast at a glance)

One signature shape + one signature prop + one palette family per
archetype. If two archetypes share all three, one of them is wrong.

| Archetype | Silhouette cue (black shape) | Signature prop | Palette family |
|---|---|---|---|
| Shambler | Hunched spine, low tilted head, over-long hanging arms | Torn coat hem; nothing held | Washed-out everyday clothes, pallor skin |
| Screecher | Shambler + head thrown back, open jaw mass | None — the chest/head is the prop | Shambler palette, darker throat/eye paint |
| Heckler | Upright, leaning back, one arm up mid-shout, other hand cupped/pointing | Megaphone cone *or* rolled forms tube (Neil to pick, §11) | Grey-form with one rationed red stamp accent |
| Binder (official) | Chin-up, binder clutched to chest like a breastplate | Bevelled binder / clipboard | Placeless grey-form suit |
| Enforcer (official) | Widest official shoulders, form-shield rectangle-with-rounded-corners held front | Curved bevelled form-shield + baton | Grey-form, darker, hi-vis edge stripe only |
| Auditor / Canceller (silence caster) | Rooted, both arms raised in the cast pose; tall thin profile | Raised empty hands + paper scraps (VFX); lanyard/medallion glint | Grey-form; violet is VFX only, never clothing |
| Mayor (boss) | Broad belly lathe, long coat flare, chain arc across chest | Chain of office + medallion ellipsoid; town bell rope in arena | Civic navy/charcoal, chain glint; performative |
| Prime Mandator | Immaculate long coat, perfect posture, nothing ragged, nothing held | None. Empty calm hands are the prop | The cleanest grey in the game; Beacon-warm rim only |
| Dot Dover | Short, broad, bun/headscarf, long coat, oar diagonal | Boat oar (capsule shaft + bevelled blade) | Warm seaside layers; warms further when freed |
| Named helpers | Standard/broad/thin profile + trade prop (§5.2) | One trade prop each | Warm local palette, place-flavoured |
| Compliant queue | Row of bowed heads, identical coat shells, forms held at waist | Paper form (thin bevelled panel) / shopping bag | Uniform grey, tiny tint jitter only |
| Freed crowd | Heads up, varied coats/hats/bags, gestures | Bags, tools, instruments, bunting in hand | Local colour returns; per-place palette |

Colour rules (bible §1.2) apply to bodies exactly as to the world:
amber is Beacon/quest/liberation only; red is rationed (stamp accent,
danger, postbox); violet = silence VFX, cyan = Boffin gadgets, green =
Medic heal/freed — none of these become enemy clothing colours.
Liberation desaturation (saturation ×0.45 grey → 1.0 freed) applies to
characters; officials stay grey-form longest, freed NPCs warm up,
telegraph/VFX colours are exempt at every value.

---

## 4. Enemies

### 4.1 Shambler (Woke Zombie) — the horde

Canon: the Prime Mandator's army; horde behaviour, bell/fog redirection,
whispered orders. First enemy the player meets; teaches melee, dodge
and target priority.

**Model**
- Profile C hunched: torso lathe tilted, head ellipsoid low and rolled
  ~10° to one side (seeded side), forearm +15% length, asymmetric
  shoulder heights (±0.03 m), fingers as one mitten mass with painted
  grooves — reaching hands must read as hands, not paddles.
- Torn coat shell: hem profile jitter (ragged edge from profile points,
  not alpha-cut planes), one sleeve shorter than the other on some
  variants, collar askew. Damage lives in baked AO / atlas paint
  (pallor, dark eye sockets, grime) on the rounded head — scarier than
  any angular skull, and free at runtime.
- Everyday British clothes underneath (jumper, shirt, jeans, trainers
  with toe ellipsoids): these were neighbours. Palette washed toward
  grey; no uniform, no armour, no glowing eyes.
- Variants (seeded, §7): 3 coat lengths × 3 hair masses × palette jitter
  × hunched-side flip. A summoned wave must not look cloned, but every
  variant is the same mesh family and material.

**Animation needs** — zombie walk (shamble, uneven stride), lunge attack
(neck-bite reach, squash ≤±8% about ground contact), hit react (head
snap), death (crumple, not ragdoll), bell/fog redirect turn (head lifts
toward London/bell — the story tell), flinch/scatter at Beacon relight,
idle sway. Speed/phase jitter per instance so a horde does not march
in sync.

**Budget** — 4–6k tris solo/small groups; **2–3k crowd-LOD version is
mandatory in 11–14-alive waves** (§8). 1 draw call. No held weapon, so
no socket cost.

### 4.2 Screecher — priority target variant

Canon: teaches target priority (Dot rescue). Same body as shambler;
reads by posture before the scream.

- Head thrown back, jaw ellipsoid dropped, chest lathe inflated +10%,
  arms slightly out and rigid. Painted darker mouth/eye sockets.
- Animation: inhale swell (chest scale via spine layer, not mesh
  scale), scream pose held, then shambler set. The telegraph is the
  silhouette change — model must make thrown-back vs hunched obvious
  from behind, since the player may first see it across a street.
- Budget: shambler budget +~200 tris for jaw/chest variant. Counts as
  elite for LOD: never crowd-LOD while its scream can trigger.

### 4.3 Heckler — ranged official-adjacent

Canon: ranged enemy, keeps ~5.5 m, kites; taunts are a silence-cast
source in current mechanics (§4.4). Must read as *the loud one* before
it fires.

**Model**
- Profile A upright, leaning slightly back, chin up. One arm raised
  mid-shout in idle/taunt poses; pointing arm for the shot wind-up so
  the projectile origin is readable.
- Signature prop — **decision for Neil (§11):** (a) megaphone
  (lathe cone, ≥12 radial segments, bevelled rim torus, capsule
  handle) reads instantly and is funny; or (b) rolled-forms tube
  (capsule + paper spiral paint) keeps the paperwork theme pure.
  Modelling cost is similar (~250–350 tris); do not model both.
- Grey-form jacket shell, one rationed red stamp accent on chest
  (atlas paint), lanyard tube. No hat, or a flat official cap variant
  distinct from Breakwater's (straighter brim, grey) — never confuse
  the tank's signature cap with an enemy's.

**Animation needs** — standing talking / shouting loop, point-and-fire
wind-up matched to projectile timing, backpedal/strafe kite, taunt
(silence cast, §4.4), hit react, death. Kiting feet must not slide:
stride length matched to retreat speed, or use a shuffle-step clip.

**Budget** — 4–6k tris incl. prop, 1 draw call (prop merged into body
geometry or socketed within the same material; if socketed as a second
mesh it spends the weapon draw call and must be counted in §9).

### 4.4 Officials and silence casters

Canon: checkpoints, depots, compliance camps; paperwork mechanics
(binders, form-shields, auditors); defection possible. Silence is the
fairness-critical mechanic: 0.9 s rooted raised-arm cast, violet ring
r2.0, skills 2–3 locked, attack + skill 1 stay lit. **Modelling serves
that telegraph; it never decorates over it.**

**Naming/mechanics note for Neil:** current mechanics
(`V18_MECHANICS_SPEC.md`) let shamblers/hecklers roll the silence taunt,
while story files introduce Canceller elites from Act II. This document
models both without changing mechanics: the cast pose (§2.3 rooted
cast) is identical whoever casts, and the Canceller/Auditor overlay
below is ready if/when a dedicated caster is approved. Decision logged
in §11.

#### Binder — the clerk with a breastplate
- Profile A chin-up; bevelled binder (rounded-box / bevelled extrusion,
  2–3 bevel segments) clutched two-handed to chest, paper edge painted
  in atlas, red stamp accent. Writing idle (head down, one hand
  scribbling), binder raised as a weak shield in combat, defection
  pose (binder lowered, head up — the same model, posture layer swap;
  a defecting Binder must visibly stop being grey-form in behaviour
  before palette catches up).
- Budget 4–5k tris, 1 draw call.

#### Enforcer — form-shield wall
- Profile B, widest official shoulders (deltoid ellipsoids +15%),
  curved form-shield: bevelled panel bent around Y (radius ~0.55 m,
  rolled rim tube), paperwork lines painted in atlas, thin hi-vis edge
  stripe only. Baton = tapered lathe + ball pommel. Shield must read
  as *flank me* from the front and be obviously absent from behind —
  back view shows coat shell and strap tube, no shield silhouette.
- Animation: shield advance (short steps), shield bash, stagger when
  flanked, death. Shield arm is a held pose layer over walk clips.
- Budget 5–6k tris (shield ~600), 1 draw call merged, or 2 if shield
  is socketed for bash animation — count it honestly in §9 either way.

#### Auditor / Canceller — silence caster (elite)
- Profile C tall/thin, immaculate grey-form coat shell (shorter than a
  mayor's, longer than a Binder's), lanyard + medallion ellipsoid that
  catches rim light, **empty raised hands** — the cast is the prop.
  No staff, no orb, no violet clothing; violet belongs to the ring,
  scraps and dome VFX.
- Cast readability requirements (binding): both arms raised clear of
  the head silhouette by frame 3 of the 0.9 s wind-up; legs rooted and
  still (movement reads as "not casting"); head up facing the hero;
  pose held, not looped, until resolve/interrupt; interrupt react
  (arms drop, stagger) distinct from ordinary hit react so Medic
  Overcharge counterplay is visible. Paper scraps orbit via VFX pool,
  never as modelled geometry.
- Budget 4–6k tris, elite LOD (never crowd-LOD), 1 draw call.

#### Generic official / checkpoint clerk (ambient)
- Profile A, Binder overlay minus binder (form panel in one hand),
  crowd segment counts when static at checkpoints/camps. Exists so
  camps feel staffed without spending elite budgets. 2–3k tris,
  instanced/static where possible (§8.3).

### 4.5 Mayors — boss family

Canon: Mayor of Hastings (statue artillery, bell-summoned shamblers),
a mayor who chose the Mandate, Mayor of London, optional Rye mayor.
One boss body, per-mayor overlay; the family resemblance is the joke
and the horror — same chain, different man.

**Model**
- Profile B broad with belly lathe, long coat shell flaring to
  mid-shin (hem roll, back vent), chain of office = tube arc + medallion
  ellipsoid on `socket_chest`, civic rosette (flattened ellipsoid,
  rationed red) optional per mayor. Performative posture layer.
- Scale: ~1.05–1.1× hero height via profile, not node scale. Bigger
  silhouette, same roundness, same rig. Statues of the mayor reuse the
  same mesh with a stone palette/atlas swap and a plinth — modelling a
  separate statue is waste; the falling-statue telegraph needs the
  silhouette to match the man.
- Per-mayor identity = palette + hair mass + one prop (Hastings: bell
  rope / unveiling scissors; chosen mayor: Mandate sash; London:
  grander chain, darker coat). No new rigs, no new skeletons.

**Animation needs** — arguing/taunt gestures, statue-unveil flourish,
bell-ring summon (pulling-rope clip), slam wind-up (0.85 s, red r3.4
telegraph), phase-2 enrage (posture layer: coat open, gestures bigger,
speed up — not a model swap), stagger, death/defeat (chain medallion
drops — socket prop fall via VFX/physics-lite, not a clip).

**Budget** — 5–6k tris (boss allowance within NPC 4–6k; chain + coat
panels are where it goes), 1–2 draw calls. Boss fights cap adds so
boss + wave stays inside §9 worst frame.

### 4.6 The Prime Mandator — final villain

Canon: ordinary official who decided Britain was ungovernable free;
calm, reasonable, administrative; reassures, never shouts; ruined
London, fog-heart, 3-phase summons, Canceller silences pulse. Old Ken
taught him as a boy.

**Model — horror by polish**
- Profile C upright variant: the **most smoothly finished figure in
  the game**. Perfect long coat shell, no ragged hem, no askew collar,
  hero segment counts, flawless bevels, calm clasped/open hands, no
  weapon, no chain, no medallion, no crown, no spikes. Ordinary
  immaculate suit; the cleanest grey palette; Beacon-warm rim light is
  the only warmth on him.
- Face: rounded skull + jaw mass + painted features, deliberately
  unremarkable. No likeness, no borrowed identity. If Neil later wants
  a close-up reveal, that is a hero-tier head pass with his approval —
  not a facial rig, and not before the silhouette gate passes.
- He must read at distance by *stillness and finish* among shamblers:
  upright where they hunch, clean where they tear, calm where mayors
  perform. If he needs a glowing effect to be found in his own arena,
  the modelling has failed; fix posture/palette/rim, not VFX.

**Animation needs** — reassuring open-hand gesture (slow, small),
summon gesture (one hand raised, unhurried — contrast with the
Canceller's rooted cast), silence-pulse cast (shared rooted pose,
slower ease), phase transitions as posture changes (coat opens,
hands unclasp, head tilts — escalation by subtraction), stagger
(minimal — he does not flail), defeat (sits/kneels, hands fold; the
ending beat is Neil's story call, model must support kneel + seated
poses without coat clipping).

**Budget** — 6k tris ceiling (hero segment counts, NPC tri cap; spend
on coat/head/hands, save on kit he does not have), 1 draw call.
Finale waves use crowd-LOD shamblers so the Mandator never competes
with his own horde for tris.

---

## 5. Named NPCs: Dot and the helpers

Rule: place-named helpers, one trade prop each, warm local palette,
neighbourly posture. Each is a profile + hair + coat shell + prop +
palette on the shared rig. Station/idle behaviour (fishing, building,
remedy-mixing) is a pose layer + prop, not a bespoke rig.

### 5.1 Dot Dover — first rescue, emotional anchor

- Profile B short/broad, hair bun ellipsoid (+ headscarf shell variant
  for seafront weather), long coat shell, sturdy boots with toe
  ellipsoids, boat oar = capsule shaft + bevelled flat blade held
  diagonal (her silhouette cue, mirrors Scrapper's bat diagonal but
  longer and two-handed). Warm palette; the anti-blocky exemplar NPC —
  if Dot looks blocky, every NPC does, so she is in the close-up gate.
- Animation: doorway hold (oar braced), oar swing (shared melee,
  slower), walk, wave/shout (rescue beat), bell-ring, fishing idle,
  shopkeeper lean, seated. Oar socketed `socket_hand_R` with left hand
  IK-free grip pose — check grip in bend gate, hands must stay on shaft.
- Budget 4–6k tris incl. oar, 1–2 draw calls (oar socket = weapon
  call if separate mesh).

### 5.2 Helper roster (one prop, one palette, no new rigs)

| Helper | Profile / hair | Trade prop (socket) | Modelling note |
|---|---|---|---|
| Mags Rye | C stoop, grey hair mass, shawl shell | Beacon fragment / lantern (hand) | Prologue close-up risk: hero segment counts; shawl = flared shell, hem roll |
| Sal Whitby | B broad, short hair, builder's belt | Tool belt pouches (hip) + hammer (hand) | Pouches bevelled extrusions; hi-vis muted, not Medic-bright |
| Priya York | A, hair tied back, satchel | Satchel + remedy bottles (hip/back) | Bottles = lathe profiles, green is remedy paint only, rationed |
| Old Ken Kenilworth | C tall/thin, flat cap variant | Walking stick (tube + ball handle), map roll (back) | Cap distinct from Breakwater's: softer, older, no shield-stripe logic |
| Jess Carlisle | A, railway cap, jacket shell | Wrench (hand), signal lamp (hip) | Lamp emissive via atlas channel, no extra draw call |
| Tomos Swansea | B broad, rolled sleeves | Seed sack / tool (back/hip) | Forearm capsules bare like Scrapper but thicker, farm palette |
| Finn Oban | A, longer hair mass | Instrument case (back) / fiddle shape (hand) | Case = rounded box; songs are audio/VFX, model stays simple |
| Ruth Kendal | C tall/thin, hood shell variant | Bow shape or tracking staff (back) — Neil/story to confirm | Scout silhouette: hood + back diagonal, quiet palette |

Skin/hair variants = atlas/vertex colour + hair-mass swaps. A helper
who settles in a freed town keeps home palette accents (voice rule:
survivors keep home voice; model keeps home colours) while liberation
warmth applies around them.

**Budget** — 4–6k tris each, 1 draw call (+1 only if trade prop is a
separate socketed mesh; prefer merging static props into body geometry
and socketing only props that animate in hand).

---

## 6. Compliant queue and crowd variants

### 6.1 The Compliant — queueing crowd

Canon: queues at shuttered shops, ferry queue for a boat that will
never come, applauding a statue unveiling on cue, walked out of fog
one by one; some wake up, some don't. Seriousness lives here — model
them as people, not props.

**Model**
- Crowd segment counts (head 12×9, torso lathe 10 radial, limbs 8/3),
  bowed posture layer, identical grey coat shells with tiny tint jitter
  (±6% hue, seeded), paper form (thin bevelled panel) or shopping bag
  (rounded box + capsule handles) held at waist. Heads bowed via head
  pitch on the shared rig; neck ball covers the bend.
- Uniformity is the point, cloning is not: 3 profiles × 4 hair masses
  × 2 coat lengths × bag/form/none, seeded per queue position, no two
  neighbours identical. Uniform grey, varied humans.
- Wake-up state = posture layer swap (head lifts, shoulders open) +
  palette warmth lerp. No model swap, no particle requirement; the
  head lifting must read at 740×360 because the quest beat depends on it.

**Animation** — shuffle step (slow walk 0.5×, short stride), standing
sway, form-glance (head dip), applaud on cue (shared clap clip,
phase-locked for the statue ceremony — synchrony is the satire),
wake-up head lift, walk-out follow. Static queue members use shader
sway / instancing (§8.3), not individual mixers.

**Budget** — 2–3k tris each, 1 draw call each if skinned, **or**
instanced batches (one draw per variant batch) when static. Queue
length is governed by §8.3 caps, not by how many look good in Blender.

### 6.2 Ambient crowd variants (freed towns, markets, stations)

Proposals for Neil's approval; build only the sets a zone needs.

| Set | Where | Variant levers |
|---|---|---|
| Freed neighbours | Liberated streets | Heads up, varied coats/hats/bags, neighbourly gestures, local palette warm |
| Market / stallholders | Freed market, harbour | Apron shell, crate (bevelled in-fiction box) or bag, stall-lean pose |
| Workers | Building sites, railway, harbour | Tool belt / hi-vis muted shell / flat cap variants, trade prop |
| Seaside locals | Promenade, beach, pier | Headscarf/flat cap, deckchair-side idle, fishing rod (tube) |
| Travellers | Station, bus stop, ferry | Suitcase (rounded box + capsule handle), coat + hat, waiting sway |
| Ceremony crowd | Mayor statue unveiling | Compliant set reused, applaud clip, phase-locked |

Anti-clone rules (sporadic, not uniform — Neil's taste): seeded jitter
height ±4%, shoulder ±6%, tint hue ±6% / value ±8%; no identical
neighbours; local place accents change per zone (Edinburgh coats/hats
≠ St Leonards seaside ≠ Welsh valley) via palette + headwear + prop
sets, never via new rigs. Crowd figures never use crowd segment counts
if they walk up to camera or speak — promote that individual to NPC
tier instead.

**Budget** — 2–3k tris, instanced/static preferred, 1 draw per batch
or per skinned individual counted in §9.

---

## 7. Animation needs (shared library, posture layers)

### 7.1 Clip library — enemies/NPCs share, hero clips reused where honest

Target: ~10 enemy/NPC clips beyond the hero set, whole animation set
≤2 MB compressed, in-place, root translation stripped, 30fps,
cross-fades 0.15–0.25 s. Mixamo search terms are starting points;
Quaternius Universal Animation Library (CC0) is the no-Adobe fallback.
Trim every clip to mechanics timing in Blender — a beautiful wind-up
that lies about hit timing is a bug.

| Clip | Used by | Loop / length | Modelling requirement |
|---|---|---|---|
| Idle breathe | All | Loop | Coat/kit must not clip at breath extremes |
| Walk / shuffle | Officials, helpers, queue (0.5×) | Loop | Stride matched to move speed; toe roll, no slab slap |
| Shamble | Shambler, Screecher | Loop, uneven | Asymmetric shoulders survive; phase jitter per instance |
| Lunge attack | Shambler | One-shot, melee timing | Reach reads; squash ≤±8% about ground |
| Scream swell | Screecher | One-shot hold | Chest/head silhouette change obvious from behind |
| Talk / shout | Heckler, Binder, mayors | Loop | Pointing arm clear of head silhouette |
| Point-fire | Heckler | One-shot | Projectile origin = hand/prop tip, readable wind-up |
| Kite backpedal | Heckler | Loop | No foot slide at retreat speed |
| Rooted cast | Silence casters, Mandator | 0.9 s hold | Arms clear of head by frame 3; legs still (§4.4) |
| Interrupt stagger | Casters | One-shot | Distinct from hit react; arms drop |
| Shield advance / bash | Enforcer | Loop / one-shot | Shield held pose layer; flank stagger separate |
| Writing idle | Binder, clerks | Loop | Head-down scribble; binder grip holds |
| Arguing / unveil / bell-ring | Mayors | One-shots | Gestures overshoot; rope grip on bell clip |
| Slam wind-up | Mayors, Mandator phases | 0.85 s | Telegraph honest; coat flare does not hide ring |
| Reassure gesture | Prime Mandator | Slow one-shot/loop | Small, calm, hands visible |
| Hit react (light/heavy) | All enemies | One-shots | Head snap; no joint gap at extremes |
| Death / defeat | Enemies, mayors, Mandator | One-shots | Crumple/kneel/sit supported; coat no floor clip |
| Queue shuffle / sway / applaud | Compliant, ceremony | Loops | Applaud phase-lock option; bowed heads hold |
| Wake-up | Compliant | One-shot | Head lift reads at phone size (§6.1) |
| Wave / lean / station idle | Dot, helpers | Loops | Trade prop grip/lean contact holds |
| Flinch-scatter | Shamblers at relight | One-shot | Turn toward/away from Beacon reads in silhouette |

### 7.2 Layering rules

- **Base clip + posture layer (§2.3) + prop held-pose layer.** One walk
  clip + hunched layer = shambler; same clip + chin-up + binder grip =
  Binder. Author layers as additive poses, not duplicate clips.
- **Speed/phase jitter** per instance (seeded): walk/shamble speed
  ±10%, idle phase random, applaud phase-locked only when scripted.
  Hordes and queues must never move as one organism unless the story
  says they do (statue ceremony).
- **Telegraph clips run on real time** even in hit-stop (bible §7);
  modelling must not add anticipation frames that delay the readable
  pose past the fairness window.
- **Off-screen animators paused; distant animators half-rate** (§8).
  No per-frame allocation in mixer updates; pool everything.

---

## 8. LOD and alive caps

### 8.1 Character LOD tiers

Distance is a guide; screen height governs. Never revert to boxes at
any tier — a distant box among rounded figures is more noticeable than
a distant low-segment capsule.

| Tier | When | Tris | Segments | Animation | Shadow |
|---|---|---|---|---|---|
| **L0 Elite** | Boss, Mandator, caster, speaking NPC, Dot close | 5–6k | Named-NPC counts or hero for Mandator/Mags | Full rate | Blob |
| **L1 Standard** | Combat enemies, helpers in view | 4–6k | Named-NPC counts (§3.2 CHARACTER_MODELS) | Full rate | Blob |
| **L2 Crowd** | Wave shamblers, queue, ambient crowd | 2–3k | Crowd counts | Half rate or shader sway | Blob merged / none far |
| **L3 Static** | Distant queue/ceremony, background townsfolk | 1.5–2.5k | Crowd counts, kit texture-only | None / vertex sway | None |

LOD swaps must not pop silhouette: same profile, same prop, fewer
segments/kit. If a swap is visible in the crowd gate screenshot, move
the swap distance, do not add detail back everywhere.

### 8.2 Alive caps (combat)

- **10 alive animated typical, 14 hard** (bible ledger). Hero counts
  separately (2 draw calls); every skinned enemy/NPC with its own
  mixer counts toward the cap, including summoned shamblers and
  defecting officials.
- **Beyond 10 alive, non-elite enemies must be L2 crowd-LOD (2–3k).**
  Elites (Screecher about to scream, silence caster, mayor, Mandator)
  stay L0/L1; the wave around them pays the saving.
- Summon rules, spawn triggers and boss add waves are designed against
  this cap, not discovered against it in QA. A summon that would break
  14 waits or replaces — mechanics own that rule, modelling owns the
  L2 mesh that makes 14 affordable.

### 8.3 Ambient crowd caps (non-combat)

- Static/instanced crowd (L2/L3, no individual mixer, shader sway)
  does not count toward the 14 animated cap, but **does** count toward
  draw calls and visible tris in §9. Working ceiling: **≤24 ambient
  figures in view, in ≤4 instanced draw calls**, queue scenes included.
  A queue longer than that extends around a corner / into fog, or
  waits for Neil-approved budget proof on device.
- The moment a crowd figure speaks, fights, wakes up individually or
  walks to camera, it is promoted to a skinned NPC and counts toward
  §8.2. No stealth mixers.

---

## 9. Triangle and draw-call budgets

### 9.1 Per-archetype ledger

One material per character, shared character atlas (1024² bound;
NPC paint lives in the same atlas / vertex colour — no per-NPC atlas,
no 9th texture bind for a character normal map without a bible
amendment). Emissive via atlas channel / vertex colour. Blob shadows
merged (1 mesh), never a draw call per character.

| Archetype | Tris L1 | Tris L2 | Draw calls | Notes |
|---|---|---|---|---|
| Shambler | 4–6k | 2–3k | 1 | L2 mandatory in 11–14 waves |
| Screecher | 4–6k | — (elite) | 1 | Jaw/chest variant +~200 |
| Heckler | 4–6k | 2.5–3.5k | 1 (2 if prop socketed separate) | Prop merged preferred |
| Binder / clerk | 4–5k / 2–3k ambient | 2–3k | 1 | Ambient clerks instanced |
| Enforcer | 5–6k | 3–4k | 1–2 | Shield is the spend |
| Auditor / Canceller | 4–6k | — (elite) | 1 | Never crowd-LOD |
| Mayor | 5–6k | — (boss) | 1–2 | Statue reuses mesh, stone palette |
| Prime Mandator | ≤6k | — (boss) | 1 | Hero segments, no kit spend |
| Dot / helpers | 4–6k | 2–3k far | 1–2 | Merge static trade props |
| Compliant / crowd | 2–3k | 1.5–2.5k L3 | 1 each or 1 per instanced batch | §8.3 ceiling |

### 9.2 Worst-frame maths (must fit bible §9: ≤60 calls, ≤150k tris)

Environment subtotal 39 calls / 70–100k tris and VFX 5 calls / <4k tris
are the bible's; characters get what is left. Three governing frames:

| Frame | Characters | Character tris | Character calls | Verdict |
|---|---|---|---|---|
| **Typical combat:** hero + 10 alive (2 elite L1, 8 standard) | 9k + 2×5k + 8×4k | ~51k | 2 + 10 = 12 | Total ~56 calls; tris fit only if env ≤95k — QA proves it, averages do not |
| **Hard wave:** hero + 14 alive (1 elite, 13 L2 shamblers) | 9k + 5k + 13×2.5k | ~46.5k | 2 + 14 = 16 | Calls hit 60 with High post; post sheds first, then rain (bible) |
| **Queue scene:** hero + Dot + 24 instanced Compliant | 9k + 5k + 24×2.5k | ~74k | 2 + 2 + ≤4 batches = ≤8 | Tris are the constraint: env at low end, fog cull, queue bends out of view |

If a scene cannot fit: cut prop types → rain → post → shadow map →
render scale → cull closer (bible order). **Never cut:** telegraph
readability, elite silhouette, Dot/helper identity, queue wake-up read.
Character-side cuts, in order: L2 promotion for wave enemies, merge
socketed props, ambient crowd count, kit bevel segments 3→2. Never
segment counts below tier floor, never flat shading, never boxes.

### 9.3 Materials / texture discipline

- Vertex colour × shared atlas; roughness variation (cloth ~0.75, skin
  ~0.55, leather ~0.4, wet shoulders ~0.35) so curved surfaces read
  round, not plastic. Baked AO in atlas/vertex colour: under chin,
  armpits, coat folds, between legs, eye sockets, under straps.
- Palette variants by vertex colour / tint, seeded jitter §6.2. A new
  palette is data; a new atlas is a ledger amendment.
- Character GPU ≤8 MB; animation set ≤2 MB; file add for character
  textures inside the bible's ≤2–3 MB texture allowance.

---

## 10. Build order and acceptance gates

### 10.1 Modelling order (sequential, screenshot-gated)

1. Shared rig + 3 profiles + posture layers; bend gate on extremes.
2. Shambler (+ Screecher variant) and Heckler — first combat read.
3. Binder / Enforcer / Auditor-Canceller overlays; silence cast gate.
4. Dot + Mags (close-up gate pair); helper overlays as zones need them.
5. Compliant queue set + instancing; wake-up and applaud gates.
6. Mayor family (+ statue palette swap); Prime Mandator last, hero
   finish, stillness test among shamblers.
7. Ambient crowd sets per zone identity brief; anti-clone pass.
8. LOD tiers, alive-cap worst frames, minute-10 thermal phone check.

Procedural rounded figures are the interim/blockout for every step;
MPFB/Mixamo body swaps in behind the same proportions, sockets and
clips. If the "upgrade" body reads blockier than the procedural
blockout in screenshots, it is not an upgrade.

### 10.2 Gates (740×360 primary, 915×412 second; Neil's phone decides)

- [ ] **Silhouette gate:** shambler / heckler / Binder / Enforcer /
      caster / mayor / Mandator / Dot named by black shape alone in a
      grey street. Rounded must not mean blobby.
- [ ] **Cast gate:** silence caster identifiable and arms clear of head
      by frame 3 of 0.9 s; ring readable at liberation 0 / 0.5 / 1;
      interrupt react distinct from hit react.
- [ ] **Close-up gate:** Dot + one official + Mandator at ~2× gameplay
      size, raking light: no facet banding, no un-bevelled kit edge,
      no seam step at neck/shoulder/wrist.
- [ ] **Bend gate:** cast overhead, lunge, kneel, shield bash, oar
      grip, bell-ring — no gap, pinch or clothing poke-through.
- [ ] **Queue gate:** bowed row reads as people; wake-up head lift and
      applaud synchrony read; no identical neighbours.
- [ ] **Crowd/perf gate:** 14-alive hard wave and 24-figure queue scene
      inside §9 ledger, 30fps floor at minute 10 thermal.
- [ ] **Grey/freed pair:** same camera, liberation 0 and 1; officials
      stay grey longest, freed crowd warms, telegraphs exempt.
- [ ] **Honesty gate:** label stays "mocap-animated, cinematic grade,
      high-end mobile" until Neil's phone screenshots earn more.

Fail handling order: normals → segment counts → joint cover/overlap →
taper/profile → bevels → texture/AO → palette/rim. Never fix a modelling
fail by adding a texture bind, draw call, light or post pass.

---

## 11. Decisions for Neil (boss)

1. **Silence casters:** keep shambler/heckler taunt casts (current
   mechanics) with Canceller elites from Act II (story), or make the
   Auditor/Canceller the dedicated caster throughout? Modelling
   supports either; the cast pose is shared.
2. **Heckler prop:** megaphone (instant read, funnier) or rolled-forms
   tube (paperwork theme pure)? One prop, modelled once.
3. **Mayor scale:** 1.05–1.1× hero via profile as proposed, or same
   height as hero with bulk/chain doing the work?
4. **Prime Mandator face:** unremarkable painted face as proposed, or a
   hero-tier head pass for a reveal close-up later?
5. **Ambient crowd ceiling:** ≤24 in view / ≤4 instanced batches as
   proposed, or push longer queues and accept env/tris cuts elsewhere?
6. **Ruth Kendal prop:** bow, tracking staff, or neither (hood + pack)?

Until Neil rules, build to the proposals above and keep every option
reversible: overlays and posture layers swap without touching the rig.

---

## 12. Naming and data (so variants stay data, not code forks)

```text
mesh:      chr_profileA / chr_profileB / chr_profileC   (shared rig)
overlay:   ovl_shambler_coat, ovl_heckler_prop, ovl_binder,
           ovl_enforcer_shield, ovl_canceller, ovl_mayor_chain,
           ovl_dot_oar, ovl_helper_<name>, ovl_queue_form
posture:   pose_hunched, pose_chinup, pose_cast, pose_performative,
           pose_reassuring, pose_bowed, pose_neighbourly
variant:   { profile, hair, coatLen, paletteSeed, prop, posture,
             heightJitter, shoulderJitter, tintJitter }
```

A new enemy/NPC variant is a new row of that data plus, at most, one
overlay mesh. If a design needs a new profile, a new posture layer or
a new clip, it is a modelling decision for Neil — not a quiet fork.
Asset log entry per mesh/clip: source, licence, date, tri count, LOD
tiers, draw calls. No log, no ship.

**Bottom line:** one rig, three profiles, posture and props doing the
characterisation; shamblers hunch, hecklers shout, officials file,
casters root and raise empty hands, mayors perform, the Prime Mandator
reassures, Dot holds the doorway with an oar, and the Compliant bow
their heads in a queue of rounded, individual people — all bevelled,
all readable at 740×360, all inside 10-typical/14-hard alive and the
60-call / 150k-tri ledger, £0 throughout.
