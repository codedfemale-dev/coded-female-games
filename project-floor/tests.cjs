const test=require('node:test');const path=require('node:path');
test('The Project Floor: delegation, reports, CEO review, revision and personalisation',()=>{
const fs=require('fs'),vm=require('vm');const elements={};function element(id){return elements[id]??= {innerHTML:'',textContent:'',children:[],style:{setProperty(){}},classList:{toggle(){}},offsetWidth:300,offsetHeight:170,getBoundingClientRect:()=>({width:1000,height:680}),hidden:true,disabled:false,value:['workflowinput','sourceinput','successinput'].includes(id)?undefined:'0',before(){},after(){},prepend(){},focus(){},scrollIntoView(){},addEventListener(){},setAttribute(){},appendChild(){},append(){},getContext(){return{}},showModal(){},close(){}}};const sandbox={console,Math,localStorage:{getItem:()=>JSON.stringify({name:'Test CEO',company:'Test Company',goal:'Reduce correction work'}),setItem(){}},matchMedia:()=>({matches:false}),requestAnimationFrame(){},document:{getElementById:element,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},createElement:()=>element('created')}};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'game.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'learning.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'review.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'specialists.js'),'utf8'),sandbox);vm.runInContext(`
let checked=0;
for(let r=0;r<6;r++)for(const owner of scenes[r].owners)for(let mandate=0;mandate<3;mandate++){
 returnHome();round=r;history=[];feedback=false;values=[45,50,75,50];simulation.nextVisit=Infinity;
 const choice=mandate===2?autonomyPlans[owner][r]:mandate;choose(choice,owner,mandate);
 if(simulation.meeting.ids.includes(0))throw Error('CEO should not attend delegated huddle');
 if(!simulation.meeting.ids.includes(owner))throw Error('Owner missing from huddle');
 for(let t=0;t<3200;t++)update(.05);
 if(!simulation.meeting.reported||simulation.meeting.phase!=='complete')throw Error('Report stalled '+r+'/'+owner+'/'+mandate);
 if(people[owner].state!=='Reporting'||people[owner].sit<.99)throw Error('Owner failed to sit and report');
 if(simulation.meeting.messages.length!==6)throw Error('Agent dialogue incomplete');if(people[0].targetRoom!==7)throw Error('CEO left the office');
 if($('next').disabled||$('reportdetails').hidden)throw Error('Report not available to CEO');checked++;
}
for(const mandate of [0,1]){returnHome();round=0;values=[45,50,75,50];history=[];feedback=false;for(let r=0;r<6;r++){choose(mandate,scenes[r].owners[0],mandate);for(let t=0;t<3200;t++)update(.05);$('next').onclick()}if(round!==6)throw Error('Programme failed to complete');const result=outcome();if(mandate===0&&!result.ready)throw Error('Evidence path should pass readiness');if(mandate===1&&result.ready)throw Error('Rushed path should fail readiness');console.log('Outcome '+mandate+': '+result.title)}
returnHome();simulation.nextVisit=Infinity;for(let t=0;t<3200;t++)update(.05);if(people.some(p=>p.state!=='Working'||p.sit<.99))throw Error('Return to seated work failed');goToRoom(1);for(let t=0;t<1200;t++)update(.05);if(people[0].state!=='Exploring')throw Error('CEO room command failed');paused=true;const before=simulation.time;update(.05);if(simulation.time!==before)throw Error('Pause failed');paused=false;returnHome();round=1;history=[];feedback=false;values=[45,50,75,50];choose(1,1,1);for(let t=0;t<3200;t++)update(.05);const reportStart=simulation.meeting;askCeoQuestion(0);if(!simulation.meeting.reviewExchange||!$('next').disabled)throw Error('Question should gate approval');advanceCeoExchange(simulation.meeting);if(!simulation.meeting.questions[0].answered)throw Error('Answer missing');advanceCeoExchange(simulation.meeting);if(simulation.meeting.reviewExchange||$('next').disabled)throw Error('Question did not finish');for(let n=0;n<3;n++){$('revisionfocus').value=n===1?'alternative':'risk';$('revisionnote').value='Include review time and define the stop condition.';$('revisionworkflow').value=lessonExamples[1].workflow;$('revisionsources').value=lessonExamples[1].sources;$('revisionsuccess').value=lessonExamples[1].success;if(!requestRevision())throw Error('Revision not started');if(simulation.meeting.reported||history.length!==1||simulation.meeting.revisions!==n+1)throw Error('Revision state wrong');for(let t=0;t<3200;t++)update(.05);if(!simulation.meeting.reported||people[1].state!=='Reporting')throw Error('Revised report stalled');const expected=45+simulation.meeting.option[2][0];if(values[0]!==expected)throw Error('Forecast double-counted');if(values[2]!==75-(n+1)*3+simulation.meeting.option[2][2])throw Error('Revision cost wrong')}if(requestRevision()!==false)throw Error('Revision cap failed');$('next').onclick();if(!history[0].approved||round!==2)throw Error('Approval failed');console.log('PASS: CEO questions, answer gate, three revision rounds, costs, forecast replacement, approval and revision limit');
paused=false;returnHome();round=0;history=[];feedback=false;$('workflowinput').value='';$('sourceinput').value=lessonExamples[0].sources;$('successinput').value=lessonExamples[0].success;choose(0,7,0);for(let t=0;t<3200;t++)update(.05);if(!history[0].blocked||!simulation.meeting.reported)throw Error('Missing context not escalated');if(!simulation.meeting.messages.some(m=>m.kind==='challenge'&&m.body.includes('workflow')))throw Error('Agent did not ask for missing context');if(people[0].name!=='Test CEO')throw Error('Personalisation failed');if(!JSON.stringify(buildBrief()).includes('Test CEO'))throw Error('Brief not personalised');console.log('PASS: personalised CEO and templates, incomplete-brief escalation; '+checked+' owner-and-brief combinations, seated huddles, in-person CEO reports, two full programmes, return to work and movement');
`,sandbox);

});

function loadSpecialistGame(){
const fs=require('fs'),vm=require('vm');const elements={};function element(id){return elements[id]??= {innerHTML:'',textContent:'',children:[],style:{setProperty(){}},classList:{toggle(){}},offsetWidth:300,offsetHeight:170,getBoundingClientRect:()=>({width:1000,height:680}),hidden:true,disabled:false,value:['workflowinput','sourceinput','successinput'].includes(id)?undefined:'0',before(){},after(){},prepend(){},focus(){},scrollIntoView(){},addEventListener(){},setAttribute(){},appendChild(){},append(){},getContext(){return{}},showModal(){},close(){}}};const sandbox={console,Math,localStorage:{getItem:()=>JSON.stringify({name:'Test CEO',company:'Test Company',goal:'Reduce correction work'}),setItem(){}},matchMedia:()=>({matches:false}),requestAnimationFrame(){},document:{getElementById:element,querySelectorAll:()=>[],querySelector:()=>null,addEventListener(){},createElement:()=>element('created')}};vm.createContext(sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'game.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'learning.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'review.js'),'utf8'),sandbox);vm.runInContext(fs.readFileSync(path.join(__dirname,'specialists.js'),'utf8'),sandbox);
return {vm,sandbox};
}

test('specialist profiles explain all eight roles and all eighteen delegation fits',()=>{
 const {vm,sandbox}=loadSpecialistGame();vm.runInContext(`
 if(Object.keys(specialistProfiles).length!==8)throw Error('Expected eight specialist profiles');
 for(let i=1;i<9;i++){const p=specialistProfiles[i];for(const key of ['title','best','goal','inputs','output','question','evidence','risk','stop','boundary','alternative'])if(!p[key])throw Error('Incomplete specialist '+i+' '+key);if(p.handoff===i||!specialistProfiles[p.handoff])throw Error('Invalid handoff');if(employeeAgents.get(i).goal!==p.goal)throw Error('Agent goal does not match role');if(!$('team').innerHTML.includes(safe(p.title)))throw Error('Specialism missing from roster')}
 for(round=0;round<6;round++){render();for(const owner of scenes[round].owners){$('owner').value=String(owner);paintDelegateExpertise();const card=$('delegateexpertise').innerHTML;if(!card.includes(specialistFit[round][owner])||!card.includes(safe(specialistProfiles[owner].title)))throw Error('Wrong delegation advice')}}
 `,sandbox);
});
test('huddle advice follows the actual speaker in development, marketing and revision meetings',()=>{
 const {vm,sandbox}=loadSpecialistGame();vm.runInContext(`
 history=[{mandate:0,choice:0}];round=1;let m={owner:1,ids:[1,2,7],missing:[],option:scenes[1].options[0],revisions:0};
 if(!dialogueLine(m,1).includes('invalid input'))throw Error('Victor should discuss failure cases, not the developer implementation');
 if(!dialogueLine(m,2).includes('specialist owns each check'))throw Error('Barbara should ask about coordination and ownership');
 m.revisions=1;if(!dialogueLine(m,0).includes('CEO asked us to revise')||!dialogueLine(m,1).includes('boundary cases'))throw Error('Revision lost the specialist lens');
 round=2;m={owner:5,ids:[5,3,4],missing:[],option:scenes[2].options[0],revisions:0};if(!dialogueLine(m,1).includes('editing or rejecting'))throw Error('Diana should examine the review experience');if(!dialogueLine(m,2).includes('outcome improves'))throw Error('Clark should challenge value');
 m.missing=['sources'];if(!dialogueLine(m,2).includes('missing sources'))throw Error('A specialist must still request missing evidence');
 `,sandbox);
});
test('CEO answers distinguish technical, usability, marketing, operational and policy expertise',()=>{
 const {vm,sandbox}=loadSpecialistGame();vm.runInContext(`
 round=1;history=[{choice:0}];const answers=[];const checks={1:'diff',2:'boundary-case',3:'representative tasks',4:'workflow baseline',5:'claim references',6:'reviewer workload',7:'department leads',8:'approved policy'};
 for(let i=1;i<9;i++){const m={owner:i,missing:[]};const answer=ceoAnswer(m,0);if(!answer.includes(checks[i]))throw Error('Wrong evidence lens '+i);if(!answer.includes('illustrative'))throw Error('Simulation evidence limit is missing');answers.push(answer)}if(new Set(answers).size!==8)throw Error('Specialists repeated the same answer');
 if(!ceoAnswer({owner:5,missing:[]},1).includes('unsupported claims'))throw Error('Kara should discuss claims risk');if(!ceoAnswer({owner:8,missing:[]},1).includes('misread policy'))throw Error('Arthur should discuss policy risk');if(!ceoAnswer({owner:1,missing:['sources']},0).includes('without sources'))throw Error('Missing inputs must not become invented evidence');
 `,sandbox);
});
test('downloadable examples retain named roles, specialist inputs and decision boundaries',()=>{
 const {vm,sandbox}=loadSpecialistGame();vm.runInContext(`
 for(let stage=0;stage<6;stage++){$('exampletopic').value=String(stage);const brief=buildBrief();if(brief.human_owner!=='Test CEO')throw Error('CEO personalisation lost');if(brief.roles.length!==3)throw Error('Expected a small role team');for(const role of brief.roles)for(const key of ['name','specialism','inputs','expected_output','review_question','decision_boundary'])if(!role[key])throw Error('Template lost '+key)}
 $('exampletopic').value='1';const coding=buildBrief();if(coding.roles[0].name!=='Barry'||coding.roles[1].name!=='Victor')throw Error('Coding brief assigned the wrong specialists');
 `,sandbox);
});

test('approval reveals the next brief after ordinary, revised and final decisions',()=>{
 const {vm,sandbox}=loadSpecialistGame();vm.runInContext(`
 const navigation=[];const heading={setAttribute:(n,v)=>navigation.push(['attribute',n,v]),focus:o=>navigation.push(['focus',o.preventScroll])};
 document.querySelector=s=>s==='#decision h2'?heading:null;$('decision').scrollIntoView=o=>navigation.push(['scroll',o.block,o.behavior]);
 function checkNavigation(){if(JSON.stringify(navigation)!==JSON.stringify([['attribute','tabindex','-1'],['focus',true],['scroll','start','instant']]))throw Error('New content not focused and revealed');navigation.length=0}
 round=0;history=[];feedback=false;choose(0,7,0);const first=simulation.meeting;deliverReport(first);first.reviewExchange={};$('next').onclick();if(round!==0||navigation.length)throw Error('Question gate bypassed');delete first.reviewExchange;$('next').onclick();if(round!==1||!history[0].approved)throw Error('Approval did not advance');checkNavigation();
 choose(0,1,0);deliverReport(simulation.meeting);$('revisionworkflow').value='Pilot one function with a measured baseline';$('revisionsources').value='Approved repository conventions and fixtures';$('revisionsuccess').value='Peer review passes; stop if quality drops';$('revisionfocus').value='risk';$('revisionnote').value='Keep the pilot bounded';if(!requestRevision())throw Error('Revision failed');navigation.length=0;deliverReport(simulation.meeting);$('next').onclick();if(round!==2)throw Error('Revised approval failed');checkNavigation();
 returnHome();round=5;feedback=false;history=Array.from({length:5},(_,round)=>({round,choice:0,owner:7,mandate:0}));choose(0,7,0);deliverReport(simulation.meeting);$('next').onclick();if(round!==6||!$('decision').innerHTML.includes('CEO PROGRAMME REVIEW'))throw Error('Final review missing');checkNavigation();
 `,sandbox);
});
