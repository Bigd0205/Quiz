/* Full Marks 2: additional rounds and shared game rules. */
const VERSION2='3.2.0', clone2=v=>JSON.parse(JSON.stringify(v));
const token2=(n=24)=>{const a=new Uint8Array(n);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<n;i++)a[i]=rnd(256);return [...a].map(x=>x.toString(16).padStart(2,'0')).join('')};
const code2=()=>{const a=new Uint8Array(6);if(window.crypto&&crypto.getRandomValues)crypto.getRandomValues(a);else for(let i=0;i<6;i++)a[i]=rnd(256);return [...a].map(x=>LETTERS[x%LETTERS.length]).join('')};
const RECONNECT2=(()=>{let t=store.get('resume-token-v2','');if(!/^[a-f0-9]{48}$/.test(t)){t=token2();store.set('resume-token-v2',t)}return t})();
const day2=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const round2=(t,i,b,g,min)=>({t,i,b,g,min});
const memoryItems2=['🍎','🍐','🍌','🍇','🍓','🥝','🍋','🍊','☕','📕','🧸','⌚','🔑','🎩','🎈','🧩','🧦','🖍️','🏀','🎸','🧭','🕶️','🪁','🪴'];
const memoryNames2=['Apple','Pear','Banana','Grapes','Strawberry','Kiwi','Lemon','Orange','Cup','Book','Teddy bear','Watch','Key','Hat','Balloon','Jigsaw','Sock','Crayon','Basketball','Guitar','Compass','Sunglasses','Kite','Plant'];
const memoryRound2=async n=>Array.from({length:n},(_,i)=>{const ids=shuffle(memoryItems2.map((_,x)=>x)).slice(0,9),pos=rnd(9),correct=memoryNames2[ids[pos]],missing=memoryNames2.filter((_,x)=>!ids.includes(x));const opts=shuffle([correct,...shuffle(missing).slice(0,3)]);return{type:'mc',memory:ids.map(x=>memoryItems2[x]),text:'Which object appeared in '+(['the top left','the top middle','the top right','the middle left','the centre','the middle right','the bottom left','the bottom middle','the bottom right'][pos])+'?',opts,c:opts.indexOf(correct),note:'The correct object was '+correct+'.',key:'mem:'+ids.join('-')+':'+pos,category:'Memory'}});
const custom2=()=>store.get('custom-v2',[]);
const LIVE_ROUNDS2={
 connection:round2('The Connection','🔗','Find what links the four clues.',liveConnections2),
 top10:round2('Top Ten','🔟','Enter as many of the ten answers as you can. Earn a bonus for unique answers.',(n,c)=>liveCountryRound2('top10',n,c)),
 memory:round2('Memory Test','🧠','Study nine objects for 15 seconds, then answer without seeing them.',memoryRound2),
 zoom:round2('Extreme Close-Up','🔍','A picture gradually zooms out. Identify it.',(n,c)=>livePictures2(n,c,'zoom')),
 higher:round2('Higher or Lower','↕','Two countries. Which is bigger, or has more people?',(n,c)=>liveCountryRound2('higher',n,c)),
 survey:round2('The People’s Choice','🗳','Predict the most popular answer in this room.',surveyLive2,2),
 eliminator:round2('The Eliminator','⚡','Select every correct option. Any incorrect selection loses all points.',liveEliminator2),
 custom:round2('Your questions','✍','Questions written by the quizmaster.',async(n,c)=>shuffle(c.custom||[])),
 daily:round2('Daily challenge','📅','The same ten questions for everyone today.',async()=>dailyQuestions3()),
 finale:round2('The Final Wager','🏆','Wager 0%, 10% or 25% of your score before a single final question.',(n,c)=>liveTrivia2(n,{...c,difficulty:'hard'})),
 practice:round2('Practice question','🎯','Try the controls. No points count for this question.',async()=>{const a=2+rnd(15),b=2+rnd(15),c=a+b;return [mc('What is '+a+' + '+b+'?',String(c),[c-2,c+1,c+3].map(String),{key:'practice:'+a+'+'+b,category:'Practice'})]}),
 curated:round2('General Knowledge','📚','A fresh mix of questions from online trivia and Wikipedia.',liveTrivia2),
 scotland:round2('Scotland','🏴','Scottish places, people, food and traditions, with clues from Wikipedia.',(n,c)=>liveWiki2(n,c,['Scotland'])),
 british:round2('British & Irish','🇬🇧','Places, people and habits from across the UK and Ireland.',(n,c)=>liveWiki2(n,c,['UK & Ireland','Scotland']))
};
Object.assign(ROUNDS,LIVE_ROUNDS2);
ROUNDS.trivia.g=liveTrivia2;ROUNDS.wiki.g=genWiki;ROUNDS.picture.g=(n,c)=>livePictures2(n,c);ROUNDS.reveal.g=(n,c)=>livePictures2(n,c,'blur');
ROUNDS.movie.g=liveFilms2;ROUNDS.movie.t='Hollywood Movies';ROUNDS.movie.b='Hollywood directors, casts, release years and plots, with stills or artwork where available.';
ROUNDS.closest.g=closestRound3;ROUNDS.order.g=orderRound3;
ROUNDS.map.g=mapRound3;ROUNDS.world.g=worldRound3;ROUNDS.bluff.g=liveBluff2;
Object.assign(DEFAULTS,{gameMode:'classic',difficulty:'mixed',categories:[],counts:{},tactics:false,finale:false,practice:false,league:'',theme:'pub',vibration:false,locked:false});
const PUBLIC_ROUNDS2=Object.keys(ROUNDS).filter(r=>!['daily','practice','finale'].includes(r));
function questionValid2(q){
  if(!q||typeof q.text!=='string'||!q.type)return false;
  if(q.type==='mc')return Array.isArray(q.opts)&&q.opts.length>=2&&q.opts.length<=6&&q.opts.every(x=>typeof x==='string'&&x.trim())&&Number.isInteger(q.c)&&q.c>=0&&q.c<q.opts.length&&new Set(q.opts.map(plain)).size===q.opts.length;
  if(q.type==='num')return Number.isFinite(q.a)&&Number.isFinite(q.min)&&Number.isFinite(q.max)&&q.min<q.max;
  if(q.type==='order')return q.items?.length===4&&q.right?.length===4;
  if(q.type==='multi')return q.opts?.length>=3&&q.corrects?.length>0;
  if(q.type==='list')return q.answers?.length>0;
  if(q.type==='survey')return q.opts?.length>1;
  return ['pin','draw','bluff','buzz','sing'].includes(q.type);
}
const VISUAL_ROUNDS2=new Set(['picture','reveal','zoom']);
const questionIdentity2=q=>q.key?.startsWith('fam:')?q.key:q.type==='order'?'order:'+q.items.map(plain).sort().join('|'):q.type==='draw'?'draw:'+q.words?.map(plain).sort().join('|'):q.clues3?'clues:'+plain(q.clues3.join('|')):q.memory?'memory:'+q.memory.join('')+q.text:q.type==='survey'?'survey:'+plain(q.text)+':'+q.opts.map(plain).sort().join('|'):q.type==='multi'?'multi:'+plain(q.text+(q.body||''))+':'+q.opts.map(plain).sort().join('|'):q.type==='list'?'list:'+plain(q.text):q.media?.sound3?'sound3:'+q.media.sound3.kind+':'+q.media.sound3.seed:q.media?.emoji?'emoji:'+q.media.emoji:q.media?.shape?'shape:'+q.media.shape.d:q.media?.audio?'audio:'+q.media.audio.split('?')[0]:q.media?.img&&VISUAL_ROUNDS2.has(q.roundType)?'img:'+q.media.img.split('?')[0]:'txt:'+plain(q.text+(q.body||''))+(/^(Three of these are in the same part|Which country has the larger|Who is the oldest|Who has been looked up|Which of these did people look up)/.test(q.text)?'|'+(q.opts||[]).map(plain).sort().join('|'):/^(Who is this|Which country is this shape|Whose flag is this|What connects these clues)/.test(q.text)?'|'+plain(q.opts?.[q.c]||''):'');
const questionKeys2=q=>[q.key,q.artistKey,questionIdentity2(q),...(q.media?.img?['image:'+q.media.img.split('?')[0]]:[]),...(q.media?.audio?['audio:'+q.media.audio.split('?')[0]]:[]),...(q.type==='order'?q.items.map(x=>'event:'+plain(x)):q.key?.startsWith('liveevent:')?['event:'+q.key.slice(10)]:[])].filter(Boolean);
async function liveRound2(type,n,ctx){
 const R=ROUNDS[type],title=type==='topic'&&ctx.topic?cap(ctx.topic):R.t,qs=[];
const used=new Set(ctx.used||[]),local=new Set(),old=[],age=new Map(seen.map((k,i)=>[k,i]));
 const take=x=>{questionKeys2(x).forEach(k=>local.add(k));qs.push(x)};
 const accept=q=>{
   if(!questionValid2(q))return;
   if(type==='sound3'&&!q.media?.sound3)return;
   if(type==='music'&&!/^https:\/\//.test(q.media?.audio||'')||VISUAL_ROUNDS2.has(type)&&!/^https:\/\//.test(q.media?.img||''))return;
   if(ctx.family&&q.type==='mc'&&GRIM.test([q.text,q.body,...q.opts].join(' ')))return;
   const x={...q,roundType:type,category:String(q.category||R.t).slice(0,60)};
   if(['__proto__','constructor','prototype'].includes(x.category))x.category='General knowledge';
   if(['music','buzztune3','sing3'].includes(type)&&x.media?.audio){x.artistKey=q.key;x.key='clip:'+x.media.audio.split('?')[0]}
   x.key=x.key||questionIdentity2(x);const ids=questionKeys2(x);
   if(type==='daily')return take(x);
   if(ids.some(k=>local.has(k)||used.has(k)))return;
   if(x.type==='mc'&&!x.note)x.note='Correct answer: '+x.opts[x.c]+'.';
   /* asked on an earlier night: keep it back, and bring the oldest round again only if new ones run short */
   const last=type==='custom'?-1:Math.max(-1,...ids.map(k=>age.has(k)?age.get(k):-1));
   if(last>=0)old.push([last,x]);else if(qs.length<n)take(x);
 };
 let timeout,reached=false;
 try{
   const count=['music','buzztune3','sing3'].includes(type)?n:['news','celeb','draw','daily','finale','practice'].includes(type)?n:Math.min(30,Math.max(n*2,n+4));
   const raw=await Promise.race([Promise.resolve().then(()=>R.g(count,ctx)),new Promise(resolve=>{timeout=setTimeout(()=>resolve([]),['music','buzztune3','sing3','movie','news','celeb','links3','pitch3'].includes(type)?42000:30000)})]);
   reached=Array.isArray(raw)&&raw.length>0;for(const q of Array.isArray(raw)?raw:[])accept(q);
   for(const [,x] of old.sort((a,b)=>a[0]-b[0])){if(qs.length>=n)break;if(!questionKeys2(x).some(k=>local.has(k)))take(x)}
 }catch(e){console.warn('Live round unavailable',type,e)}finally{if(timeout)clearTimeout(timeout)}
 const warn=!qs.length?(reached?'Every question this round has was already asked in this quiz.':'This round could not reach its question source. Check your internet connection, then retry or skip.'):qs.length<n&&type!=='draw'?'This round has '+qs.length+(qs.length===1?' question':' questions')+' instead of '+n+'.':'';
 if(type!=='custom'){const keys=new Set(qs.flatMap(questionKeys2));seen=[...seen.filter(k=>!keys.has(k)),...keys].slice(-15000);store.set('seen',seen)}
 return{type,title,blurb:R.b,icon:R.i,qs,warn,at:Date.now()};
}
makeRound=liveRound2;
const CARD2={double:['Double Down','Double positive points; lose up to 500 if wrong.'],fifty:['50/50','Remove up to two wrong multiple-choice options.'],second:['Second Chance','One retry after an incorrect multiple-choice answer.'],extra:['Extra Time','Add ten seconds to this question for everyone.'],bank:['Bank It','Protect your score from a wrong final wager.'],comeback:['Comeback','Earn 50% more points if you are trailing and get it right.']};
const baseHostRoutes2=Host.prototype.openRoutes;
Host.prototype.openRoutes=function(){if(this.G.settings.mode==='solo'){this.online=true;return}baseHostRoutes2.call(this)};
const baseHostEnd2=Host.prototype.end;
Host.prototype.end=function(){if(this.G.settings.mode==='solo'){clearInterval(this.timer);clearInterval(this.sweeper);clearTimeout(this.sv);try{sessionStorage.removeItem('fullmarks-game')}catch(e){};return}this.closed=true;baseHostEnd2.call(this)};
Host.prototype.ctx=function(){const g=this.G,s=g.settings;return{family:s.audience==='family',topic:(s.topic||'').trim(),eras:s.eras,players:this.active().map(p=>p.id),difficulty:s.difficulty,categories:s.categories,custom:s.custom||custom2(),used:[...(g.sessionUsed||[])],day:g.day}};
Host.prototype.start=function(){
  const g=this.G,s=g.settings;
  if(g.phase!=='lobby')return;
  g.gameId=token2(12);g.day=day2();g.sessionUsed=[];g.effects={};g.history=[];g.reports=[];g.locked=!!s.locked;
  g.topicByRound={};g.plan=s.rounds.filter(r=>ROUNDS[r]&&(s.mode!=='solo'||!ROUNDS[r].min)&&(r!=='topic'||(s.topic||'').trim())&&(r!=='custom'||(s.custom||custom2()).length));
  if(s.gameMode==='daily')g.plan=['daily'];
  if(s.gameMode==='specialist'){const nominations=[...new Set(Object.values(g.players).map(p=>p.subject).filter(Boolean))].slice(0,6);if(!nominations.length)nominations.push((s.topic||'Scotland').trim());g.plan=nominations.map(()=> 'topic').concat('curated');g.specialistTopics=nominations}else g.specialistTopics=[];

  if(s.mystery3&&!g.specialistTopics.length)g.plan=shuffle(g.plan);
  if(s.practice&&s.gameMode!=='daily')g.plan.unshift('practice');
  if(s.finale&&s.gameMode!=='daily'&&s.gameMode!=='survival')g.plan.push('finale');
  if(g.specialistTopics.length)g.specialistTopics.forEach((t,i)=>g.topicByRound[i+(s.practice?1:0)]=t);
  g.locked=s.mode!=='solo';
  if(!g.plan.length)return toast('Choose at least one round with questions.');
  g.data={};this.pending={};this.roundTransition=null;g.ri=-1;g.drawings=[];g.notice='';g.skippedRounds=[];g.playedRounds=[];g.previewed=false;
  for(const [i,p] of Object.values(g.players).entries()){p.score=0;p.joker=null;p.lives=3;if(!p.teamPref)p.team=i%2?'B':'A';else p.team=p.teamPref;p.cards=[];p.wager=0;p.stats={right:0,fooled:0,fast:0,n:0,attempted:0,categories:{}}}
  return this.nextRound();
};
Host.prototype.prep=function(i){
  const g=this.G,t=g.plan[i],run=g.gameId;if(!t)return Promise.resolve();
  if(g.data[i])return Promise.resolve(g.data[i]);
  const n=t==='daily'?10:['practice','finale'].includes(t)?1:Math.max(1,Math.min(15,Number(g.settings.counts?.[t]||g.settings.per)||5));
  if(!this.pending[i]){
    const ctx={...this.ctx(),...(g.topicByRound?.[i]?{topic:g.topicByRound[i]}:{})};
    const promise=Promise.resolve().then(()=>makeRound(t,n,ctx)).catch(e=>{
      console.warn('Round preparation failed',t,e);
      return{type:t,title:ROUNDS[t].t,blurb:ROUNDS[t].b,icon:ROUNDS[t].i,qs:[],warn:'The question source failed to load.',at:Date.now()};
    }).then(r=>{if(this.G.gameId!==run||this.closed||g.phase==='final'||g.phase==='lobby')return r;g.data[i]=r;g.sessionUsed=[...(g.sessionUsed||[]),...r.qs.flatMap(questionKeys2)];this.save();return r}).finally(()=>{if(this.pending[i]===promise)delete this.pending[i]});
    this.pending[i]=promise;
  }
  return this.pending[i];
};
Host.prototype.nextRound=function(){
  const g=this.G,s=g.settings,run=g.gameId;
  if(this.roundTransition)return this.roundTransition;
  const transition=(async()=>{
    g.qi=-1;g.res=null;
    while(++g.ri<g.plan.length){
      const i=g.ri,t=g.plan[i];
      if((ROUNDS[t].min||0)>this.active().length){g.sourceError='This round needs '+ROUNDS[t].min+' connected players.';this.enter('sourceerror');return;}
      g.roundStart=Object.fromEntries(Object.values(g.players).map(p=>[p.id,p.score]));
      if((['music','buzztune3','sing3'].includes(t)&&g.data[i]&&Date.now()-g.data[i].at>360000)||t==='draw')delete g.data[i];
      if(!g.data[i]){this.enter('loading');await Promise.all([this.prep(i),wait(220)]);if(g.gameId!==run||g.ri!==i||g.phase!=='loading'||this.closed)return}
      if(!g.data[i]?.qs?.length){g.sourceError=g.data[i]?.warn||'The live source did not provide fresh questions.';this.enter('sourceerror');return}
      if(t==='finale')for(const p of Object.values(g.players))p.wager=0;
      if(!(g.playedRounds||=[]).includes(i))g.playedRounds.push(i);
      this.enter('intro',s.auto?(t==='finale'?20:g.data[i].warn?14:10):0);
      if(!s.vote3&&!s.chaos3&&!s.adaptive3&&g.plan[i+1]&&!['draw','music','buzztune3','sing3'].includes(g.plan[i+1]))this.prep(i+1);
      return;
    }
    this.finish();
  })();
  this.roundTransition=transition;
  transition.then(()=>{if(this.roundTransition===transition)this.roundTransition=null},e=>{console.error('Round transition failed',e);if(this.roundTransition===transition)this.roundTransition=null;if(g.gameId===run&&g.phase!=='final'){g.sourceError='Could not prepare this round. Please retry.';this.enter('sourceerror')}});
  return transition;
};
/* reading time: a base of twenty words is free, then two and a half words a second, slower for families */
const words3=list=>[list].flat(2).filter(Boolean).join(' ').split(/\s+/).filter(Boolean).length;
const readTime3=(list,s,free=0)=>Math.ceil(Math.max(0,words3(list)-free)/(s?.audience==='family'?2:2.5));
const questionWords3=q=>[q.text,q.clues3?q.clues3:q.body,q.type==='mc'||q.type==='multi'||q.type==='survey'?q.opts:q.type==='order'?q.items:[]];
const reading3=(q,s)=>q.type==='draw'?0:Math.min(60,readTime3(questionWords3(q),s,20));
const afterReading3=(g,at)=>{const r=(g.readSecs||0)*1000;return g.dur>r?clamp((at*g.dur-r)/(g.dur-r),0,1):at};
const oldSecs2=Host.prototype.secs;
Host.prototype.secs=function(q){
 const g=this.G,s=g.settings,quick=s.gameMode==='quickfire',fixed={list:50,multi:28,survey:18,buzz:25,sing:36}[q.type];
 const base=quick?Math.max(8,Math.round((q.type==='mc'?12:fixed||oldSecs2.call(this,q)/s.pace||30)*s.pace)):fixed?Math.round(fixed*s.pace):oldSecs2.call(this,q);
 g.readSecs=reading3(q,s);return base+g.readSecs;
};
Host.prototype.nextQ=function(){
  const g=this.G,r=this.round();g.qi++;g.ans={};g.res=null;g.opts=null;g.word='';g.strokes=[];g.guesses=[];g.hint=0;g.effects={};g.extraGranted=false;
  if(!r||g.qi>=r.qs.length){if(g.ri>=g.plan.length-1)return this.finish();return this.enter('board',g.settings.auto?12:0)}
  if(g.settings.gameMode==='survival'&&(!this.active().some(p=>p.lives>0)||(Object.keys(g.players).length>1&&this.active().filter(p=>p.lives>0).length<=1&&g.history?.length)))return this.finish();
  const q=this.q();
  if(q.type==='draw'){const p=g.players[q.drawer];if(!p||!p.on)return this.nextQ();return this.enter('pick',15)}
  if(q.memory)return this.enter('memory',15);
  this.enter('ask',this.secs(q));
};
const baseAdvance2=Host.prototype.advance;
Host.prototype.advance=function(){if(this.G.phase==='memory')return this.enter('ask',this.secs(this.q()));return baseAdvance2.call(this)};
const origJoin2=Host.prototype.join;
Host.prototype.join=function(id,m){
  const g=this.G;
  if(!g.players[id]&&!canJoin3(g)&&id!=='host'){this.send(id,{t:'denied',reason:'This room is locked or already playing.'});return}
  if(g.players[id]&&g.phase!=='lobby')m={...m,junior:g.players[id].junior};origJoin2.call(this,id,m);
  const p=g.players[id];if(!p)return;
  if(p.team===undefined)p.team=(Object.keys(g.players).length%2?'A':'B');p.lives=p.lives??3;p.cards=p.cards||[];p.wager=p.wager||0;
  p.avatar=String(m.avatar||p.avatar||'').slice(0,16);this.push();
};
Host.prototype.recv=function(c,m){
  if(!m||typeof m!=='object'||this.closed)return;
  const g=this.G;
  if(m.t==='hello'){
    const id=String(m.pid||'').slice(0,40),token=String(m.token||'');
    if(!/^[a-zA-Z0-9]+$/.test(id)||id==='host'||!(/^[a-f0-9]{48}$/.test(token)))return c.send({t:'denied',reason:'Please refresh to use Full Marks 2.'});
    const known=g.players[id];if(known&&known.token!==token)return c.send({t:'denied',reason:'This player identity belongs to another device.'});
    if(!known&&(!canJoin3(g)||Object.keys(g.players).length>=24))return c.send({t:'denied',reason:'This room is locked, full, or not taking late players.'});
    const old=this.links[id];if(old&&old!==c)try{old.close()}catch(e){}
    c.pid=id;this.links[id]=c;c.seen=Date.now();this.join(id,m);if(g.players[id])g.players[id].token=token;this.save();return;
  }
  if(!c.pid||this.links[c.pid]!==c||!g.players[c.pid])return;
  c.seen=Date.now();if(m.t==='ping'){c.send({t:'pong'});const p=g.players[c.pid];if(!p.on){p.on=true;this.push()}else if(m.s!==this.vs)c.send({t:'v',v:this.view(c.pid)});return}
  this.msg(c.pid,m);
};
const oldHostMsg2=Host.prototype.msg;
Host.prototype.msg=function(id,m){
  const g=this.G,p=g.players[id],q=this.q();if(!p||!m)return;
  if(m.t==='subject'&&g.phase==='lobby'){p.subject=String(m.subject||'').trim().slice(0,50);return this.push()}
  if(m.t==='wager'&&g.phase==='intro'&&g.plan[g.ri]==='finale'&&[0,10,25,50,75,100].includes(+m.v)){p.wager=+m.v;return this.push()}
  if(m.t==='set'&&g.phase!=='lobby'){p.here=!!m.here;return this.push()}
  if(m.t==='joker'&&(g.settings.gameMode==='daily'||g.plan[g.ri]==='practice'||g.plan[g.ri]==='finale'))return;
  if(m.t==='card'){
    if(!g.settings.tactics||g.phase!=='ask'||g.paused||m.k!==g.k||g.ans[id]||g.plan[g.ri]==='practice'||g.settings.gameMode==='daily'||(g.settings.gameMode==='survival'&&p.lives<=0))return;
    const card=m.card;if(!CARD2[card]||p.cards?.includes(card)||(p.cards||[]).length>=3||g.effects[id])return;
    if(['fifty','second'].includes(card)&&(q.type!=='mc'||q.opts.length<3))return;
    if(card==='bank'&&g.plan[g.ri]!=='finale')return;
    if(card==='comeback'&&p.score>=Math.max(...Object.values(g.players).map(x=>x.score)))return;
    if(card==='extra'&&g.extraGranted)return;
    const ef={card};g.effects[id]=ef;(p.cards|| (p.cards=[])).push(card);
    if(card==='fifty')ef.hide=shuffle(q.opts.map((_,i)=>i).filter(i=>i!==q.c)).slice(0,Math.min(2,q.opts.length-2));
    if(card==='extra'){g.extraGranted=true;g.deadline+=10000;g.dur+=10000}
    return this.push();
  }
  if(m.t==='report'&&g.phase==='reveal'&&m.k===g.k){const a=g.reports||(g.reports=[]);if(!a.some(x=>x.key===q.key&&x.player===id))a.push({key:q.key,question:q.text,player:id,name:p.name,reason:String(m.reason||'Ambiguous or incorrect').slice(0,140)});this.save();return this.send(id,{t:'toast',m:'Question flagged for the quizmaster.'})}
  if((m.t==='ans'||m.t==='guess'||m.t==='st')&&g.settings.gameMode==='survival'&&p.lives<=0)return;
  if(m.t==='ans'&&['ask','vote'].includes(g.phase)){
    if(m.k!==g.k||g.paused||g.ans[id]||Date.now()>g.deadline+150)return;
    let v=m.v,ef=g.effects?.[id];
    if(q.type==='mc'&&g.phase==='ask'){
      v=+v;if(!Number.isInteger(v)||v<0||v>=q.opts.length)return;
      if(ef?.hide?.includes(v)||ef?.retry===v)return;
      if(ef?.card==='second'&&v!==q.c&&ef.retry===undefined){ef.retry=v;this.send(id,{t:'toast',m:'Second Chance! Choose another answer.'});return this.push()}
    }
    if(g.phase==='vote'&&!Number.isInteger(+v))return;
    if(q.type==='order'&&(!Array.isArray(v)||v.length!==4||v.some(x=>!Number.isInteger(+x)||+x<0||+x>3)))return;
    if(q.type==='num'&&(!Number.isFinite(+v)||+v<q.min||+v>q.max))return;
    if(q.type==='list'||q.type==='multi'||q.type==='survey'){
      if(q.type==='list'){if(typeof v!=='string'||!v.trim())return;v=v.slice(0,350)}
      else if(q.type==='multi'){if(!Array.isArray(v)||!v.length||v.length>q.opts.length||new Set(v).size!==v.length||v.some(x=>!Number.isInteger(x)||x<0||x>=q.opts.length))return}
      else {v=+v;if(!Number.isInteger(v)||v<0||v>=q.opts.length)return}
      g.ans[id]={v,at:this.at()};this.push();this.done();return;
    }
  }
  oldHostMsg2.call(this,id,m);
};
Host.prototype.done=function(){const g=this.G;if(!['ask','vote'].includes(g.phase)||g.paused)return;const q=this.q(),need=this.active().filter(p=>!(q.type==='draw'&&p.id===q.drawer)&&(g.settings.gameMode!=='survival'||p.lives>0));if(need.length&&need.every(p=>g.ans[p.id])&&g.deadline-Date.now()>900)g.deadline=Date.now()+700};
Host.prototype.reveal=function(){
  const g=this.G,q=this.q(),R={},A=g.ans,pl=Object.values(g.players),s=g.settings,typ=q.type;
  const sp=(at,p)=>s.speed?(p.junior?800:Math.round(600+400*(1-afterReading3(g,at)))):1000; /* the speed bonus only starts to fall once there has been time to read */
  for(const p of pl){const a=A[p.id];if(!a)continue;const r=R[p.id]={v:a.v,ok:false,pts:0};
    if(typ==='mc'){r.ok=a.v===q.c;r.pts=r.ok?sp(a.at,p):0}
    if(typ==='num'||typ==='pin'){r.e=typ==='num'?Math.abs(a.v-q.a):miles([a.v.lat,a.v.lon],[q.lat,q.lon]);const sc=(typ==='num'?q.scale:1100)*(p.junior?2:1);r.pts=Math.round(800*Math.exp(-r.e/(sc||1)));r.exact=typ==='num'&&r.e<1e-9}
    if(typ==='order'){r.n=a.v.filter((x,i)=>q.years[x]===q.years[q.right[i]]).length;r.ok=r.n===4;r.pts=r.n*200+(r.ok?200:0)}
    if(typ==='draw'){r.ok=true;r.pts=Math.round(500+500*(1-a.at))}
    if(typ==='bluff'){const o=g.opts?.[a.v];r.ok=!!o?.truth;r.pts=r.ok?1000:0}
    if(typ==='multi'){const correct=new Set(q.corrects);r.n=a.v.filter(x=>correct.has(x)).length;r.wrong=a.v.some(x=>!correct.has(x));r.ok=!r.wrong&&r.n===correct.size;r.pts=r.wrong?0:Math.round(1000*r.n/correct.size)}
    if(typ==='list'){const guess=String(a.v).split(/[,;\n]+/).map(plain).filter(Boolean);r.matches=q.answers.filter(x=>guess.some(y=>listMatch3(x,y))).map(x=>x.split('|')[0]);r.n=r.matches.length;r.ok=r.n===q.answers.length;r.pts=Math.round(1000*r.n/q.answers.length)}
  }
  if(typ==='num'||typ==='pin'){const best=Math.min(...Object.values(R).map(r=>r.e));for(const r of Object.values(R)){r.best=r.e===best&&(pl.length>1||r.e<=(typ==='num'?q.scale:1100)*.15);r.ok=r.best;if(r.best)r.pts+=200}}
  if(typ==='draw'){const n=pl.filter(p=>p.on&&p.id!==q.drawer).length||1,got=Object.keys(R).length;R[q.drawer]={drew:true,ok:got>0,pts:Math.min(800,Math.round(800*got/n))};if(g.strokes.length)g.drawings.push({w:g.word,by:g.players[q.drawer]?.name||'',s:g.strokes})}
  if(typ==='bluff'){for(const id in A){const o=g.opts?.[A[id].v];for(const by of o?.by||[]){if(by===id)continue;const r=R[by]||(R[by]={pts:0,ok:false});r.fool=(r.fool||0)+1;r.pts+=Math.round(600/Math.max(1,pl.filter(p=>p.on).length-1)/(o.by.length||1))}}}
  if(typ==='survey'){const counts=q.opts.map((_,i)=>Object.values(A).filter(a=>a.v===i).length),max=Math.max(0,...counts);q.counts=counts;q.winners=counts.flatMap((c,i)=>c===max&&max>0?[i]:[]);for(const r of Object.values(R)){r.ok=q.winners.includes(r.v);r.pts=r.ok?1000:0}}
  if(typ==='list'&&pl.length>1){const hits={};for(const r of Object.values(R))for(const a of r.matches||[])hits[a]=(hits[a]||0)+1;for(const r of Object.values(R)){r.rare=(r.matches||[]).filter(a=>hits[a]===1).length;r.pts+=Math.min(150,25*r.rare)}}
  const practice=g.plan[g.ri]==='practice',finale=g.plan[g.ri]==='finale',eligible=pl.filter(p=>p.on&&(s.gameMode!=='survival'||p.lives>0));g.lastScores=Object.fromEntries(pl.map(p=>[p.id,p.score]));
  for(const p of pl){
    let r=R[p.id],e=g.effects?.[p.id];if(!r&&(eligible.includes(p)&&(s.gameMode==='survival'||finale)))r=R[p.id]={pts:0,ok:false};
    if(!r)continue;let original=r.pts;
    if(p.joker===g.ri&&!practice&&!finale){r.pts*=2;r.x2=true}
    if(e?.card==='double'){r.pts=r.ok?r.pts*2:r.pts-500;r.card='Double Down'}
    if(e?.card==='comeback'&&r.ok){r.pts=Math.round(r.pts*1.5);r.card='Comeback'}
    if(finale){const bet=Math.round(p.score*(p.wager||0)/100);r.pts=r.ok?bet:e?.card==='bank'?0:-bet;r.bet=bet}
    if(practice){r.pts=0}else{r.pts=Math.max(-p.score,Math.round(r.pts));p.score+=r.pts;
      if(s.gameMode==='survival'&&eligible.includes(p)&&!r.ok)p.lives=Math.max(0,p.lives-1);
      const st=p.stats||(p.stats={right:0,fooled:0,fast:0,n:0});st.categories=st.categories||{};
      if(eligible.includes(p)||A[p.id]){st.attempted=(st.attempted||0)+1;const c=q.category||this.round()?.title||'General knowledge',ct=st.categories[c]||(st.categories[c]={n:0,right:0});ct.n++;if(r.ok){ct.right++;st.right++}}
      if(r.fool)st.fooled+=r.fool;if(A[p.id]&&typ==='mc'){st.fast+=A[p.id].at;st.n++}
    }
    r.original=original;
  }
  g.res=R;g.history=(g.history||[]).concat({key:q.key,text:q.text,category:q.category,round:g.ri,results:clone2(R)}).slice(-150);
  this.enter('reveal',s.auto?(typ==='bluff'||typ==='order'||typ==='list'?13:9)+Math.min(15,readTime3([q.note],s)):0);
};
const oldView2=Host.prototype.view;
Host.prototype.view=function(id){
  const g=this.G,p=g.players[id],q=this.q(),v=oldView2.call(this,id);
  if(id!=='host'&&id!=='screen')delete v.pre;v.gameId=g.gameId;if(g.phase==='loading'&&g.topicByRound?.[g.ri])v.title=g.topicByRound[g.ri];v.day=g.day;v.gameMode=g.settings.gameMode;v.tactics=!!g.settings.tactics;v.roomLocked=!!g.locked;v.league=g.settings.league||'';
  v.players.forEach(x=>{const z=g.players[x.id];x.lives=z.lives??3;x.team=z.team||'A';x.avatar=z.avatar||'';x.subject=g.phase==='lobby'?z.subject:undefined;x.stats=g.phase==='final'?z.stats:undefined});
  if(p){const ef=g.effects?.[id];v.cards=p.cards||[];v.card=ef?.card;v.retry=ef?.retry;v.hiddenChoices=ef?.hide||[];v.wager=p.wager||0;v.eliminated=g.settings.gameMode==='survival'&&p.lives<=0}
  if(g.phase==='intro'&&g.plan[g.ri]==='finale')v.wagerRound=true;
  if(g.phase==='sourceerror'){v.title=ROUNDS[g.plan[g.ri]]?.t||'Round';v.sourceError=g.sourceError;v.ri=g.ri;v.total=g.plan.length}
  if(g.phase==='memory'){v.q={type:'memory',memory:q.memory};delete v.pre}
  if(v.q){v.q.category=q.category;v.q.memory=g.phase==='reveal'||g.phase==='memory'?q.memory:undefined;if(g.phase==='reveal'){v.q.answers=q.answers;v.q.corrects=q.corrects;v.q.counts=q.counts;v.q.winners=q.winners;v.q.key=q.key;v.q.mediaCredit=q.mediaCredit}}
  if(g.phase==='final'){v.history=(g.history||[]).map(x=>({text:x.text,category:x.category,result:x.results[id]}));v.reportCount=(g.reports||[]).length;v.skippedRounds=g.skippedRounds||[];v.playedRounds=(g.playedRounds||[]).length}
  return v;
};
const oldFinish2=Host.prototype.finish;
Host.prototype.finish=function(){if(this.G.phase==='final')return;oldFinish2.call(this);saveLeague2(this.G)};
const oldLobby2=Host.prototype.lobby;
Host.prototype.lobby=function(){this.G.locked=false;this.G.settings.locked=false;oldLobby2.call(this)};


