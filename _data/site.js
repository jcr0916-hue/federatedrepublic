import fs from 'node:fs';
import {loadScenarios} from '../lib/scenarios.mjs';
const diagram=fs.readFileSync('diagrams.html','utf8');
const constitution=JSON.parse(fs.readFileSync('constitution_data.json','utf8'));
const registry=JSON.parse(fs.readFileSync('_data/worldRegistry.json','utf8'));
const files=(dir,re)=>fs.readdirSync(dir,{recursive:true}).filter(f=>re.test(String(f))).length;
// Project numbers for the About page (about.html) are counted here at build time, never typed.
export default { scenarios:loadScenarios().count,
 diagrams:[...diagram.matchAll(/class="dcard(?: dcard-active)?" data-tab=/g)].length,
 questions:9,
 articles:constitution.length,
 provisions:constitution.reduce((n,a)=>n+a.provisions.length,0),
 historyEntries:[...fs.readFileSync('constitutional-history.html','utf8').matchAll(/<div class="hist-body"/g)].length,
 quickSheets:files('.',/^quicksheet-(?!s\.html).+\.html$/),
 stateConstitutions:files('.',/^state-constitution-.+\.html$/),
 territorialCompacts:files('.',/^territory-.+-compact\.html$/),
 stateTests:files('state-tests',/\.html$/),
 people:(registry.people||[]).length,
 outlets:(registry.outlets||[]).length };
