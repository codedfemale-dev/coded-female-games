'use strict';
const reviewMode=['localhost','127.0.0.1','[::1]'].includes(location.hostname)&&new URLSearchParams(location.search).get('review')==='1';
const campaignResults=new Map();
const firstLevel={id:1,title:'Keep the room',skill:'Agenda & a clear close',
 brief:'Monday, 9:30 am. Friday’s checkout release is on the table. A sponsor wants a dashboard, a developer has a payment concern and support has customer evidence. Keep the discussion useful and leave with an accountable next step.',
 agenda:'What can ship on Friday?',threshold:70,requirements:{close:'A decision or hold, owner and deadline',ceoResolved:'A clear CEO follow-up or corrected commitment'},
 rounds:originalRounds,follow:originalFollow,
 carry:'The checkout decision continues into a capacity conversation. Passing this meeting is not a promise that checkout will ship.'};
const levels=[firstLevel,...newLevels];
let activeLevel=firstLevel;
function unlocked(id){return reviewMode||id===1||campaignResults.has(id-1)}
function updateLevelNav(){
 const nav=el('level-nav');nav.replaceChildren();
 levels.forEach(l=>{
  const button=document.createElement('button');button.type='button';button.className='level-button';button.disabled=!unlocked(l.id);
  if(l.id===activeLevel.id)button.setAttribute('aria-current','step');
  const title=document.createElement('strong');title.textContent='Level '+l.id+' · '+l.title;
  const info=document.createElement('span');const result=campaignResults.get(l.id);
  info.textContent=result?'Best pass · '+result.points+'/100':unlocked(l.id)?l.skill+' · Pass at '+l.threshold:'Pass Level '+(l.id-1)+' to unlock';
  if(result)info.className='complete';
  button.append(title,info);button.onclick=()=>startLevel(l.id);nav.append(button);
 });
 el('campaign-status').textContent=campaignResults.size+' of 6 levels passed. '+(reviewMode?'Review mode lets you try any level. ':'Pass each meeting to unlock the next. ')+'Changing levels restarts that meeting. Progress clears on reload.';
}
function advancedInterruption(){
 const q=activeLevel.interrupt,x=s.ceo;
 const openings=[
  '“What outcome do you need? We need to keep today’s decision tied to evidence and capacity.”',
  '“Yes. Let’s change the plan and commit now.”',
  '“You cannot add this. We are moving on.”'
 ];
 if(x.answer===null)return {say:q.pitch,choices:openings};
 const responses=[q.goal+' What can you offer, and who will come back to me?',
  'Good. I will repeat that commitment now. Are you confirming it without the remaining checks?',
  q.goal+' A refusal alone does not help. What should I tell people?'];
 return {say:responses[x.answer],you:openings[x.answer],choices:[
  '“By '+q.deadline+', '+q.owner+' and I will bring '+q.option+'. '+(activeLevel.id===5?'The noon cancellation deadline still applies; no supplier estimate overrides it.':'The existing release conditions still apply.')+'”',
  '“Keep the commitment. We will work out the checks afterwards.”'
 ]};
}
function startLevel(id,focus=true){
 if(!unlocked(id))return;
 activeLevel=levels[id-1];rounds=activeLevel.rounds;follow=activeLevel.follow;
 s=initial();
 people.P[2]=id>=5?'Sponsor and release owner':'Sponsor';
 el('alfred-status').textContent=people.P[2];
 if(id>1)s.ceo.idea={name:activeLevel.interrupt.option};
 el('level-title').textContent='Level '+id+' · '+activeLevel.title;
 el('level-skill').textContent=activeLevel.skill+' / Pass at '+activeLevel.threshold;
 el('level-brief').textContent=activeLevel.brief;
 el('agenda-title').textContent=activeLevel.agenda;
 el('pass-rule').textContent='Pass at '+activeLevel.threshold+'+ with every requirement below met. Requirements update after your reply; an opening alone is not an agreement.';
 const previous=campaignResults.get(id-1);
 el('carry-context').hidden=id===1;
 el('carry-context').textContent=id===1?'':previous
  ?'Best pass in Level '+(id-1)+': '+previous.points+'/100. '+levels[id-2].carry+(id===2&&!previous.heard?' In that attempt, support’s evidence was missed. Make space for it here.':'')
  :'Review briefing: '+levels[id-2].carry+' This level assumes that outcome so you can review it on its own.';
 updateLevelNav();render(focus);
 el('level-title').setAttribute('tabindex','-1');if(focus)el('level-title').focus();
}
const renderMeeting=render;
render=function(focus=false){
 renderMeeting(focus);
 const list=el('requirements');list.replaceChildren();
 Object.entries(activeLevel.requirements).forEach(([key,text])=>{
  const item=document.createElement('li');item.textContent=(s[key]?'Agreed: ':'Needed: ')+text;
  if(s[key])item.className='met';list.append(item);
 });
};
el('draft-banner').hidden=!reviewMode;
el('restart-campaign').onclick=()=>{campaignResults.clear();startLevel(1)};
startLevel(1,false);
