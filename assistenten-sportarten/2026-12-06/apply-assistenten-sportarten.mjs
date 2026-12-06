// Apply only from the matching existing private Site checkout.
import fs from 'node:fs';import path from 'node:path';import {fileURLToPath} from 'node:url';import {createHash} from 'node:crypto';import {spawnSync} from 'node:child_process';
const dir=path.dirname(fileURLToPath(import.meta.url)),m=JSON.parse(fs.readFileSync(path.join(dir,'ASSISTENTEN-SPORTARTEN-NACHWEIS.json'),'utf8')),patch=fs.readFileSync(path.join(dir,'assistenten-sportarten.patch'));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');if(sha(patch)!==m.patch_sha256)throw Error('Patch checksum differs');
for(const [file,expected]of Object.entries(m.base_files))if(sha(fs.readFileSync(file))!==expected)throw Error('Base differs: '+file);
for(const file of Object.keys(m.files))if(!Object.hasOwn(m.base_files,file)&&fs.existsSync(file))throw Error('New file already exists: '+file);
for(const args of [['apply','--unidiff-zero','--check','-'],['apply','--unidiff-zero','-']]){const r=spawnSync('git',args,{input:patch,encoding:'utf8'});if(r.status!==0)throw Error('Patch check/apply failed. Existing files are not replaced automatically.');}
for(const [file,expected]of Object.entries(m.files))if(sha(fs.readFileSync(file))!==expected)throw Error('Result differs: '+file);
console.log('Verified assistant update applied.');
