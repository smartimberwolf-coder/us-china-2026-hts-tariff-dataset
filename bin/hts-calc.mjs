#!/usr/bin/env node
/**
 * Zero-dependency 2026 US-China HTS Tariff & Landed Cost CLI
 * Usage:
 *   node bin/hts-calc.mjs 8517.62 --exw 85
 *   node bin/hts-calc.mjs 8509.40 --exw 35 --qty 500 --ship 2.2
 *   node bin/hts-calc.mjs --search coffee
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const data = JSON.parse(fs.readFileSync(path.resolve(__dirname, '../data/us-china-hts-2026.json'), 'utf8'));
const args = process.argv.slice(2);

if (args.length === 0 || args.includes('--help') || args.includes('-h')) {
  console.log(`SinoScout 2026 US-China HTS Tariff CLI (Dec 2026 · ${data.skuCount} SKUs · FX ${data.fxUsdCny})
Usage:
  node bin/hts-calc.mjs <hts-prefix> [--exw <rmb>] [--qty <n>] [--ship <$/kg>] [--fx <rate>] [--mpf]
  node bin/hts-calc.mjs --search <keyword>
  node bin/hts-calc.mjs --list

Examples:
  node bin/hts-calc.mjs 8517.62 --exw 85
  node bin/hts-calc.mjs 8509.40 --exw 35 --qty 500
  node bin/hts-calc.mjs --search sunglasses

Interactive Web Calculator: https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table`);
  process.exit(0);
}

function getFlag(name, fallback) {
  const idx = args.indexOf(name);
  if (idx === -1 || idx + 1 >= args.length) return fallback;
  return parseFloat(args[idx + 1]);
}

if (args.includes('--list')) {
  for (const r of data.items) {
    console.log(`${r.id} | ${r.htsCode.padEnd(14)} | ${String(r.totalActiveDutyPct.toFixed(1) + '%').padStart(5)} | ${r.product}`);
  }
  process.exit(0);
}

const searchIdx = args.indexOf('--search');
if (searchIdx !== -1 && args[searchIdx + 1]) {
  const q = args[searchIdx + 1].toLowerCase();
  const hits = data.items.filter(r => `${r.product} ${r.category} ${r.htsCode} ${r.arbitrageNote}`.toLowerCase().includes(q));
  if (hits.length === 0) {
    console.log(`No SKU matched "${q}". Check full table: https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table`);
    process.exit(1);
  }
  for (const r of hits) {
    console.log(`\n${r.product} (${r.htsCode}) — Dec 2026 Duty: ${r.totalActiveDutyPct.toFixed(1)}% (pre-Jul 24: ${r.preJuly2026DutyPct.toFixed(1)}%)`);
    console.log(`  Stack: MFN ${r.mfnBasePct}% + 301 ${r.sec301ListPct}% (${r.sec301ListCode}) + FL ${r.forcedLaborPct}% (${r.forcedLaborCode}) + Sec232 ${r.sec232Pct}%`);
    console.log(`  Belt:  ${r.industrialBelt} | Calc: ${r.calculatorUrl}`);
  }
  process.exit(0);
}

const query = args[0].replace(/[^0-9.]/g, '');
const match = data.items.find(r => r.htsCode.replace(/\./g, '').startsWith(query.replace(/\./g, '')));
if (!match) {
  console.error(`HTS "${args[0]}" not found in 60-SKU dataset. Run --list or visit https://www.nexuschinabiz.com/2026-us-china-tariff-stacking-table`);
  process.exit(1);
}

const exwRmb = getFlag('--exw', match.benchmarkExwRmb);
const qty = getFlag('--qty', 200);
const fx = getFlag('--fx', data.fxUsdCny);
const shipRate = getFlag('--ship', 2.2);
const addMpf = args.includes('--mpf');
const mpfPct = addMpf ? (shipRate <= 2.5 ? 0.4714 : 0.3464) : 0;

const exwUsd = exwRmb / fx;
const dutyActiveUsd = exwUsd * ((match.totalActiveDutyPct + mpfPct) / 100);
const dutyLegacyUsd = exwUsd * (match.preJuly2026DutyPct / 100);
const freightUsd = match.unitWeightKg * shipRate + 0.57;
const landedUsd = exwUsd + dutyActiveUsd + freightUsd;

console.log(`=== ${match.product} (HTS ${match.htsCode}) ===`);
console.log(`Dec 2026 Stack : MFN ${match.mfnBasePct}% + Sec 301 ${match.sec301ListPct}% [${match.sec301ListCode}] + 9903.05.31 ${match.forcedLaborPct}% [${match.forcedLaborCode}] + Sec 232 ${match.sec232Pct}% [${match.sec232Code}]`);
console.log(`Total Duty Rate: ${match.totalActiveDutyPct.toFixed(1)}%${addMpf ? ` (+${mpfPct.toFixed(2)}% MPF/HMF)` : ''}  (Pre-July 24 baseline: ${match.preJuly2026DutyPct.toFixed(1)}%)`);
console.log(`EXW Unit Cost  : ¥${exwRmb.toFixed(2)} = $${exwUsd.toFixed(2)} USD (@ ${fx} CNY/USD)`);
console.log(`US Duty / Unit : $${dutyActiveUsd.toFixed(2)} (vs $${dutyLegacyUsd.toFixed(2)} pre-Jul 24 -> delta ${dutyActiveUsd - dutyLegacyUsd >= 0 ? '+' : ''}$${(dutyActiveUsd - dutyLegacyUsd).toFixed(2)})`);
console.log(`DDP + 3PL/Unit : $${freightUsd.toFixed(2)} (${match.unitWeightKg} kg @ $${shipRate.toFixed(2)}/kg + $0.57)`);
console.log(`Landed / Unit  : $${landedUsd.toFixed(2)} USD`);
console.log(`Batch (${qty}x)    : $${Math.round(landedUsd * qty).toLocaleString()} landed | $${Math.round(dutyActiveUsd * qty).toLocaleString()} total duty`);
console.log(`1688 Belt      : ${match.industrialBelt} | KW: ${match.keyword1688}`);
console.log(`Note           : ${match.arbitrageNote}`);
console.log(`Web Calculator : ${match.calculatorUrl}`);
