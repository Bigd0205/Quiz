/* Full Marks 3: optional game-show formats and shared host-authoritative state. */
const FLAGS3=['chaos3','vote3','mystery3','adaptive3','commentary3','confidence3'];
Object.assign(DEFAULTS,Object.fromEntries(FLAGS3.map(k=>[k,false])),{season3:'auto'});
const NEW3={
 pitch3:round2('Badly Explained Movies','🎬','Guess the Hollywood movie from an awkward pitch based on its plot.',badMovies3),
 year3:round2('What’s the Year?','📆','Several real events. One year.',yearRound3),
 impostor3:round2('The Impostor','🕵','Spot the country that does not fit.',(n,c)=>countryChallenge3('impostor',n,c)),
 sound3:round2('Sound Detective','🎧','Listen to a made-up version of an everyday sound and name it.',soundRound3),
 real3:round2('Real or Ridiculous?','🤨','One claim. Is it true?',(n,c)=>countryChallenge3('real',n,c)),
 cost3:round2('How Much?!','💷','What did the film cost, or take at the box office? Closest wins.',costRound3),
 before3:round2('Before They Were Famous','🌟','Identify a person from their early life or career.',(n,c)=>peopleRound3('before',n,c)),
 links3:round2('Six Degrees of Hollywood','🎞','Find the actor who appears in the listed Hollywood films.',actorLinks3),
 tourist3:round2('Lost Tourist','🧳','Three clues appear over time. Answer earlier for more points.',(n,c)=>countryChallenge3('tourist',n,c)),
 person3:round2('Mystery Person','❓','Progressive clues. Answer early for a bonus.',(n,c)=>peopleRound3('person',n,c)),
 impossible3:round2('The Impossible Question','🧨','Hard live trivia, worth double points.',(n,c)=>liveTrivia2(n,{...c,difficulty:'hard'})),
 onlyscot3:round2('Only in Scotland','🏴','Scottish culture, places, language and traditions.',(n,c)=>liveWiki2(n,c,['Scotland'])),
 season3:round2('Seasonal Special','🎉','Questions on the season you pick, or the one we are in.',seasonalRound3),
 duel3:round2('Head-to-Head','⚔','Two players compete. Fastest correct answer earns 1,500.',liveTrivia2,2),
 heist3:round2('The Heist','💰','One player challenges a rival. Steal up to 500 or lose up to 250.',liveTrivia2,2),
 auction3:round2('The Auction','🔨','Bid how many of the ten answers you can name. 100 points per bid answer.',(n,c)=>liveCountryRound2('top10',n,c),2),
 bomb3:round2('Pass the Bomb','💣','Answer correctly to pass the bomb. A hidden countdown costs the holder up to 500 points.',async(n,c)=>(await liveTrivia2(n*2,c)).filter(q=>words3(questionWords3(q))<32),2),
 confidence3:round2('Confidence Check','🎲','Choose Guess, Confident or Certain before locking in an answer.',liveTrivia2)
};
Object.assign(ROUNDS,NEW3);PUBLIC_ROUNDS2.push(...Object.keys(NEW3));PRE.all=PUBLIC_ROUNDS2.filter(x=>!['topic','custom'].includes(x));
ROUNDS.finale.t='The Final Showdown';ROUNDS.finale.b='Wager 0–100% of your points. Win your stake if right, lose it if wrong.';
MODE2.gameshow={name:'Game show',rounds:['curated','pitch3','year3','impostor3','sound3','real3','tourist3','duel3','heist3','auction3','bomb3','confidence3'],per:3,auto:true,speed:true,tactics:false,finale:true};
const oldMode3=chooseMode2;chooseMode2=function(k){if(!MODE2[k])return;for(const f of FLAGS3)H.G.settings[f]=k==='gameshow';oldMode3(k)};
const oldPreset3=ACT.preset;ACT.preset=function(b){if(PRE[b.dataset.p])for(const f of FLAGS3)H.G.settings[f]=false;oldPreset3(b)};
const oldClean3=cleanSettings2;cleanSettings2=function(s){const x=oldClean3(s);for(const k of FLAGS3)x[k]=!!s?.[k];x.season3=Object.hasOwn(seasons3,s?.season3)?s.season3:'auto';return x};
const oldCtx3=Host.prototype.ctx;Host.prototype.ctx=function(){const c=oldCtx3.call(this),g=this.G;c.season3=g.settings.season3;const a=Object.values(g.players).reduce((t,p)=>[t[0]+(p.stats?.right||0),t[1]+(p.stats?.attempted||0)],[0,0]);if(g.settings.adaptive3&&c.difficulty==='mixed'&&a[1]>=6)c.difficulty=a[0]/a[1]>.75?'hard':a[0]/a[1]<.35?'easy':'medium';return c};
const oldStart3=Host.prototype.start;Host.prototype.start=function(){if(this.G.phase!=='lobby')return;Object.assign(this.G,{showStats3:{},show3:null,bomb3:null,vote3:null,commentaryText3:'',chaosIndex3:0,rivalsSaved3:false});return oldStart3.call(this)};
const oldNextQ3=Host.prototype.nextQ;Host.prototype.nextQ=function(){this.G.show3=null;return oldNextQ3.call(this)};
const special3=new Set(['duel3','heist3','auction3','bomb3','confidence3']);
const chaosTypes3=['double','underdog','revenge','risk'];
const EVENT3={
 duel:['Head-to-Head','Only the two challengers answer. Fastest correct answer wins 1,500 points.'],
 heist:['The Heist','The thief chooses a rival. A correct answer steals up to 500 points; a wrong answer costs up to 250.'],
 auction:['The Auction','Bid how many answers you can name. Highest bid plays for 100 points per answer bid. Miss your bid and lose the stake.'],
 bomb:['Pass the Bomb','Only the holder answers. Correct passes the bomb; the hidden countdown is active while answering. If it explodes, lose up to 500.'],
 confidence:['Confidence Check','Guess: normal points. Confident: +250 / −150. Certain: +500 / −300.'],
 double:['Double Trouble','Correct answers score twice their normal points.'],
 underdog:['Underdog Bonus','The trailing player earns 500 extra points for a correct answer.'],
 revenge:['Revenge','Challenge the player just above you. Steal up to 500 if right; lose up to 250 if wrong.'],
 match:['Knockout match','Only the two players in this match can answer. Most points goes through.'],
 risk:['Risk It','Choose a stake of up to 1,000 points before seeing the question. A correct answer wins your stake; a wrong answer loses it.']
};
const name3=(g,id)=>g.players[id]?.name||'Player';
const assignEvent3=(h)=>{
 const g=h.G,s=g.settings,q=h.q(),type=g.plan[g.ri],ids=h.active().map(p=>p.id),ordered=ids.slice().sort((a,b)=>g.players[b].score-g.players[a].score);
 if(!q||['practice','finale','daily'].includes(type)||['survival','daily'].includes(s.gameMode))return null;
 let kind=type==='match3'?'match':({duel3:'duel',heist3:'heist',auction3:'auction',bomb3:'bomb',confidence3:'confidence'})[type];
 if(kind==='auction'&&q.type!=='list')return null;
 if(kind&&kind!=='auction'&&q.type!=='mc')return null;
 if(!kind&&s.chaos3&&q.type==='mc'&&(g.history?.length||0)%4===3)kind=chaosTypes3[(g.chaosIndex3++||0)%chaosTypes3.length];
 if(!kind&&s.confidence3&&q.type==='mc')kind='confidence';
 if(!kind)return null;
 if(ids.length<2&&['heist','duel','auction','bomb','revenge'].includes(kind))return null;
 const e={kind,ids:ids.slice(),choices:{},round:g.ri,qi:g.qi,clue:0};
 if(kind==='duel')e.ids=shuffle(ids).slice(0,2);
 if(kind==='match')e.ids=[g.tour.now.a,g.tour.now.b];
 if(kind==='heist'){e.actor=pick(ids);e.target=pick(ids.filter(x=>x!==e.actor));e.ids=[e.actor]}
 if(kind==='revenge'){const i=1+rnd(ordered.length-1);e.actor=ordered[i];e.target=ordered[i-1];e.ids=[e.actor]}
 if(kind==='underdog')e.underdog=ordered.at(-1);
 if(kind==='bomb'){let b=g.bomb3;if(!b||b.round!==g.ri||!ids.includes(b.holder))b=g.bomb3={round:g.ri,holder:pick(ids),remaining:18000+rnd(25000)};e.ids=[b.holder]}
 return e;
};
const oldEnter3=Host.prototype.enter;
Host.prototype.enter=function(phase,secs){
 const g=this.G;
 if(phase==='ask'&&!g.show3){const e=g.show3=assignEvent3(this)||{kind:'',ids:this.active().map(p=>p.id),choices:{},clue:0,round:g.ri,qi:g.qi};if(e.kind&&!['confidence','match'].includes(e.kind))return oldEnter3.call(this,'event3',12)}
 if(phase==='reveal')settle3(this);
 if(phase==='final'){awards3(g);saveRivals3(g)}
 if(phase==='intro')g.commentaryText3='';
 return oldEnter3.call(this,phase,secs);
};
const oldMsg3=Host.prototype.msg;
Host.prototype.msg=function(id,m){
 const g=this.G,p=g.players[id],e=g.show3;if(!p||!m)return;
 if(m.t==='roundvote3'){if(g.phase==='roundvote3'&&!g.paused&&m.k===g.k&&p.on&&g.vote3?.options.includes(+m.v)){g.vote3.ballots[id]=+m.v;this.push()}return}
 if(m.t==='choice3'){
  if(!e||m.k!==g.k||g.paused||!p.on||g.ans[id])return;
  if(e.kind==='confidence'&&g.phase==='ask'&&e.ids.includes(id)&&[0,1,2].includes(+m.v))e.choices[id]=+m.v;
  else if(e.kind==='auction'&&g.phase==='event3'&&Number.isInteger(+m.v)&&m.v>=1&&m.v<=Math.min(10,this.q().answers.length))e.choices[id]=+m.v;
  else if(e.kind==='risk'&&g.phase==='event3'&&e.ids.includes(id)&&[0,250,500,1000].includes(+m.v)&&+m.v<=p.score)e.choices[id]=+m.v;
  else if(e.kind==='heist'&&g.phase==='event3'&&e.actor===id&&m.v!==id&&this.active().some(x=>x.id===m.v))e.target=m.v;
  else return;
  this.push();return;
 }
 if(m.t==='ans'&&g.phase==='ask'&&e?.kind&&!e.ids.includes(id))return;
 if(m.t==='card'&&g.phase==='ask'&&e?.kind)return;
 return oldMsg3.call(this,id,m);
};
const oldAdvance3=Host.prototype.advance;
Host.prototype.advance=function(){
 const g=this.G,e=g.show3;
 if(g.phase==='event3'){
  if(e.kind==='auction'){const order=Object.entries(e.choices).filter(([id])=>g.players[id]?.on).sort((a,b)=>b[1]-a[1]);e.actor=order[0]?.[0]||pick(this.active().map(p=>p.id))||e.ids[0];e.bid=order[0]?.[1]||1;e.ids=e.actor?[e.actor]:[]}
  return this.enter('ask',this.secs(this.q()));
 }
 if(g.phase==='board'&&!g.specialistTopics?.length&&(g.settings.vote3||g.settings.chaos3&&(g.ri%3===1))&&this.active().length>=2){
  const options=g.plan.map((t,i)=>i>g.ri&&!['practice','finale','topic'].includes(t)?i:-1).filter(i=>i>=0).slice(0,4);
  if(options.length>1){g.vote3={options,ballots:{}};return this.enter('roundvote3',15)}
 }
 if(g.phase==='roundvote3'){const v=g.vote3,first=g.ri+1,winner=v.options.slice().sort((a,b)=>Object.values(v.ballots).filter(x=>x===b).length-Object.values(v.ballots).filter(x=>x===a).length)[0];if(winner!==first){[g.plan[first],g.plan[winner]]=[g.plan[winner],g.plan[first]];[g.data[first],g.data[winner]]=[g.data[winner],g.data[first]]}g.vote3=null;return this.nextRound()}
 return oldAdvance3.call(this);
};
const oldDone3=Host.prototype.done;Host.prototype.done=function(){const g=this.G,e=g.show3;if(g.phase==='ask'&&e?.kind){const ids=e.ids.filter(id=>g.players[id]?.on);if(ids.length&&ids.every(id=>g.ans[id])&&g.deadline-Date.now()>900)g.deadline=Date.now()+700;return}oldDone3.call(this)};
const oldTick3=Host.prototype.tick;Host.prototype.tick=function(){
 const g=this.G,e=g.show3;if(!this.closed&&!g.paused&&g.phase==='ask'&&g.deadline){
  const elapsed=Math.max(0,Date.now()-g.startAt);
  if(e?.kind==='bomb'&&g.bomb3&&elapsed>=g.bomb3.remaining&&g.bomb3.remaining<=g.dur&&(!g.ans[e.ids[0]]||g.ans[e.ids[0]].at*g.dur>=g.bomb3.remaining)){e.exploded=true;g.deadline=0;return this.reveal()}
  if(this.q()?.clues3&&e){const i=Math.min(this.q().clues3.length-1,Math.floor(elapsed/(g.dur/this.q().clues3.length)));if(i!==e.clue){e.clue=i;this.push()}}
 }return oldTick3.call(this)
};
function settle3(h){
 const g=h.G,q=h.q(),e=g.show3||{kind:'',choices:{},ids:[]};if(e.settled||!q||!g.res)return;e.settled=true;
 const R=g.res,players=g.players,ids=Object.keys(players),kind=e.kind,old=g.lastScores||{};
 function adjust(id,pts,replace=false){const p=players[id];if(!p)return;const r=R[id]||(R[id]={ok:false,pts:0});let delta=(replace?pts:r.pts+pts);delta=Math.max(-(old[id]||0),Math.round(delta));r.pts=delta;p.score=(old[id]||0)+delta}
 if(['duel','heist','revenge','auction','bomb'].includes(kind)){
  for(const id of ids)if(R[id])adjust(id,0,true);
  if(kind==='duel'){const right=e.ids.filter(id=>R[id]?.ok).sort((a,b)=>(g.ans[a]?.at||0)-(g.ans[b]?.at||0));if(right.length)adjust(right[0],1500,true);e.result=right.length?name3(g,right[0])+' wins the duel.':'No correct answer.'}
  if(kind==='heist'||kind==='revenge'){const actor=e.actor,target=e.target;if(R[actor]?.ok){const gain=Math.min(500,old[target]||0);adjust(actor,gain,true);adjust(target,-gain,true);e.result=name3(g,actor)+' stole '+gain+' points from '+name3(g,target)+'.'}else{adjust(actor,-250,true);e.result=name3(g,actor)+' lost the heist.'}}
  if(kind==='auction'){const success=(R[e.actor]?.n||0)>=e.bid;adjust(e.actor,success?e.bid*100:-e.bid*100,true);R[e.actor].ok=success;e.result=name3(g,e.actor)+' named '+(R[e.actor].n||0)+' of '+e.bid+' needed.'}
  if(kind==='bomb'){const holder=e.ids[0],b=g.bomb3;if(e.exploded){adjust(holder,-500,true);R[holder].ok=false;e.result='BOOM! '+name3(g,holder)+' was holding the bomb.';b.remaining=18000+rnd(25000)}else{b.remaining-=Math.max(0,Math.min(g.dur,Date.now()-g.startAt));if(R[holder]?.ok){adjust(holder,1000,true);e.result=name3(g,holder)+' passed the bomb.'}else e.result=name3(g,holder)+' still holds the bomb.'}if(e.exploded||R[holder]?.ok){const active=h.active().map(p=>p.id);b.holder=active[(active.indexOf(holder)+1)%active.length]||holder}b.remaining=Math.max(1,b.remaining);e.result+=' Next holder: '+name3(g,b.holder)+'.'}
 }else{
  for(const id of ids){if(!R[id]&&!['confidence','risk'].includes(kind))continue;const r=R[id]||{ok:false,pts:0},choice=e.choices[id]||0;
   if(kind==='double'&&r.ok)adjust(id,r.pts);
   if(kind==='underdog'&&id===e.underdog&&r.ok)adjust(id,500);
   if(kind==='confidence'&&choice)adjust(id,r.ok?choice*250:-choice*150);
   if(kind==='risk'&&choice)adjust(id,r.ok?choice:-choice);
   if(q.clues3&&r.ok){const stage=Math.min(q.clues3.length-1,Math.floor((g.ans[id]?.at||0)*q.clues3.length));adjust(id,Math.max(0,600-300*stage))}
   if(g.plan[g.ri]==='impossible3'&&r.ok)adjust(id,r.pts);
  }
 }
 const stats=g.showStats3||(g.showStats3={});
 if(g.plan[g.ri]!=='practice')for(const id of ids){const p=players[id],st=stats[id]||(stats[id]={right:0,attempt:0,streak:0,bestStreak:0,overconf:0,near:0,numeric:0,film:0,bluffs:0,lowest:0});
  if((!kind||e.ids.includes(id))&&p.on){const r=R[id];st.attempt++;if(r?.ok){st.right++;st.streak++;st.bestStreak=Math.max(st.bestStreak,st.streak);if(q.category==='Hollywood films')st.film++;if(q.type==='num')st.numeric++}else{st.streak=0;if(kind==='confidence'&&e.choices[id]===2)st.overconf++;if(q.type==='num'&&r&&r.e<=Math.max(q.step||1,Math.abs(q.a)*.1))st.near++}st.bluffs+=r?.fool||0}
  st.lowest=Math.max(st.lowest,ids.slice().sort((a,b)=>players[b].score-players[a].score).indexOf(id));
 }
 if(g.history?.length)g.history.at(-1).results=clone2(R);
 const correct=Object.values(R).filter(x=>x.ok).length;
 g.commentaryText3=e.result||(!correct?'A collective moment of creative guessing.':correct===h.active().length?'Everyone got it. The quizmaster is losing control.':pick(['Someone’s been revising.','The scoreboard is getting interesting.','That will settle a few arguments.']));
}
function awards3(g){
 const p=Object.values(g.players),s=g.showStats3||{},a=g.awards=(g.awards||[]).filter(x=>!['Most correct answers','Best bluffer'].includes(x[0]));if(!p.length)return; /* these two are covered by Know-It-All and Pub Philosopher */
 const top=(title,f,note,min=0)=>{const list=p.filter(x=>s[x.id]).sort((x,y)=>f(s[y.id],y)-f(s[x.id],x));if(list.length&&(f(s[list[0].id],list[0])>min))a.push([title,list[0].name,note(s[list[0].id],list[0])])};
 top('Know-It-All',x=>x.right,x=>x.right+(x.right===1?' correct answer':' correct answers'));
 top('All Confidence, No Competence',x=>x.overconf,x=>x.overconf+' certain but wrong');
 top('Pub Philosopher',x=>x.bluffs,x=>x.bluffs+(x.bluffs===1?' player fooled':' players fooled'));
 top('Nearly Man',x=>x.near,x=>x.near+(x.near===1?' near miss':' near misses'));
 top('Comeback Kid',(x,z)=>x.lowest-p.slice().sort((a,b)=>b.score-a.score).indexOf(z),x=>'climbed the leaderboard');
 top('Pocket Calculator',x=>x.numeric,x=>x.numeric+(x.numeric===1?' winning estimate':' winning estimates'));
 top('Hollywood Insider',x=>x.film,x=>x.film+(x.film===1?' film question right':' film questions right'));
 if(p.length>1){const bottom=p.slice().sort((a,b)=>(s[a.id]?.right||0)-(s[b.id]?.right||0));if((s[bottom[0].id]?.attempt||0)>0&&(s[bottom[0].id]?.right||0)<(s[bottom.at(-1).id]?.right||0))a.push(['The Passenger',bottom[0].name,'fewest correct answers'])}
}
function saveRivals3(g){if(g.rivalsSaved3||!g.gameId||!g.history?.length||g.settings.mode==='solo')return;g.rivalsSaved3=true;const data=store.get('rivals3',{games:[],pairs:{}});if(data.games.includes(g.gameId))return;const p=Object.values(g.players);for(let i=0;i<p.length;i++)for(let j=i+1;j<p.length;j++){const a=[p[i],p[j]].sort((a,b)=>a.name.localeCompare(b.name));if(plain(a[0].name)===plain(a[1].name))continue;const key=JSON.stringify(a.map(x=>plain(x.name))),r=data.pairs[key]||{names:a.map(x=>x.name),wins:[0,0],ties:0,games:0};r.games++;if(a[0].score===a[1].score)r.ties++;else r.wins[a[0].score>a[1].score?0:1]++;data.pairs[key]=r}
 data.games=[...data.games,g.gameId].slice(-200);data.pairs=Object.fromEntries(Object.entries(data.pairs).slice(-200));store.set('rivals3',data)
}
const oldView3=Host.prototype.view;Host.prototype.view=function(id){
 const g=this.G,v=oldView3.call(this,id),e=g.show3,q=this.q();
 if(g.settings.mystery3&&g.phase==='board'&&g.plan[g.ri+1]!=='finale')v.next='Mystery round';
 if(g.phase==='roundvote3'){delete v.q;delete v.pre;delete v.mine;v.vote3={options:g.vote3.options.map(i=>({i,t:ROUNDS[g.plan[i]].t,count:Object.values(g.vote3.ballots).filter(x=>x===i).length})),mine:g.vote3.ballots[id]}}
 if(g.phase==='intro'&&v.wagerRound)v.finalCategory3=this.round()?.qs[0]?.category||'General knowledge';
 if(e&&['event3','ask','reveal'].includes(g.phase)){
  if(g.phase==='event3'){delete v.q;delete v.pre;delete v.mine}
  if(e.kind)v.event3={kind:e.kind,title:EVENT3[e.kind][0],rule:EVENT3[e.kind][1],ids:e.ids,allowed:e.ids.includes(id),actor:e.actor,target:e.target,underdog:e.underdog,bid:e.bid,mine:e.choices[id],prompt:e.kind==='auction'&&g.phase==='event3'?q.text:undefined,bids:e.kind==='auction'&&g.phase==='event3'?Object.keys(e.choices).length:undefined,result:g.phase==='reveal'?e.result:undefined};
  if(q?.clues3&&v.q){v.q.body=q.clues3.slice(0,g.phase==='reveal'?q.clues3.length:(e.clue||0)+1).join(' • ');v.clue3={count:g.phase==='reveal'?q.clues3.length:(e.clue||0)+1,total:q.clues3.length}}
  if(e.kind&&v.q&&g.phase==='ask')v.tactics=false;
 }
 if(g.phase==='reveal'&&g.settings.commentary3)v.commentary3=g.commentaryText3;
 return v;
};
/* Device UI. All decisions go to the host for validation. */
const oldSettings3=drawSettings;
drawSettings=function(){oldSettings3();const el=$('#settings');if(!el||!H)return;const s=H.G.settings;
 const labels={chaos3:'Chaos mode: surprise scoring events',vote3:'Let players vote on the next round',mystery3:'Shuffle the selected rounds',adaptive3:'Adjust mixed trivia difficulty to group performance',commentary3:'Comedy quizmaster announcements (host audio)',confidence3:'Confidence choices on ordinary multiple-choice questions'};
 el.insertAdjacentHTML('beforeend','<details class="v2details" open><summary>Game-show rules</summary>'+FLAGS3.map(k=>'<label class="check"><input type="checkbox" data-v2="'+k+'" '+(s[k]?'checked':'')+'><span>'+labels[k]+'</span></label>').join('')+'<label>Seasonal Special theme<select data-v2="season3">'+Object.entries(seasons3).map(([k,t])=>'<option value="'+k+'" '+(s.season3===k?'selected':'')+'>'+esc(t)+'</option>').join('')+'</select></label><p class="hint">Competitive rounds need at least two players. Enable only the rules you want.</p></details>')};
const oldHome3=home;home=function(...args){oldHome3(...args);app.insertAdjacentHTML('beforeend','<div class="v2toolbar">'+btn2('rivals3','Rivalry records','ghost')+'</div>')};
function eventBtns3(){
 const e=V.event3;if(!e)return'';
 const name=id=>esc(nm(id)),btn=(v,t,sel=false)=>btn2('choice3',t,sel?'':'ghost','data-v="'+esc(v)+'" '+(V.paused?'disabled':''));
 let out='';
 if(e.kind==='duel')out='<p class="showNames3">'+e.ids.map(name).join(' <small>vs</small> ')+'</p>';
 if(['heist','revenge'].includes(e.kind)){out='<p class="showNames3">'+name(e.actor)+' → '+name(e.target)+'</p>';if(e.kind==='heist'&&V.me===e.actor)out+='<p>Choose your target</p><div class="showChoices3">'+V.players.filter(p=>p.on&&p.id!==V.me).map(p=>btn(p.id,p.name,p.id===e.target)).join('')+'</div>'}
 if(e.kind==='bomb')out='<p class="showNames3">💣 '+name(e.ids[0])+'</p>';
 if(e.kind==='underdog')out='<p class="showNames3">'+name(e.underdog)+'</p>';
 if(e.kind==='auction'){out='<h2>'+esc(e.prompt)+'</h2><p class="hint">'+(e.bids===1?'1 player has':(e.bids||0)+' players have')+' bid. The highest bidder plays.</p>';if(V.me)out+='<div class="showChoices3">'+Array.from({length:10},(_,i)=>btn(i+1,String(i+1),e.mine===i+1)).join('')+'</div>'}
 if(e.kind==='risk'&&V.me){const score=byId(V.me)?.score||0;out='<p>Choose your stake before the question appears.</p><div class="showChoices3">'+[0,250,500,1000].filter(x=>x<=score).map(x=>btn(x,x+' pts',(e.mine||0)===x)).join('')+'</div>'}
 return out;
}
PAGES.event3=function(){const e=V.event3;setPage('center showStage3',timeBar()+'<div class="showMarker3">Game-show challenge</div><h1>'+esc(e.title)+'</h1><p class="blurb">'+esc(e.rule)+'</p><div id="eventChoices3" class="showEvent3">'+eventBtns3()+'</div>')};
UPDATE.event3=function(){const el=$('#eventChoices3');if(el)el.innerHTML=eventBtns3()};
function voteMarkup3(){const v=V.vote3;return v.options.map(o=>'<button type="button" class="showVote3 '+(v.mine===o.i?'chosen':'')+'" data-a="roundVote3" data-v="'+o.i+'" '+(!V.me||V.paused?'disabled':'')+'><b>'+esc(o.t)+'</b><span>'+o.count+' '+(o.count===1?'vote':'votes')+'</span></button>').join('')}
PAGES.roundvote3=function(){setPage('center showStage3',timeBar()+'<div class="showMarker3">Plot Twist</div><h1>Choose the next round</h1><p class="blurb">The winning round goes next. All selected rounds remain in the quiz.</p><div class="showVoteGrid3" id="roundVoteGrid3">'+voteMarkup3()+'</div>')};
UPDATE.roundvote3=function(){const el=$('#roundVoteGrid3');if(el)el.innerHTML=voteMarkup3()};
const oldCtl3=drawCtl;drawCtl=function(){oldCtl3();if(H&&['event3','roundvote3'].includes(V?.phase)){const h=$('.hostctl',ctl);if(h&&!$('[data-a=next]',h))h.insertAdjacentHTML('beforeend',btn2('next',V.phase==='event3'?'Start challenge':'Close vote','slim'))}};
function askPanel3(){
 const e=V.event3;
 const you=id=>id===V.me,target=e?.kind==='bomb'?'💣 '+(you(e.ids[0])?'You hold the bomb':nm(e.ids[0])+' holds the bomb'):e?.kind==='auction'?nm(e.actor)+' must name '+e.bid+(e.bid===1?' answer':' answers'):e?.kind==='heist'||e?.kind==='revenge'?(you(e.actor)?'You challenge ':nm(e.actor)+' challenges ')+(you(e.target)?'you':nm(e.target)):['duel','match'].includes(e?.kind)?e.ids.map(id=>nm(id)).join(' vs '):e?.kind==='underdog'?(you(e.underdog)?'You are the underdog':nm(e.underdog)+' is the underdog'):'';
 let out=e?'<div class="showBanner3"><b>'+esc(e.title)+'</b><span>'+esc(target||e.rule)+'</span>'+(!e.allowed&&V.me?'<strong>Watch this challenge. It is not your turn.</strong>':'')+'</div>':'';
 if(V.clue3)out+='<div class="showBanner3"><b>Clue '+V.clue3.count+' of '+V.clue3.total+'</b><span>Early correct answers earn bonus points.</span></div>';
 if(e?.kind==='confidence'&&V.me&&V.mine===undefined){out+='<div class="showChoices3 confidence3">'+['Guess','Confident','Certain'].map((t,i)=>btn2('choice3',t,(e.mine||0)===i?'':'ghost','data-v="'+i+'" '+(V.paused?'disabled':'') )).join('')+'</div>'}
 return out;
}
const oldAsk3=PAGES.ask;PAGES.ask=function(){oldAsk3();app.insertAdjacentHTML('afterbegin','<div id="askShow3">'+askPanel3()+'</div>');if(V.q.media?.sound3){const row=$('.opts',app);row.insertAdjacentHTML('beforebegin','<div class="showSound3">'+btn2('playSound3','▶ Play the sound','')+'<p class="hint">Play it as often as you like.</p></div>');if(soundHere()&&ac)setTimeout(()=>{if(V?.phase==='ask'&&V.q?.media?.sound3)ACT.playSound3()},350)};syncAsk3()};
function syncAsk3(){
 const el=$('#askShow3');if(el){const html=askPanel3();if(el.dataset.html!==html){el.dataset.html=html;el.innerHTML=html}}
 const q=V.q;if(V.clue3&&q){const clueEl=$('blockquote',app)||$('.clue',app);if(clueEl)clueEl.textContent=q.body;else{let t=$('#clueText3');if(!t){app.insertAdjacentHTML('afterbegin','<p class="showClue3" id="clueText3"></p>');t=$('#clueText3')}if(t)t.textContent=q.body}}
 if(V.event3&&!V.event3.allowed&&V.me)$$('button,input,textarea',app).forEach(b=>{if(b.dataset.a!=='playSound3')b.disabled=true})
}
const oldUpdate3=UPDATE.ask;UPDATE.ask=function(){oldUpdate3();syncAsk3()};
const oldIntro3=PAGES.intro;PAGES.intro=function(){oldIntro3();if(V.wagerRound)app.insertAdjacentHTML('beforeend','<div class="showBanner3"><b>Final category</b><span>'+esc(V.finalCategory3)+'</span></div>')};
const oldReveal3=PAGES.reveal;PAGES.reveal=function(){oldReveal3();if(V.event3?.result)app.insertAdjacentHTML('afterbegin','<div class="showBanner3">'+esc(V.event3.result)+'</div>');if(V.commentary3)app.insertAdjacentHTML('beforeend','<p class="showQuote3">'+esc(V.commentary3)+'</p>')};
const oldFinal3=PAGES.final;PAGES.final=function(){oldFinal3();app.insertAdjacentHTML('beforeend','<div class="v2toolbar">'+btn2('shareResult3','Share result card','')+btn2('rivals3','Rivalry records','ghost')+'</div>')};
let sourceNode3=null,lastSpeech3='';
function stopSound3(){if(sourceNode3){try{sourceNode3.stop()}catch(e){}sourceNode3=null}}
const oldShow3=show;show=function(v){const prev=V;oldShow3(v);if(prev?.k!==v.k||v.paused)stopSound3();if(v.commentary3&&v.phase==='reveal'&&(H||v.screen)&&soundHere()&&window.speechSynthesis){const key=v.gameId+':'+v.k;if(key!==lastSpeech3){lastSpeech3=key;try{const u=new SpeechSynthesisUtterance(v.commentary3);u.lang='en-GB';u.rate=1.02;window.speechSynthesis.cancel();window.speechSynthesis.speak(u)}catch(e){}}}};
/* Original non-musical procedural Foley. No recordings or melodies. */
function soundSamples3(kind,seed,rate=22050){
 const duration=3.5,n=Math.floor(rate*duration),data=new Float32Array(n);let x=(seed||1)>>>0,slow=0,prev=0;
 function rand(){x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}
 function burst(t,starts,decay){let v=0;for(const s of starts){const d=t-s;if(d>=0&&d<.4)v+=Math.exp(-d*decay)}return Math.min(1,v)}
 const times=count=>Array.from({length:count},()=>.12+rand()*3.16).sort((a,b)=>a-b),keys=times(28),crackles=times(42),drops=times(6);
 for(let i=0;i<n;i++){const t=i/rate,r=rand()*2-1;slow=.985*slow+.015*r;const high=r-prev;prev=r;let v=0;
  switch(kind){
   case 0:v=.10*r+.22*high*(rand()>.96?1:0)+.60*slow;break;
   case 1:v=(.24*r+.9*Math.sin(t*2*Math.PI*115))*burst(t,[.45,.69,.93,2.02,2.26,2.5],27);break;
   case 2:v=.5*high*burst(t,keys,75);break;
   case 3:v=(.22*r+slow*1.6+.3*Math.sin(t*2*Math.PI*65))*burst(t,[.35,1,1.65,2.3,2.95],12);break;
   case 4:v=slow*3*(.25+.7*Math.sin(Math.PI*t/duration)**2)+r*.035;break;
   case 5:for(const d of drops){const z=t-d;if(z>=0&&z<.25)v+=.5*Math.sin(2*Math.PI*(770*z+400*z*z))*Math.exp(-z*35)}break;
   case 6:v=.06*slow+.68*high*burst(t,crackles,95);break;
   case 7:v=.24*r+.16*high;break;
   case 8:v=.65*high*burst(t,[.4,.65,1.05,1.9,2.2,2.55],35);break;
   case 9:v=.65*(r*.3+Math.sin(t*2*Math.PI*1300))*burst(t,[.25,1.25,2.25,3.25],120);break;
   case 10: v=(.30*Math.sin(2*Math.PI*(70*t+20*t*t))+.12*r)*(Math.sin(Math.PI*t/duration)**2)*(.5+.5*Math.sin(30*t));break;
   case 11:v=.14*r+.09*high+slow*.9+.21*high*burst(t,crackles,65);break;
  }data[i]=clamp(v,-.85,.85)*Math.min(1,t*20,(duration-t)*20);
 }return data;
}
Object.assign(ACT,{
 choice3:b=>tell({t:'choice3',k:V.k,v:V.event3?.kind==='heist'?b.dataset.v:+b.dataset.v}),
 roundVote3:b=>tell({t:'roundvote3',k:V.k,v:+b.dataset.v}),
 playSound3(){if(V?.phase!=='ask'||V.paused||!V.q?.media?.sound3)return;unlock();if(!ac)return toast('Audio is unavailable on this device.');stopSound3();try{const {kind,seed}=V.q.media.sound3,arr=soundSamples3(kind,seed),buf=ac.createBuffer(1,arr.length,22050);buf.copyToChannel(arr,0);const node=ac.createBufferSource(),gain=ac.createGain();node.buffer=buf;gain.gain.value=.85;node.connect(gain);gain.connect(ac.destination);sourceNode3=node;node.start();node.onended=()=>{if(sourceNode3===node)sourceNode3=null}}catch(e){toast('Could not play the sound. Try again.')}},
 rivals3(){const pairs=Object.values(store.get('rivals3',{pairs:{}}).pairs||{}).sort((a,b)=>b.games-a.games);modal2('Local rivalries',pairs.length?'<p class="hint">Head-to-head game wins recorded on this host device, matched by display name.</p>'+pairs.map(x=>'<div class="rival3"><b>'+esc(x.names[0])+'</b><strong>'+x.wins[0]+' – '+x.wins[1]+'</strong><b>'+esc(x.names[1])+'</b><small>'+x.games+' games · '+x.ties+' ties</small></div>').join(''):'<p>Complete multiplayer quizzes with the same names to build a rivalry record on this device.</p>')},
 shareResult3(){if(!V||V.phase!=='final')return;const list=V.players.slice().sort((a,b)=>b.score-a.score),me=list.find(p=>p.id===V.me)||list[0];if(!me)return;const rank=list.findIndex(x=>x.id===me.id)+1,canvas=document.createElement('canvas');canvas.width=1080;canvas.height=1080;const ctx=canvas.getContext('2d');if(!ctx)return toast('Result card unavailable');const grad=ctx.createLinearGradient(0,0,1080,1080);grad.addColorStop(0,'#0c3032');grad.addColorStop(1,'#071e24');ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1080);ctx.textAlign='center';ctx.fillStyle='#f5cd75';ctx.font='bold 48px system-ui';ctx.fillText('FULL MARKS',540,125);ctx.fillStyle='#fff';ctx.font='bold 76px system-ui';ctx.fillText(me.name,540,295,920);ctx.font='148px system-ui';ctx.fillStyle='#f5cd75';ctx.fillText(me.score.toLocaleString('en-GB'),540,490,920);ctx.font='42px system-ui';ctx.fillStyle='#fff';ctx.fillText('POINTS • '+rank+' / '+list.length,540,575);const awards=(V.awards||[]).filter(a=>a[1]===me.name).slice(0,3);ctx.font='bold 36px system-ui';awards.forEach((a,i)=>ctx.fillText(a[0],540,710+i*62,940));ctx.fillStyle='#9bc7bd';ctx.font='30px system-ui';ctx.fillText('bigd0205.github.io/Quiz',540,990);canvas.toBlob(async blob=>{if(!blob)return;const file=new File([blob],'full-marks-result.png',{type:'image/png'});if(navigator.canShare?.({files:[file]})){try{await navigator.share({title:'My Full Marks result',files:[file]});return}catch(e){if(e.name==='AbortError')return}}const a=document.createElement('a'),url=URL.createObjectURL(blob);a.href=url;a.download=file.name;a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)},'image/png')}
});
