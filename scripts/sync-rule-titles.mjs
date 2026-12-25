import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { defaultSpecifications } from '@mcpdesc/validator';

const version = process.argv[2] ?? '0.9.0';
if (!['0.9.0', '0.9.1'].includes(version)) throw new Error(`Unsupported format version ${version}`);
const selector = defaultSpecifications[version].selector;
const manifestUrl = `https://mcpdesc.org/validation/catalogs/${selector}/manifest.json`;
async function fetchBytes(url) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed to fetch ${url}: ${response.status}`);
  return Buffer.from(await response.arrayBuffer());
}
const manifest = JSON.parse((await fetchBytes(manifestUrl)).toString());
if (manifest.snapshot !== selector || manifest.source.tag !== `v${selector}`) {
  throw new Error(`Rule catalog manifest does not match the ${selector} snapshot`);
}
const bytes = await fetchBytes(manifest.catalog.url);
if (createHash('sha256').update(bytes).digest('hex') !== manifest.catalog.sha256) {
  throw new Error('Rule catalog does not match its published SHA-256 digest');
}
const catalog = JSON.parse(bytes.toString());
const titles = Object.fromEntries(catalog.rules.map((rule) => {
  if (typeof rule.id !== 'string' || typeof rule.title !== 'string' || !rule.title.trim()) {
    throw new Error('Rule catalog contains an invalid identifier or title');
  }
  return [rule.id, rule.title];
}));
if (Object.keys(titles).length !== manifest.ruleCount) throw new Error('Rule catalog count mismatch');
const output = version === '0.9.0' ? 'rule-titles.generated.json' : 'rule-titles-0.9.1.generated.json';
await writeFile(new URL(`../src/core/${output}`, import.meta.url), `${JSON.stringify({
  selector, manifestUrl, catalogSha256: manifest.catalog.sha256, titles,
}, null, 2)}\n`);