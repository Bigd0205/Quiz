/* Full Marks 3.2: shared daily challenge, quick start, buzzer, singing, tournaments, catch-up scoring and late joiners. */
Object.assign(DEFAULTS,{catchup3:false,latejoin3:true,judge3:'turns'});
const cleanBase3=cleanSettings2;cleanSettings2=function(s){const x=cleanBase3(s);x.catchup3=!!s?.catchup3;x.latejoin3=s?.latejoin3!==false;x.judge3='turns';return x};

/* ---------- same daily questions for everyone ---------- */
function seeded3(text,fn){ /* the same words always give the same shuffle, on every device */
 let h=2166136261;for(const c of text)h=Math.imul(h^c.charCodeAt(0),16777619)>>>0;const real=Math.random;
 Math.random=()=>{h=(h+0x6D2B79F5)>>>0;let t=Math.imul(h^h>>>15,1|h);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 try{return fn()}finally{Math.random=real}
}
const dayNumber3=d=>Math.floor(Date.UTC(...d.split('-').map((x,i)=>i===1?x-1:+x))/864e5);
function dailyQuestions3(day=day2()){
 const n=dayNumber3(day),turn=(name,list)=>seeded3('pool:'+name,()=>shuffle(list))[n%list.length],lands=COUNTRY_ROWS.filter(c=>c.p>4e6||FAMILY_LAND.has(c.id));
 const near=c=>[...shuffle(lands.filter(x=>x!==c&&x.s===c.s)),...shuffle(lands.filter(x=>x!==c&&x.r===c.r)),...shuffle(lands.filter(x=>x!==c))];
 return seeded3('day:'+day,()=>{
  const link=turn('link',LINKS3),emoji=turn('emoji',Object.entries(EMOJI).flatMap(([k,v])=>v.map(e=>[k,...e]))),flag=turn('flag',lands),capital=turn('capital',lands.filter(c=>c.cap)),shape=turn('shape',lands.filter(c=>!['RUS','USA','FJI'].includes(c.id)&&shapeOf(c.id))),star=turn('star',STAGE),actor=turn('actor',ACTORS3),word=turn('word',WORDS.filter(w=>!WORDS_ADULT.has(w[0]))),event=turn('event',EVENTS),fact=turn('fact',FACTS);
  const films=shuffle(actor[1]).slice(0,3),rivals=ACTORS3.filter(x=>x!==actor&&!films.every(f=>x[1].includes(f))).map(x=>x[0]),four=shuffle(link[1]).slice(0,4),src={name:'Full Marks daily'};
  const qs=[
   mc('What links these four?',link[0],shuffle(LINKS3.filter(l=>l!==link&&four.filter(x=>l[1].includes(x)).length<2)).map(l=>l[0]),{body:four.join(' • ')}),
   mc({film:'Which film is this?',saying:'Which saying is this?',book:'Which book is this?',place:'Which city is this?'}[emoji[0]],emoji[2],shuffle(EMOJI[emoji[0]]).map(e=>e[1]),{media:{emoji:emoji[1]}}),
   mc('Whose flag is this?',flag.n,near(flag).map(c=>c.n),{media:{img:'https://flagcdn.com/w640/'+flag.c2.toLowerCase()+'.png',flag:1}}),
   mc('What is the capital of '+capital.n+'?',capital.cap,near(capital).map(c=>c.cap).filter(Boolean)),
   mc('Which country is this shape?',shape.n,near(shape).map(c=>c.n),{media:{shape:shapeOf(shape.id)}}),
   mc('Which star was born '+star[1]+'?',star[0],shuffle(STAGE.filter(x=>x!==star&&x[2]===star[2])).map(x=>x[0])),
   mc('Which actor links these films?',actor[0],shuffle(rivals),{body:films.join(' • ')}),
   mc('What does “'+word[0]+'” mean?',cap(word[1]),shuffle(WORDS.filter(w=>w!==word)).map(w=>cap(w[1]))),
   evQ(event),
   {type:'num',text:fact[0],a:fact[1],min:fact[2],max:fact[3],step:fact[4],unit:fact[5],scale:(fact[3]-fact[2])/9}
  ];
  return shuffle(qs.map((q,i)=>({...q,src,category:'Daily challenge',key:'daily:'+day+':'+i})));
 });
}
const dailyLog3=()=>store.get('daily3',{});
const niceDay3=d=>{const [y,m,x]=d.split('-').map(Number);return x+' '+MONTHS[m-1]};
function streak3(log=dailyLog3()){let n=dayNumber3(day2()),c=0;const has=new Set(Object.keys(log).map(dayNumber3));if(!has.has(n))n--;while(has.has(n--))c++;return c}
const dailyText3=(day,r)=>'Full Marks daily, '+niceDay3(day)+'\n'+r.grid+'\n'+r.score.toLocaleString('en-GB')+' out of 10,000'+(streak3()>1?'\n'+streak3()+' days in a row':'')+'\n'+location.href.split('#')[0];
const share3=async text=>{if(navigator.share&&matchMedia('(pointer:coarse)').matches)try{return await navigator.share({text})}catch(e){if(e.name==='AbortError')return}try{await navigator.clipboard.writeText(text);toast('Copied. Paste it to your friends.')}catch(e){modal2('Your result','<textarea rows="5" readonly>'+esc(text)+'</textarea>')}};
const finalBase3=PAGES.final;
PAGES.final=function(){
 finalBase3();
 if(V.gameMode==='tourney'){const w=V.tour?.champion;$('h1',app).textContent=w?nm(w)+(w===V.me?' are the champion':' is the champion'):'Tournament over';$('.podium',app)?.insertAdjacentHTML('afterend',bracket3(V.tour));return}
 if(V.gameMode!=='daily'||!V.me)return;
 const log=dailyLog3(),again=!!log[V.day],score=byId(V.me).score,grid=(V.history||[]).map(h=>(h.result?.pts||0)>=900?'🟩':(h.result?.pts||0)>=250?'🟨':'⬛').join('');
 if(!again){log[V.day]={score,grid};store.set('daily3',log)}const mine=log[V.day],run=streak3(log);
 const breakdown=$('details',app)?.outerHTML||'';
 setPage('final daily3','<h1>'+mine.score.toLocaleString('en-GB')+'</h1><p class="blurb">out of 10,000 for '+esc(niceDay3(V.day))+'</p><p class="grid3" role="img" aria-label="Your ten results">'+mine.grid+'</p>'+(again&&mine.score!==score?'<p>You scored '+score.toLocaleString('en-GB')+' this time. Your first go is the one that counts.</p>':'')+'<p>'+(run>1?run+' days in a row.':'Come back tomorrow to start a streak.')+'</p><div class="go">'+btn2('dailyShare3','Share my score','big')+btn2('dailyDone3','Finish','ghost')+'</div>'+breakdown);
};
Object.assign(ACT,{dailyShare3(){const d=V?.day||day2(),r=dailyLog3()[d];if(r)share3(dailyText3(d,r))},dailyDone3(){if(H){H.end();H=null}home()}});
const homeBase3=home;
home=function(...a){homeBase3(...a);const t=$('.daily2',app),r=dailyLog3()[day2()];if(!t)return;
 $('span',t).textContent=r?'You scored '+r.score.toLocaleString('en-GB')+'. Tap to play again for fun.':'Ten questions, the same for everyone'+(streak3()>1?'. '+streak3()+' days in a row so far':'');
 if(r)$('.v2quick',app).insertAdjacentHTML('afterend','<div class="v2toolbar">'+btn2('dailyShare3','Share today’s score','slim')+'</div>')};

/* ---------- how long a quiz takes ---------- */
const PACE3={music:31,picture:23,reveal:29,zoom:29,closest:33,order:46,map:33,draw:72,bluff:96,top10:60,eliminator:43,memory:38,survey:24,emoji:22,world:22,duel3:38,heist3:40,bomb3:37,auction3:76,buzz3:32,buzztune3:30,sing3:46,cost3:33,match3:27,wiki:32,scotland:32,british:32,topic:32,season3:32,onlyscot3:32,person3:27,pitch3:34,news:31,celeb:30,higher:20,real3:19};
function quizSecs3(s,players=4){return s.rounds.filter(r=>ROUNDS[r]).reduce((t,r)=>{let n=s.counts?.[r]||s.per;if(r==='draw')n=players<=3?players*2:Math.min(8,players);return t+n*(PACE3[r]||26)*(1+(s.pace-1)*.6)+24},s.finale?50:0)}
const SLOTS3=[['curated','trivia'],['picture','reveal','zoom'],['closest','year3','order'],['music','buzztune3'],['bluff','survey','sing3','draw'],['connection','emoji','links3'],['movie','pitch3','celeb','news'],['world','map','tourist3'],['buzz3','duel3','bomb3','heist3'],['wiki','person3','scotland']];
function quickPlan3(mins,s,players){
 const last=new Set(store.get('lastplan3',[])),goal=mins*60,plan={...s,per:mins<=15?3:mins<=30?4:5,rounds:[],counts:{},finale:true,pace:1};
 const order=[SLOTS3[0],...shuffle(SLOTS3.slice(1))];
 for(let lap=0;lap<3;lap++)for(const slot of order){
  const open=slot.filter(r=>!plan.rounds.includes(r)&&ROUNDS[r]&&(s.mode!=='solo'||!ROUNDS[r].min));if(!open.length)continue;
  const r=pick(open.filter(x=>!last.has(x)).length?open.filter(x=>!last.has(x)):open),next={...plan,rounds:[...plan.rounds,r]};
  if(quizSecs3(next,players)<=goal*1.04)plan.rounds.push(r);
 }
 store.set('lastplan3',plan.rounds);return plan;
}
ACT.quick3=b=>{const g=H.G,s=g.settings,p=quickPlan3(+b.dataset.m,s,Math.max(3,Object.keys(g.players).length));Object.assign(s,{gameMode:'classic',rounds:p.rounds,per:p.per,counts:{},finale:true,pace:1,auto:s.mode!=='solo',speed:true,tactics:false,practice:false,catchup3:s.mode!=='solo',quick3:+b.dataset.m});for(const k of FLAGS3)s[k]=false;saveSet(true)};

/* ---------- late joiners ---------- */
function canJoin3(g){
 if(g.phase==='lobby')return !g.locked;const s=g.settings;
 return s.latejoin3!==false&&!s.locked&&!['final'].includes(g.phase)&&!['daily','survival','tourney'].includes(s.gameMode)&&s.mode!=='solo';
}
const joinBase3=Host.prototype.join;
Host.prototype.join=function(id,m){
 const g=this.G,late=!g.players[id]&&g.phase!=='lobby'&&id!=='host',others=this.active();joinBase3.call(this,id,m);const p=g.players[id];if(!late||!p)return;
 p.score=others.length?Math.round(others.reduce((t,x)=>t+x.score,0)/others.length/50)*50:0;(g.roundStart||(g.roundStart={}))[id]=p.score;if(g.lastScores)g.lastScores[id]=p.score;
 this.push();this.all({t:'toast',m:p.name+' joins with '+p.score.toLocaleString('en-GB')+' points.'});
};

/* ---------- buzzer and singing questions ---------- */
const openQ3=q=>!/\b(which of|of these|following|not |true or false|what type of|how many of)\b/i.test(q.text)&&q.opts[q.c].length<32&&words3(q.text)<26;
async function buzzRound3(n,c){return (await liveTrivia2(Math.max(8,n*2),c)).filter(openQ3).map(q=>({type:'buzz',text:q.text,a3:q.opts[q.c],category:q.category,key:q.key,src:q.src,note:q.note&&!/^Correct answer/.test(q.note)?q.note:''}))}
const songQ3=async(n,c,make)=>(await genMusic(n,c)).map(q=>({...make(q.note.split(' by '),q),media:q.media,key:q.key,src:q.src,category:'Music'}));
const buzzTune3=(n,c)=>songQ3(n,c,([song,...by])=>({type:'buzz',text:'Name the song and who sings it',a3:song+' by '+by.join(' by '),song3:1}));
const singRound3=(n,c)=>songQ3(n,c,([song,...by])=>({type:'sing',text:'Sing the next bit',song:song,by:by.join(' by ')}));
Object.assign(ROUNDS,{
 buzz3:round2('On the buzzer','🚨','First to buzz says the answer out loud. Right wins 1,000. Wrong costs 200 and the others can buzz.',buzzRound3,2),
 buzztune3:round2('Buzz that tune','🎙','Buzz when you know the song, then say it out loud.',buzzTune3,2),
 sing3:round2('Sing the next bit','🎤','The clip cuts out and one player carries on. Everyone else judges. You need to be able to hear each other.',singRound3,2),
 match3:round2('Knockout match','🏟','Two players, five questions. The winner goes through.',(n,c)=>liveTrivia2(n,c),2)
});
PUBLIC_ROUNDS2.push('buzz3','buzztune3','sing3');PRE.all.push('buzz3','buzztune3','sing3');
Object.assign(MODE2,{
 buzzer:{name:'Buzzer night',rounds:['buzz3','buzztune3'],per:8,auto:true,speed:true,tactics:false,finale:false},
 tourney:{name:'Tournament',rounds:['match3'],per:5,auto:true,speed:true,tactics:false,finale:false}
});
const modeBase3=chooseMode2;chooseMode2=function(k){modeBase3(k);H.G.settings.quick3=0;if(k==='tourney')H.G.settings.catchup3=false;drawSettings()};
const roundTap3=ACT.round;ACT.round=function(b){const s=H.G.settings;s.quick3=0;if(['tourney','quickfire'].includes(s.gameMode)){s.gameMode='classic';s.rounds=s.rounds.filter(r=>r!=='match3')}roundTap3(b)};
const CLIP3=12;
const holdMusic3=()=>!!(V?.buzz?.by||V?.q?.type==='sing');
player.addEventListener('timeupdate',()=>{if(V?.phase==='ask'&&V.q?.type==='sing'&&player.currentTime>=CLIP3&&!player.paused){player.pause();beep(988,.18,'square',.08)}});

const enterBase3=Host.prototype.enter;
Host.prototype.enter=function(phase,secs){
 const g=this.G,q=this.q(),ids=this.active().map(p=>p.id);
 if(phase==='intro'&&g.plan[g.ri]==='match3'){this.nextMatch3();return enterBase3.call(this,'match3',g.settings.auto?16:0)}
 if(phase==='ask'){
  g.buzz=null;g.singer=null;g.turn3=(g.turn3||0)+1;
  if(q.type==='buzz'){const fixed=g.settings.judge3,judge=g.players[fixed]?.on?fixed:ids.length>2?ids[g.turn3%ids.length]:null;g.buzz={by:null,out:[],judge,show:false,left:0}}
  if(q.type==='sing')g.singer=ids[g.turn3%ids.length];
 }
 return enterBase3.call(this,phase,secs);
};
Host.prototype.judge3=function(ok){
 const g=this.G,b=g.buzz;if(g.phase!=='ask'||!b?.by||g.paused)return;
 if(ok){b.won=b.by;return this.reveal()}
 b.out.push(b.by);b.by=null;const left=this.active().filter(p=>p.id!==b.judge&&!b.out.includes(p.id));
 if(b.show||!left.length)return this.reveal();
 g.deadline=Date.now()+Math.max(8000,b.left);this.push();
};
const advanceBase3=Host.prototype.advance;
Host.prototype.advance=function(){
 const g=this.G,b=g.buzz;
 if(g.phase==='match3'){g.qi=-1;return this.nextQ()}
 if(g.phase==='ask'&&b?.by){if(!b.judge&&!b.show){b.show=true;g.deadline=Date.now()+30000;return this.push()}return this.judge3(false)}
 return advanceBase3.call(this);
};
const doneBase3=Host.prototype.done;
Host.prototype.done=function(){
 const g=this.G,q=this.q();if(g.phase==='ask'&&q.type==='buzz')return;
 if(g.phase==='ask'&&q.type==='sing'){const need=this.active().filter(p=>p.id!==g.singer);if(need.length&&need.every(p=>g.ans[p.id])&&g.deadline-Date.now()>900)g.deadline=Date.now()+600;return}
 return doneBase3.call(this);
};
const msgBase3=Host.prototype.msg;
Host.prototype.msg=function(id,m){
 const g=this.G,b=g.buzz,q=this.q();if(!g.players[id]||!m)return;
 if(m.t==='needphoto'){const d=famPhoto3(m.id);if(d&&(q.media?.photo===m.id))this.send(id,{t:'photo',id:m.id,d});return}
 if(m.t==='tip3'){const n=g.tour?.now;if(g.phase==='match3'&&n&&id!==n.a&&id!==n.b&&[n.a,n.b].includes(m.v)){n.tips[id]=m.v;this.push()}return}
 if(['buzz','said','judge'].includes(m.t)){
  if(g.phase!=='ask'||!b||m.k!==g.k||g.paused)return;
  if(m.t==='buzz'&&!b.by&&!b.show&&id!==b.judge&&!b.out.includes(id)){b.by=id;b.left=g.deadline-Date.now();g.deadline=Date.now()+(b.judge?20000:12000);return this.push()}
  if(m.t==='said'&&id===b.by&&!b.judge&&!b.show){b.show=true;g.deadline=Date.now()+30000;return this.push()}
  if(m.t==='judge'&&b.by&&id!==b.by&&(id===b.judge||!b.judge&&b.show))return this.judge3(!!m.ok);
  return;
 }
 if(m.t==='ans'&&g.phase==='ask'&&q.type==='sing'){if(m.k!==g.k||g.paused||id===g.singer||g.ans[id]||![0,1,2].includes(+m.v))return;g.ans[id]={v:+m.v,at:0};this.push();return this.done()}
 return msgBase3.call(this,id,m);
};

/* ---------- scoring for the new rounds, and catch-up ---------- */
const lastRound3=g=>{for(let i=g.plan.length-1;i>=0;i--)if(!['finale','practice'].includes(g.plan[i]))return i;return -1};
const settleBase3=settle3;
settle3=function(h){
 const g=h.G,q=h.q(),R=g.res||{},old=g.lastScores||{};if(g.show3?.settled)return settleBase3(h);
 const give=(id,pts,ok)=>{const p=g.players[id];if(!p)return;if(p.joker===g.ri&&pts>0)pts*=2;pts=Math.max(-(old[id]||0),Math.round(pts));R[id]={...(R[id]||{}),pts,ok};p.score=(old[id]||0)+pts};
 if(q?.type==='buzz'&&g.buzz){for(const id of g.buzz.out)give(id,-200,false);if(g.buzz.won)give(g.buzz.won,1000,true)}
 if(q?.type==='sing'&&g.singer){const v=Object.values(g.ans).map(a=>a.v);for(const id in R){R[id].pts=0;R[id].ok=false}give(g.singer,v.length?1000*v.reduce((a,b)=>a+b,0)/v.length/2:0,v.length>0&&v.reduce((a,b)=>a+b,0)/v.length>=1)}
 settleBase3(h);
 const type=g.plan[g.ri];
 if(g.settings.catchup3&&!['finale','practice','match3','auction3','heist3'].includes(type)&&g.settings.gameMode!=='tourney'){
  const top=Math.max(...Object.values(old)),double=g.ri===lastRound3(g)&&g.plan.length>1;
  for(const id in R){const p=g.players[id],r=R[id];if(!p||r.pts<=0)continue;const f=(double?2:1)*(top-(old[id]||0)>=2000?1.25:1);if(f===1)continue;const add=Math.round(r.pts*(f-1));r.pts+=add;p.score+=add;r.boost=add}
  if(g.history?.length)g.history.at(-1).results=clone2(R);
 }
};

/* ---------- knockout tournament ---------- */
function drawBracket3(ids){
 const n=ids.length,size=2**Math.ceil(Math.log2(n)),half=size/2,rounds=[Array.from({length:half},(_,i)=>({a:ids[i],b:ids[half+i]||null,w:null,tips:{}}))];
 for(let k=half/2;k>=1;k/=2)rounds.push(Array.from({length:k},()=>({a:null,b:null,w:null,tips:{}})));
 const t={rounds,now:null,tips:{}};fillBracket3(t);return t;
}
function fillBracket3(t){t.rounds.forEach((r,i)=>r.forEach((m,j)=>{if(i){const x=t.rounds[i-1][j*2],y=t.rounds[i-1][j*2+1];m.a=x?.w||null;m.b=y?.w||null}if(!i&&!m.b&&m.a)m.w=m.a}))}
const openMatch3=t=>t.rounds.flat().find(m=>!m.w&&m.a&&m.b);
const startBase3=Host.prototype.start;
Host.prototype.start=function(){
 const g=this.G,s=g.settings;g.tour=null;g.turn3=rnd(9);
 if(g.phase!=='lobby')return;
 if(s.gameMode==='tourney'){
  const ids=shuffle(this.active().map(p=>p.id));if(ids.length<2)return toast('A tournament needs at least two players.');
  g.tour=drawBracket3(ids);const keep=s.rounds;s.rounds=Array(ids.length-1).fill('match3');s.counts={match3:9};const out=startBase3.call(this);s.rounds=['match3'];return out;
 }
 if(s.rounds.includes('match3'))s.rounds=s.rounds.filter(r=>r!=='match3');
 if(s.rounds.includes('family3')&&!famReady3()){s.rounds=s.rounds.filter(r=>r!=='family3');toast('The family pack needs at least two people and one photo or fact, so that round is left out.')}
 return startBase3.call(this);
};
Host.prototype.nextMatch3=function(){const g=this.G,t=g.tour;t.now=openMatch3(t);t.now.from={[t.now.a]:g.players[t.now.a]?.score||0,[t.now.b]:g.players[t.now.b]?.score||0}};
const matchScore3=(g,id)=>(g.players[id]?.score||0)-(g.tour.now.from?.[id]||0);
Host.prototype.winMatch3=function(w){const g=this.G,t=g.tour,m=t.now;m.w=w;m.s={[m.a]:matchScore3(g,m.a),[m.b]:matchScore3(g,m.b)};for(const id in m.tips)if(m.tips[id]===w)t.tips[id]=(t.tips[id]||0)+1;fillBracket3(t)};
const nextQBase3=Host.prototype.nextQ;
Host.prototype.nextQ=function(){
 const g=this.G,m=g.tour?.now;
 if(g.plan[g.ri]==='match3'&&m&&!m.w){
  const played=g.qi+1,total=this.round()?.qs.length||0,a=matchScore3(g,m.a),b=matchScore3(g,m.b),gone=[m.a,m.b].filter(id=>!g.players[id]?.on);
  if(gone.length===1&&played>0||played>=Math.min(5,total)&&(a!==b||played>=total)){
   this.winMatch3(gone.length===1?[m.a,m.b].find(x=>x!==gone[0]):a===b?pick([m.a,m.b]):a>b?m.a:m.b);
   return openMatch3(g.tour)?this.enter('board',g.settings.auto?14:0):this.finish();
  }
 }
 return nextQBase3.call(this);
};
const nextRoundBase3=Host.prototype.nextRound;
Host.prototype.nextRound=function(){
 const g=this.G,t=g.tour;
 if(t){let m;while((m=openMatch3(t))){const off=[m.a,m.b].filter(id=>!g.players[id]?.on);if(!off.length||off.length===2)break;m.w=[m.a,m.b].find(x=>x!==off[0]);m.walk=true;fillBracket3(t);const i=g.plan.lastIndexOf('match3');if(i>g.ri){g.plan.splice(i,1);delete g.data[i];delete this.pending[i]}}
  if(!openMatch3(t))return this.finish()}
 return nextRoundBase3.call(this);
};
const finishBase3=Host.prototype.finish;
Host.prototype.finish=function(){
 const g=this.G,t=g.tour;if(g.phase==='final')return;
 if(t){const last=t.rounds.at(-1)[0];for(const p of Object.values(g.players))p.score=1000*t.rounds.filter(r=>r.some(m=>m.w===p.id)).length;t.champion=last.w||null}
 finishBase3.call(this);
 if(t){const best=Object.entries(t.tips).sort((a,b)=>b[1]-a[1])[0];g.awards=(g.awards||[]).filter(a=>!['Comeback Kid','The Passenger'].includes(a[0]));if(best&&g.players[best[0]])g.awards.push(['Best tipster',g.players[best[0]].name,best[1]+(best[1]===1?' match called right':' matches called right')]);this.push()}
};
const roundName3=(i,n)=>['Final','Semi-finals','Quarter-finals'][n-1-i]||'Round '+(i+1);
function bracket3(t){if(!t)return'';return'<section class="bracket3">'+t.rounds.map((r,i)=>'<div><h3>'+roundName3(i,t.rounds.length)+'</h3>'+r.map(m=>'<div class="tie3'+(t.now===m||m.live?' live':'')+'">'+['a','b'].map(k=>{const id=m[k];return'<p class="'+(m.w&&m.w===id?'won':m.w?'lost':'')+'"><span>'+(id?esc(nm(id)):i===0?'Bye':'To be decided')+'</span>'+(m.s&&id?'<b>'+m.s[id].toLocaleString('en-GB')+'</b>':'')+'</p>'}).join('')+'</div>').join('')+'</div>').join('')+'</section>'}
const tipMarkup3=()=>{const n=V.tour.now,playing=[n.a,n.b].includes(V.me);return'<p class="showNames3">'+esc(nm(n.a))+' <small>vs</small> '+esc(nm(n.b))+'</p>'+(V.me?playing?'<p>You are up. Five questions, fastest right answers score most.</p>':'<p>Who goes through?</p><div class="showChoices3">'+[n.a,n.b].map(id=>btn2('tip3',nm(id),n.mine===id?'':'ghost','data-v="'+esc(id)+'"')).join('')+'</div>':'')};
PAGES.match3=function(){setPage('center showStage3',timeBar()+'<h1>'+esc(V.tour.stage)+'</h1><div id="tip3" class="showEvent3">'+tipMarkup3()+'</div>'+(V.tour.rounds.length>1?bracket3(V.tour):''))};
UPDATE.match3=()=>{const e=$('#tip3');if(e)e.innerHTML=tipMarkup3()};
const boardBase3=PAGES.board;
PAGES.board=function(){if(V.gameMode!=='tourney')return boardBase3();const w=V.tour.now?.w;setPage('board','<h1>'+esc(w?nm(w):'')+(w===V.me?' go through':' goes through')+'</h1>'+bracket3(V.tour)+timeBar())};

/* ---------- what each device sees ---------- */
const viewBase3=Host.prototype.view;
Host.prototype.view=function(id){
 const g=this.G,q=this.q(),v=viewBase3.call(this,id),b=g.buzz;
 if(g.phase==='ask'&&v.q)v.reading=g.readSecs||0;
 if(q?.type==='buzz'&&b&&['ask','reveal'].includes(g.phase)&&v.q){const see=g.phase==='reveal'||b.show||id===b.judge;v.buzz={by:b.by,out:b.out,judge:b.judge,show:b.show,won:b.won,answer:see?q.a3:undefined};if(see)v.q.a3=q.a3}
 if(q?.type==='sing'&&v.q&&['ask','reveal'].includes(g.phase))v.sing={who:g.singer,song:q.song,by:q.by,votes:g.phase==='reveal'?Object.values(g.ans).map(a=>a.v):undefined};
 if(g.tour&&['match3','ask','reveal','board','final'].includes(g.phase)){const t=g.tour,i=t.rounds.findIndex(r=>r.includes(t.now)),slim=m=>({a:m.a,b:m.b,w:m.w,s:m.s,live:m===t.now&&!m.w});
  v.tour={rounds:t.rounds.map(r=>r.map(slim)),stage:roundName3(i,t.rounds.length).replace(/s$/,''),champion:t.champion,now:t.now&&{a:t.now.a,b:t.now.b,w:t.now.w,mine:t.now.tips[id]}}}
 if(g.phase==='intro'&&g.settings.catchup3&&g.ri===lastRound3(g)&&g.plan.length>1&&g.plan[g.ri]!=='finale')v.double3=true;
 return v;
};
/* ---------- buzzer and singing screens ---------- */
function buzzBox3(){
 const b=V.buzz,me=V.me,ok=(t='judge')=>'<div class="judge3">'+btn2('judge3','Right','','data-ok="1"')+btn2('judge3','Wrong','ghost','data-ok=""')+'</div>',who=b.by&&nm(b.by);let h='';
 if(me&&me===b.judge){h='<div class="showBanner3"><b>You are the quizmaster</b><span>The answer is '+esc(b.answer)+'. Do not say it.</span></div>';h+=b.by?'<h2>'+esc(who)+' buzzed. Were they right?</h2>'+ok():'<p class="between">Waiting for a buzz.</p>';return h}
 if(b.by){
  h='<div class="buzzed3">'+mat(byId(b.by)||{name:'?',col:'#ccc'},'l')+'<h2>'+(b.by===me?'You buzzed. Say your answer out loud.':esc(who)+' buzzed')+'</h2></div>';
  if(b.show)h+='<p class="answer small3">'+esc(b.answer)+'</p>'+(me&&me!==b.by?'<p class="between">Did '+esc(who)+' get it?</p>'+ok():me?'<p class="between">The others decide.</p>':'');
  else if(!b.judge&&b.by===me)h+=btn2('said3','I have said it. Show the answer','');
  else if(b.judge)h+='<p class="between">'+esc(nm(b.judge))+(b.judge===me?' decide':' decides')+'.</p>';
  return h;
 }
 if(!me)return'<p class="between">Buzz on your phone.</p>'+(b.judge?'<p class="hint mid">Quizmaster: '+esc(nm(b.judge))+'</p>':'');
 return b.out.includes(me)?'<p class="between">You are out of this one.</p>':'<button class="buzzer3" data-a="buzz3" '+(V.paused?'disabled':'')+'>Buzz</button>'+(b.judge?'<p class="hint mid">Quizmaster: '+esc(nm(b.judge))+'</p>':'');
}
function singBox3(){
 const s=V.sing,me=V.me,mine=me===s.who,v=V.mine;
 let h='<div class="showBanner3"><b>'+(mine?'You are singing':esc(nm(s.who))+' is singing')+'</b><span>'+esc(s.song)+' by '+esc(s.by)+'</span></div>';
 if(mine)h+='<p class="between">Listen. When the clip cuts out, carry on.</p>';
 else if(me)h+=v===undefined?'<p class="between">When they have sung, give your verdict.</p><div class="judge3 three">'+[['2','Nailed it'],['1','Close enough'],['0','Not a clue']].map(([x,t])=>btn2('sing3',t,x==='2'?'':'ghost','data-v="'+x+'"')).join('')+'</div>':locked('Verdict in.');
 return h;
}
ASK.buzz=q=>head(q,media(q))+'<div id="buzz3">'+buzzBox3()+'</div>'+strip();
ASK.sing=q=>head(q,media(q))+'<div id="sing3">'+singBox3()+'</div>'+strip();
const updateBase3=UPDATE.ask;let buzzer3='';
UPDATE.ask=function(){
 updateBase3();const b=$('#buzz3'),s=$('#sing3');
 if(b&&V.buzz){const h=buzzBox3();if(b.dataset.h!==h){b.dataset.h=h;b.innerHTML=h}const now=V.k+':'+(V.buzz.by||'');if(now!==buzzer3){buzzer3=now;if(V.buzz.by){player.pause();beep(740,.1,'square',.12);beep(554,.28,'square',.12,.1);if(V.buzz.by===V.me)navigator.vibrate?.(120)}}}
 if(s&&V.sing){const h=singBox3();if(s.dataset.h!==h){s.dataset.h=h;s.innerHTML=h}}
};
UPDATE.vote=UPDATE.ask;
const revealBase3=PAGES.reveal;
PAGES.reveal=function(){
 const q=V.q,R=V.res||{};
 if(q.type==='buzz'||q.type==='sing'){
  const me=R[V.me],line=id=>'<li>'+mat(byId(id)||{name:'?',col:'#ccc'},'s')+'<span>'+esc(nm(id))+'</span><b>'+(R[id].pts>=0?'+':'')+R[id].pts.toLocaleString('en-GB')+'</b></li>';
  const top=q.type==='buzz'?(V.buzz.won?nm(V.buzz.won)+' got it':'Nobody got it'):(n=>{const a=n.length?n.reduce((x,y)=>x+y,0)/n.length:0;return !n.length?'No verdicts came in':a>=1.7?'What a voice':a>=1?'Close enough':'Better luck next time'})(V.sing.votes||[]);
  setPage('ask reveal','<p class="verdict">'+esc(top)+'</p><h1 class="q">'+esc(q.type==='buzz'?q.text:V.sing.song+' by '+V.sing.by)+'</h1>'+media(q,true)+(q.type==='buzz'?'<p class="answer small3">'+esc(q.a3)+'</p>':'')+'<ol class="res">'+Object.keys(R).filter(id=>R[id].pts).map(line).join('')+'</ol>'+(q.note?'<p class="note">'+esc(q.note)+'</p>':'')+src(q)+timeBar());
  if(V.me)app.insertAdjacentHTML('beforeend',btn2('report2','Flag this question','ghost slim'));
  if(q.media?.audio&&soundHere())player.play().catch(()=>{});
 }else revealBase3();
 const mine=R[V.me];if(mine?.boost)$('.verdict',app)?.insertAdjacentHTML('beforeend','<i>Includes '+mine.boost.toLocaleString('en-GB')+' catch-up points</i>');
};
const introBase3=PAGES.intro;PAGES.intro=function(){introBase3();if(V.double3)$('.blurb',app)?.insertAdjacentHTML('afterend','<div class="showBanner3"><b>Last round, double points</b><span>Everything is still to play for.</span></div>')};
const ctlBase3=drawCtl;
drawCtl=function(){ctlBase3();const old=$('#judgeCtl3',ctl);old?.remove();if(!H)return;
 if(V?.phase==='match3'){const c=$('.hostctl',ctl);if(c&&!$('[data-a=next]',c))c.insertAdjacentHTML('beforeend',btn2('next','Start match','slim'))}
 if(V?.phase==='ask'&&V.buzz?.by&&V.screen)ctl.insertAdjacentHTML('afterbegin','<div class="hostctl" id="judgeCtl3">'+btn2('judge3','Right','slim','data-ok="1"')+btn2('judge3','Wrong','ghost slim','data-ok=""')+'</div>')};
Object.assign(ACT,{
 buzz3(){tell({t:'buzz',k:V.k})},said3(){tell({t:'said',k:V.k})},
 judge3(b){const ok=!!b.dataset.ok;if(H&&V.screen)H.judge3(ok);else tell({t:'judge',k:V.k,ok})},
 sing3(b){answer(+b.dataset.v)},tip3(b){tell({t:'tip3',v:b.dataset.v})}
});
