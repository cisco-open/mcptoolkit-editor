import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import { defaultSpecifications, specificationProvenance } from '@mcpdesc/validator';

const selector = process.argv[2] ?? defaultSpecifications['0.9.0'].selector;
if (!['0.9.0', '0.9.1-draft.1'].includes(selector)) throw new Error(`Unsupported selector ${selector}`);
const source = new URL(`./snapshots/${selector}/schema.json`, import.meta.resolve('@mcpdesc/validator'));
const schema = await readFile(source);
const provenance = specificationProvenance[selector];
if (createHash('sha256').update(schema).digest('hex') !== provenance.schemaSha256) {
  throw new Error(`${selector} schema does not match the published validator provenance`);
}
if (JSON.parse(schema.toString()).$id !== provenance.schemaUri) {
  throw new Error(`${selector} schema identifier does not match the selector provenance`);
}
const output = selector === '0.9.0' ? 'mcpdesc-schema.json' : 'mcpdesc-draft-schema.json';
await writeFile(new URL(`../src/core/${output}`, import.meta.url), schema);
console.log(`Wrote src/core/${output} for ${selector}`);
