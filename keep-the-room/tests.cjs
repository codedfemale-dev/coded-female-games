const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync(require('node:path').join(__dirname,'index.html'),'utf8');
class Element {
 constructor(){this.children=[];this.style={};this.attrs={};this.classList={toggle(){}}}
 prepend(...kids){this.children.unshift(...kids)}
 append(...kids){this.children.push(...kids)}
 replaceChildren(){this.children=[]}
 setAttribute(k,v){this.attrs[k]=v}
 get firstElementChild(){return this.children[0]}
 focus(){this.focused=true}
}
const els=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(([,id])=>[id,new Element()]));
const meter=new Element();meter.append(new Element());
const document={getElementById:id=>els[id],querySelector:selector=>{assert.equal(selector,'.bar');return meter},createElement:()=>new Element()};
let draws=[0,0];
const math=Object.create(Math);
math.random=()=>draws.shift()??0;
const ctx=vm.createContext({document,Math:math,URLSearchParams,location:{hostname:'127.0.0.1',search:''}});
const run=js=>vm.runInContext(js,ctx);
for(const name of ['levels.js','game.js','campaign.js'])run(fs.readFileSync(require('node:path').join(__dirname,name),'utf8'));
const click=i=>els.actions.children[1].children[i].onclick();
const stage=()=>els.stage.textContent;
for(let slot=1;slot<=3;slot++) for(let idea=0;idea<3;idea++) for(let a=0;a<3;a++) for(let b=0;b<2;b++){
 run('lastSlot=0');
 draws=[(slot-.5)/3,(idea+.5)/3];
 run('s=initial();render()');
 for(let exchange=0;exchange<4;exchange++){
  if(exchange===slot){
   assert.equal(els['turn-title'].textContent,'The CEO bursts in');
   assert.ok(els.speaker.innerHTML.includes(run(`ideas[${idea}].pitch`)));
   click(a);
   assert.equal(els['turn-title'].textContent,'The CEO wants an answer');
   assert.equal(!els.warning.hidden,a===1);
   click(b);
   assert.equal(!els.warning.hidden,b===1);
   assert.equal(run('s.ceo.done'),true);
   assert.equal(run('s.ceo.bonus'),b===1?0:a===0?5:3);
   assert.equal(els.parking.textContent.includes(run('s.ceo.idea.name')),b===0);
  }
  assert.match(els.turn.textContent,new RegExp('Exchange '+(exchange+1)+' of 4'));
  click(exchange===0?2:0);click(0);
 }
 assert.match(els.actions.children.find(x=>x.textContent?.startsWith('CEO bonus')).textContent,/CEO bonus/);
 const bonus=b===1?0:a===0?5:3;
 assert.equal(els.score.textContent,93+bonus);
 assert.equal(stage(),'PASS');
 draws=[0.25,0.9];els.actions.children.find(x=>x.textContent==='Try the meeting again').onclick();
 assert.notEqual(run('s.ceo.at'),slot);
 assert.equal(els.score.textContent,0);
}
const base=[[25,6,12],[25,5,8],[25,19,6],[25,5,25]];
const extra=[[0,10,6],[0,10,9],[0,0,10],[0,12,0]];
for(let n=0;n<1296;n++){
 let path=n,expected=0,close=false;
 run('lastSlot=0');
 draws=[(n%3+.5)/3,0.5];
 run('s=initial();render()');
 for(let i=0;i<4;i++){
  if(run('ceoScene()!==null')){click(1);click(1);}
  const a=Math.floor((path%6)/2),b=path%2;path=Math.floor(path/6);
  click(a);click(b);
  expected+=Math.max(0,Math.min(25,base[i][a]+(b?-7:extra[i][a])));
  if(i===3)close=b===0;
 }
 assert.equal(els.score.textContent,expected);
 assert.equal(stage(),expected>=70&&close?'PASS':'TRY AGAIN');
}
console.log('54 bonus paths across all timings, ideas and replies; 1,296 ordinary paths with the interruption; replay timing, non-repeat, warning, parking, scoring and close all checked.');

// Campaign progression is gated in normal mode, with no persistence side effects.
run('campaignResults.clear();startLevel(1)');
run('startLevel(6)');assert.equal(run('activeLevel.id'),1);
let paths=0;
for(let level=1;level<=6;level++){
 run(`startLevel(${level})`);assert.equal(run('activeLevel.id'),level);
 const count=run('rounds.length');
 for(let turn=0;turn<count;turn++){
  if(run('ceoScene()!==null'))run('ceoReply(0);ceoReply(0)');
  run('take(0);reply(0)');
 }
 assert.equal(stage(),'PASS');assert.equal(els.score.textContent,100);
 assert.equal(run(`campaignResults.has(${level})`),true);
 const expectedRequirements=run('Object.keys(activeLevel.requirements)');
 for(const key of expectedRequirements)assert.equal(run(`s[${JSON.stringify(key)}]`),true);
 // Exhaust all opening/reply paths, including tough closes and repairable mistakes.
 if(level>1)for(let n=0;n<6**count;n++){
  run(`startLevel(${level})`);let path=n,raw=0,flags={};
  for(let turn=0;turn<count;turn++){
   if(run('ceoScene()!==null'))run('ceoReply(1);ceoReply(1)');
   const a=Math.floor((path%6)/2),b=path%2;path=Math.floor(path/6);
   raw+=Math.max(0,Math.min(25,[25,17,7][a]+(b===0?(a===0?0:5):-10)));
   // Requirement flags are decided by the response to that issue, not by score alone.
   const changes=run(`rounds[${turn}]().choices[0].change`);
   for(const key of Object.keys(changes))flags[key]=b===0;
   if(turn===count-1)flags.ceoResolved=b===0;
   run(`take(${a});reply(${b})`);
  }
  const expected=Math.round(raw/(25*count)*100);
  const required=run('Object.keys(activeLevel.requirements)');
  const threshold=run('activeLevel.threshold');
  assert.equal(els.score.textContent,expected);
  assert.equal(stage(),expected>=threshold&&required.every(k=>flags[k])?'PASS':'TRY AGAIN');
  paths++;
 }
 // Replay resets the current attempt while retaining previously earned unlocks.
 run(`startLevel(${level})`);assert.equal(els.score.textContent,0);
 assert.equal(run('s.log.length'),0);assert.equal(run('s.close'),false);
}
assert.equal(run('campaignResults.size'),6);
// A high numerical score cannot compensate for a missing final handover.
run('startLevel(6)');for(let i=0;i<5;i++){
 if(run('ceoScene()!==null'))run('ceoReply(0);ceoReply(0)');
 run(`take(0);reply(${i===4?1:0})`);
}
assert.equal(els.score.textContent,97);assert.equal(stage(),'TRY AGAIN');
assert.match(els.actions.children[0].textContent,/complete, conditional handover/);
// Reset clears all earned progress, relocks levels and returns to the first case.
els['restart-campaign'].onclick();assert.equal(run('campaignResults.size'),0);
assert.equal(run('activeLevel.id'),1);assert.equal(run('unlocked(2)'),false);
// Review mode is explicit, can open any meeting, and does not invent prior results.
const reviewContext=vm.createContext({document,Math:math,URLSearchParams,location:{hostname:'127.0.0.1',search:'?review=1'}});
for(const name of ['levels.js','game.js','campaign.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,name),'utf8'),reviewContext);
vm.runInContext('startLevel(6)',reviewContext);
assert.equal(vm.runInContext('activeLevel.id',reviewContext),6);
assert.equal(vm.runInContext('campaignResults.size',reviewContext),0);
assert.equal(els['draft-banner'].hidden,false);
console.log(`${paths.toLocaleString()} new-level paths checked; all six perfect routes, requirement gates, final hold, replay and campaign reset passed.`);
let interruptions=0;
for(let id=2;id<=6;id++)for(let slot=1;slot<=3;slot++)for(let a=0;a<3;a++)for(let b=0;b<2;b++){
 vm.runInContext(`startLevel(${id});s.ceo.at=${slot}`,reviewContext);
 for(let turn=0;turn<vm.runInContext('rounds.length',reviewContext);turn++){
  if(turn===slot){
   const scene=vm.runInContext('ceoScene()',reviewContext);
   assert.equal(scene.say,vm.runInContext('activeLevel.interrupt.pitch',reviewContext));
   vm.runInContext(`ceoReply(${a})`,reviewContext);
   assert.ok(vm.runInContext('ceoScene().choices[0].includes(activeLevel.interrupt.deadline)',reviewContext));
   vm.runInContext(`ceoReply(${b})`,reviewContext);
   assert.equal(vm.runInContext('s.ceo.bonus',reviewContext),b===1?0:a===0?5:3);
  }
  vm.runInContext('take(0);reply(0)',reviewContext);
 }
 assert.equal(stage(),'PASS');interruptions++;
}
assert.equal(interruptions,90);
console.log('90 higher-level CEO paths checked across all five cases, three timings and six reply combinations.');

// Review regression: an opening is not yet an agreed action; a rejected CEO
// promise remains visible until a specific closing correction is selected.
for(let level=1;level<=6;level++){
 const r=js=>vm.runInContext(js,reviewContext);
 r(`startLevel(${level});s.ceo.at=1`);
 if(level>1){
  r('take(0)');
  for(const key of Object.keys(r('s.pending.c.change')).filter(k=>k!=='drift'))assert.notEqual(r(`s[${JSON.stringify(key)}]`),true);
  r('reply(0)');
 }else r('take(0);reply(0)');
 r('ceoReply(1);ceoReply(1)');
 assert.equal(r('s.ceoResolved'),false);
 while(r('s.i<rounds.length-1'))r('take(0);reply(0)');
 assert.equal(r('s.ceo.drift'),true);
 assert.equal(r('s.ceoResolved'),false);
 r('take(0)');
 assert.match(r('currentReplies()[0].line'),/correct the CEO’s earlier commitment/);
 r('reply(0)');
 assert.equal(r('s.ceoResolved'),true);
 assert.equal(r('s.ceo.drift'),false);
 assert.equal(stage(),'PASS');
 assert.match(r('s.log.at(-1)'),/corrected the unsupported commitment/);
 assert.equal(r('s.heard'),true);
}
vm.runInContext('startLevel(2)',reviewContext);
for(let turn=0;turn<4;turn++){
 if(vm.runInContext('ceoScene()!==null',reviewContext))vm.runInContext('ceoReply(0);ceoReply(0)',reviewContext);
 vm.runInContext(`take(${turn===0?1:0});reply(0)`,reviewContext);
}
assert.equal(vm.runInContext('campaignResults.get(2).points',reviewContext),100);
console.log('Review regressions passed: no early agreement flags; CEO promise correction in all six cases; support input and best-score retention.');

// Independent consistency contracts for facts that every reply branch relies on.
const rr=js=>vm.runInContext(js,reviewContext);
for(let branch=0;branch<3;branch++){
 assert.match(rr(`levels[3].follow[2][${branch}].say`),/paragraph/);
 assert.match(rr(`levels[3].follow[2][${branch}].say`),/retry|unreleased/);
 assert.match(rr(`levels[5].follow[2][${branch}].say`),/Alfred can join a 2 pm/);
}
rr('startLevel(5);s.i=s.ceo.at;s.ceo.answer=0');
assert.match(rr('ceoScene().choices[0]'),/noon cancellation deadline still applies/);
assert.match(rr('levels[4].brief'),/before noon.*after noon/);
assert.match(rr('levels[3].rounds[3]().choices[0].line'),/tomorrow at noon/);
assert.match(rr('levels[3].follow[3][0].replies[0].line'),/tomorrow’s noon update/);

// Cross every ordinary response path with every CEO timing/opening/reply.
// Rendering is omitted during transitions; the exact production outcome function
// is checked, with representative DOM results checked too.
reviewContext.assertCheck=assert;
const crossed=vm.runInContext(`(()=>{
 const check=assertCheck, savedRender=render;
 const thresholds=[70,74,78,82,86,90];
 const required=[['close','ceoResolved'],['capacity','dependency','handover','close','ceoResolved'],['uncertainty','evidence','payment','close','ceoResolved'],['hold','repair','scope','close','ceoResolved'],['dependency','authority','control','close','ceoResolved'],['evidence','capacity','authority','claims','close','ceoResolved']];
 const oldBase=[[25,6,12],[25,5,8],[25,19,6],[25,5,25]];
 const oldExtra=[[0,10,6],[0,10,9],[0,0,10],[0,12,0]];
 let count=0;
 try{
  render=()=>{};
  for(let id=1;id<=6;id++){
   startLevel(id,false);
   check.deepEqual(Object.keys(activeLevel.requirements).sort(),required[id-1].slice().sort());
   const turns=rounds.length;
   for(let path=0;path<6**turns;path++){
    let value=path,raw=0,allRepliesGood=true,close=false;
    const openings=[],responses=[];
    for(let turn=0;turn<turns;turn++){
     const a=Math.floor((value%6)/2),b=value%2;value=Math.floor(value/6);
     openings.push(a);responses.push(b);allRepliesGood&&=b===0;close=b===0;
     const base=id===1?oldBase[turn][a]:[25,17,7][a];
     const extra=id===1?(b?-7:oldExtra[turn][a]):(b?-10:a===0?0:5);
     raw+=Math.max(0,Math.min(25,base+extra));
    }
    for(let slot=1;slot<=3;slot++)for(let idea=0;idea<(id===1?3:1);idea++)for(let a=0;a<3;a++)for(let b=0;b<2;b++){
     s=initial();s.ceo.at=slot;
     s.ceo.idea=id===1?ideas[idea]:{name:activeLevel.interrupt.option};
     for(let turn=0;turn<turns;turn++){
      if(turn===slot){ceoReply(a);ceoReply(b);}
      take(openings[turn]);reply(responses[turn]);
     }
     const expected=Math.min(100,Math.round(raw/(turns*25)*100)+(b?0:a===0?5:3));
     const pass=expected>=thresholds[id-1]&&(id===1?close:allRepliesGood);
     const outcome=meetingOutcome();
     check.equal(outcome.points,expected);
     check.equal(outcome.pass,pass);
     check.equal(s.ceoResolved,b===0||close);
     if(path===0){savedRender();check.equal(el('stage').textContent,pass?'PASS':'TRY AGAIN');}
     count++;
    }
   }
  }
 }finally{render=savedRender;}
 return count;
})()`,reviewContext,{timeout:55000});
assert.equal(crossed,303264);
console.log(`${crossed.toLocaleString()} combined meeting/CEO paths passed independent scoring, requirements and promise-resolution checks; branch facts and deadlines agree.`);

const publicContext=vm.createContext({document,Math:math,URLSearchParams,location:{hostname:'codedfemale-dev.github.io',search:'?review=1'}});
for(const name of ['levels.js','game.js','campaign.js'])vm.runInContext(fs.readFileSync(require('node:path').join(__dirname,name),'utf8'),publicContext);
assert.equal(vm.runInContext('reviewMode',publicContext),false);
assert.equal(vm.runInContext('unlocked(2)',publicContext),false);
assert.equal(els['draft-banner'].hidden,true);
console.log('Public release checked: review query cannot bypass progression or show a draft notice.');
