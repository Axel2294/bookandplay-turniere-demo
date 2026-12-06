// Run from the matching Site checkout: node /absolute/path/apply-vereinsbereiche-v053.mjs
// Existing private fixture addresses stay local; no credentials are supplied by this package.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';
const dir=path.dirname(fileURLToPath(import.meta.url));const m=JSON.parse(fs.readFileSync(path.join(dir,'VEREINSBEREICHE-V0.5.3-NACHWEIS.json'),'utf8'));
let patch=fs.readFileSync(path.join(dir,'vereinsbereiche-v053.patch'),'utf8');
for(const [file,expected]of Object.entries(m.base_files)){const bytes=fs.readFileSync(file);if(createHash('sha256').update(bytes).digest('hex')!==expected)throw Error('Base differs: '+file);}
for(const r of m.local_contact_references){const emails=[...fs.readFileSync(r.file,'utf8').matchAll(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g)].map(x=>x[0]);const value=emails[r.index];if(!value)throw Error('Local fixture missing');patch=patch.replaceAll(r.placeholder,value);}
for(const args of [['apply','--unidiff-zero','--check','-'],['apply','--unidiff-zero','-']]){const r=spawnSync('git',args,{input:patch,encoding:'utf8'});if(r.status!==0)throw Error('Patch check/apply failed. No automatic conflict resolution.');}
for(const [file,expected]of Object.entries(m.files))if(createHash('sha256').update(fs.readFileSync(file)).digest('hex')!==expected)throw Error('Result differs: '+file);
console.log('Checked module patch applied.');
