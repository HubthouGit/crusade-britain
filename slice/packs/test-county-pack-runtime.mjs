import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
let passed = 0;
let failed = 0;

function check(name, condition) {
  if (condition) {
    passed++;
    console.log(`PASS ${name}`);
  } else {
    failed++;
    console.error(`FAIL ${name}`);
  }
}

const context = vm.createContext({ console, JSON, Object });
vm.runInContext(
  fs.readFileSync(path.join(here, 'county-pack-runtime.js'), 'utf8'),
  context
);
const runtime = context.CBCountyPacks;

const eastSussex = JSON.parse(fs.readFileSync(
  path.join(here, 'east-sussex-act1/county-east-sussex-act1.json'), 'utf8'
));
const shires = JSON.parse(fs.readFileSync(
  path.join(here, 'shire-midlands/county-shire-midlands.json'), 'utf8'
));

check('East Sussex registers', runtime.register(eastSussex).ok);
check('Shires registers', runtime.register(shires).ok);
check('Runtime lists two packs', runtime.list().length === 2);
check('West Hill contract present',
  runtime.district('county-eact1', 'west_hill_castle').arena.clearRadiusM === 8);
check('Hastings remains shingle',
  runtime.district('county-eact1', 'hastings_old_town').beach.material === 'SHINGLE_FLINT');
check('Bexhill uses mixed tidal',
  runtime.district('county-eact1', 'bexhill').beach.material === 'MIXED_TIDAL');
check('East Sussex origin enters',
  runtime.canEnter('county-eact1', 'st_leonards', {}).ok);
check('Unfreed predecessor blocks',
  !runtime.canEnter('county-eact1', 'bexhill', { freedDistricts: ['st_leonards', 'west_hill_castle'] }).ok);
check('Freed predecessor permits',
  runtime.canEnter('county-eact1', 'bexhill', {
    freedDistricts: ['st_leonards', 'west_hill_castle', 'hastings_old_town']
  }).ok);
check('Warwick silence arena has 8m clear',
  runtime.district('county-shire-midlands', 'warwick').arena.minimumClearRadiusM >= 8);
check('Invalid paid pack rejected',
  !runtime.register({ schemaVersion: '1.0', packId: 'paid', cost: 1 }).ok);

console.log(`${passed} PASS / ${failed} FAIL`);
process.exitCode = failed ? 1 : 0;
