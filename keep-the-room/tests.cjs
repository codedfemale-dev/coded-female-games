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
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document});
const click=i=>els.actions.children[1].children[i].onclick();
const restart=()=>els.actions.children.at(-1).onclick();
const result=(points,stage)=>{assert.equal(els.score.textContent,points);assert.equal(meter.attrs['aria-valuenow'],points);assert.equal(els.stage.textContent,stage);assert.equal(els.actions.children[0].children.length,4);};
const names=['Alfred','Susan','Gregory','Alfred'];
const base=[[25,6,12],[25,5,8],[25,19,6],[25,5,25]];
const good=[[0,10,6],[0,10,9],[0,0,10],[0,12,0]];
for(let n=0;n<1296;n++){
 let path=n,points=0,close=false;
 for(let turn=0;turn<4;turn++){
  const a=Math.floor((path%6)/2),b=path%2;path=Math.floor(path/6);
  const before=els.speaker.innerHTML;
  click(a);
  assert.equal(els['turn-title'].textContent,names[turn]+' responds');
  assert.notEqual(els.speaker.innerHTML,before);
  assert.match(els.speaker.innerHTML,new RegExp(names[turn]));
  assert.equal(els.speaker.children[0].children[0].textContent,'You said');
  assert.equal(els.score.textContent,points);
  click(b);
  points+=Math.max(0,Math.min(25,base[turn][a]+(b?-7:good[turn][a])));
  if(turn===3)close=b===0;
  assert.equal(els.score.textContent,points);
 }
 result(points,points>=70&&close?'PASS':'TRY AGAIN');
 restart();assert.equal(els.score.textContent,0);assert.equal(els.warning.hidden,true);
}
click(1);assert.equal(els.warning.hidden,false);assert.match(els.speaker.innerHTML,/filters and an export/);
click(0);assert.equal(els.warning.hidden,true);assert.match(els.parking.textContent,/Alfred/);
click(0);assert.match(els.speaker.innerHTML,/charge them twice/);
click(0);click(0);click(0);assert.equal(els['gregory-status'].textContent,'Evidence heard');
click(0);click(0);result(91,'PASS');
console.log('1,296 full paths passed, with same-speaker replies, warning and recovery, acceptance, and final score also checked.');
