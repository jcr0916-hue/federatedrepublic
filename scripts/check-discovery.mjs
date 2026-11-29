import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {parseDocument, DomUtils} from 'htmlparser2';
import {parse} from 'acorn';
import {loadScenarios} from '../lib/scenarios.mjs';
import {loadStateTestIndex} from '../lib/state-tests.mjs';
import {readPublishingRecords} from '../lib/world-publishing.mjs';
const root='_site';
function pages(dir) {
 return fs.readdirSync(dir,{withFileTypes:true}).flatMap(e=>e.isDirectory()?pages(path.join(dir,e.name)):e.isFile()&&e.name.endsWith('.html')?[path.relative(root,path.join(dir,e.name))]:[]);
}
const files=pages(root);
const docs=new Map(files.map(f=>[f,parseDocument(fs.readFileSync(path.join(root,f),'utf8'))]));
const errors=[];
for(const [file,doc] of docs){
 const elements=DomUtils.findAll(n=>n.type==='tag'||n.type==='script',doc.children);
 for(const el of elements){
  if(el.name==='script'&&!el.attribs.src&&(!el.attribs.type||el.attribs.type==='text/javascript')){
   try{parse(DomUtils.textContent(el),{ecmaVersion:'latest',sourceType:'script'});}catch(e){errors.push(`${file}: script ${e.message}`);}
  }
  if(el.name!=='a'||!el.attribs.href)continue;
  const url=new URL(el.attribs.href,'https://local.test/'+file);if(url.origin!=='https://local.test')continue;
  const target=decodeURIComponent(url.pathname.slice(1))||'index.html';
  if(!fs.existsSync(path.join(root,target))){errors.push(`${file}: missing ${el.attribs.href}`);continue;}
  if(url.hash&&docs.has(target)){
   const id=decodeURIComponent(url.hash.slice(1));
   if(!DomUtils.findOne(n=>n.attribs?.id===id,docs.get(target).children,true))errors.push(`${file}: missing anchor ${el.attribs.href}`);
  }
 }
}
const archive=docs.get('torenthia-record.html');
const records=DomUtils.findAll(n=>n.attribs?.class==='archive-item',archive.children);
const published=readPublishingRecords('.').filter(p=>p.data.worldKind);
assert.equal(records.length,published.length,'Every published world item must appear in the archive');
for(const file of ['index.html','annotated.html','torenthia.html','torenthia-record.html','dossier-korda.html','republic-at-a-glance.html']){
 const doc=docs.get(file);assert.ok(DomUtils.findOne(n=>n.attribs?.id==='site-nav',doc.children,true),file);
}
// Keep the complete scenario library connected as stories are added or renamed.
const bridges=JSON.parse(fs.readFileSync('_data/scenarioBridges.json','utf8'));
const generated=loadScenarios();
const scenarioFiles=generated.entries.map(entry=>entry.href);
const provisions=new Set(JSON.parse(fs.readFileSync('constitution_data.json','utf8')).flatMap(a=>a.provisions.map(p=>p.num)));
for(const slug of Object.keys(bridges))assert.ok(scenarioFiles.includes(slug+'.html'), `Stale scenario guidance: ${slug}`);
for(const file of scenarioFiles){
 const bridge=bridges[file.replace(/\.html$/,'')] || generated.bridges[file.replace(/\.html$/,'')];
 assert.ok(bridge.summary?.trim()&&Array.isArray(bridge.provisions)&&Array.isArray(bridge.links),`${file}: incomplete guidance`);
 for(const ref of bridge.provisions)assert.ok(provisions.has(ref.ref),`${file}: unknown provision ${ref.ref}`);
 for(const link of bridge.links)assert.notEqual(link.url,file,`${file}: next read must not link to itself`);
 const headings=DomUtils.findAll(n=>n.attribs?.id==='scenario-learning-title',docs.get(file).children);
 assert.equal(headings.length,1,`${file}: render one reading bridge`);
}
if(errors.length){console.error(errors.join('\n'));process.exit(1);}
console.log(`Verified ${files.length} built pages: local links, anchors, inline script syntax, and all ${records.length} public records.`);

// Verify rendered dossier membership and dates against the same published metadata.
const {dossierRecords,worldNewest}=await import('../lib/world.mjs');
const world=published.map(({data})=>({data}));
const dossiers=JSON.parse(fs.readFileSync('_data/currentFiles.json','utf8'));
for(const file of dossiers){
 const doc=docs.get(`dossier-${file.id}.html`);
 const timeline=DomUtils.findOne(n=>n.attribs?.class==='record-timeline',doc.children,true);
 assert.ok(timeline,`${file.id}: timeline exists`);
 const actual=DomUtils.findAll(n=>n.name==='a',timeline.children).map(n=>n.attribs.href.replace(/^\//,'').replace(/\.html$/,''));
 const expected=dossierRecords(world,file);
 assert.deepEqual(actual,expected.map(p=>p.data.worldId),`${file.id}: rendered core chronology`);
 const [y,m]=worldNewest(expected).split('.').map(Number);
 assert.ok(DomUtils.textContent(doc).includes(`As of Year ${y}, Month ${m}`),`${file.id}: derived date`);
}
const korda=dossierRecords(world,dossiers.find(f=>f.id==='korda')).map(p=>p.data.worldId);
assert.ok(korda.includes('torenthia-nrs-041'));
assert.ok(!korda.includes('torenthia-news-085'));
console.log('Verified every dossier timeline/date; Korda roster is core and campaign coverage remains supporting.');

// Latest feeds and Previous/Next follow publication streams; the archive above
// intentionally still contains every record, including NRS.
const {narrativeWorld,streamRecords}=await import('../lib/world.mjs');
for(const file of ['index.html','torenthia.html']){
 const doc=docs.get(file);
 const heading=file==='torenthia.html'?'From the papers':'Latest from Torenthia';
 const latest=DomUtils.findOne(n=>n.name==='section'&&DomUtils.findOne(h=>h.name==='h2'&&DomUtils.textContent(h)===heading,n.children,true),doc.children,true);
 assert.ok(latest,`${file}: ${heading} section`);
 const links=DomUtils.findAll(n=>n.name==='h3',latest.children).flatMap(h=>DomUtils.findAll(n=>n.name==='a',h.children)).map(a=>a.attribs.href.replace(/^\//,'').replace(/\.html$/,''));
 assert.deepEqual(links,narrativeWorld(world).slice(-4).reverse().map(p=>p.data.worldId),`${file}: narrative Latest`);
}
for(const p of world){
 const doc=docs.get(p.data.worldId+'.html');
 const nav=DomUtils.findOne(n=>n.attribs?.class?.includes('related-rail-sequence'),doc.children,true);
 if(!nav)continue;
 const stream=streamRecords(world,p.data.worldKind),i=stream.findIndex(r=>r.data.worldId===p.data.worldId);
 const expected=[stream[i-1],stream[i+1]].filter(Boolean).map(r=>r.data.worldId);
 const actual=DomUtils.findAll(n=>n.name==='a',nav.children).map(a=>a.attribs.href.replace(/^\//,'').replace(/\.html$/,''));
 assert.deepEqual(actual,expected,`${p.data.worldId}: stream navigation`);
}
console.log('Verified narrative Latest feeds and stream-specific Previous/Next links.');

// Torenthia front page: the five ways in, one news section, voices that never repeat the Latest cards.
{
 const hub=docs.get('torenthia.html'),hubText=DomUtils.textContent(hub);
 const doorGrid=DomUtils.findOne(n=>n.attribs?.class==='tb-door-grid',hub.children,true);
 const doors=DomUtils.findAll(n=>n.name==='a',doorGrid?.children||[]);
 assert.deepEqual(doors.map(d=>d.attribs.href.replace(/^https:\/\/thefederatedrepublic\.org\//,'')),['#republic-now','torenthia-record.html','republic-at-a-glance.html','#people','annotated.html'],'hub: five ways in');
 assert.ok(!hubText.includes('Reporting from the States'),'hub: state reporting folded into the news section');
 const latestIds=new Set(narrativeWorld(world).slice(-4).map(p=>p.data.worldId));
 const voices=DomUtils.findOne(n=>n.attribs?.class==='tb-voices',hub.children,true);
 const voiceIds=DomUtils.findAll(n=>n.name==='a',voices?.children||[]).map(a=>a.attribs.href.replace(/^\//,'').replace(/\.html$/,''));
 assert.ok(voiceIds.length>0&&voiceIds.every(id=>!latestIds.has(id)&&world.find(p=>p.data.worldId===id)?.data.worldKind==='dispatch'),'hub: voices are dispatches not already in Latest');
 // The Record: routine filings are marked so the page can tuck them away by default.
 const rec=docs.get('torenthia-record.html');
 assert.ok(DomUtils.findOne(n=>n.name==='input'&&n.attribs?.name==='routine',rec.children,true),'record: routine toggle present');
 const routineRows=DomUtils.findAll(n=>n.attribs?.class==='archive-item'&&n.attribs['data-civic']==='true',rec.children).length;
 assert.equal(routineRows,world.filter(p=>p.data.worldMundane).length,'record: every routine record is marked');
 console.log('Verified Torenthia doors, voices, and routine-filing markers on the Record.');
}

const stateIndex=loadStateTestIndex(),stateDiscovery=docs.get('state-tests.html');
for(const entry of stateIndex.entries) {
 const doc=docs.get(entry.url.slice(1));
 assert.ok(doc,`${entry.testId}: built State test`);
 const rail=DomUtils.findOne(n=>n.attribs?.class==='state-test-citations',doc.children,true);
 assert.ok(rail,`${entry.testId}: generated State citations`);
 const links=DomUtils.findAll(n=>n.name==='a',rail.children).map(n=>n.attribs.href);
 for(const provision of entry.provisions) {
  assert.ok(links.includes(provision.url));
  const section=DomUtils.findOne(n=>n.attribs?.id===provision.anchor,stateDiscovery.children,true);
  assert.ok(section,`${entry.testId}: discoverable State provision ${provision.number}`);
  assert.ok(DomUtils.findOne(n=>n.name==='a'&&n.attribs.href===entry.url,section.children,true));
 }
}
console.log(`Verified ${stateIndex.entries.length} State historical tests and bidirectional provision links.`);

// State institutions have their own definitions. Keep federal glossary popups
// out of these pages and verify each rendered provision against its source.
const {default:statepages}=await import('../_data/statepages.js');
const {loadStateConstitutionDisplays}=await import('../lib/state-constitution-display.mjs');
const stateTexts=loadStateConstitutionDisplays();
const normalized=value=>String(value).replace(/^[ \t]*(?:- |\d+\.[ \t]+)/gm,'').replaceAll('**','').replace(/\s+/g,' ').trim();
const stateBodyText=node=>node.type==='text'?node.data:(node.children||[]).map(stateBodyText).join('')+(/^(p|li)$/.test(node.name||'')?' ':'');
const directory=docs.get('republic-at-a-glance.html');
for(const state of statepages){
 const profile=docs.get(state.url),constitution=docs.get(`state-constitution-${state.key}.html`);
 assert.ok(profile&&constitution,`${state.name}: profile and formatted Constitution`);
 for(const doc of [profile,constitution]){
  const main=DomUtils.findOne(n=>n.name==='main',doc.children,true);
  assert.ok(!DomUtils.findOne(n=>n.attribs?.class==='def',main.children,true),`${state.name}: no federal glossary injection`);
 }
 const card=DomUtils.findOne(n=>n.attribs?.id===state.key,directory.children,true);
 assert.ok(card&&DomUtils.findOne(n=>n.name==='a'&&n.attribs.href===state.url,card.children,true),`${state.name}: directory route`);
 const source=stateTexts[state.key];
 assert.ok(fs.readFileSync(source.source).equals(fs.readFileSync(path.join(root,source.source))),`${state.name}: source Markdown bytes`);
 for(const article of source.articles)for(const provision of article.provisions){
  const section=DomUtils.findOne(n=>n.attribs?.id===`${state.key}-${provision.number.replaceAll('.','-')}`,constitution.children,true);
  assert.ok(section,`${state.name}: §${provision.number} anchor`);
  const body=DomUtils.findOne(n=>n.attribs?.class==='state-constitution-body',section.children,true);
  assert.ok(body,`${state.name}: §${provision.number} body`);
  assert.equal(normalized(stateBodyText(body)),normalized(provision.body),`${state.name}: §${provision.number} source text`);
 }
}
console.log(`Verified ${statepages.length} State profile/Constitution routes, source downloads, rendered provisions, and glossary boundaries.`);
