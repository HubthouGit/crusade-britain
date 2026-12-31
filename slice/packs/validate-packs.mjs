import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const here = path.dirname(fileURLToPath(import.meta.url));
const files = [
  path.join(here, 'east-sussex-act1/county-east-sussex-act1.json'),
  path.join(here, 'shire-midlands/county-shire-midlands.json')
];

let passed = 0;
let failed = 0;

for (const file of files) {
  try {
    const pack = JSON.parse(fs.readFileSync(file, 'utf8'));
    const errors = [];
    if (pack.schemaVersion !== '1.0') errors.push('schemaVersion must be 1.0');
    if (pack.cost !== 0) errors.push('cost must be 0');
    if (pack.canon !== 'locked') errors.push('canon must be locked');
    if (!Array.isArray(pack.districtOrder) || pack.districtOrder.length < 2)
      errors.push('districtOrder must contain at least two districts');
    if (!Array.isArray(pack.districts) || pack.districts.length !== pack.districtOrder.length)
      errors.push('district list must match districtOrder');
    if (pack.silence?.hpLoss !== 0 || pack.silence?.movementSlow !== 0)
      errors.push('Silence must have zero HP loss and movement slow');
    if (pack.perf?.mediumMaxCalls > 60 || pack.perf?.mediumMaxTris > 150000)
      errors.push('Medium frame caps exceeded');
    if (pack.perf?.districtMaxCalls > 14 || pack.perf?.districtMaxTris > 60000)
      errors.push('District geometry caps exceeded');
    if (pack.perf?.potatoMaxCalls > 40 || pack.perf?.potatoMaxTris > 60000)
      errors.push('Potato frame caps exceeded');
    if (pack.doors?.bottomPrompts !== false || pack.doors?.fadeForOrdinaryDoors !== false)
      errors.push('Ordinary doors must remain prompt-free and fade-free');
    if (pack.attribution?.osm !== '© OpenStreetMap contributors')
      errors.push('OpenStreetMap attribution missing');
    if (errors.length) {
      failed++;
      console.error(`FAIL ${path.relative(process.cwd(), file)}: ${errors.join('; ')}`);
    } else {
      passed++;
      console.log(`PASS ${path.relative(process.cwd(), file)}`);
    }
  } catch (error) {
    failed++;
    console.error(`FAIL ${path.relative(process.cwd(), file)}: ${error.message}`);
  }
}

console.log(`${passed} PASS / ${failed} FAIL`);
process.exitCode = failed ? 1 : 0;
