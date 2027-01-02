# BUG_REPORT_SYSTEM.md — in-game bug reporting with speech-to-text

Researched 2027-01-02 at Neil's request. Status: **Option A CHOSEN by
Neil 2027-01-02; built as CB88 in v101** (local, unhosted — hosting
needs Neil's per-build approval). Options below kept as research record.

Requirements (Neil): report bugs/things to fix from inside the game,
by speech-to-text; the log must sit where **all pool AIs can access
it**; AIs then work the reported problems. Constraints: £0 forever,
static GitHub Pages site (no server), builds are single HTML files,
repo is public, play device is a phone browser.

## Speech-to-text: Web Speech API (free, built into the browser)

`SpeechRecognition` / `webkitSpeechRecognition`, `lang='en-GB'`,
interim results into an editable text box. No API key, no cost.
Needs HTTPS (Pages ✓), a tap gesture, and mic permission.

| Browser | Works? | Notes |
|---|---|---|
| Chrome desktop + Android | Yes | Sends audio to Google's cloud by default; on-device mode exists (Chrome 139+, needs language pack) |
| Samsung Internet | Yes | Neil's phone browser — Chromium-based, routes via Google |
| Safari / all iOS browsers | Yes (iOS 14.5+) | Apple's recogniser; quirks: `continuous` may not return final text on iPhone — keep sessions short, show interim text live |
| Edge desktop | Yes | Azure cloud; was flaky, patched |
| Firefox desktop | Yes (FF 160+, Nov 2026) | On-device only, audio stays on the machine |
| Firefox Android | **No** | Fall back to typing |

Gotchas:
- **iOS home-screen web apps:** `webkitSpeechRecognition` is fully
  disabled when the page is added to the home screen — calls throw
  with no permission prompt and no workaround in the API. If Neil
  plays from a home-screen icon on iPhone, the mic button must hide
  itself and typing takes over. (Android Chrome is unaffected.)
- Privacy: default mode sends the audio to Google/Apple/Microsoft
  for recognition. The report form should say so in one line.
- Transcripts won't be perfect — the text box stays **editable**
  before sending, always. Typing is a first-class path, not a fallback.

## Where reports can land (the real decision)

### Option A — GitHub Issue prefill link (zero backend, works today)
In-game form builds a URL:
`github.com/HubthouGit/crusade-britain/issues/new?title=…&body=…&labels=from-game,bug`
(open in new tab). GitHub pre-fills title/body/labels; Neil — already
logged into GitHub on his phone — taps Submit.
- Cost £0, no accounts, no keys, no server. ~1 small slice of work.
- Lands in repo Issues instantly; labels + templates; closing an
  issue with the fixing commit gives a clean audit trail.
- Cons: leaves the game for one extra tap; needs a GitHub session on
  the phone; URL length caps body (~8k chars is plenty here).

### Option B — Tiny Cloudflare Worker "bug inbox" (recommended target)
One tap in-game → POST JSON to a free Cloudflare Worker (100k
req/day free; D1 free tier is 5M reads / 100k writes per day — bug
reports will never approach either). The worker, holding a
repo-scoped GitHub token **as a server secret** (never in the game
file), does two writes:
1. opens a GitHub Issue labelled `from-game` (triage-visible), and
2. drops one markdown file per report into `bug-reports/` in the
   repo via the Contents API — so every AI reads reports in the
   normal repo read order, no special access needed.
- Cost £0. One-time setup ≈30–45 min (free Cloudflare account,
  deploy ~50 lines, paste token as worker secret).
- Cons: public endpoint needs spam guards (honeypot field, simple
  rate limit, payload cap); reports are world-readable (public repo);
  one more account in Neil's life.
- Variant B2 (moderated): worker stores reports in D1 only; lead
  reviews and files issues/repo files during triage. More control,
  slower loop. Probably unnecessary at this volume.

### Option C — Free form service (Web3Forms / Formspree)
Browser form POSTs to the service; reports arrive by email +
dashboard (CSV export). Web3Forms free: 250 submissions/mo, no card.
Formspree free: 50/mo.
- Cons that kill it for us: **the log lives in an inbox/dashboard,
  not the repo — pool AIs can't read it** without Neil relaying
  everything by hand. Reading submissions via API is paid-tier on
  both. Only viable if relaying via Neil is acceptable.

### Option D — On-device log + export (no backend at all)
Reports queue in `localStorage`; buttons copy/share/download JSON.
- Private and keyless, but nothing reaches any AI until Neil relays
  it manually. Useful **inside** A/B as the offline queue (send
  fails → retry next session), not as the system itself.

### Complement (not an alternative) — Sentry free tier
Automatic JS crash/error capture with stack traces. Great phase-2
add-on for "the game just froze" reports; does nothing for dictated
bug reports. Consider after A/B lands.

## Comparison

| | A: Issue prefill | B: Worker inbox | C: Form service | D: Device log |
|---|---|---|---|---|
| Neil taps | Dictate → Submit (leaves game) | Dictate → Send (in-game) | Dictate → Send | Dictate → export |
| Setup | None | ~30–45 min once | ~5 min | None |
| Cost | £0 | £0 (free tiers) | £0 to cap | £0 |
| All AIs can read log | Issues ✓, repo file ✗ | **Both ✓✓** | ✗ (email/dashboard) | ✗ until relayed |
| Secrets in game file | None | None (worker secret) | Public form key (by design) | None |
| Spam surface | GitHub's own | Needs guards | Service's filters | None |

## Recommendation

**Phase 1 (immediately): Option A.** Zero setup, usable the moment
it ships; the in-game form (mic, transcript, severity, auto-context)
is identical either way.
**Phase 2: Option B**, keeping A's GitHub Issue as the worker's
output — one-tap automatic, repo-mirrored, still £0.

## In-game UX sketch (shared by A and B)

Beacon Phone tile "Report fault" (diegetic) or pause-menu button —
big tap target (≥44px), game pauses behind it like other overlays.
- 🎤 Mic button (hidden automatically if STT unsupported) →
  live interim transcript → editable text box (typing always works).
- Severity chips: `Bug` / `Feels wrong` / `Idea` / `Wording`.
- Auto-attached context (no typing needed): build version; tier
  (potato/medium/high); draw calls + tris (`CB18.state()`); FPS;
  zone + hero position; current objective; viewport size; last
  ~10 page errors (ring buffer); user-agent.
- Send → if offline/fails, queue on-device (Option D) and retry.
- One-line privacy note: "Voice is transcribed by your browser
  (Google/Apple); reports are posted to the public game repo."

## AI-side loop (so reports actually get fixed)

1. Session start: lead checks `bug-reports/` + open `from-game`
   issues before new work (add to AGENTS.md read order).
2. Each report becomes a `BUG-###` entry in TODO.md with the issue
   link; lead works them in severity order.
3. Fix commit closes the issue ("Fixed in `<hash>`"); report file
   gets a `**Fixed:**` line. Nothing silently drops.

## Security / privacy notes

- Repo is public → transcripts are world-readable. Don't dictate
  personal details; the form warns once.
- Never embed a GitHub token in the game file (public JS = public
  token). In Option B the token lives only as a Worker secret,
  scoped fine-grained to this repo (Issues + Contents write).
- Worker: honeypot field, ~10 req/min/IP rate limit, 20KB payload
  cap, server-side validation. Report volume is tiny; abuse would
  be visible immediately in Issues.

## Decisions needed from Neil

1. **A now, B next** (recommended) — or straight to B?
2. OK for dictated reports to be public in the repo (Option A/B)?
3. Screenshot attach at send time — phase 1 or later? (Phase 1 can
   skip it; canvas capture + worker storage is a small add-on.)
