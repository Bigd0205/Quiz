const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=()=>{let m=new Map;return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
const cls={add(){},remove(){},toggle(){},contains(){return false}};
function elem(){return{dataset:{},style:{},classList:cls,innerHTML:'',textContent:'',addEventListener(){},setAttribute(){},remove(){},append(){},insertAdjacentHTML(){},querySelector(){return null},querySelectorAll(){return[]},scrollTo(){}}}
const app=elem(),bar=elem(),ctl=elem(),live=elem(),body=elem(),doc={body,documentElement:elem(),querySelector:s=>({'#app':app,'#bar':bar,'#ctl':ctl,'#live':live}[s]||null),querySelectorAll:()=>[],addEventListener(){},createElement:()=>elem()};
class AudioMock {constructor(){this.dataset={}}addEventListener(){}setAttribute(){}pause(){}play(){return Promise.resolve()}}
const env={queueMicrotask,console,Math,Date,JSON,Map,Set,Uint8Array,TextEncoder,TextDecoder,URL,URLSearchParams,AbortController,crypto:require('node:crypto').webcrypto,localStorage:storage(),sessionStorage:storage(),location:{href:'http://localhost/Quiz/',hash:'',protocol:'http:'},document:doc,navigator:{},performance:{now:()=>Date.now()},Audio:AudioMock,HTMLImageElement:class{},Image:class{},fetch:async()=>{throw Error('Offline test')},setInterval:()=>0,clearInterval(){},setTimeout:(f,n)=>n<500?queueMicrotask(f):0,clearTimeout(){},addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),assert};
env.window=env;env.globalThis=env;
const path=require('node:path'),root=path.join(__dirname,'..');
const code=['core.js','live-sources.js','show-sources.js','countries.js','known.js','engine-v2.js','ui-v2.js','game-show.js','extras.js','family.js','setup.js','bootstrap.js'].map(n=>fs.readFileSync(path.join(root,'assets',n),'utf8')).join('\n');
const boot=code.lastIndexOf("(()=>{let j=null;try{j=JSON.parse(sessionStorage.getItem('fullmarks-join')");
assert.ok(boot>0);
const test=`
(async()=>{
 const A=assert,log=s=>console.log('PASS',s);
 const host=(settings={})=>{
  H=new Host({...DEFAULTS,mode:'solo',auto:false,speed:false,...settings});
  H.push=function(){this.vs=(this.vs||0)+1;this.last=this.view(this.me())};H.save=()=>{};H.all=()=>{};H.send=()=>{};
  H.join('host',{name:'Host'});return H;
 };
 const c={family:false,difficulty:'mixed',used:[],categories:[],players:['host','p2']};
 const source={name:'Test fixture (not included in game)',url:'https://example.com/'};
 const fixture=(t,i)=>mc('Fixture '+t+' '+i,'Right '+i,['Wrong A','Wrong B','Wrong C'],{key:t+':'+i,src:source,category:'Fixture',...(t==='sound3'?{media:{sound3:{kind:i%12,seed:i}}}:t==='music'?{media:{audio:'https://example.com/audio-'+i+'.mp3'}}:['picture','reveal','zoom'].includes(t)?{media:{img:'https://example.com/'+t+i+'.png'}}:{})});
 let calls=0;
 fetch=async url=>{calls++;const u=new URL(url);if(u.hostname==='the-trivia-api.com')return{ok:true,json:async()=>Array.from({length:10},(_,i)=>({id:'api-'+calls+'-'+i,type:'text_choice',question:{text:'Fresh source question '+calls+' '+i},correctAnswer:'Answer '+i,incorrectAnswers:['No A','No B','No C'],category:'general_knowledge'}))};throw Error('unavailable fixture source')};
 const a=await makeRound('trivia',5,c),b=await makeRound('trivia',5,{...c,used:a.qs.flatMap(questionKeys2)});
 A.equal(a.qs.length,5);A.equal(b.qs.length,5);A.ok(calls>=2);A.ok(b.qs.every(q=>!a.qs.some(x=>x.key===q.key)));log('live requests produce different new questions on successive rounds');
 // Hollywood source filtering: test a studio list containing foreign distribution entries.
 const hollywoodNames=['Studio Feature A','Studio Feature B','Studio Feature C','Studio Feature D','Studio Feature E','Studio Feature F','Studio Co-production'];
 const nonHollywood=['International Release','Foreign Film','Unverified Feature','Television Production','Local Language Release'];
 const filmRows=[...hollywoodNames,...nonHollywood].map((title,i)=>{
   const description=title==='International Release'?'2002 British film':title==='Foreign Film'?'2003 French film':title==='Unverified Feature'?'2004 drama film':title==='Television Production'?'2005 American television film':title==='Local Language Release'?'2006 American Hindi-language film':title==='Studio Co-production'?'2007 British-American drama film':(2000+i)+' American drama film';
   return {title,description,extract:title+' is a '+description+'. It stars Performer Alpha and Performer Beta in the leading roles and follows a fictional story about a family meeting in a small town.',categories:hollywoodNames.includes(title)?[{title:'Category:2000s American films'}]:[],pageviews:{today:1000+i}};
 });
 let studioRequests=0,foreignTriviaRequests=0;
 fetch=async url=>{const u=new URL(url),p=u.searchParams;
   if(u.hostname==='en.wikipedia.org'&&p.get('list')==='categorymembers'){
     A.ok(HOLLYWOOD_STUDIOS2.includes(p.get('cmtitle').replace('Category:','')));studioRequests++;
     return {ok:true,json:async()=>({query:{categorymembers:filmRows.map(r=>({title:r.title}))}})};
   }
   if(u.hostname==='en.wikipedia.org'&&p.get('titles'))return {ok:true,json:async()=>({query:{pages:filmRows.filter(r=>p.get('titles').split('|').includes(r.title))}})};
   if(u.hostname==='the-trivia-api.com'||u.hostname==='opentdb.com')foreignTriviaRequests++;
   throw Error('Fixture: unrelated source unavailable');
 };
 const filmOnly={...c,categories:['Film & TV'],filmMedia:false};let movies=await liveFilms2(6,filmOnly);
 A.ok(studioRequests>=5);A.equal(movies.length,hollywoodNames.length);
 A.ok(movies.every(q=>q.category==='Hollywood films'&&hollywoodNames.includes(q.src.name.replace('Wikipedia: ',''))&&nonHollywood.every(t=>!q.opts.includes(t))));
 A.ok(filmRows.filter(r=>nonHollywood.includes(r.title)).every(r=>!hollywoodEvidence2(r)));
 log('Hollywood discovery rejects foreign, local-language, unverified and television titles, including studio-distributed foreign films');
 movies=await liveTrivia2(3,filmOnly);A.ok(movies.length>=3&&movies.every(q=>q.category==='Hollywood films'));A.equal(foreignTriviaRequests,0);
 log('Film category requests Hollywood sources only');
 fetch=async()=>{throw Error('Fixture: studio unavailable')};A.equal((await liveFilms2(4,filmOnly)).length,0);
 log('No international or offline film fallback when Hollywood sources fail');
 fetch=async()=>{throw Error('every outside service is down')};
 for(const type of ['top10','higher','world','map','impostor3','real3','tourist3','auction3','emoji','connection']){const r=await makeRound(type,3,c);A.equal(r.qs.length,3,type);A.ok(r.qs.every(questionValid2));log(type+' still works with every outside service down')}
 {const r=await makeRound('top10',5,c);A.ok(r.qs.every(q=>q.answers.length===10&&new Set(q.answers).size===10));
  A.ok(listMatch3('United States|United States of America|USA|US','usa'));A.ok(listMatch3('Kazakhstan|Republic of Kazakhstan','kazakstan'));A.ok(!listMatch3('Niger|Republic of Niger','nigeria'));log('typed country answers accept short names and small slips, never the wrong country')}
 {const keep=seen;let short=0;for(let i=0;i<60;i++)for(const t of ['emoji','connection']){const r=await makeRound(t,5,{...c,used:[]});if(r.qs.length<5)short++;A.equal(new Set(r.qs.map(q=>q.key)).size,r.qs.length)}A.equal(short,0);log('emoji and connection rounds never run dry over 60 quiz nights');
  seen=[];const first=await makeRound('emoji',5,c),ids=new Set(first.qs.map(q=>q.key));let gap=0;for(;gap<40;gap++){const r=await makeRound('emoji',5,c);if(r.qs.some(q=>ids.has(q.key)))break}A.ok(gap>=11,'gap '+gap);log('an old question waits for the rest of the pool before it returns');seen=keep}
 const origPics=ROUNDS.picture.g,origMusic=ROUNDS.music.g;
 ROUNDS.picture.g=async()=>[fixture('badpicture',1)];ROUNDS.music.g=async()=>[fixture('badmusic',1)];
 A.equal((await makeRound('picture',3,c)).qs.length,0);A.equal((await makeRound('music',3,c)).qs.length,0);log('no text substitutes for picture or music rounds');
 ROUNDS.picture.g=async()=>[fixture('picture',101)];ROUNDS.music.g=async()=>[fixture('music',101)];
 A.equal((await makeRound('picture',1,c)).qs[0].media.img,'https://example.com/picture101.png');
 A.equal((await makeRound('music',1,c)).qs[0].media.audio,'https://example.com/audio-101.mp3');
 ROUNDS.picture.g=origPics;ROUNDS.music.g=origMusic;log('media URLs retained without downloading music');
 fetch=async()=>{throw Error('fixture outage')};A.equal((await makeRound('trivia',3,c)).qs.length,0);log('failed live source gives no offline questions');
 // Test the actual game state machine across every selectable round, with deterministic source fixtures.
 let serial=0;for(const type of PUBLIC_ROUNDS2){ROUNDS[type].g=async(n)=>Array.from({length:n},()=>fixture(type,++serial))}
 saveSet=()=>{};seen=[];
 let h=host({gameMode:'survival',per:2});ACT.preset({dataset:{p:'all'}});
 A.equal(h.G.settings.gameMode,'classic');const expected=[...h.G.settings.rounds];A.ok(expected.length>=23);A.ok(!expected.some(k=>ROUNDS[k].min));
 await h.start();const visited=[];let guard=0;
 while(h.G.phase!=='final'&&guard++<1500){
   if(h.G.phase==='intro')visited.push(h.G.plan[h.G.ri]);
   if(h.G.phase==='loading'){await h.roundTransition;continue}
   A.notEqual(h.G.phase,'sourceerror');
   await h.advance();await Promise.resolve();
 }
 A.deepEqual(visited,expected);A.equal(h.G.phase,'final');A.equal(h.G.playedRounds.length,expected.length);A.equal(h.G.skippedRounds.length,0);
 log('Everything after Survival completes all '+expected.length+' solo rounds');
 seen=[];h=host({rounds:['trivia','music','picture'],per:1});ROUNDS.music.g=async()=>[];await h.start();
 await h.advance();await h.advance();await h.advance();A.equal(h.G.phase,'board');await h.advance();A.equal(h.G.phase,'sourceerror');A.equal(h.G.ri,1);A.equal(h.last.title,ROUNDS.music.t);
 ROUNDS.music.g=async()=>[fixture('music',++serial)];ACT.retryRound2();await h.roundTransition;await Promise.resolve();A.equal(h.G.phase,'intro');A.equal(h.G.ri,1);A.ok(h.last.round);log('source failure stops at selected round and Retry loads that same round');
 h=host({rounds:['trivia','music','picture'],per:1});ROUNDS.music.g=async()=>[];await h.start();await h.advance();await h.advance();await h.advance();await h.advance();A.equal(h.G.phase,'sourceerror');ACT.skipRound2();await h.roundTransition;await Promise.resolve();A.equal(h.G.phase,'intro');A.equal(h.G.plan[h.G.ri],'picture');A.equal(h.G.skippedRounds.length,1);log('explicit Skip moves to the next selected round');
 ROUNDS.music.g=async()=>[fixture('music',++serial)];h=host({gameMode:'specialist',per:1});h.join('p2',{name:'P2'});h.G.settings.mode='shared';ACT.preset({dataset:{p:'all'}});const multi=[...h.G.settings.rounds];A.equal(h.G.settings.gameMode,'classic');A.ok(multi.includes('draw')&&multi.includes('bluff'));
 await h.start();const vmulti=[];guard=0;while(h.G.phase!=='final'&&guard++<2000){if(h.G.phase==='intro')vmulti.push(h.G.plan[h.G.ri]);if(h.G.phase==='loading'){await h.roundTransition;continue}A.notEqual(h.G.phase,'sourceerror');await h.advance();await Promise.resolve()}
 A.deepEqual(vmulti,multi);log('Everything after Specialist completes all '+multi.length+' multiplayer rounds');
 // Check actual memory, list, survey, scoring and the next-round controls.
 h=host();let g=h.G;g.gameId='memory';g.plan=['memory'];g.ri=0;g.qi=-1;g.history=[];g.effects={};const mq=(await memoryRound2(1))[0];g.data={0:{title:'Memory',type:'memory',qs:[mq]}};h.nextQ();A.equal(g.phase,'memory');A.equal(h.view('host').q.text,undefined);h.advance();A.equal(g.phase,'ask');log('memory preview and answer privacy');
 h=host({tactics:true});g=h.G;h.join('p2',{name:'P2'});g.gameId='scoring';g.plan=['trivia'];g.ri=0;g.qi=0;g.history=[];g.effects={};g.data={0:{title:'Fixture',type:'trivia',qs:[fixture('score',1)]}};h.enter('ask',30);const q=h.q();h.msg('host',{t:'card',k:g.k,card:'fifty'});A.equal(g.effects.host.hide.length,2);h.msg('host',{t:'ans',k:g.k,v:q.c});h.msg('p2',{t:'card',k:g.k,card:'double'});h.msg('p2',{t:'ans',k:g.k,v:q.c});h.reveal();A.equal(g.players.host.score,1000);A.equal(g.players.p2.score,2000);log('existing tactical card and score logic preserved');

 // New source-driven generator and state machine checks.
 fetch=async url=>{if(url.includes('restcountries.com'))return{ok:true,json:async()=>all};throw Error('fixture unavailable')};
 for(const typ of ['impostor','real','tourist']){const qq=await countryChallenge3(typ,5,c);A.ok(qq.length>=5);A.ok(qq.every(x=>questionValid2(x)&&x.src));if(typ==='tourist')A.ok(qq.every(x=>x.clues3.length===3));log('fresh country '+typ+' generator')}
 seen=[];ROUNDS.impostor3.g=(n,c)=>countryChallenge3('impostor',n,c);ROUNDS.tourist3.g=(n,c)=>countryChallenge3('tourist',n,c);const challenge=await makeRound('impostor3',5,c);A.equal(challenge.qs.length,5);const tourists=await makeRound('tourist3',5,c);A.equal(tourists.qs.length,5);log('new generic prompts deduplicate by option set or full clues, not repeated question wording');
 const ss=await soundRound3(12);A.equal(ss.length,12);A.ok(ss.every(q=>q.media.sound3&&questionValid2(q)));for(let i=0;i<12;i++){const arr=soundSamples3(i,123,1000);A.equal(arr.length,3500);A.ok(arr.some(v=>Math.abs(v)>.01));A.ok(arr.every(Number.isFinite))};log('twelve distinct procedural sound effect recipes yield valid samples');
 const setup3=(typ,q,opts={})=>{const h=host(opts),g=h.G;h.join('p2',{name:'P2'});h.join('p3',{name:'P3'});g.gameId='show-'+typ;g.plan=[typ];g.ri=0;g.qi=-1;g.history=[];g.data={0:{title:typ,type:typ,qs:[q]}};for(const p of Object.values(g.players))p.score=1000;h.nextQ();return h};
 const submit3=(h,id,v)=>h.msg(id,{t:'ans',k:h.G.k,v});
 h=setup3('duel3',fixture('duel',1));g=h.G;A.equal(g.phase,'event3');A.equal(h.view('host').q,undefined);h.advance();const [d1,d2]=g.show3.ids,observer=Object.keys(g.players).find(id=>!g.show3.ids.includes(id));submit3(h,observer,h.q().c);A.equal(g.ans[observer],undefined);submit3(h,d1,h.q().c);submit3(h,d2,h.q().c);g.ans[d1].at=.1;g.ans[d2].at=.7;h.reveal();A.equal(g.players[d1].score,2500);A.equal(g.players[d2].score,1000);log('duel hides question, restricts submissions, and scores only fastest correct player');
 h=setup3('heist3',fixture('heist',1));g=h.G;const thief=g.show3.actor,target=Object.keys(g.players).find(id=>id!==thief);h.msg(thief,{t:'choice3',k:g.k,v:target});h.advance();submit3(h,thief,h.q().c);h.reveal();A.equal(g.players[thief].score,1500);A.equal(g.players[target].score,500);A.equal(Object.values(g.players).reduce((sum,p)=>sum+p.score,0),3000);log('heist transfers points without creating additional points');
 h=setup3('auction3',{type:'list',text:'Name ten fixture answers',answers:Array.from({length:10},(_,i)=>'answer '+i),key:'auction:fixture',category:'Fixture',src:source});g=h.G;h.msg('host',{t:'choice3',k:g.k,v:3});h.msg('p2',{t:'choice3',k:g.k,v:2});h.advance();A.equal(g.show3.actor,'host');submit3(h,'host','answer 0, answer 1, answer 2');h.reveal();A.equal(g.players.host.score,1300);A.equal(g.res.host.ok,true);log('auction accepts highest bid, counts unique correct answers and pays stake');
 h=setup3('confidence3',fixture('confidence',1));g=h.G;h.msg('host',{t:'choice3',k:g.k,v:2});h.msg('p2',{t:'choice3',k:g.k,v:2});submit3(h,'host',h.q().c);submit3(h,'p2',(h.q().c+1)%4);h.reveal();A.equal(g.players.host.score,2500);A.equal(g.players.p2.score,700);log('certain confidence awards +500 or deducts 300');
 h=setup3('bomb3',fixture('bomb',1));g=h.G;h.advance();const holder=g.show3.ids[0];g.bomb3.remaining=2;g.startAt=Date.now()-100;h.tick();A.equal(g.phase,'reveal');A.equal(g.players[holder].score,500);A.ok(g.bomb3.holder!==holder);log('hidden bomb timer triggers and deducts points from holder');
 const progressive={...fixture('progressive',1),clues3:['First','Second secret','Third secret'],body:'First'};h=setup3('tourist3',progressive);g=h.G;A.equal(h.view('host').q.body,'First');A.equal(h.view('host').q.clues3,undefined);g.startAt=Date.now()-Math.round(g.dur*.5);h.tick();A.ok(h.view('host').q.body.includes('Second secret'));A.ok(!h.view('host').q.body.includes('Third secret'));submit3(h,'host',progressive.c);h.reveal();A.ok(h.view('host').q.body.includes('Third secret'));log('progressive clue privacy and scheduled disclosure');
 h=setup3('finale',fixture('finale',1));g=h.G;g.players.host.wager=100;g.players.p2.wager=100;submit3(h,'host',h.q().c);submit3(h,'p2',(h.q().c+1)%4);h.reveal();A.equal(g.players.host.score,2000);A.equal(g.players.p2.score,0);log('100% final wager doubles or loses only the selected stake');
 h=host({vote3:true});h.join('p2',{name:'P2'});g=h.G;g.gameId='vote';g.plan=['curated','year3','pitch3','sound3','finale'];g.ri=0;g.qi=1;g.roundStart={};g.data={0:{title:'Fixture',qs:[fixture('v',1)],type:'curated'}};g.phase='board';await h.advance();A.equal(g.phase,'roundvote3');A.equal(h.view('host').q,undefined);h.msg('host',{t:'roundvote3',k:g.k,v:3});h.msg('p2',{t:'roundvote3',k:g.k,v:3});await h.advance();A.equal(g.plan[1],'sound3');A.equal(g.plan.length,5);A.equal(g.plan.at(-1),'finale');A.equal(g.phase,'intro');log('round voting reorders the selected plan without dropping any rounds or moving the finale');

 { /* version 3.2 */ Host.prototype.openRoutes=function(){};
  seen=[];const d1=dailyQuestions3('2026-12-27'),x=Math.random();seen=['zz'];const d2=dailyQuestions3('2026-12-27');A.equal(JSON.stringify(d1),JSON.stringify(d2));A.notEqual(JSON.stringify(d1),JSON.stringify(dailyQuestions3('2026-12-28')));A.equal(d1.length,10);A.notEqual(x,Math.random());
  for(let i=0;i<400;i++){const day=new Date(Date.UTC(2026,11,27)+i*864e5).toISOString().slice(0,10),q=dailyQuestions3(day);A.ok(q.length===10&&q.every(questionValid2),day);A.ok(q.filter(z=>z.type==='mc').every(z=>z.opts.length===4),day)}
  seen=d1.map(q=>q.key);const r=await makeRound('daily',10,c);A.equal(r.qs.length,10);A.equal(JSON.stringify(r.qs.map(q=>q.text)),JSON.stringify(dailyQuestions3().map(q=>q.text)));log('the daily challenge is identical on every device and valid for the next 400 days');
  const st={audience:'pub'},short=reading3({type:'mc',text:'What is the capital of Peru?',opts:['Lima','Cusco','Quito','La Paz']},st),long=reading3({type:'mc',text:'Which is being described?',body:Array(70).fill('word').join(' '),opts:['a','b','c','d']},st);A.equal(short,0);A.ok(long>=20&&long<=30);A.ok(reading3({type:'mc',text:'',body:Array(70).fill('word').join(' '),opts:[]},{audience:'family'})>=25);log('long questions get reading time, short ones do not');
  for(const mins of [15,30,60])for(let i=0;i<40;i++){const pl=quickPlan3(mins,{...DEFAULTS,mode:'shared'},4),t=quizSecs3(pl,4)/60;A.ok(t>mins*.8&&t<=mins*1.05,mins+' gave '+t);A.equal(new Set(pl.rounds).size,pl.rounds.length)}log('quick start plans land near 15, 30 and 60 minutes');
  for(let n=2;n<=13;n++){const h=host({mode:'shared',gameMode:'tourney',rounds:['match3'],per:5,speed:true});for(let i=1;i<n;i++)h.join('q'+i,{name:'Q'+i});let made=0;ROUNDS.match3.g=async k=>Array.from({length:k},()=>fixture('match',++made+n*1000));
   await h.start();let g=h.G,guard=0,matches=0;while(g.phase!=='final'&&guard++<600){if(g.phase==='loading'){await h.roundTransition;continue}if(g.phase==='match3')matches++;if(g.phase==='ask'){const [a,b]=g.show3.ids;h.msg('q99',{t:'ans',k:g.k,v:0});const out=Object.keys(g.players).find(i=>i!==a&&i!==b);if(out){h.msg(out,{t:'ans',k:g.k,v:0});A.ok(!g.ans[out])}const q=h.q();h.msg(a,{t:'ans',k:g.k,v:q.c});h.msg(b,{t:'ans',k:g.k,v:(q.c+1)%4})}await h.advance();await Promise.resolve()}
   A.equal(g.phase,'final','n='+n);A.equal(matches,n-1);const top=Object.values(g.players).sort((a,b)=>b.score-a.score);A.equal(top[0].id,g.tour.champion);if(n>2)A.ok(top[0].score>top[1].score)}log('tournaments from 2 to 13 players always finish with one champion');
  A.ok(openQ3({text:'What is the capital of Peru?',opts:['Lima'],c:0}));A.ok(!openQ3({text:'Which of these is a fish?',opts:['Cod'],c:0}));{const a={...fixture('f',1),text:'Whose baby photo is this?',key:'fam:a'},b={...a,key:'fam:b'};A.notEqual(questionIdentity2(a),questionIdentity2(b))}log('buzzer question filter and family photo identity');
  {const h=host({mode:'shared'});h.join('b',{name:'B'});h.join('d',{name:'D'});const g=h.G;Object.assign(g,{gameId:'z',plan:['buzz3'],ri:0,qi:0,history:[],effects:{},show3:null,data:{0:{title:'B',type:'buzz3',qs:[{type:'buzz',text:'Q',a3:'A',key:'k',category:'x'}]}}});for(const p of Object.values(g.players))p.score=1000;g.settings.judge3='b';h.enter('ask',25);
   A.equal(h.view('d').buzz.answer,undefined);A.equal(h.view('b').buzz.answer,'A');h.msg('b',{t:'buzz',k:g.k});A.equal(g.buzz.by,null);h.msg('d',{t:'buzz',k:g.k});h.msg('host',{t:'buzz',k:g.k});A.equal(g.buzz.by,'d');h.msg('d',{t:'judge',k:g.k,ok:true});A.equal(g.phase,'ask');h.msg('b',{t:'judge',k:g.k,ok:false});A.equal(g.buzz.by,null);h.msg('d',{t:'buzz',k:g.k});A.equal(g.buzz.by,null);h.msg('host',{t:'buzz',k:g.k});h.msg('b',{t:'judge',k:g.k,ok:true});A.equal(g.phase,'reveal');A.equal(g.players.d.score,800);A.equal(g.players.host.score,2000);A.equal(g.players.b.score,1000);log('buzzer takes one player at a time, hides the answer, and lets others in after a miss')}
  {const h=host({mode:'shared',catchup3:true});h.join('b',{name:'B'});const g=h.G;Object.assign(g,{gameId:'z',plan:['trivia','trivia'],ri:1,qi:0,history:[],effects:{},show3:null,data:{1:{title:'B',type:'trivia',qs:[fixture('catch',1)]}}});g.players.host.score=5000;g.players.b.score=1000;h.enter('ask',25);const q=h.q();h.msg('host',{t:'ans',k:g.k,v:q.c});h.msg('b',{t:'ans',k:g.k,v:q.c});h.reveal();A.equal(g.players.host.score,7000);A.equal(g.players.b.score,3500);
   h.join('late',{name:'Late'});A.equal(g.players.late.score,5250);A.ok(canJoin3(g));g.settings.latejoin3=false;A.ok(!canJoin3(g));log('catch-up scoring and late joiners start on a fair footing')}
 }
 console.log('ALL ENGINE TESTS PASSED');
})().catch(e=>{console.error(e);throw e})
`;
vm.runInNewContext(code.slice(0,boot)+'\n'+test,env,{filename:'fullmarks-engine.js'}).catch(()=>process.exitCode=1);
