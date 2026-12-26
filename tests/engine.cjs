const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=()=>{let m=new Map;return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
const cls={add(){},remove(){},toggle(){},contains(){return false}};
function elem(){return{dataset:{},style:{},classList:cls,innerHTML:'',textContent:'',addEventListener(){},setAttribute(){},remove(){},append(){},insertAdjacentHTML(){},querySelector(){return null},querySelectorAll(){return[]},scrollTo(){}}}
const app=elem(),bar=elem(),ctl=elem(),live=elem(),body=elem(),doc={body,documentElement:elem(),querySelector:s=>({'#app':app,'#bar':bar,'#ctl':ctl,'#live':live}[s]||null),querySelectorAll:()=>[],addEventListener(){},createElement:()=>elem()};
class AudioMock {constructor(){this.dataset={}}addEventListener(){}setAttribute(){}pause(){}play(){return Promise.resolve()}}
const env={queueMicrotask,console,Math,Date,JSON,Map,Set,Uint8Array,TextEncoder,TextDecoder,URL,URLSearchParams,AbortController,crypto:require('node:crypto').webcrypto,localStorage:storage(),sessionStorage:storage(),location:{href:'http://localhost/Quiz/',hash:'',protocol:'http:'},document:doc,navigator:{},performance:{now:()=>Date.now()},Audio:AudioMock,HTMLImageElement:class{},Image:class{},fetch:async()=>{throw Error('Offline test')},setInterval:()=>0,clearInterval(){},setTimeout:(f,n)=>n<500?queueMicrotask(f):0,clearTimeout(){},addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),assert};
env.window=env;env.globalThis=env;
const path=require('node:path'),root=path.join(__dirname,'..');
const code=['core.js','live-sources.js','engine-v2.js','ui-v2.js','bootstrap.js'].map(n=>fs.readFileSync(path.join(root,'assets',n),'utf8')).join('\n');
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
 const fixture=(t,i)=>mc('Fixture '+t+' '+i,'Right '+i,['Wrong A','Wrong B','Wrong C'],{key:t+':'+i,src:source,category:'Fixture',...(t==='music'?{media:{audio:'https://example.com/audio-'+i+'.mp3'}}:['picture','reveal','zoom'].includes(t)?{media:{img:'https://example.com/'+t+i+'.png'}}:{})});
 let calls=0;
 fetch=async url=>{calls++;const u=new URL(url);if(u.hostname==='the-trivia-api.com')return{ok:true,json:async()=>Array.from({length:10},(_,i)=>({id:'api-'+calls+'-'+i,type:'text_choice',question:{text:'Fresh source question '+calls+' '+i},correctAnswer:'Answer '+i,incorrectAnswers:['No A','No B','No C'],category:'general_knowledge'}))};throw Error('unavailable fixture source')};
 const a=await makeRound('trivia',5,c),b=await makeRound('trivia',5,{...c,used:a.qs.flatMap(questionKeys2)});
 A.equal(a.qs.length,5);A.equal(b.qs.length,5);A.ok(calls>=2);A.ok(b.qs.every(q=>!a.qs.some(x=>x.key===q.key)));log('live requests produce different new questions on successive rounds');
 const all=Array.from({length:60},(_,i)=>({name:{common:'Country '+i,official:'Official '+i},capital:['Capital '+i],region:['Europe','Africa','Americas','Asia','Oceania'][i%5],subregion:'Subregion '+i%5,area:100+i*100,population:1000+i*19,flags:{png:'https://example.com/flag'+i+'.png'},cca3:'T'+i,independent:true,capitalInfo:{latlng:[i%50,i%100]}}));
 fetch=async url=>{if(url.includes('restcountries.com'))return{ok:true,json:async()=>all};throw Error('unavailable fixture source')};
 for(const type of ['top10','higher','world','map']){const r=await makeRound(type,3,c);A.equal(r.qs.length,3,type);A.ok(r.qs.every(questionValid2));log('real '+type+' generator consumes live-data fixture')}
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
 console.log('ALL ENGINE TESTS PASSED');
})().catch(e=>{console.error(e);throw e})
`;
vm.runInNewContext(code.slice(0,boot)+'\n'+test,env,{filename:'fullmarks-engine.js'}).catch(()=>process.exitCode=1);
