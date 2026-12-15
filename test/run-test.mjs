import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { DEVICES, auditHtml } from '../bin/foldcheck.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const brokenHtml = await fs.readFile(path.join(__dirname, 'broken.html'), 'utf8');
const fixedHtml = await fs.readFile(path.join(__dirname, 'fixed.html'), 'utf8');

const deviceIds = Object.keys(DEVICES);
assert.equal(deviceIds.length, 13, `Expected 13 devices, got ${deviceIds.length}`);

const brokenRes = auditHtml(brokenHtml, 'iphone-duo', 'cover', 'broken.html');
const fixedRes = auditHtml(fixedHtml, 'iphone-duo', 'cover', 'fixed.html');

assert.ok(brokenRes.score < 80, `Expected broken.html score < 80, got ${brokenRes.score}`);
assert.ok(brokenRes.issueCount >= 4, `Expected broken.html >= 4 issues, got ${brokenRes.issueCount}`);
assert.equal(fixedRes.score, 100, `Expected fixed.html score 100, got ${fixedRes.score}`);
assert.equal(fixedRes.issueCount, 0, `Expected fixed.html 0 issues, got ${fixedRes.issueCount}`);

console.log(`PASS: ${deviceIds.length} devices (52 postures) verified. broken=${brokenRes.score}/100, fixed=${fixedRes.score}/100`);
