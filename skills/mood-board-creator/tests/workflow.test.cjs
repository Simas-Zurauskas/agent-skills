// Runs both Workflow scripts with stub agents: dispatch order, caps, publication, repair and the argument checks.
// Creative quality is not tested here.
const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const root=process.env.MOOD_SKILL_ROOT||path.resolve(__dirname,'..');
const AsyncFunction=Object.getPrototypeOf(async function(){}).constructor;
const workflow=name=>new AsyncFunction('args','agent','parallel','phase','log',fs.readFileSync(path.join(root,'workflows',name+'.js'),'utf8').replace('export const meta','const meta'));
const delay=ms=>new Promise(r=>setTimeout(r,ms));
const parallel=jobs=>Promise.all(jobs.map(f=>f()));
const variants=()=>Array.from({length:6},(_,i)=>({id:String(i+1).padStart(2,'0'),name:'Direction '+(i+1),group:['A','B','C'][Math.floor(i/2)]}));
const args=()=>({product:'Controlled fixture',task:'/process',skill:'/skill',scratch:'/scratch',sources:'/requirements',shots:'/shots',screens:[{n:'1',name:'Home'}],flow:'1',variants:variants(),target:{kind:'standalone',out:'/out',roundJson:'/round.json'},maxBuilders:3,onVariantReady:async()=>{}});
const built={summary:'Controlled returned artifact',files:['/fixture/artifact'],final_shots:['/fixture/shot'],known_issues:[]};
const round=(vs,repair)=>({complete:true,screenshots:['/fixture/comparison'],verdicts:vs.map(v=>({id:v.id,verdict:'checked',must_fix:v.id===repair?['Required content is clipped']:[]}))});
async function buildScenario(failed=false){
 let active=0,maximum=0,publishing=0,maxPublishing=0,settled=false;
 const starts=[],after=[],publications=[],returned=new Set();let readyValid=true;const a=args();
 a.onVariantReady=async p=>{readyValid=readyValid&&p.readyIds.includes(p.id)&&p.readyIds.every(id=>returned.has(id));if(settled)after.push('publish:'+p.id);publishing++;maxPublishing=Math.max(maxPublishing,publishing);await delay(3);publications.push(p.id);publishing--;};
 const agent=async(_,o)=>{
  assert.ok(o.model,'every agent names its model: '+o.label);
  if(settled)after.push(o.label);starts.push(o.label);
  if(o.label.startsWith('build:')||o.label.startsWith('refine:')){
   active++;maximum=Math.max(maximum,active);await delay(failed&&o.label==='build:v01'?5:25);active--;
   if(failed&&o.label==='build:v01')throw Error('controlled writer failure');
   returned.add(o.label.split(':v')[1]);return built;
  }
  if(o.label==='round-critique')return round(a.variants,'02');
  throw Error('Unexpected stage '+o.label);
 };
 let result,error;
 try{result=await workflow('build')(a,agent,parallel,()=>{},()=>{});}catch(e){error=e;}
 settled=true;const activeAtSettlement=active;await delay(80);
 return{result,error,starts,after,publications,activeAtSettlement,maximum,maxPublishing,readyValid};
}
test('successful round limits writers, serializes publication and repairs only the substantive finding',async()=>{
 const r=await buildScenario();assert.ifError(r.error);assert.equal(r.result.length,6);assert.equal(r.maximum,3);assert.equal(r.maxPublishing,1);assert.equal(r.readyValid,true);assert.deepEqual(r.starts.filter(x=>x.startsWith('refine:')),['refine:v02']);assert.deepEqual(r.after,[]);
});
test('failed writer stops queued assignments and joins active work before returning failure',async()=>{
 const r=await buildScenario(true);assert.match(r.error.message,/controlled writer failure/);assert.deepEqual(r.starts,['build:v01','build:v02','build:v03']);assert.equal(r.activeAtSettlement,0);assert.equal(r.readyValid,true);assert.deepEqual(r.after,[]);assert.deepEqual(r.publications.sort(),['02','03']);
});
test('optional preparation failure waits for other owned preparation calls',async()=>{
 const a=args();a.preBuild=[{group:'A',prompt:'a'},{group:'B',prompt:'b'}];a.variants=[{id:'01',name:'One',group:'A'}];let active=0,builders=0;
 await assert.rejects(workflow('build')(a,async(_,o)=>{
  if(!o.label.startsWith('prebuild:')){builders++;return built;}
  active++;await delay(o.label==='prebuild:A'?5:35);active--;if(o.label==='prebuild:A')throw Error('prep failure');return{summary:'done'};
 },parallel,()=>{},()=>{}),/prep failure/);assert.equal(active,0);assert.equal(builders,0);
});
test('conflicting writer assignments refuse before any dispatch',async()=>{
 for(const bad of [['01','01'],['../01','02'],['','02'],[1,'02']]){const a=args();a.variants=bad.map(id=>({id,name:'One',group:'A'}));let calls=0;await assert.rejects(workflow('build')(a,async()=>{calls++;return built;},parallel,()=>{},()=>{}),/distinct numeric/);assert.equal(calls,0);}
 const a=args();a.preBuild=[{group:'A',prompt:'first'},{group:'A',prompt:'second'}];let calls=0;await assert.rejects(workflow('build')(a,async()=>{calls++;return built;},parallel,()=>{},()=>{}),/one preparation owner/);assert.equal(calls,0);
});
test('round handoff accepts an exact V prefix while rejecting duplicate, missing and unknown reviews',async()=>{
 for(const kind of ['prefixed','duplicate','missing','unknown']){
  const a=args();const review=round(a.variants);review.verdicts.forEach(r=>{r.id='V'+r.id;});
  if(kind==='duplicate')review.verdicts[1].id='01';
  if(kind==='missing')review.verdicts.pop();
  if(kind==='unknown')review.verdicts[0].id='V1'; // no guessing zero padding
  const promise=workflow('build')(a,async(_,o)=>o.label==='round-critique'?review:structuredClone(built),parallel,()=>{},()=>{});
  if(kind==='prefixed'){const results=await promise;assert.ok(results.every(r=>r.ok));}
  else await assert.rejects(promise,/Round critique/);
 }
});
test('builders get the canvas, their files and a roles.md section; unresolved findings still block completion',async()=>{
 for(const [width,height,platform] of [[390,844,'mobile'],[428,926,'mobile'],[1366,900,'desktop']]){
  const a={...args(),viewport:{width,height},platform};const prompts=[];
  const result=await workflow('build')(a,async(p,o)=>{
   if(o.label==='round-critique')return round(a.variants);
   prompts.push(p);return{...built,known_issues:['Required content remains clipped']};
  },parallel,()=>{},()=>{});
  assert.ok(result.every(r=>r.ok===false&&r.status==='incomplete'));
  assert.equal(prompts.length,6);
  for(const p of prompts){assert.ok(p.includes(`Canvas: ${width} × ${height}, ${platform}`));assert.ok(p.includes(`--width ${width} --height ${height}`));assert.ok(p.includes('--batch <jobs.json>'));assert.ok(p.includes('/skill/references/roles.md, Builder,'));assert.ok(p.includes('--quick --widths '+width));assert.ok(p.includes('Files you own'));}
 }
});

test('publication excludes queued, active and failed repairs until verified return, including thorough review',async()=>{
 for(const mode of ['normal','thorough'])for(const fail of [false,true]){
  const a={...args(),mode};const finished=new Set();let invalid=false;const publications=[];
  a.onVariantReady=async packet=>{
   if(packet.stage==='repaired'){
    publications.push(packet.id);const snapshot=[...packet.readyIds];
    invalid ||= snapshot.some(id=>!finished.has(id));await delay(15);
    invalid ||= snapshot.some(id=>!finished.has(id));
   }
  };
  const promise=workflow('build')(a,async(_,o)=>{
   if(o.label.startsWith('build:'))return structuredClone(built);
   if(o.label==='round-critique'){const r=round(a.variants);r.verdicts.forEach(v=>v.must_fix=mode==='normal'?['Required content clipped']:[]);return r;}
   if(o.label.startsWith('critique:')){await delay(4);return{must_fix:[{screen:'1',where:'body',problem:'Required content clipped',fix:'Restore content'}],push_further:[]};}
   if(o.label.startsWith('refine:')){const id=o.label.split(':v')[1];await delay(id==='01'?3:35);if(fail&&id==='02')throw Error('controlled repair failure');finished.add(id);return structuredClone(built);}
   throw Error('Unexpected stage '+o.label);
  },parallel,()=>{},()=>{});
  if(fail)await assert.rejects(promise,/controlled repair failure/);else assert.equal((await promise).length,6);
  assert.equal(invalid,false);assert.ok(publications.length>0);if(fail)assert.ok(!finished.has('02'));
 }
});


const foundationArgs=()=>({product:'Controlled fixture',task:'/process',skill:'/skills/mood-board-creator',scratch:'/scratch',sources:'/requirements',screens:[{n:'1',name:'Home'},{n:'2',name:'Detail'},{n:'3',name:'Settle'}],stage:'both'});
const ladder=(n=6)=>{const slots=['standard','near','near','mid','mid','far','mid','far'];return Array.from({length:n+2},(_,i)=>({vid:String(i+1).padStart(2,'0'),name:'Direction '+(i+1),slot:slots[i]||'mid',group:'A'}));};
const runFoundations=async(a,selected=ladder())=>{
 const labels=[],prompts=[],options=[];
 const result=await workflow('foundations')(a,async(p,o)=>{
  labels.push(o.label);prompts.push(p);options.push(o);
  if(o.label.startsWith('research:'))return{file:'/process/research/'+o.label.slice(9)+'.md',key_findings:['source']};
  if(o.label.includes('propose'))return{cards:[{name:'Card',card:'### Card'}]};
  if(o.label==='directions:select')return{selected:structuredClone(selected),cut:['one line'],image_needs:[]};
  throw Error('Unexpected stage '+o.label);
 },parallel,()=>{},()=>{});
 return{result,labels,prompts,options};
};

test('a new round: two research lanes, four proposers and one selector, each on its named model',async()=>{
 for(const mode of ['normal','thorough','speed']){
  const r=await runFoundations({...foundationArgs(),mode});
  assert.equal(r.labels.length,7);
  assert.deepEqual(r.labels.filter(l=>l.startsWith('research:')),['research:product','research:category']);
  assert.equal(r.labels.filter(l=>l.includes('propose')).length,4);
  assert.equal(r.result.selection.selected.length,8);
  r.options.forEach(o=>assert.equal(o.model,o.label.startsWith('research:')?'sonnet':'opus'));
 }
});

test('proposer briefs are parameter blocks: one lens each, no studio persona, no catalogue, no dealt hand',async()=>{
 const r=await runFoundations(foundationArgs());
 const proposers=r.prompts.filter((_,i)=>r.labels[i].includes('propose'));
 const lenses=['the core task and usage context','information hierarchy, navigation','identity and distinguishing character','density and emphasis trade-offs'];
 proposers.forEach((p,i)=>{
  assert.ok(p.includes(`Your lens: ${lenses[i]}`));
  assert.ok(p.includes('stay inside yours'));
  assert.ok(p.includes('/skills/mood-board-creator/references/roles.md, Proposer,'));
  assert.ok(!p.includes('Research notes'));
  assert.ok(!p.includes('Source note'));
 });
 for(const p of r.prompts){assert.ok(!/famous|persona|deal\.mjs|probabilit/i.test(p));assert.ok(!p.includes('vernaculars.md'));}
 assert.ok(r.prompts.find((_,i)=>r.labels[i]==='directions:select').includes('Ladder: 1 standard, 2 near, 3 mid, 2 far'));
});

test('a group\'s own lenses replace the defaults, and a borrowed group\'s proposers get its source note',async()=>{
 const groups=[{key:'A',label:'Product ritual',kind:'original',want:3,lenses:['the receipt','the queue']},{key:'B',label:'Swiss railways',kind:'borrowed',source:'SBB timetables',want:3}];
 const r=await runFoundations({...foundationArgs(),groups},ladder().map((v,i)=>({...v,group:i<4?'A':'B'})));
 const proposers=r.prompts.filter((_,i)=>r.labels[i].includes('propose'));
 assert.equal(proposers.length,4);
 assert.ok(proposers[0].includes('Your lens: the receipt')&&proposers[1].includes('Your lens: the queue'));
 assert.ok(proposers[2].includes('Your lens: the facets research found most characteristic')&&proposers[3].includes('Your lens: the facets research found least used so far'));
 proposers.slice(2).forEach(p=>assert.ok(p.includes('Source note: /process/research/01-source-b.md')));
});

test('proposer count follows the candidate count, three at least and six at most',async()=>{
 for(const [count,proposers] of [[2,3],[6,4],[8,5],[12,6]]){
  const slots={2:['standard','far','mid','far'],8:['standard','near','near','near','mid','mid','mid','far','mid','far'],12:['standard','near','near','near','near','near','mid','mid','mid','mid','mid','far','mid','far']};
  const selected=ladder(count).map((v,i)=>({...v,slot:(slots[count]||ladder().map(x=>x.slot))[i]}));
  const r=await runFoundations({...foundationArgs(),count},selected);
  assert.equal(r.labels.filter(l=>l.includes('propose')).length,proposers,`count ${count}`);
 }
});

test('the research stage stops before proposals; the directions stage skips research',async()=>{
 const research=await runFoundations({...foundationArgs(),stage:'research'});
 assert.deepEqual(research.labels,['research:product','research:category']);
 assert.match(research.result.next,/frame\.md/);
 const directions=await runFoundations({...foundationArgs(),stage:'directions'});
 assert.equal(directions.labels.filter(l=>l.startsWith('research:')).length,0);
 assert.equal(directions.labels.length,5);
 const logs=[];
 await workflow('foundations')({...foundationArgs(),refreshResearch:true,finalize:true},async(p,o)=>o.label.startsWith('research:')?{file:'/n',key_findings:[]}:o.label.includes('propose')?{cards:[]}:{selected:ladder(),cut:[],image_needs:[]},parallel,()=>{},m=>logs.push(m));
 assert.ok(logs.some(m=>/refreshResearch is accepted and ignored/.test(m))&&logs.some(m=>/finalize is accepted and ignored/.test(m)));
});

test('selection must return count + 2 distinct ids that fill the ladder and the group quotas',async()=>{
 const bad={
  short:ladder().slice(0,6),
  duplicate:ladder().map((v,i)=>i===1?{...v,vid:'01'}:v),
  noslot:ladder().map((v,i)=>i===0?{...v,slot:'wild'}:v),
  ladder:ladder().map((v,i)=>i===1?{...v,slot:'far'}:v),
 };
 for(const [kind,selected] of Object.entries(bad))await assert.rejects(runFoundations(foundationArgs(),selected),{short:/count \+ 2/,duplicate:/distinct numeric/,noslot:/needs a slot/,ladder:/fill the ladder/}[kind]);
 const groups=[{key:'A',label:'Product ritual',kind:'original',want:3},{key:'B',label:'Physical world',kind:'original',want:3}];
 const labelled=ladder().map((v,i)=>({...v,group:i<4?'Product ritual':'B · Physical world'}));
 const r=await runFoundations({...foundationArgs(),groups},labelled);
 assert.deepEqual(r.result.selection.selected.map(x=>x.group),['A','A','A','A','B','B','B','B']);
 await assert.rejects(runFoundations({...foundationArgs(),groups},ladder().map((v,i)=>({...v,group:i<6?'A':'B'}))),/group quotas/);
 await assert.rejects(runFoundations({...foundationArgs(),groups},ladder().map(v=>({...v,group:'Unrequested'}))),/group quotas/);
});

test('more than six groups, an unknown stage and an unknown mode refuse before any dispatch',async()=>{
 const seven=Array.from({length:7},(_,i)=>({key:'G'+i,label:'Group '+i,kind:'original',want:1}));
 const cases=[[{...foundationArgs(),groups:seven},/At most six groups/],[{...foundationArgs(),stage:'all'},/stage must be/],[{...foundationArgs(),mode:'lite'},/Unknown mode: lite/],[{...foundationArgs(),mode:'fast'},/Unknown mode/]];
 for(const [a,error] of cases){let calls=0;await assert.rejects(workflow('foundations')(a,async()=>{calls++;},parallel,()=>{},()=>{}),error);assert.equal(calls,0);}
 for(const stage of [undefined,'tiles']){let calls=0;await assert.rejects(workflow('build')({...args(),stage,screens:[{n:'1',name:'Home'}],mode:'lite'},async()=>{calls++;return built;},parallel,()=>{},()=>{}),/Unknown mode: lite/);assert.equal(calls,0);}
});

test('tiles stage: at most three builders at once with the probe, one capture, exactly one blind distance judge, no critic',async()=>{
 const a={...args(),stage:'tiles',variants:Array.from({length:8},(_,i)=>({id:String(i+1).padStart(2,'0'),name:'Concept '+(i+1),slot:'mid',group:'A'})),flow:undefined};
 let active=0,maximum=0;const labels=[],prompts={},models={};
 const result=await workflow('build')(a,async(p,o)=>{
  labels.push(o.label);prompts[o.label]=p;models[o.label]=[o.model,o.effort];
  if(o.label.startsWith('tile:')||o.label==='probe'){active++;maximum=Math.max(maximum,active);await delay(10);active--;return structuredClone(built);}
  if(o.label==='capture')return{sheets:32,problems:[]};
  if(o.label==='distance')return{answered:32};
  throw Error('Unexpected stage '+o.label);
 },parallel,()=>{},()=>{});
 assert.equal(maximum,3);
 assert.equal(labels.filter(l=>l.startsWith('tile:')).length,8);
 assert.equal(labels.filter(l=>l==='probe').length,1);
 assert.equal(labels.filter(l=>l==='distance').length,1);
 assert.ok(!labels.some(l=>/crit|refine|publish|build:/.test(l)));
 assert.deepEqual(labels.slice(-2),['capture','distance']);
 assert.equal(result.distance.answered,32);
 // the lead runs the tally; the judge does not
 assert.match(result.distance.next,/distance\.mjs tally --dir \/process\/round-1\/distance$/);
 assert.ok(!prompts.distance.includes('tally'));
 assert.ok(prompts.capture.includes('roles.md, Capture,'));
 assert.equal(result.tiles.length,8);
 assert.deepEqual(models['tile:v01'],['opus','medium']);assert.equal(models.distance[0],'sonnet');assert.equal(models.capture[0],'sonnet');assert.equal(models.probe[0],'opus');
 assert.ok(prompts['tile:v01'].includes('roles.md, Tile builder,')&&prompts['tile:v01'].includes('Canvas: 390 × 844'));
 // the probe's files are named once, by round.json's "probe" field, which distance.mjs --round reads too
 assert.ok(prompts.probe.includes('roles.md, Default probe,')&&prompts.probe.includes('"probe" field of /round.json')&&!prompts.probe.includes('frame.md'));
 assert.ok(prompts.capture.includes("--match 'v(\\d+)/screen-1\\.html'")&&prompts.capture.includes('/process/round-1/distance')&&prompts.capture.includes('--round /round.json'));
 assert.ok(prompts.capture.includes('preview-v01.html (selector .r1-v01)')&&prompts.capture.includes('/shots/tiles/probe.png'));
 // notes.md is a process file, outside OUT, for every target
 assert.ok(prompts['tile:v01'].includes('Your notes: /process/round-1/v01/notes.md'));
 // the judge sees the sheets and nothing that names a direction or the probe
 assert.ok(prompts.distance.includes('roles.md, Distance judge,'));
 assert.ok(!/Concept|probe\/|slot|V0\d/.test(prompts.distance));
 await assert.rejects(workflow('build')({...a,screens:[{n:'1',name:'Home'},{n:'2',name:'Detail'}]},async()=>built,parallel,()=>{},()=>{}),/exactly one screen/);
 let calls=0;await assert.rejects(workflow('build')({...a,target:{kind:'lab',lab:'/lab'}},async()=>{calls++;return built;},parallel,()=>{},()=>{}),/needs target\.roundJson/);assert.equal(calls,0);
 await assert.rejects(workflow('build')(a,async(_,o)=>o.label==='capture'?{sheets:0,problems:['tile 04 missing']}:o.label==='distance'?'x':structuredClone(built),parallel,()=>{},()=>{}),/Distance capture incomplete: tile 04 missing/);
});
