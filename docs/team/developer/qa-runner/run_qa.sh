#!/usr/bin/env bash
# Thin wrapper around CB Tester's QA suite. All game checks live in that suite.
# Usage: tools/qa/run_qa.sh <build.html> [--baseline <older.html>] [--quick]
set -u

fail() {
  printf 'run_qa: %s\n' "$*" >&2
  exit 2
}

suite=${CB_QA_SUITE:-/workspace/cb-qa-suite/run.cjs}
case "$suite" in
  /*) ;;
  *) suite="$PWD/$suite" ;;
esac

if [[ ! -e "$suite" ]]; then
  fail "QA suite not found: $suite. CB Tester's suite may not be ready yet. Set CB_QA_SUITE to use another copy of run.cjs."
fi
[[ -f "$suite" && -r "$suite" ]] || fail "QA suite is not runnable (not a readable file): $suite"
command -v node >/dev/null 2>&1 || fail "Node.js was not found. Make Node.js available and try again."
node -e '' >/dev/null 2>&1 || fail "Node.js was found but cannot run."

if ! syntax_error=$(node --check "$suite" 2>&1); then
  printf '%s\n' "$syntax_error" >&2
  fail "QA suite is not runnable (syntax error): $suite"
fi
suite_dir=$(cd "$(dirname "$suite")" && pwd) || fail "Cannot open the QA suite folder."

tmp=$(mktemp -d "${TMPDIR:-/tmp}/cb-run-qa.XXXXXX") || fail "Could not create a temporary folder."
trap 'rm -rf -- "$tmp"' EXIT
trap 'exit 130' INT
trap 'exit 143' TERM

cat > "$tmp/helper.cjs" <<'NODE'
const fs = require('fs');
const path = require('path');
const Module = require('module');
const [mode, tmp, suite, ...args] = process.argv.slice(2);
const suiteDir = path.dirname(fs.realpathSync(suite));
const cwd = process.cwd();

function preflight() {
  const seen = new Set();
  const needed = [];
  const pw = /(^|[\/])(playwright|playwright-core|@playwright\/test)(\/|$)/;
  function scan(file) {
    if (seen.has(file)) return;
    seen.add(file);
    let src;
    try { src = fs.readFileSync(file, 'utf8'); } catch (_) { return; }
    const re = /(?:\brequire(?:\.resolve)?\s*\(\s*|\bimport\s*\(\s*|\bfrom\s+|\bimport\s+)(['"])([^'"\n]+)\1/g;
    let m;
    while ((m = re.exec(src))) {
      const spec = m[2];
      if (pw.test(spec)) {
        needed.push({file, spec});
      } else if (spec.startsWith('./') || spec.startsWith('../') || path.isAbsolute(spec)) {
        const base = path.resolve(path.dirname(file), spec);
        for (const p of [base, base + '.js', base + '.cjs', base + '.mjs', path.join(base, 'index.js')]) {
          try {
            if (fs.statSync(p).isFile()) {
              if (!p.split(path.sep).includes('node_modules') && /\.(?:c?js|mjs)$/.test(p)) scan(fs.realpathSync(p));
              break;
            }
          } catch (_) {}
        }
      }
    }
  }
  // Playwright may be loaded through a variable holding one of several locations.
  function scanCandidates(file) {
    let src = '';
    try { src = fs.readFileSync(file, 'utf8'); } catch (_) { return; }
    for (const m of src.matchAll(/(['"])([^'"\n]+)\1/g)) {
      const spec = m[2];
      const simple = /^(playwright|playwright-core|@playwright\/test)$/.test(spec);
      const absolute = spec.startsWith('/') && /\/node_modules\/(?:playwright|playwright-core|@playwright\/test)(?:\/.*)?$/.test(spec);
      if ((simple || absolute) && !needed.some(n => n.file === file && n.spec === spec))
        needed.push({file, spec});
    }
    // Also recognise paths built with path.join(__dirname, ..., 'playwright-core').
    for (const m of src.matchAll(/path\.join\(\s*__dirname\s*,([^)]*)\)/g)) {
      const parts = [];
      let ok = true;
      for (const raw of m[1].split(',')) {
        const q = /^\s*(['"])([^'"]*)\1\s*$/.exec(raw);
        if (!q) { ok = false; break; }
        parts.push(q[2]);
      }
      if (ok && parts.length) {
        const spec = path.resolve(path.dirname(file), ...parts);
        if (/\/node_modules\/(?:playwright|playwright-core|@playwright\/test)$/.test(spec))
          needed.push({file, spec});
      }
    }
  }
  scan(fs.realpathSync(suite));
  // The suite can discover check modules at runtime, so inspect its own folders too.
  if (path.basename(suite) === 'run.cjs') {
    for (const dir of ['lib', 'checks']) {
      const d = path.join(suiteDir, dir);
      let names = [];
      try { names = fs.readdirSync(d); } catch (_) {}
      for (const n of names) {
        if (/\.(?:c?js|mjs)$/.test(n)) scan(fs.realpathSync(path.join(d, n)));
      }
    }
  }
  for (const file of seen) scanCandidates(file);


  if (!needed.length) {
    try {
      const pkg = JSON.parse(fs.readFileSync(path.join(suiteDir, 'package.json'), 'utf8'));
      for (const dep of ['playwright', 'playwright-core', '@playwright/test']) {
        if ((pkg.dependencies || {})[dep] || (pkg.devDependencies || {})[dep])
          needed.push({file: fs.realpathSync(suite), spec: dep});
      }
    } catch (_) {}
  }
  if (!needed.length) return 0;

  // The suite may try several Playwright installations and use the first available.
  for (const {file, spec} of needed) {
    try { Module.createRequire(file).resolve(spec); return 0; } catch (_) {}
  }
  console.error('run_qa: the QA suite needs Playwright, but it could not be found:');
  for (const n of needed) console.error('  ' + n.spec + ' (from ' + n.file + ')');
  console.error('run_qa: make Playwright available and try again. Nothing was installed.');
  return 2;
}

const outDirs = [];
for (let i = 0; i < args.length; i++) {
  const m = /^--(?:out|out-dir|outdir|output|output-dir|report|reports|report-dir)(?:=(.*))?$/.exec(args[i]);
  if (m) {
    const v = m[1] !== undefined ? m[1] : args[++i];
    if (v) outDirs.push(path.resolve(cwd, v));
  }
}

function snapshot() {
  const files = {};
  let count = 0;
  function visit(p, depth, recursive) {
    if (++count > 20000) return;
    let st;
    try { st = fs.lstatSync(p); } catch (_) { return; }
    if (st.isFile()) {
      if (/\.(json|md|html?|txt|xml)$/i.test(p)) {
        const b = fs.statSync(p, {bigint: true});
        files[p] = [b.mtimeNs, b.ctimeNs, b.size].join(':');
      }
    } else if (st.isDirectory() && recursive && depth <= 5) {
      let names = [];
      try { names = fs.readdirSync(p); } catch (_) {}
      for (const n of names) {
        if (n === 'node_modules' || n === 'pw-runtime' || n === 'snapshots' || n === '.git' || n === '.cache') continue;
        visit(path.join(p, n), depth + 1, true);
      }
    }
  }
  visit(suiteDir, 0, true);
  visit(cwd, 0, false);
  for (const d of ['reports', 'report', 'qa-reports', 'qa-results', 'qa-output', 'test-results', 'results'])
    visit(path.join(cwd, d), 0, true);
  for (const d of outDirs) visit(d, 0, true);
  return files;
}

function reports() {
  const before = JSON.parse(fs.readFileSync(path.join(tmp, 'before.json'), 'utf8'));
  const after = snapshot();
  const found = new Set();
  const inputs = new Set(args.map(a => path.resolve(cwd, a)));

  function add(p, allowDir = false) {
    if (!p) return false;
    if (p.startsWith('file://')) {
      try { p = require('url').fileURLToPath(p); } catch (_) { return false; }
    }
    const candidates = path.isAbsolute(p) ? [p] : [path.resolve(cwd, p), path.resolve(suiteDir, p)];
    for (const c of candidates) {
      let st;
      try { st = fs.statSync(c); } catch (_) { continue; }
      if (inputs.has(c)) return true;
      if (st.isDirectory()) {
        if (allowDir) found.add(c + path.sep);
        return true;
      }
      if (!st.isFile()) return true;
      if (/\.(json|md|html?|txt|xml)$/i.test(c)) {
        if (/\.html?$/i.test(c)) {
          const changed = c in after && before[c] !== after[c];
          if (!changed && !/report|summary/i.test(path.basename(c))) return true;
        }
        if (/^README\.md$/i.test(path.basename(c)) && (!(c in after) || before[c] === after[c])) return true;
        found.add(c);
      }
      return true;
    }
    return false;
  }

  for (const name of ['stdout', 'stderr']) {
    let text = '';
    try { text = fs.readFileSync(path.join(tmp, name), 'utf8'); } catch (_) {}
    text = text.replace(/\x1b\[[0-9;]*[A-Za-z]/g, '');
    for (const line of text.split(/\r?\n/)) {
      if (!/report|results?|saved|written|wrote|output|summary/i.test(line)) continue;
      for (const m of line.matchAll(/["']([^"'\n]+?\.(?:json|md|html?|txt|xml))["']/gi)) add(m[1]);
      for (const m of line.matchAll(/[^\s"'<>|,;:=()[\]]+\.(?:json|md|html?|txt|xml)(?=$|[\s"'<>|,;.)\]])/gi)) add(m[0]);
      const whole = /(?:report|results?|output)(?:\s+(?:directory|dir|folder|file|path))?\s*(?::|=|(?:saved|written)(?:\s+to|\s+in)?)\s*(.+?)\s*$/i.exec(line);
      if (whole) add(whole[1].replace(/^["']|["']$/g, ''), true);
    }
  }

  for (const [p, stamp] of Object.entries(after)) {
    if (before[p] === stamp || inputs.has(p)) continue;
    if (/\.html?$/i.test(p) && !/report|summary/i.test(path.basename(p))) continue;
    if (/report|result|summary/i.test(path.basename(p)) ||
        /(^|\/)(runs|reports?|qa-reports|qa-results|qa-output|test-results|results)\//i.test(p) ||
        outDirs.some(d => p === d || p.startsWith(d + path.sep)) ||
        (p.startsWith(suiteDir + path.sep) && /report|result|summary/i.test(path.basename(p)))) {
      found.add(p);
    }
  }

  if (found.size) {
    console.error('run_qa: report location:');
    for (const p of found) console.error('  ' + p);
  } else {
    console.error('run_qa: no report location found. See the suite output above and ' + path.join(suiteDir, 'README.md') + '.');
  }
  return 0;
}

let result = 0;
if (mode === 'preflight') result = preflight();
else if (mode === 'before') fs.writeFileSync(path.join(tmp, 'before.json'), JSON.stringify(snapshot()));
else if (mode === 'after') result = reports();
process.exit(result);
NODE

node "$tmp/helper.cjs" preflight "$tmp" "$suite" "$@" || fail "Dependency check failed; QA was not run."
node "$tmp/helper.cjs" before "$tmp" "$suite" "$@" || fail "Could not prepare report tracking."

mkfifo "$tmp/o" "$tmp/e" || fail "Could not create output pipes."
tee "$tmp/stdout" < "$tmp/o" &
out_pid=$!
tee "$tmp/stderr" < "$tmp/e" >&2 &
err_pid=$!

node "$suite" "$@" > "$tmp/o" 2> "$tmp/e"
code=$?
wait "$out_pid" "$err_pid"

node "$tmp/helper.cjs" after "$tmp" "$suite" "$@" ||
  printf 'run_qa: could not determine the report location.\n' >&2

exit "$code"
