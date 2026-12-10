'use strict';
const el=id=>document.getElementById(id);
const people={
 P:['AL','Alfred Lanning','Sponsor','#f0a8d5'],
 S:['SC','Susan Calvin','Lead developer','#d1b2ff'],
 L:['GP','Gregory Powell','Customer support','#d5f1a1']
};
const initial=()=>({i:0,points:0,drift:false,parked:false,heard:false,ceoResolved:false,close:false,log:[],pending:null,ceo:{...pickDropIn(),answer:null,done:false,drift:false,bonus:0,parked:false,note:""}});
const choice=(line,pts,note,change={})=>({line,pts,note,change});
let rounds=[
 ()=>({title:'The sponsor adds one more thing',who:'P',say:'While everyone’s here, can we add a dashboard for Friday? Leadership will be in the demo.', choices:[
 choice('“What does leadership need to see? Could we demo it separately and keep this slot for the release decision?”',25,'You acknowledged the request and gave Alfred a separate route for the demo.','park'),
 choice('“Sure. Let’s sketch out the dashboard first.”',6,'The room moved from deciding what ships to designing something new.',{drift:true}),
 choice('“That’s not on the agenda. Next.”',12,'You protected the agenda but left Alfred’s need unanswered.')] }),
 ()=>({title:'The developer won’t commit',who:'S',say:s.drift?'I can’t size this dashboard now. And I still can’t sign off checkout: retries haven’t passed.':'I can’t sign off checkout for Friday. The payment retry still fails in testing.',choices:[
 choice(s.drift?'“Let’s park dashboard design with Alfred for Thursday. Susan, what would make checkout ready?”':'“What must pass before you can sign off? Let’s make that our Friday release condition.”',25,s.drift?'You recovered the agenda and turned the retry risk into a release condition.':'You turned a valid engineering concern into a release condition.',s.drift?{parked:true,drift:false}:{}),
 choice('“Let’s work out which charts the dashboard needs before we decide.”',5,'Nobody has decided what to do about the payment failure.',{drift:true}),
 choice('“We’ll deal with retries after launch. Can you commit to Friday?”',8,'You kept the date visible but dismissed a risk that could stop customers paying.')] }),
 ()=>({title:'Someone quieter has evidence',who:'L',say:'Can I add something from support before we commit?',choices:[
 choice('“Yes. What are customers seeing, and does it change what we can ship?”',25,'Gregory shared three reports from customers who couldn’t complete payment after retrying. That made the risk concrete.',{heard:true}),
 choice('“Give us the headline now, and put the examples in the release notes afterwards.”',19,'You heard the key point: customers have reported failed checkout retries. The detail still needs checking.',{heard:true}),
 choice('“We’re short on time. Could you message me after?”',6,'The room made its decision without the customer reports.')] }),
 ()=>({title:'Close the meeting',who:'P',say:'I have to jump. What am I telling leadership about Friday?',choices:[
 choice('“Checkout only if retries pass. Susan owns the check by Thursday at 3 pm; if it fails, I’ll tell leadership we’re holding.”',25,'You recorded a conditional decision, a named owner and a deadline.',{close:true,drift:false}),
 choice('“We’re on for Friday. Thanks, everyone.”',5,'That sounds decisive, but there’s no test, no owner and no fallback.'),
 choice('“Let’s hold the decision. Susan, bring the retry test results Thursday at 3 pm and I’ll reconvene for a go/no-go.”',25,'A deliberate hold is a valid outcome. The evidence, owner and deadline are clear.',{close:true,drift:false})] })
];
const exchange=(say,yes,no,good,bad,delta=0,goodChange={},badChange={})=>({say,replies:[
 choice(yes,delta,good,goodChange),choice(no,-7,bad,badChange)
]});
let follow=[
 [
 exchange('Fair. Leadership mainly wants to see the trend. Can I promise them something for Friday, or not?',
 '“Promise a walkthrough of the existing numbers, not a new feature. Can you own that conversation?”',
 '“Promise the new dashboard. We’ll sort it out.”',
 'Alfred has something concrete for leadership without promising engineering work.',
 'You made the promise you had just avoided.',0,{}, {drift:true,parked:false}),
 exchange('Great. Can we get filters and an export in there too? It needs to look finished for leadership.',
 '“We’re designing a new feature in a release meeting. Alfred, can you own a separate demo discussion?”',
 '“Sure, let’s go through the filters first.”',
 'You spotted the drift and gave the sponsor a next step.',
 'The dashboard is now taking up the release discussion.',10,{drift:false,parked:true},{drift:true}),
 exchange('I hear you, but “not on the agenda” isn’t much help when I’m the one briefing leadership. What can I tell them?',
 '“Tell them we’re deciding the release now. Let’s find a separate way to show the numbers; can you own that?”',
 '“Tell them the meeting ran out of time.”',
 'You returned to the sponsor’s actual need without derailing the meeting.',
 'You ended the exchange without giving the sponsor a useful answer.',6,{drift:false,parked:true})
 ],
 [
 exchange('That’s fair. One retry going through isn’t enough, though. What if a customer retries twice and we charge them twice?',
 '“Then the check is both: an order completes and the customer is charged exactly once, even after a second retry.”',
 '“If the first retry works, I think we can call it done.”',
 'You turned Susan’s concern into a specific customer-facing release check.',
 'You left duplicate charging out of the test.'),
 exchange('No, I’m not estimating charts while checkout is broken. Who decides whether payment is safe enough to release?',
 '“Let’s park the charts with Alfred. Susan, tell us what would give you enough evidence to sign off checkout.”',
 '“Let’s finish the chart list and come back to payment if we have time.”',
 'You brought the conversation back to the release and made room for the technical evidence.',
 'You still don’t have a release condition.',10,{parked:true,drift:false}),
 exchange('No. If customers can’t pay, Friday isn’t a release date; it’s a guess. Do you want my recommendation or just a yes?',
 '“Your recommendation. What has to pass, and what should we hold if it doesn’t?”',
 '“I just need a yes for the update.”',
 'You stopped pressing for a promise and asked for evidence.',
 'You asked for agreement while leaving the blocker unresolved.',9)
 ],
 [
 exchange('Three customers told us they didn’t know whether they’d paid after a retry. Three reports don’t tell us how widespread it is. What will you take from that?',
 '“It’s a reason to test the whole payment journey, not a claim about how many people are affected.”',
 '“I’ll tell leadership the checkout fails for most customers.”',
 'You used the reports without overstating what they proved.',
 'You turned three reports into a claim about most customers.'),
 exchange('The headline is that people couldn’t tell if they’d paid. I can send examples later, but does that change today’s decision?',
 '“Yes. Let’s check that customers receive a clear confirmation after retrying, before we release.”',
 '“No. Put it in the notes so we can say we discussed it.”',
 'Support evidence changed what the team will verify.',
 'You heard the evidence but did not use it.'),
 exchange('I can message you, but by then you’ll have made the call. Can I have twenty seconds now?',
 '“Yes. Give us the one thing that changes the decision.”',
 '“Please send it afterwards. We’re moving on.”',
 'You made time for Gregory’s evidence: three customers could not tell whether they had paid after retrying.',
 'The meeting moved on without hearing what customers experienced.',10,{heard:true})
 ],
 [
 exchange('I can work with a conditional yes. If Susan doesn’t have the result by three, what do I tell leadership?',
 '“Friday is still on hold. No pass by three means no release commitment.”',
 '“Tell them Friday is confirmed, unless someone objects.”',
 'You made the default clear: no evidence, no promise.',
 'You turned a conditional decision into a promise.',0,{}, {close:false}),
 exchange('Good, but what exactly is ready, and who tells me if that changes?',
 '“Let me correct that: Friday isn’t confirmed. Susan owns the retry result by Thursday at three; I’ll update you then.”',
 '“Somebody from engineering will let you know.”',
 'You corrected the promise and put a person and a deadline on the next step.',
 'The close still has no clear owner or deadline.',12,{close:true,drift:false}),
 exchange('I’d rather have a yes, but fine. What are we expecting Susan to bring on Thursday so we don’t have this meeting twice?',
 '“A retry result and evidence the customer was charged only once. Then we decide whether to release.”',
 '“Whatever update she has. We’ll take it from there.”',
 'The hold has a purpose, a named owner and a deadline.',
 'You scheduled another meeting without saying what evidence would unblock it.',0,{}, {close:false})
 ]
];
const ideas=[
 {name:'live AI checkout demo',pitch:'I want live AI recommendations at checkout by Friday. I’ve already mentioned it to the board. Who’s building it?',goal:'The board wants to see whether the suggestions are useful.'},
 {name:'VIP priority checkout',pitch:'Give VIP customers a faster checkout by Friday. I’ve pencilled it into the launch update. Can someone commit now?',goal:'I promised our largest customer we’d make checkout faster for their team.'},
 {name:'one-click gift checkout',pitch:'I want one-click gift checkout live on Friday. The campaign is ready. Please don’t tell me this needs another meeting.',goal:'Marketing needs something concrete to show in Friday’s campaign review.'}
];
let lastSlot=0;
function pickDropIn(){
 const slots=[1,2,3].filter(slot=>slot!==lastSlot);
 const at=slots[Math.floor(Math.random()*slots.length)];
 const idea=ideas[Math.floor(Math.random()*ideas.length)];
 lastSlot=at;
 return {at,idea};
}
function ceoScene(){
 const x=s.ceo;
 if(x.done||s.i!==x.at)return null;
 if(activeLevel.id>1)return advancedInterruption();
 const idea=x.idea;
 const openings=[
  '“What do you need to demonstrate by Friday? We’re here to decide whether checkout itself is ready.”',
  '“All right, let’s plan '+idea.name+' now.”',
  '“We’re not discussing that. Let’s get back to checkout.”'
 ];
 if(x.answer===null)return {say:idea.pitch,choices:openings};
 const replies=[
  idea.goal+' Fine, but ‘we’ll look at it’ won’t fly. Who’s coming back to me, and when?',
  'Excellent. I’ll announce it now. You’re confirming it’ll be live by Friday, yes?',
  'No. I came in because I need an answer today. If it can’t go live, what can you give me instead?'
 ];
 return {say:replies[x.answer],you:openings[x.answer],choices:[
  '“Alfred and I will come back to you by 3 pm today with a demo option and what it would displace. Nothing new goes into Friday’s release without a checkout check.”',
  '“Leave it with us. We’ll make Friday work somehow.”'
 ]};
}
function ceoReply(i){
 const x=s.ceo;
 if(x.answer===null){
  x.answer=i;
  x.drift=i===1;
  render(true);
  return;
 }
 x.done=true;
 s.ceoResolved=i===0;
 x.drift=i===1;
 x.bonus=i===0?(x.answer===0?5:3):0;
 if(i===0)x.parked=true;
 x.note=i===0
  ?(x.answer===0?'You found out what the CEO needed and set a clear follow-up without overriding the meeting’s conditions.':'You recovered the conversation and replaced a rushed answer with a concrete follow-up.')
  :'The CEO left with an unsupported commitment. The meeting still needs to make an evidence-led decision.';
 s.feedbackOverride='CEO bonus: '+x.note;
 render(true);
}

const originalRounds=rounds, originalFollow=follow;
let s=initial();
function apply(change){
 Object.assign(s,change==='park'?{parked:true}:change);
 if(change.drift===false&&s.ceoResolved)s.ceo.drift=false;
}
function take(index){
 const c=rounds[s.i]().choices[index];
 if(!c)return;
 if(c.change.drift)apply({drift:true});
 s.pending={index,c};
 render(true);
}
function currentReplies(){
 const replies=follow[s.i][s.pending.index].replies;
 if(!s.ceo.done||s.ceoResolved)return replies;
 return replies.map(c=>s.i===rounds.length-1&&c.change.close!==false&&(c.change.close===true||s.pending.c.change.close===true)?{...c,
  line:c.line.slice(0,-1)+' I will also correct the CEO’s earlier commitment with the people who received it, before the next announcement.”',
  note:c.note+' You also corrected the unsupported commitment made to the CEO.',
  change:{...c.change,ceoResolved:true,drift:false}}:c);
}
function reply(index){
 const response=currentReplies()[index];
 if(!response)return;
 if(activeLevel.id===1)apply(s.pending.c.change);
 apply(response.change);
 if(response.change.ceoResolved)s.ceo.note='You corrected the earlier unsupported commitment in the closing handover. No bonus was awarded for the interruption.';
 s.points+=Math.max(0,Math.min(25,s.pending.c.pts+response.pts));
 s.log.push(response.note);
 s.feedbackOverride="";
 s.pending=null;
 s.i++;
 render(true);
}
function meetingOutcome(){
 const points=Math.min(100,Math.round(s.points/(25*rounds.length)*100)+s.ceo.bonus);
 const missing=Object.entries(activeLevel.requirements).filter(([key])=>!s[key]);
 return {points,missing,pass:points>=activeLevel.threshold&&missing.length===0};
}
function render(focus=false){
 const end=s.i===rounds.length;
 const {points,missing,pass}=meetingOutcome();
 const surprise=end?null:ceoScene();
 const drift=s.drift||s.ceo.drift;
 el('game').classList.toggle('drop-in',!!surprise);
 el('turn').textContent=end?'Meeting debrief':surprise?'Bonus interruption':'Exchange '+(s.i+1)+' of '+rounds.length+(s.pending?' · Reply':'');
 el('stage').textContent=end?(pass?'PASS':'TRY AGAIN'):(drift?'Agenda slipping':surprise?'CEO joined':'Meeting in progress');
 el('stage').classList.toggle('fail',end?!pass:drift);
 el('score').textContent=points;
 const meter=document.querySelector('.bar');meter.setAttribute('aria-valuenow',points);meter.firstElementChild.style.width=points+'%';
 el('gregory-status').textContent=s.heard?'Support input heard':'Customer support';
 el('parking').textContent=s.parked?'Dashboard demo · Alfred to scope separately before Friday.':'Nothing parked yet.';
 if(activeLevel.id>1)el('parking').textContent='Keep new requests separate from the release decision.';
 if(s.ceo.parked)el('parking').textContent=(s.parked?el('parking').textContent+' ':'')+s.ceo.idea.name+' · '+(activeLevel.id===1?'Alfred and you to follow up by 3 pm today.':activeLevel.interrupt.owner+' and you to follow up by '+activeLevel.interrupt.deadline+'.');
 el('warning').hidden=end||!drift;
 el('warning-copy').textContent=activeLevel.id>1?'A commitment is outrunning the evidence or capacity. Make the condition and follow-up explicit.':s.ceo.drift?'The new idea is taking over. Separate the CEO’s request from what the team can safely ship.':'Dashboard design is taking over. Bring the room back to what can safely ship on Friday.';
 el('feedback').hidden=end||!!surprise||!!s.pending||!(s.log.length||s.feedbackOverride);
 el('feedback').textContent=s.feedbackOverride||s.log.at(-1)||'';
 const actions=el('actions');
 actions.replaceChildren();
 if(end){
  if(pass){const prior=campaignResults.get(activeLevel.id);if(!prior||points>prior.points)campaignResults.set(activeLevel.id,{points,heard:s.heard,allEvidence:!!s.payment,dependency:!!s.dependency});}
  updateLevelNav();
  el('turn-title').textContent=pass?'The room has a clear next step.':s.close?'The close was clear. The discussion needs work.':'The meeting ended without a clear handover.';
  el('speaker').textContent=pass?'You moved the decision forward without promising more than the team could verify.':!s.close?'A pass needs a decision or explicit hold, a named owner and a deadline.':'Try keeping the agenda on track and getting the missing evidence into the room.';
  const list=document.createElement('ol');list.className='notes';
  for(const note of s.log){const li=document.createElement('li');li.textContent=note;list.append(li);}
  const bonus=document.createElement('p');bonus.className='flash';bonus.textContent='CEO bonus: +'+s.ceo.bonus+' · '+s.ceo.note;
  const btn=document.createElement('button');btn.type='button';btn.className='replay';btn.textContent='Try the meeting again';btn.onclick=()=>startLevel(activeLevel.id);
  const requirement=document.createElement('p');requirement.className=pass?'flash':'warn';requirement.textContent=pass?'Level passed. '+activeLevel.carry:'To pass: '+(points<activeLevel.threshold?'reach '+activeLevel.threshold+' points. ':'')+(missing.length?'Resolve on your next attempt: '+missing.map(([,text])=>text.toLowerCase()).join('; ')+'.':'Keep the required decisions clear and improve the discussion.');
  actions.append(requirement);
  actions.append(list,bonus,btn);
  if(pass&&activeLevel.id<6){const next=document.createElement('button');next.type='button';next.className='replay next-level';next.textContent='Continue to Level '+(activeLevel.id+1);next.onclick=()=>startLevel(activeLevel.id+1);actions.append(next);}
  if(pass&&activeLevel.id===6){const finish=document.createElement('p');finish.className='flash';finish.textContent=campaignResults.size===6?'Campaign complete: all six levels passed.':'Final level passed in review. Pass all six meetings to complete the campaign.';actions.append(finish);}
 } else if(surprise){
  el('turn-title').textContent=s.ceo.answer===null?'The CEO bursts in':'The CEO wants an answer';
  el('speaker').innerHTML='<div class="person" style="--accent:var(--gold)"><span class="avatar" aria-hidden="true">CEO</span><div><strong>CEO</strong><div class="role">Unscheduled visitor</div><blockquote>“'+surprise.say+'”</blockquote></div></div>';
  if(surprise.you){
   const yours=document.createElement('div');yours.className='your-turn';
   const name=document.createElement('span');name.className='small';name.textContent='You said';
   const line=document.createElement('span');line.textContent=surprise.you;
   yours.append(name,line);el('speaker').prepend(yours);
  }
  const label=document.createElement('p');label.className='small section';label.textContent='What do you say?';actions.append(label);
  const group=document.createElement('div');group.className='choices';actions.append(group);
  surprise.choices.forEach((line,i)=>{
   const b=document.createElement('button');b.className='choice';b.type='button';b.textContent=line;b.onclick=()=>ceoReply(i);group.append(b);
  });
 } else{
  const r=rounds[s.i]();
  const f=s.pending?follow[s.i][s.pending.index]:null;
  el('turn-title').textContent=f?people[r.who][1].split(' ')[0]+' responds':r.title;
  const [initials,name,role,color]=people[r.who];
  el('speaker').innerHTML='<div class="person" style="--accent:'+color+'"><span class="avatar" aria-hidden="true">'+initials+'</span><div><strong>'+name+'</strong><div class="role">'+role+'</div><blockquote>“'+(f?f.say:r.say)+'”</blockquote></div></div>';
  if(f){
   const yours=document.createElement('div');yours.className='your-turn';
   const name=document.createElement('span');name.className='small';name.textContent='You said';
   const line=document.createElement('span');line.textContent=s.pending.c.line;
   yours.append(name,line);
   el('speaker').prepend(yours);
  }
  const label=document.createElement('p');label.className='small section';label.textContent=f?'How do you respond?':'What do you say?';actions.append(label);
  const group=document.createElement('div');group.className='choices';actions.append(group);
  const optionList=(f?currentReplies():r.choices).map((c,i)=>({c,i}));
  if(activeLevel.id>1){for(let j=optionList.length-1;j>0;j--){const k=Math.floor(Math.random()*(j+1));[optionList[j],optionList[k]]=[optionList[k],optionList[j]];}}
  optionList.forEach(({c,i},position)=>{
   const b=document.createElement('button');b.className='choice';b.type='button';
   const key=document.createElement('span');key.className='key';key.setAttribute('aria-hidden','true');key.textContent='0'+(position+1);
   const line=document.createElement('span');line.textContent=c.line;b.append(key,line);b.onclick=()=>f?reply(i):take(i);group.append(b);
  });
 }
 if(focus)el('turn-title').focus({preventScroll:true});
}
