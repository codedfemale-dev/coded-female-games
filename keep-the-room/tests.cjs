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
const ctx=vm.createContext({document,Math:math});
const run=js=>vm.runInContext(js,ctx);
run(html.match(/<script>([\s\S]*?)<\/script>/)[1]);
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
 assert.match(els.actions.children[1].textContent,/CEO bonus/);
 const bonus=b===1?0:a===0?5:3;
 assert.equal(els.score.textContent,93+bonus);
 assert.equal(stage(),'PASS');
 draws=[0.25,0.9];els.actions.children.at(-1).onclick();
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
