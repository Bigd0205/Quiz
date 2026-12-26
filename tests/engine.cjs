const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const storage=()=>{let m=new Map;return{getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
const cls={add(){},remove(){},toggle(){},contains(){return false}};
function elem(){return{dataset:{},style:{},classList:cls,innerHTML:'',textContent:'',addEventListener(){},setAttribute(){},remove(){},append(){},insertAdjacentHTML(){},querySelector(){return null},querySelectorAll(){return[]},scrollTo(){}}}
const app=elem(),bar=elem(),ctl=elem(),live=elem(),body=elem(),doc={body,documentElement:elem(),querySelector:s=>({'#app':app,'#bar':bar,'#ctl':ctl,'#live':live}[s]||null),querySelectorAll:()=>[],addEventListener(){},createElement:()=>elem()};
class AudioMock {constructor(){this.dataset={}}addEventListener(){}setAttribute(){}pause(){}play(){return Promise.resolve()}}
const env={queueMicrotask,console,Math,Date,JSON,Map,Set,Uint8Array,TextEncoder,TextDecoder,URL,URLSearchParams,AbortController,crypto:require('node:crypto').webcrypto,localStorage:storage(),sessionStorage:storage(),location:{href:'http://localhost/Quiz/',hash:'',protocol:'http:'},document:doc,navigator:{},performance:{now:()=>Date.now()},Audio:AudioMock,HTMLImageElement:class{},Image:class{},fetch:async()=>{throw Error('Offline test')},setInterval:()=>0,clearInterval(){},setTimeout:(f,n)=>n<500?queueMicrotask(f):0,clearTimeout(){},addEventListener(){},scrollTo(){},matchMedia:()=>({matches:false}),assert};
env.window=env;env.globalThis=env;
const path=require('node:path'),root=path.join(__dirname,'..');
const code=['core.js','question-bank.js','engine-v2.js','ui-v2.js','bootstrap.js'].map(n=>fs.readFileSync(path.join(root,'assets',n),'utf8')).join('\n');
const boot=code.lastIndexOf("(()=>{let j=null;try{j=JSON.parse(sessionStorage.getItem('fullmarks-join')");
assert.ok(boot>0);
const test=`
(async()=>{
 const A=assert,log=(s)=>console.log('PASS',s),prepHost=(settings={})=>{
  H=new Host({...DEFAULTS,mode:'solo',auto:false,speed:false,...settings});
  H.push=function(){this.vs=(this.vs||0)+1;this.last=this.view(this.me())};H.save=()=>{};H.all=()=>{};H.send=()=>{};
  H.join('host',{name:'Host'});return H;
 };
 const ctx={family:false,offlineBank:true,used:[],difficulty:'mixed',categories:[],players:['host','p2'],custom:[]};
 A.equal(new Set(BANK2.map(x=>plain(x[2]))).size,BANK2.length);
 A.ok(BANK2.length>=80);A.ok(BANK2.map(b=>bankQ2(b)).length===BANK2.length);
 log('curated bank unique questions: '+BANK2.length);
 const d1=daily2(10,'2026-12-26'),d2=daily2(10,'2026-12-26'),d3=daily2(10,'2026-12-27');
 A.deepEqual(d1,d2);A.notDeepEqual(d1,d3);A.equal(d1.length,10);A.ok(d1.every(questionValid2));log('daily challenge deterministic across devices and dates');
 for(const k of ['curated','connection','top10','memory','higher','survey','eliminator','scotland','british','daily','closest','map','order','world','emoji','bluff','draw','music','picture','news','topic']){
  const r=await makeRound(k,k==='daily'?10:3,ctx);
  A.ok(r.qs.length>0,k);A.ok(r.qs.every(questionValid2),k);console.log('PASS round',k,r.qs.length,r.qs.map(q=>q.type).join(','));
 }
 let h=prepHost({tactics:true,gameMode:'classic'}),g=h.G;
 h.join('p2',{name:'Player 2'});g.gameId='testgame';g.plan=['curated','finale'];g.ri=0;g.qi=0;g.sessionUsed=[];g.history=[];g.effects={};g.data={0:{title:'Test',type:'curated',qs:[bankQ2(BANK2[0])]},1:{title:'Finale',type:'finale',qs:[bankQ2(BANK2[1])]}};
 h.enter('ask',30);let q=h.q();
 h.msg('host',{t:'card',k:g.k,card:'fifty'});A.equal(g.effects.host.hide.length,2);A.ok(!g.effects.host.hide.includes(q.c));
 h.msg('host',{t:'ans',k:g.k,v:g.effects.host.hide[0]});A.equal(g.ans.host,undefined);
 h.msg('host',{t:'ans',k:g.k,v:q.c});A.ok(g.ans.host);
 h.msg('p2',{t:'card',k:g.k,card:'double'});h.msg('p2',{t:'ans',k:g.k,v:q.c});h.reveal();
 A.equal(g.players.host.score,1000);A.equal(g.players.p2.score,2000);log('50/50, double down, authoritative answer checking and scoring');
 g.ans={};g.effects={};h.enter('ask',30);h.msg('host',{t:'card',k:g.k,card:'second'});h.msg('host',{t:'ans',k:g.k,v:(q.c+1)%4});A.equal(g.ans.host,undefined);A.ok(g.effects.host.retry!==undefined);h.msg('host',{t:'ans',k:g.k,v:q.c});A.equal(g.ans.host.v,q.c);log('second chance permits exactly one retry');
 g.ri=1;g.qi=0;g.effects={};g.ans={};h.enter('intro',0);h.msg('host',{t:'wager',v:25});h.enter('ask',30);q=h.q();h.msg('host',{t:'card',k:g.k,card:'bank'});h.msg('host',{t:'ans',k:g.k,v:(q.c+1)%4});h.reveal();A.equal(g.players.host.score,1000);log('bank card protects final wager');
 h=prepHost({gameMode:'survival'});g=h.G;h.join('p2',{name:'P2'});g.gameId='survive';g.plan=['curated'];g.ri=0;g.qi=0;g.history=[];g.effects={};g.data={0:{title:'Test',type:'curated',qs:[bankQ2(BANK2[0])]}};h.enter('ask',30);q=h.q();h.msg('host',{t:'ans',k:g.k,v:(q.c+1)%4});h.msg('p2',{t:'ans',k:g.k,v:q.c});h.reveal();A.equal(g.players.host.lives,2);A.equal(g.players.p2.lives,3);log('survival wrong answers cost a life');
 h=prepHost();g=h.G;h.join('p2',{name:'P2'});g.gameId='group';g.plan=['survey'];g.ri=0;g.qi=0;g.effects={};g.history=[];g.data={0:{title:'Test',type:'survey',qs:[{type:'survey',text:'Pick',opts:['A','B','C']}]}};h.enter('ask',30);h.msg('host',{t:'ans',k:g.k,v:1});h.msg('p2',{t:'ans',k:g.k,v:1});h.reveal();A.equal(g.players.host.score,1000);A.equal(h.q().winners[0],1);log('survey scores real room majority');
 h=prepHost();g=h.G;g.gameId='memory';g.plan=['memory'];g.ri=0;g.qi=-1;g.history=[];g.effects={};const mq=(await memoryRound2(1))[0];g.data={0:{title:'Memory',type:'memory',qs:[mq]}};h.nextQ();A.equal(g.phase,'memory');A.equal(h.view('host').q.text,undefined);A.equal(h.view('host').q.memory.length,9);h.advance();A.equal(g.phase,'ask');A.equal(h.view('host').q.memory,undefined);A.equal(h.view('host').q.c,undefined);log('memory phase hides question until preview expires, answer withheld');
 h=prepHost();g=h.G;g.gameId='lock';const c={send:m=>{c.last=m},close(){},open:true};
 g.locked=true;h.recv(c,{t:'hello',pid:'player123',token:'a'.repeat(48),name:'Guest'});A.equal(c.last.t,'denied');g.locked=false;h.recv(c,{t:'hello',pid:'player123',token:'a'.repeat(48),name:'Guest'});A.equal(g.players.player123.token,'a'.repeat(48));const d={send:m=>{d.last=m},close(){},open:true};h.recv(d,{t:'hello',pid:'player123',token:'b'.repeat(48),name:'Guest'});A.equal(d.last.t,'denied');log('locked room and reconnect-token enforcement');
 A.ok(code2().length===6&&/^[A-Z]+$/.test(code2()));log('six-character random room code');
 h=prepHost({gameMode:'classic',rounds:['curated'],per:3,offlineBank:true});h.start();await new Promise(r=>queueMicrotask(r));await new Promise(r=>queueMicrotask(r));await new Promise(r=>queueMicrotask(r));await new Promise(r=>queueMicrotask(r));
 // prep has asynchronous microtasks, explicitly wait for same round promise.
 await h.prep(0);await new Promise(r=>queueMicrotask(r));A.ok(h.G.data[0]?.qs.length===3);A.ok(h.G.sessionUsed.length>=6);log('full round preparation and uniqueness tracking');
 console.log('ALL ENGINE TESTS PASSED');
})().catch(e=>{console.error(e);throw e})
`;
vm.runInNewContext(code.slice(0,boot)+'\n'+test,env,{filename:'fullmarks-engine.js'}).catch(()=>process.exitCode=1);
