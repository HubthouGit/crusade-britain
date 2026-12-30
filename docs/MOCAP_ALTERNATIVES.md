# Crusade Britain — MOCAP / ANIMATION ALTERNATIVES TO ADOBE MIXAMO

For Neil (boss, final word) and the character/animation team. £0 only,
canon untouched, **no game files edited by this document, nothing hosted**.
Researched 2026-12-30. This is a production/licence comparison, not legal
advice; archive the licence text beside every downloaded asset and re-check
before any paid release.

## Head-developer verdict

**Yes — there is a proper alternative, and Neil does not need an Adobe
account.** Mixamo is convenient, not irreplaceable.

Recommended no-Adobe stack:

1. **Mesh2Motion** for an immediate no-account auto-rigging proof and CC0
   hand-keyed clips, exported as GLB/FBX.
2. **KayKit Character Animations** as the first game-ready CC0 clip library
   to retarget and judge; **Quaternius Universal Animation Library** as the
   second library, subject to resolving its current licence-page conflict
   at download.
3. **CMU + 100STYLE + ACCAD BVH mocap** where real human weight matters:
   locomotion variety, queue/shamble styles, martial movement and gestures.
   These are commercially usable with the conditions below.
4. **MPFB/MakeHuman body + Blender/Rigify** as the owned body/rig and
   cleanup/retargeting home. Blender output belongs to its creator.
5. **Our existing 18 procedural clips** remain the timing/mechanics baseline
   and the fallback for actions no library performs correctly — especially
   the rooted 0.9-second Silence telegraph, defib push, kneel patch-up,
   Dot's bell and class-specific weapon actions.

**Decision:** remove Adobe from the critical path. Run a one-session
animation bake-off — Mesh2Motion proof, KayKit/Quaternius retargets, and a
small CMU/100STYLE/ACCAD selection — against the current procedural clips.
Keep the best clip per `cb_*` slot, clean it in Blender, prune/quantise it,
and ship one shared animation library inside the existing phone budgets.

Rokoko's free tier is the only optional account-based extra worth keeping
in reserve for a bespoke filmed performance. AccuRIG is a good Windows
auto-rigger but solves rigging only. Cascadeur Free, DeepMotion Free and
Plask Free are not clean £0 shipping routes because their free output is
non-commercial, export-locked, or commercially ambiguous.

---

## 1. What Mixamo was actually providing

Mixamo bundled three separate jobs:

| Job | Mixamo convenience | No-Adobe replacement |
|---|---|---|
| Auto-rig a humanoid mesh | Upload, place markers, download rigged FBX | Mesh2Motion, MPFB/Rigify, Blender automatic weights; AccuRIG on Windows |
| Ready-made game clips | Large searchable library | KayKit, Quaternius, Mesh2Motion; CMU/100STYLE/ACCAD for mocap |
| Retargeting | Clips already fitted to its rig | Blender retargeting once, then every clip shares our skeleton |

The project is unusually well placed to switch: it already has a rounded
prototype body, a 22-bone skeleton, sockets, 18 timed procedural clips,
speed-matched locomotion, and explicit phone gates. The missing piece is
not a vendor account; it is a disciplined clip-selection and cleanup pass.

### Non-negotiable shipping constraints

- £0 total; no trial that later demands payment to export or sell.
- Commercial use must survive a possible paid release.
- No raw animation pack may be resold or presented as our own asset pack.
- Public-repo reality: embedded clips are extractable, so prefer CC0/CC BY
  or terms that expressly allow inclusion in a commercial product.
- One shared skeleton, target ~30 bones, hard cap 60; prune fingers/toes.
- In-place clips, root translation owned by game code, 30 fps keys.
- Shared animation library ≤2 MB; hero 8–12k tris, NPC 4–6k, crowd 2–3k.
- No runtime cloud AI, account check, telemetry or per-player cost.
- Silence fairness timings remain authored, never left to a library clip.

---

## 2. Comparison at a glance

Quality below means likely result **after** retargeting/cleanup on our
rounded body at 740×360, not the vendor's preview quality.

| Route | Account | Quality | Effort | Licence / commercial | Phone fit | Verdict |
|---|---|---|---|---|---|---|
| **Procedural clips + Blender polish** | None | Medium now; high for bespoke timing | Medium: curves, IK/foot-lock, secondary motion | Ours | Excellent; tiny and exact | **Keep as baseline/fallback** |
| **Mesh2Motion** | **None** | Medium; hand-keyed, game-readable | Low-medium: fit joints, export, prune bones | Code MIT; bundled models/rigs/animations CC0 | Excellent after bone/file reduction | **Immediate proof** |
| **KayKit animations** | Download only | Medium-high game animation | Medium: retarget from KayKit rig | CC0; commercial, no credit required | Excellent | **First library bake-off** |
| **Quaternius UAL** | Download only | Medium-high; broad coverage | Medium: retarget | Pack/itch say CC0, current site licence page creates conflict | Excellent | **Use only after licence file check** |
| **CMU mocap BVH** | None for public files/mirrors | High human motion; variable age/cleanliness | Medium-high: select, trim, loop, retarget | Commercial products allowed; do not resell data itself; acknowledgement requested | Excellent after 30 fps reduction | **Best broad mocap source** |
| **100STYLE BVH** | None | High locomotion styles | Medium: trim/loop/retarget | CC BY 4.0; credit required | Excellent | **Best gait/NPC variety** |
| **ACCAD Open Motion** | None | High; smaller set | Medium | CC BY 3.0; credit required | Excellent | **Useful martial/gesture supplement** |
| **MPFB + Rigify** | None | Body/rig quality high; no clips by itself | Medium-high: Blender install, decimate, weights | MPFB core assets CC0; Blender output creator-owned | Excellent | **Owned body/rig route** |
| **Rokoko Create/Vision free** | Free account | Potentially high bespoke video mocap | Medium: film, upload, clean | Generated-data commercial use reported; terms/assets need care | Excellent after export | **Optional reserve, 30 s/month** |
| **AccuRIG** | Free Reallusion account | Rigging high; no motion library included | Low on Windows; unavailable natively here | Free personal/commercial rigging of owned mesh; ActorCore clips separate | Excellent after export | **Windows-only rigging alternative** |
| **Cascadeur Free** | Account likely | Animation tool high | Medium | **Non-commercial; .casc export only** | Cannot ship from free tier | **Reject for £0 production** |
| **DeepMotion Free** | Free account | Video mocap medium-high | Low-medium | **Non-commercial free tier** | Export exists, licence blocks sale | **Reject for shipping clips** |
| **Plask Free** | Free account | Video mocap medium-high | Low-medium | Free commercial rights ambiguous; paid plan is clear route | Export exists | **Reject unless terms clarified** |
| **AMASS / Bandai Namco** | Registration/download | Excellent datasets | Medium | **Non-commercial** | Technically fine, legally not | **Reject** |

---

## 3. Route A — Mesh2Motion: closest no-account Mixamo substitute

Mesh2Motion runs in the browser, needs no account or subscription, imports
GLB/GLTF/DAE/FBX, lets us position a human skeleton, preview bundled
animations and export multiple animations in one GLB or FBX. Its site says
the models/rigs/animations are CC0; the application code is MIT. The maker
also states the animations are hand-keyed rather than AI-generated.

### Why it fits

- Neil does nothing and creates no account.
- GLB is native to our Three.js direction.
- CC0 clips avoid the public-repo redistribution trap.
- It can test the whole proposition quickly: body in, rigged animated GLB
  out, judge on the Breakwater silhouette.
- Offline/self-hosted options reduce dependence on a website staying alive.

### Limits and risks

- It is not true mocap. Expect clean game motion, not subtle acting.
- Automatic skinning still needs inspection at shoulders, coat skirt,
  elbows, knees and wrists; weight-painting tools help but do not remove
  the bend gate.
- A reported human export had 66 bones. That exceeds our 60 hard cap before
  kit bones, so fingers/toes/helpers must be pruned and channels stripped.
- Export size can be large if geometry and many clips are bundled naively.
  Ship selected clips only, shared once, quantised to 30 fps.
- Our coat/cap/shield kit should be added after the base-body rig proof;
  rigid kit must not be allowed to smear across joints.

**Use it for:** first no-Adobe proof, idle/walk/run/attack candidates,
crowd/NPC clips, and a fallback rig if Blender installation stalls.

---

## 4. Route B — KayKit and Quaternius game-animation libraries

### KayKit Character Animations

KayKit offers 161 humanoid animations in FBX and glTF, described as free
for personal and commercial use, no attribution required, CC0 licensed.
The creator asks users not to resell unmodified copies or claim them as
their own; that request does not prevent using the clips inside our game.

**Strengths:** game-shaped actions, broad categories, glTF availability,
clean CC0 position, no account dependency beyond downloading the pack.

**Weaknesses:** made for KayKit proportions/rigs, so retargeting is real
work; stylised timing may need trimming to our mechanics; some actions
will read too fantasy/toy-like beside the flat-cap reference look.

**Verdict:** first library to bake off. Archive the included licence file
and record pack version/date.

### Quaternius Universal Animation Library

The pack advertises 120+ animations on a universal humanoid rig, including
eight-direction locomotion, combat, emotes, sitting, crawling, swimming and
deaths, in FBX/GLB/Blend forms. The pack and itch.io pages label it CC0 and
free for commercial projects.

**Licence warning:** a current Quaternius site licence page has been
reported as introducing a Quaternius Asset License that forbids reselling
or redistributing the assets themselves, while the pack/itch pages still
say CC0. That distinction matters because our single-file game sits in a
public repository and embedded data can be extracted.

**Verdict:** do not reject the library, but do not ship from it until the
licence file inside the actual download is read and archived. If it says
CC0, use it. If it imposes QAL-style redistribution limits, prefer KayKit,
Mesh2Motion, CMU, 100STYLE and ACCAD unless Neil accepts the risk or the
creator clarifies in writing.

---

## 5. Route C — Real mocap BVH libraries

BVH is only a container: skeleton hierarchy plus per-frame joint rotations
and root translation. It is not automatically game-ready. Every selected
clip still needs selection, trimming, looping, root handling, retargeting,
foot-contact checks, timing edits and compression. The advantage is real
human weight and asymmetry that hand-keyed libraries often lack.

### CMU Graphics Lab Motion Capture Database

CMU provides 2,605 trials across locomotion, physical activities, social
interaction, dance, sport and other categories. Its site says the data is
free for all uses, may be included in commercially sold products, and may
not be resold directly even in converted form. It requests the standard
acknowledgement naming mocap.cs.cmu.edu and NSF Grant #0196217.

Bruce Hahne's MotionBuilder-friendly BVH conversion makes the old ASF/AMC
data practical in Blender. Quality varies by subject and recording date;
later/higher-numbered trials are generally preferable. Expect root motion,
120 fps data, no finger animation, occasional jitter and actions performed
for research rather than game readability.

**Best for:** walk/run variants, turns, gestures, physical actions, falls,
social/NPC movement, martial reference and unusual actions missing from
game packs.

**Do not:** publish the raw/converted dataset as a downloadable asset pack,
or imply CMU endorsement. Ship selected, retargeted clips inside the game
and include the acknowledgement in credits/licence notes.

### 100STYLE

100STYLE contains more than four million frames of one performer walking,
running, idling and transitioning in 100 styles, supplied as BVH and
licensed CC BY 4.0. Styles include neutral, proud, old, drunk, limping,
zombie, robot, marching, crouched and tiptoe.

This is almost purpose-built for Crusade Britain's population problem:
Compliant queue, shamblers, officials, mayors and named helpers should not
all share one gait. Use restrained styles for neighbours and officials;
reserve zombie/old/limping variants for the right characters. Credit Ian
Mason / the 100STYLE dataset and indicate adaptation where appropriate.

**Limits:** locomotion only, one performer's body, no combat/quest acting,
large download if taken whole, T-pose/transition trimming required.

### ACCAD Open Motion Project

Ohio State ACCAD provides BVH/C3D/AMC/FBX motion including walking,
running, martial arts, gestures and dance under CC BY 3.0. It is smaller
than CMU but useful where a cleaner martial or gesture take is needed.
Credit ACCAD/The Ohio State University.

### BVH libraries to reject

- **AMASS:** excellent unified mocap, but licence is non-commercial
  scientific research/education/art; commercial incorporation and
  commercial model training are prohibited without separate permission.
- **Bandai Namco Research Motiondataset:** attractive game-like BVH, but
  CC BY-NC or CC BY-NC-ND depending on dataset/page version. Non-commercial
  either way.
- **LAFAN1, SFU and similar research sets:** commonly non-commercial,
  no-derivatives or research-only. “Free download” is not a shipping
  licence.
- Random BVH mirrors with no provenance: reject. A mirror does not cleanse
  the original licence.

---

## 6. Route D — MPFB/MakeHuman + Blender Rigify

MPFB is the MakeHuman community's Blender character generator. Its core
assets are CC0 and its output can be used commercially; the add-on code is
GPL, but we do not ship the add-on. Extra community asset packs must be
checked individually for CC0 versus CC BY or other terms.

Blender itself is GPL software, but the Blender Foundation states that
artwork created with it is the creator's sole property and may be used
commercially. Rigify can generate a full control rig; for the game we bake
or export only the deform skeleton and animation channels.

### Role in the stack

- Generate/decimate the rounded body to budget.
- Build class kits, coat panels, cap, shield and props.
- Retarget Mesh2Motion/KayKit/Quaternius/BVH clips onto one skeleton.
- Clean foot skate, loops, root motion, timing and joint deformation.
- Add authored clips where libraries fail.
- Export one shared glTF animation library.

### Effort truth

This is the highest-control route and the best long-term home, but it is
not instant. Blender is not yet installed in the VM, MPFB needs setup,
and retargeting/weight cleanup is skilled work. It should be a deliberate
session, not hidden inside a graphics build. The current procedural body
and Mesh2Motion proof mean gameplay does not have to wait for it.

Avoid standalone MakeHuman automation assumptions and MB-Lab/CharMorph
bases unless their exact output licence is re-verified; MPFB core is the
clean route already chosen by the project.

---

## 7. Route E — Procedural animation, improved properly

Our current 18 clips are hand-keyed blockouts with exact mechanics timing:
melee hit at 0.20 s, Silence ring full at 0.82 s, speed-matched walk/run,
ground-contact checks and class/enemy identity notes. That is already more
useful to gameplay than an untrimmed mocap library.

Procedural does not have to mean robotic. The polish list is:

- replace LINEAR-only keys with eased curves and anticipation/settle;
- foot-lock IK during planted steps and turn-in-place shuffles;
- additive breathing, head stabilisation, aim pitch and acceleration lean;
- coat/cap/watch-chain/shield secondary motion with spring lag;
- phase and time-scale variation so crowds never move in unison;
- authored class acting: Breakwater economy, Scrapper bounce, Medic
  purpose, Boffin busy hands, Mandator stillness.

**Verdict:** procedural remains mandatory for fairness-critical and
character-specific actions. Library/mocap clips should replace it only
where they visibly beat it in the phone motion gate.

---

## 8. Account-light services: useful, but not the foundation

### Rokoko Create / Vision free tier

Rokoko Starter is free forever with 30 seconds of Vision AI video
processing per month, unlimited text-to-motion generation but only five
Studio imports per month, FBX export and one month of cloud storage. BVH
export and custom-character retargeting require a paid tier.

That allowance could capture one bespoke Dot gesture, mayor argument or
hero action from filmed reference. It is not enough to build the whole
animation set quickly, and it introduces an account, cloud upload, changing
terms and privacy questions. Rokoko's terms also distinguish user content
from Rokoko/third-party Motion Library assets; do not assume every library
asset has the same rights as motion generated from our own video.

**Verdict:** optional reserve. Before any shipped clip, archive the terms
in force, confirm generated-data commercial rights in the account/FAQ, and
keep the source video/performance rights clean. Never make the build depend
on next month's allowance.

### AccuRIG

AccuRIG is Reallusion's free standalone auto-rigger. Reallusion states it
can be used for personal and commercial projects; a wholly owned character
rigged with it may be sold/used commercially, while Reallusion sample
content and ActorCore motions carry separate terms. It exports FBX/USD
with presets for Blender and engines.

The catch is practical: it is a Windows desktop app and needs a free
Reallusion/ActorCore account. It does not supply the animation library.
On a Windows machine it may produce a better rig than Mesh2Motion,
especially for rigid kit, but it does not beat the no-account route for
this Linux/VM workflow.

**Verdict:** good optional rigger if a suitable Windows machine is already
available; not worth making Neil create another account solely for it.

---

## 9. Free tiers that fail the £0 shipping test

### Cascadeur

Cascadeur's animation tools are excellent for physics-assisted keyframing
and mocap cleanup, but the Free plan is non-commercial and exports only
its proprietary `.casc` format. FBX/DAE/USD/glTF export and commercial use
start on paid Indie. A trial therefore cannot be the production route
under Neil's £0 rule.

It may be used as a learning/reference tool only if no shipped data depends
on it. Do not author production clips there and hope to export later.

### DeepMotion Animate 3D

The free tier exports FBX/BVH/GLB, but its licence is non-commercial.
Paid plans grant commercial rights. Free credits do not cure the licence.

### Plask

Plask Free offers real FBX/GLB/BVH export and a daily capture allowance,
but public terms/FAQ summaries conflict on whether free output carries a
commercial licence; the clear commercial grant is tied to a paid
subscription. Until Plask clarifies in writing, treat free output as
prototype/reference only.

### AI video mocap generally

Single-camera AI mocap can produce useful acting, but expect foot sliding,
depth errors, occluded-limb guesses, jitter and cleanup. It is best for a
specific performance, not locomotion loops. Uploading identifiable video
also creates consent/privacy and terms questions. No AI service should be
allowed to become a runtime dependency or a recurring cost.

---

## 10. Recommended production plan

### Session 1 — No-Adobe bake-off

1. Export the current rounded body in a clean T/A pose.
2. Mesh2Motion: fit human skeleton, export idle/walk/run/melee/hit/death
   candidates as GLB; record bone count and file size.
3. KayKit: select equivalent clips; retarget in Blender or a scripted
   pipeline; do not judge them on KayKit's own proportions.
4. Quaternius: inspect the downloaded licence file before selecting clips.
5. CMU/100STYLE/ACCAD: select a deliberately small set — neutral walk/run,
   queue shuffle, zombie/old gait, official gesture, martial strike,
   fall/death, talk/point.
6. Compare every candidate against the current procedural clip on the same
   Breakwater body, camera, speed and timing.
7. Score silhouette, weight, foot contact, loop quality, coat clipping,
   readability at 740×360, file size and licence cleanliness.

### Session 2 — Retarget and cleanup

- Lock one deform skeleton and bone naming convention.
- Prune to target ~30 bones; strip fingers/toes and unused channels.
- Convert to in-place clips; preserve vertical/lateral weight only.
- Trim to mechanics timings; add eased blends and additive layers.
- Foot-lock/IK polish, loop cross-fades and speed matching.
- Quantise keys at 30 fps; share one animation library across characters.
- Archive source, version, licence, credit and transformation notes.

### Session 3 — Body/kit integration

- MPFB body if it beats the procedural prototype in silhouette/close-up.
- Class kits and coat panels weighted for bend extremes.
- Dot, shambler, official/Canceller and queue variants.
- Phone motion gates: no skate, no synchronised crowd, Silence readable,
  coat does not clip, 10–14 alive inside frame budget.

### Acceptance rule

A library or mocap clip ships only if it beats the procedural blockout on
the phone. “Real mocap” is not a quality pass by itself; a clean authored
clip with correct timing is better than famous data with sliding feet.

---

## 11. Licence and credit checklist

Before a clip enters the build, record:

- source and exact pack/dataset version;
- download date and URL;
- licence name and archived licence text;
- commercial-use basis;
- attribution wording, if any;
- whether raw redistribution is allowed or prohibited;
- transformations made: retarget, trim, loop, resample, root removal;
- final clip name, duration, bone count and compressed size.

Planned credits/acknowledgements:

- **CMU:** “The data used in this project was obtained from
  mocap.cs.cmu.edu. The database was created with funding from NSF
  EIA-0196217.” Do not resell the data itself.
- **100STYLE:** credit Ian Mason, Sebastian Starke and Taku Komura /
  The 100STYLE Dataset under CC BY 4.0; indicate adaptation.
- **ACCAD:** credit Open Motion Project by ACCAD/The Ohio State University
  under CC BY 3.0; indicate adaptation.
- **KayKit / Mesh2Motion:** CC0, credit optional but welcome.
- **Quaternius:** only after the actual download licence is confirmed.
- **MPFB:** core assets CC0; check every extra pack separately.

---

## 12. Sources checked

- CMU Graphics Lab Motion Capture Database — free/commercial-product use,
  no direct resale of the data, acknowledgement requested:
  https://mocap.cs.cmu.edu/
- Mesh2Motion — no subscription, browser-based, CC0 animations:
  https://mesh2motion.org/
- KayKit Character Animations — 161 humanoid animations, CC0, FBX/glTF:
  https://kaylousberg.itch.io/kaykit-character-animations
- Quaternius Universal Animation Library — 120+ animations, pack labelled
  CC0; licence conflict must be resolved from the download:
  https://quaternius.com/packs/universalanimationlibrary.html
- ACCAD Open Motion Project — BVH/C3D/FBX, CC BY 3.0:
  https://accad.osu.edu/research/motion-lab/mocap-system-and-data
- 100STYLE retarget data — CC BY 4.0 locomotion styles:
  https://github.com/orangeduck/100style-retarget/
- MPFB Blender Extension — no account/subscription, GPL add-on, CC0/CC-BY
  asset packs, Rigify support:
  https://extensions.blender.org/add-ons/mpfb/
- Blender licence — artwork/output is creator's sole property and may be
  used commercially:
  https://www.blender.org/about/license/
- Rokoko pricing — Starter free tier, 30 s/month Vision AI, FBX export;
  BVH/custom retargeting on paid tiers:
  https://www.rokoko.com/pricing
- Rokoko terms — distinguish user content from Rokoko/third-party assets:
  https://www.rokoko.com/terms-of-use
- Cascadeur plans — Free is non-commercial and `.casc`-only:
  https://cascadeur.com/plans?UniversitySearchForm[countryAlpha2]=cn&UniversitySearchForm[search]
- AMASS licence — non-commercial research/education/art only:
  https://amass.is.tue.mpg.de/license.html
- Bandai Namco Research Motiondataset — non-commercial dataset licence:
  https://github.com/BandaiNamcoResearchInc/Bandai-Namco-Research-Motiondataset

## Bottom line for Neil

**Skip the Adobe malarkey.** Mesh2Motion plus KayKit gives us an immediate
no-account route; CMU, 100STYLE and ACCAD supply real mocap where it
matters; MPFB/Blender gives us the owned body and cleanup pipeline; our
procedural clips protect exact gameplay timing. That is a complete £0
animation stack with no password, no subscription and no single vendor
holding the game hostage.
