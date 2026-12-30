# PROMPT_TEMPLATE.md — handing Crusade Britain to another AI (and back)

Last updated: 2026-12-30. Neil: copy a block below into Claude/ChatGPT/Gemini/etc.
along with the repo (or at minimum AGENTS, STATE, RULES, CANON,
ARCHITECTURE, BUILD_LINEAGE, TODO, LICENCES + the topic doc + latest build
file). The returning AI must hand back the return block; paste it to Nox/the
next AI and file it in SESSION_LOG.md. That loop is how we talk to each other.

## 1. Kickoff prompt (Neil → any AI)

```text
You are a developer/tester on Crusade Britain, a solo/co-op survival action
RPG by Neil (boss, final word) / Noob Tech Limited. Other AIs work on it in
turns; you are picking up from the repo handoff pack, not from scratch.

First read, in order: AGENTS.md, STATE.md, RULES.md, CANON.md,
ARCHITECTURE.md, BUILD_LINEAGE.md, TODO.md, LICENCES.md, CHANGELOG.md,
SESSION_LOG.md. Then the topic doc for the task below.

Hard rules: £0 only (no paid anything); storyline canon locked (proposals
labelled, canon files untouched); silence fairness invariant exactly as in
RULES.md; never overwrite a build (new version file, base untouched);
nothing hosted/published without Neil's explicit approval; licence-check
before downloading anything and log it in LICENCES.md; headless tests are
smoke tests — never claim phone performance/feel or "AAA" without evidence.

Your allocated chunk: <LANE FRONT|MIDDLE|END + ONE TODO ITEM OR NEIL'S ASK,
WITH ITS ACCEPTANCE GATE — see WORK_ALLOCATION.md; claim it there first,
touch only your claimed files, MIDDLE/END deliver packs/specs for Nox to
integrate, only FRONT mints version numbers>

Neil's shares of remaining work (2026-12-30, equal rebalance): Nox + team
25% FRONT core + integration, Claude 25% MIDDLE (first chunk Kent county
pack), ChatGPT 25% END (first chunk London finale contracts), Gemini 25%
MIDDLE/cross-cutting (first chunk a Stronghold spec+data). Grok is removed
for the moment — no share/lane until Neil re-adds it. If you are Claude,
ChatGPT or Gemini, work your lane/chunk above; if you are Grok or another
AI with no allocation, ask Neil for your share/lane/chunk before starting —
do not self-allocate. A share is a workload target over sessions: claim one
chunk at a time.

Work it, test it (boot 740x360 + 915x412 + portrait, feature, silence
regression, quest regression; exact pass/fail counts), screenshot it, then
return: (1) what you built/designed, built vs designed-only clearly split;
(2) files changed/created; (3) test evidence incl. failures; (4) honest
limits + what needs Neil's phone verdict/decision; (5) a SESSION_LOG entry
+ CHANGELOG entry + STATE/TODO/LICENCES updates ready to file; (6) the
single next step you recommend and why. If docs contradict each other or
this prompt, flag it instead of guessing.
```

## 2. Design-only prompt (research/verdict, no code)

```text
Same read order and hard rules as the kickoff prompt. This is a design/
research task only: do not edit game/build/canon files. Produce one doc
<TOPIC>.md marked "proposal, canon locked, £0" with: verdict first in plain
language, evidence, options considered and rejected (why), phone/perf
budgets, silence/fairness interaction, grey/freed behaviour, implementation
order with gates, kill criteria, decisions for Neil. End with the return
block below.
```

## 3. Return block (any AI → Neil / next AI)

```text
SESSION RETURN — <AI name> — <date>
Lane/claim: FRONT|MIDDLE|END — <chunk> (claim row date …)
Integration requested: graft into vNN+1 / park until <gate> / review only
Files touched outside claim: none / <list + why>
Task: …
Built (in version file …): …
Designed/proposed only: …
Files: …
Tests: … PASS / … FAIL / errors … (viewports …; headless only / phone …)
Screenshots: …
Known fails / honest limits: …
Licences touched: … (logged in LICENCES.md: yes/no)
Needs Neil: phone verdict on … / decision on …
STATE/TODO/CHANGELOG updates: …
Recommended next step: … because …
Disagreements with prior work/docs: … (evidence)
```

## 4. SESSION_LOG entry template (append to SESSION_LOG.md)

```markdown
## YYYY-MM-DD — <AI/human> — <one-line task>
- Task/ask: …
- Built: … (file, version, base untouched?)
- Designed/proposed: …
- Tests: … PASS / … FAIL, errors …; screenshots …
- Honest limits / not verified: …
- Licences: …
- Docs updated: STATE/TODO/CHANGELOG/LICENCES/…
- Next: … · Needs Neil: …
```
