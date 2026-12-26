/* Full Marks 2: host and player experience. */
const PREF2=()=>({theme:'pub',vibration:false,avatar:'',...store.get('preferences-v2',{})});
function applyTheme2(){document.body.dataset.theme=PREF2().theme}
const nav2=()=>'<nav class="v2nav" aria-label="Full Marks"><button data-a="home">Home</button><button data-a="profile2">My stats</button><button data-a="league2">Leagues</button><button data-a="library2">Quiz library</button><button data-a="prefs2">Settings</button></nav>';
const title2=(k,t,sub='')=>'<header class="v2pagehead"><span class="v2eyebrow">'+esc(k)+'</span><h1>'+esc(t)+'</h1>'+(sub?'<p class="hint">'+esc(sub)+'</p>':'')+'</header>';
const btn2=(a,t,cls='ghost',more='')=>'<button type="button" class="btn '+cls+'" data-a="'+a+'" '+more+'>'+esc(t)+'</button>';
function staticPage2(cls,html){V=null;shown=-1;bar.innerHTML='';ctl.innerHTML='';ctl.dataset.h='';document.body.classList.remove('screen');setPage(cls,html+nav2())}
const oldHome2=home;
home=function(msg,code){
  applyTheme2();oldHome2(msg,code);
  const hero=$('.hero');if(hero)hero.innerHTML='<div class="v2wordmark"><span class="v2mark">✓</span><span>FULL MARKS</span><span class="v2version">'+VERSION2+'</span></div><h1>Full Marks<span>.</span></h1><p>Fresh questions. Proper quiz nights.</p>';
  const two=$('.two',app);if(two){
    two.insertAdjacentHTML('afterend','<section class="v2quick"><button class="tile2 daily2" data-a="daily2"><small>'+esc(new Date().toLocaleDateString('en-GB',{day:'numeric',month:'long'}))+'</small><b>Daily challenge</b><span>Ten fresh questions</span></button><button class="tile2" data-a="solo2"><small>PLAY AT YOUR PACE</small><b>Solo play</b><span>Choose rounds and test yourself</span></button></section>');
    const first=two.querySelector('.panel');if(first&&first.querySelector('[data-m=shared]'))first.classList.add('hostcard2');
  }
  const foot=$('.small',app);if(foot)foot.insertAdjacentHTML('beforebegin',nav2());
  app.insertAdjacentHTML('beforeend','<p class="small">No accounts. Scores and settings stay on this device.</p><button class="btn ghost slim" data-a="restore2">Restore a host checkpoint</button>');
};
const oldStartHost2=startHost;
startHost=function(mode,name){
  const stored=store.get('settings',{});const s={...DEFAULTS,...stored,mode,custom:custom2()};
  delete s.offlineBank;
  if(mode==='solo'){s.rounds=s.rounds.filter(x=>!ROUNDS[x]?.min);if(!s.rounds.length)s.rounds=['curated'];s.gameMode='classic';s.locked=true;s.speed=false;s.auto=false;s.tactics=false;s.practice=false;s.finale=false}
  H=new Host(s);V=null;shown=-1;
  if(mode!=='shared')H.join('host',{name:name||store.get('name','You')||'You',avatar:PREF2().avatar});
  H.boot();
};
const baseDrawSettings2=drawSettings;
const MODE2={
 quickfire:{name:'Quickfire',rounds:['curated'],per:10,auto:true,speed:true,tactics:false,finale:false},
 classic:{name:'Classic pub quiz',rounds:['trivia','picture','music','closest','bluff','reveal'],per:5,auto:true,speed:false,tactics:false,finale:false},
 party:{name:'Party night',rounds:['draw','survey','bluff','emoji','connection','memory'],per:4,auto:true,speed:true,tactics:true,finale:true},
 teams:{name:'Team battle',rounds:['trivia','connection','top10','map','eliminator'],per:4,auto:true,speed:false,tactics:true,finale:true},
 survival:{name:'Survival',rounds:['curated','higher','connection','eliminator'],per:8,auto:true,speed:false,tactics:true,finale:false},
 specialist:{name:'Specialist subject',rounds:['topic','curated'],per:5,auto:false,speed:false,tactics:false,finale:false}
};
function chooseMode2(k){const s=H.G.settings,m=MODE2[k];if(!m)return;s.gameMode=k;Object.assign(s,{rounds:[...m.rounds],per:m.per,auto:m.auto,speed:m.speed,tactics:m.tactics,finale:m.finale,counts:{}});if(k==='specialist'&&!s.topic)s.topic='Scotland';if(s.mode==='solo')s.rounds=s.rounds.filter(r=>!ROUNDS[r]?.min);saveSet(true)}
drawSettings=function(){
  if(!H||!$('#settings'))return;
  baseDrawSettings2();
  const s=H.G.settings,e=$('#settings'),mode=s.mode==='solo'?'Solo play':'Multiplayer';
  const selector='<section class="v2section"><div class="v2sectionhead"><h2>Game format</h2><span class="small">'+mode+'</span></div><div class="modegrid">'+Object.entries(MODE2).map(([k,v])=>'<button class="mode2 '+(s.gameMode===k?'chosen':'')+'" data-a="mode2" data-key="'+k+'"><b>'+esc(v.name)+'</b><span>'+({quickfire:'10 quick questions',classic:'Traditional quiz',party:'Laughs and surprises',teams:'Two teams, one winner',survival:'Three lives each',specialist:'A topic of your choice',gameshow:'Challenges, chaos and a finale'}[k])+'</span></button>').join('')+'</div></section>';
  e.insertAdjacentHTML('afterbegin',selector);
  const roundTitle=$$('h2',e).find(x=>x.textContent==='Rounds');if(roundTitle){const next=roundTitle.nextElementSibling;roundTitle.insertAdjacentHTML('afterend','<div class="v2toolbar">'+btn2('custom2','Write questions','ghost slim')+btn2('templateSave2','Save setup','ghost slim')+btn2('templateLoad2','Load setup','ghost slim')+'</div>')}
  const grid=$('.rounds',e);if(grid){[...grid.children].forEach(b=>{const k=b.dataset.r;if(!PUBLIC_ROUNDS2.includes(k)||s.mode==='solo'&&ROUNDS[k]?.min)b.remove();else {b.title=ROUNDS[k].b;if(k==='custom'&&!custom2().length)b.classList.add('dim2')}});grid.classList.add('roundgrid2')}
  const types=(s.rounds||[]).filter(x=>PUBLIC_ROUNDS2.includes(x)&&ROUNDS[x]);
  const qcounts='<details class="v2details" open><summary>Round order & length <span>'+types.length+' rounds</span></summary><div class="ordered2">'+types.map((r,i)=>'<div class="orderedrow2" draggable="true" data-round="'+r+'"><span class="grip2" aria-hidden="true">⋮⋮</span><span class="ordno2">'+(i+1)+'</span><b>'+esc(ROUNDS[r].t)+'</b><input type="number" min="1" max="15" step="1" data-count="'+r+'" aria-label="Questions in '+esc(ROUNDS[r].t)+'" value="'+(s.counts?.[r]||s.per)+'" title="Questions in round"><button class="tiny2" data-a="move2" data-r="'+r+'" data-d="-1" '+(!i?'disabled':'')+' aria-label="Move up">↑</button><button class="tiny2" data-a="move2" data-r="'+r+'" data-d="1" '+(i===types.length-1?'disabled':'')+' aria-label="Move down">↓</button></div>').join('')+'</div><p class="hint">Drag or use the arrows to reorder. Drawing depends on player numbers.</p></details>';
  const checks=(k,label)=>'<label class="check"><input type="checkbox" data-v2="'+k+'" '+(s[k]?'checked':'')+'><span>'+label+'</span></label>';
  const dif='<div class="v2line"><label>Difficulty<select data-v2="difficulty">'+[['mixed','Mixed'],['easy','Easy'],['medium','Medium'],['hard','Hard'],['expert','Expert']].map(([k,t])=>'<option value="'+k+'" '+(s.difficulty===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label>Private league (optional)<input data-v2="league" maxlength="32" placeholder="e.g. Friday night" value="'+esc(s.league||'')+'"></label></div>';
  const cats='<p class="hint">Categories for Pub Classics and General Knowledge. Leave all unselected for mixed topics.</p><div class="v2chips">'+CATEGORIES2.map(c=>'<label class="check"><input type="checkbox" data-category="'+esc(c)+'" '+' '+((s.categories||[]).includes(c)?'checked':'')+'><span>'+esc(c==='Film & TV'?'Hollywood films':c)+'</span></label>').join('')+'</div>';
  e.insertAdjacentHTML('beforeend',qcounts+'<details class="v2details"><summary>Question quality & categories</summary>'+dif+cats+'<p class="hint">Questions are generated live. Internet access is required.</p>'+'</details><details class="v2details" open><summary>Game rules</summary>'+checks('tactics','Tactical cards (three per player)')+checks('finale','Final wager round')+checks('practice','Start with an unscored practice question')+'<p class="hint">Players may reconnect once play begins. New players cannot enter an active game.</p></details><div class="v2toolbar">'+(s.mode==='solo'?'':btn2('lock2',H.G.locked?'Unlock room':'Lock room','ghost slim'))+btn2('full2','Full screen','ghost slim')+btn2('checkpoint2','Save checkpoint','ghost slim')+'</div>');
  const mins=Math.max(1,Math.round(types.reduce((a,r)=>a+((s.counts?.[r]||s.per)*(r==='bluff'?1.7:r==='draw'?1.4:r==='memory'?0.85:.65)*s.pace+.4),0)+(s.finale?1:0)+(s.practice?0.5:0)));
  const old=$$('.hint',e).find(x=>x.textContent.startsWith('Rounds play'));if(old)old.textContent=types.reduce((a,r)=>a+(s.counts?.[r]||s.per),0)+' questions planned · around '+mins+' min';
  const start=$('#startbtn');if(start)start.textContent=s.mode==='solo'?'Start solo quiz':'Start quiz';
};
const baseLobbyPage2=PAGES.lobby;
PAGES.lobby=function(){baseLobbyPage2();if(H&&H.G.settings.mode==='solo'){
  const ticket=$('.ticket');if(ticket)ticket.innerHTML='<div><p class="v2eyebrow">Solo session</p><h1>Your quiz, your pace.</h1><p class="hint">Choose your rounds then start. No room connection is needed.</p></div>';
  document.body.classList.remove('screen');
}if(H){app.classList.add('hostlobby2');const go=$('.go');if(go)go.classList.add('stickygo2')}};
const oldUpdateLobby2=UPDATE.lobby;
UPDATE.lobby=function(){
  oldUpdateLobby2();if(!V)return;
  if($('#plist')){$('#plist').innerHTML=V.players.map(p=>'<div class="pl player2">'+mat(p)+'<span>'+esc(p.avatar?p.avatar+' '+p.name:p.name)+(V.gameMode==='teams'?'<small class="team2 team-'+p.team+'">Team '+p.team+'</small>':'')+(p.subject?'<small>'+esc(p.subject)+'</small>':'')+(p.jr?'<small>Junior</small>':'')+(p.on?'':'<small>Away</small>')+'</span>'+(H&&V.gameMode==='teams'?btn2('team2','Switch','ghost slim','data-id="'+esc(p.id)+'"'):'')+(H&&p.id!=='host'?'<button class="x" data-a="kick" data-id="'+esc(p.id)+'" aria-label="Remove '+esc(p.name)+'">×</button>':'')+'</div>').join('')}
  if(V.gameMode==='specialist'&&V.me&&!$('#subjectInput2')){const p=byId(V.me);const el=document.querySelector('#plist');if(el)el.insertAdjacentHTML('afterend','<div class="v2toolbar" id="subjectBox2"><label>Your specialist subject<input id="subjectInput2" maxlength="50" placeholder="e.g. Celtic FC" value="'+esc(p?.subject||'')+'"></label>'+btn2('subject2','Nominate subject','ghost slim')+'</div>')}
  if(V.gameMode!=='specialist')$('#subjectBox2')?.remove();
  if(H&&H.G.settings.mode==='solo'&&$('#starthint'))$('#starthint').textContent='Fresh questions and media are loaded from online sources.';
  if(H&&$('#net')&&H.G.settings.mode==='solo')$('#net').hidden=true;
  if(H&&$('#who')&&H.G.locked)$('#who').textContent+=' · room locked';
};
const oldBar2=drawBar;
drawBar=function(){oldBar2();if(!V)return;
  if(V.me){const me=byId(V.me);if(me&&V.gameMode==='survival'&&V.phase!=='lobby')bar.insertAdjacentHTML('beforeend','<span class="life2" aria-label="'+me.lives+' lives">'+('♥'.repeat(me.lives)||'Out')+'</span>');if(me&&V.gameMode==='teams')bar.insertAdjacentHTML('beforeend','<span class="team2 team-'+esc(me.team)+'">Team '+esc(me.team)+'</span>')}
  if(H?.G?.settings?.mode==='solo')$('.where',bar).textContent=V.round&&V.qi>=0&&V.phase!=='board'?V.round.title+' · '+(V.qi+1)+'/'+V.round.n:V.phase==='board'?'Round '+(V.ri+1)+' of '+V.total:'Solo quiz';
};
const oldCtl2=drawCtl;
drawCtl=function(){oldCtl2();if(!V)return;
  if(H&&V.phase==='sourceerror'){ctl.innerHTML='<div class="hostctl">'+btn2('retryRound2','Retry round','')+btn2('skipRound2','Skip round','ghost')+btn2('end','End quiz','ghost')+'</div>';ctl.dataset.h='sourceerror';return}
  if(H&&!['lobby','final','loading'].includes(V.phase)){
    if(!$('#hostExtra2',ctl))ctl.insertAdjacentHTML('beforeend','<div class="hostctl" id="hostExtra2">'+btn2('hostTools2','Quizmaster','ghost slim')+'</div>');
    const next=$('[data-a=next]',ctl);if(next&&['ask','memory','vote','pick'].includes(V.phase)){next.dataset.a='skip2';next.textContent='Skip question'}
  }
  if(H&&V.phase==='intro'&&V.round?.warn&&!$('[data-a=retryRound2]',ctl))ctl.insertAdjacentHTML('beforeend',btn2('retryRound2','Try for more questions','ghost slim'));
  if(H&&V.phase==='memory'&&!$('[data-a=skip2]',ctl))ctl.insertAdjacentHTML('afterbegin',btn2('skip2','Skip question','ghost slim'));
};
const oldIntro2=PAGES.intro;
PAGES.sourceerror=function(){setPage('center','<p class="count">Round '+(V.ri+1)+' of '+V.total+'</p><h1>'+esc(V.title)+'</h1><p class="msg">'+esc(V.sourceError)+'</p><p class="hint">'+(H?'Retry the round, or skip it and carry on.':'Waiting for the host to retry or skip this round.')+'</p>')};
UPDATE.sourceerror=()=>{};
PAGES.intro=function(){oldIntro2();if(V.wagerRound&&V.me){$('#jk').hidden=true;app.insertAdjacentHTML('beforeend','<div class="panel wager2"><h2>Choose your wager</h2><p class="hint">Risk a share of your score. A correct answer wins your stake; a wrong answer loses it.</p><div class="v2toolbar">'+[0,10,25,50,75,100].map(x=>btn2('wager2',x+'%',x===V.wager?'':'ghost','data-v="'+x+'"')).join('')+'</div></div>')}};
const oldUpdateIntro2=UPDATE.intro;
UPDATE.intro=function(){oldUpdateIntro2();if(V.wagerRound||V.round?.type==='practice'||V.gameMode==='daily'){if($('#jk'))$('#jk').hidden=true}$$('[data-a=wager2]').forEach(b=>b.classList.toggle('ghost',+b.dataset.v!==V.wager))};
PAGES.memory=function(){setPage('ask memory2',timeBar()+'<h1 class="q">Remember these nine objects</h1><p class="hint">Look closely. A question follows when the timer ends.</p>'+memoryGrid2(V.q.memory))};
function memoryGrid2(arr){return'<div class="memorygrid2" role="img" aria-label="Nine objects in a three by three grid">'+(arr||[]).map(x=>'<div>'+esc(x)+'</div>').join('')+'</div>'}
const oldAskMc2=ASK.mc;
ASK.mc=function(q){const hidden=new Set([V.hide,V.retry,...(V.hiddenChoices||[])]);return head(q,media(q))+'<div class="opts'+(q.opts.some(o=>o.length>34)?' long':'')+'">'+q.opts.map((o,i)=>'<button class="opt o'+i+(hidden.has(i)?' gone':'')+'" data-a="opt" data-i="'+i+'"'+(V.screen||hidden.has(i)||V.eliminated?' disabled':'')+'><b>'+KEYS[i]+'</b><span>'+esc(o)+'</span></button>').join('')+'</div>'+watch()+strip()};
ASK.survey=function(q){return head(q)+'<p class="hint">Which answer do you think most players will pick?</p>'+q.opts.map((o,i)=>'<button class="opt o'+i+'" data-a="opt" data-i="'+i+'"'+(V.screen?' disabled':'')+'><b>'+KEYS[i]+'</b><span>'+esc(o)+'</span></button>').join('')+watch()+strip()};
ASK.multi=function(q){local.multi=[];return head(q)+'<p class="hint">Pick all correct choices, then lock them in.</p><div class="opts">'+q.opts.map((o,i)=>'<button class="opt o'+(i%4)+'" data-a="multi2" data-i="'+i+'" aria-pressed="false" '+(V.screen?'disabled':'')+'><b>'+KEYS[i]+'</b><span>'+esc(o)+'</span></button>').join('')+'</div>'+(V.screen?watch():btn2('multiSend2','Lock in selections','','id="multiSend2" disabled'))+strip()};
ASK.list=function(q){return head(q)+'<p class="hint">Separate each answer with a comma or a new line.</p>'+(V.screen?watch():'<form id="listform2"><label>Your answers<textarea id="listinput2" maxlength="350" rows="5" placeholder="Answer 1, Answer 2…"></textarea></label><button class="btn" id="listSend2">Lock in answers</button></form>')+strip()};
function cardPanel2(){
 if(!V?.tactics||!V.me||V.screen||V.eliminated||V.mine!==undefined||V.gameMode==='daily'||V.round?.type==='practice')return '';
 const q=V.q,cards=V.cards||[];
 if(V.card)return '<div class="v2cardnote">Card played: '+esc(CARD2[V.card]?.[0]||V.card)+'</div>';
 if(cards.length>=3)return '';
 return '<details class="tactics2"><summary>Play a tactical card <span>'+(3-cards.length)+' left</span></summary><div class="v2cardgrid">'+Object.entries(CARD2).filter(([k])=>!cards.includes(k)&&(!['fifty','second'].includes(k)||q.type==='mc'&&q.opts.length>=3)&&(k!=='bank'||V.round?.type==='finale')&&(k!=='comeback'||(byId(V.me)?.score||0)<Math.max(...V.players.map(p=>p.score)))).map(([k,v])=>'<button class="card2" data-a="card2" data-card="'+k+'"><b>'+esc(v[0])+'</b><small>'+esc(v[1])+'</small></button>').join('')+'</div></details>';
}
const oldAskPage2=PAGES.ask;
PAGES.ask=function(){oldAskPage2();if(V.eliminated){$$('button,input,textarea',app).forEach(x=>x.disabled=true);app.insertAdjacentHTML('beforeend','<p class="msg">Out of lives. Watch the rest of the game.</p>')}app.insertAdjacentHTML('beforeend','<div id="cards2">'+cardPanel2()+'</div>');if(V.q.category)app.insertAdjacentHTML('afterbegin','<p class="v2eyebrow">'+esc(V.q.category)+'</p>')};
const oldUpdateAsk2=UPDATE.ask;
UPDATE.ask=function(){
  if(V.q?.type==='multi'||V.q?.type==='list'||V.q?.type==='survey'){
    const st=$('#strip');if(st)st.innerHTML=stripIn();
    if(V.mine!==undefined){$$('button,input,textarea',app).forEach(b=>b.disabled=true);if(!$('#locked'))app.insertAdjacentHTML('beforeend',locked())}
  }else oldUpdateAsk2();
  if(V.q?.type==='mc'){
    const hides=new Set([V.hide,V.retry,...(V.hiddenChoices||[])]);
    $$('.opt',app).forEach((b,i)=>{if(hides.has(i)){b.classList.add('gone');b.classList.remove('picked');b.disabled=true}else if(V.mine===undefined&&!V.screen&&!V.eliminated){b.disabled=false;if(V.retry!==undefined)b.classList.remove('picked')}})
  }
  const c=$('#cards2');if(c){const open=c.querySelector('details')?.open,newHtml=cardPanel2();if(c.dataset.html!==newHtml){c.dataset.html=newHtml;c.innerHTML=newHtml;if(open&&c.querySelector('details'))c.querySelector('details').open=true}}
};
UPDATE.vote=UPDATE.ask;UPDATE.memory=()=>{};
const oldRevealPage2=PAGES.reveal;
PAGES.reveal=function(){
 const q=V.q,R=V.res||{},me=R[V.me],typ=q.type;
 if(['list','multi','survey'].includes(typ)){
  let b=head(q);
  if(typ==='list'){b+='<div class="v2answergrid">'+q.answers.map(x=>'<div>'+esc(cap(x.split('|')[0]))+'</div>').join('')+'</div>'}
  else if(typ==='multi')b+='<div class="opts">'+q.opts.map((x,i)=>'<div class="opt '+(q.corrects.includes(i)?'right':'wrong')+'"><b>'+(q.corrects.includes(i)?'✓':'×')+'</b><span>'+esc(x)+'</span></div>').join('')+'</div>';
  else b+='<div class="poll2">'+q.opts.map((x,i)=>'<div class="pollrow2"><span>'+esc(x)+'</span><div><i style="width:'+Math.round(100*(q.counts?.[i]||0)/Math.max(1,...(q.counts||[])))+'%"></i></div><b>'+(q.counts?.[i]||0)+'</b>'+(q.winners?.includes(i)?'<span class="pollwin2">Top</span>':'')+'</div>').join('')+'</div>';
  const result='<ol class="res">'+Object.keys(R).map(id=>'<li>'+mat(byId(id)||{name:'?',col:'#ccc'},'s')+'<span>'+esc(nm(id))+(typ==='list'?' · '+(R[id].n||0)+' / 10':'')+'</span><b>'+(R[id].pts>=0?'+':'')+R[id].pts+'</b></li>').join('')+'</ol>';
  setPage('ask reveal','<p class="verdict">'+(me?esc(me.ok?'Correct!':me.pts?'Some points':'No points')+' <b>'+(me.pts>=0?'+':'')+me.pts+'</b>':'Round results')+'</p>'+b+result+'<p class="note">'+esc(q.note||'')+'</p>'+timeBar());
 }else oldRevealPage2();
 if(q.memory)app.insertAdjacentHTML('beforeend',memoryGrid2(q.memory));
 if(me&&me.pts<0)app.insertAdjacentHTML('afterbegin','<p class="msg">Points lost: '+Math.abs(me.pts)+'</p>');
 if(me?.bet!==undefined)app.insertAdjacentHTML('beforeend','<p class="hint">Your wager: '+me.bet.toLocaleString('en-GB')+' points.</p>');
 if(q.mediaCredit?.url)app.insertAdjacentHTML('beforeend','<p class="small">Image: <a href="'+safeUrl(q.mediaCredit.url)+'" target="_blank" rel="noopener noreferrer">'+esc(q.mediaCredit.name)+'</a></p>');
 if(V.me)app.insertAdjacentHTML('beforeend',btn2('report2','Flag this question','ghost slim'));
 if(PREF2().vibration&&navigator.vibrate&&V.me)navigator.vibrate(me?.ok?35:[45,60,45]);
};
function teamScores2(){return ['A','B'].map(t=>({team:t,score:V.players.filter(p=>p.team===t).reduce((a,p)=>a+p.score,0),n:V.players.filter(p=>p.team===t).length})).sort((a,b)=>b.score-a.score)}
function teamMarkup2(){const teams=teamScores2();return '<section class="panel teamboard2"><h2>'+(V.phase==='final'?teams[0].score===teams[1].score?'Teams tied':'Team '+teams[0].team+' wins':'Team standings')+'</h2><div class="teamgrid2">'+teams.map(t=>'<div class="team-'+t.team+'"><small>Team '+t.team+' · '+t.n+' players</small><b>'+t.score.toLocaleString('en-GB')+'</b></div>').join('')+'</div></section>'}
const oldBoard2=PAGES.board;
PAGES.board=function(){oldBoard2();if(V.gameMode==='teams')app.insertAdjacentHTML('afterbegin',teamMarkup2());if(V.gameMode==='survival')app.insertAdjacentHTML('beforeend','<div class="panel">'+V.players.map(p=>'<p>'+esc(p.name)+' · '+('♥'.repeat(p.lives)||'Eliminated')+'</p>').join('')+'</div>')};
const oldFinal2=PAGES.final;
PAGES.final=function(){oldFinal2();recordProfile2();if(V.gameMode==='teams'){app.insertAdjacentHTML('afterbegin',teamMarkup2());$('.final>h1',app).textContent='Individual standings'}if(V.gameMode==='daily')app.insertAdjacentHTML('afterbegin','<p class="v2eyebrow">Daily challenge · '+esc(V.day)+'</p>');if(H?.G.settings.mode==='solo'){const go=$('.go',app);if(go)go.insertAdjacentHTML('beforeend',btn2('soloExit2','My stats','ghost'))}
 if(V.skippedRounds?.length)app.insertAdjacentHTML('beforeend','<section class="panel"><h2>Rounds not played</h2>'+V.skippedRounds.map(r=>'<p>'+esc(r.title)+': '+esc(r.reason)+'</p>').join('')+'</section>');
 if(V.me&&V.history?.length)app.insertAdjacentHTML('beforeend','<details class="v2details"><summary>Your result breakdown</summary>'+V.history.map(h=>'<div class="historyrow2"><span>'+esc(h.text)+'</span><b>'+(h.result?.pts>=0?'+':'')+(h.result?.pts??0)+'</b></div>').join('')+'</details>');
 if(H)app.insertAdjacentHTML('beforeend','<div class="v2toolbar">'+btn2('results2','Export scores','ghost slim')+btn2('reports2','Question reports ('+(H.G.reports||[]).length+')','ghost slim')+'</div>');
};
const oldShow2=show;
show=function(v){oldShow2(v);if(v.phase==='final')recordProfile2()};
Object.assign(PRE,{quick:['curated','higher','emoji'],classic:MODE2.classic.rounds,party:MODE2.party.rounds,showbiz:['celeb','movie','music','picture','news'],all:PUBLIC_ROUNDS2.filter(x=>!['topic','custom'].includes(x))});
ACT.preset=function(b){
 const k=b.dataset.p,s=H.G.settings;if(!PRE[k])return;
 // Round presets are separate from elimination/specialist game formats.
 s.gameMode='classic';s.rounds=[...PRE[k]];s.counts={};
 if(k==='all'){s.tactics=false;s.finale=false;s.practice=false}
 if(s.mode==='solo')s.rounds=s.rounds.filter(x=>!ROUNDS[x]?.min);
 saveSet(true);
};
function download2(filename,value,type='application/json'){
 const data=typeof value==='string'?value:JSON.stringify(value,null,2),url=URL.createObjectURL(new Blob([data],{type}));const a=document.createElement('a');a.href=url;a.download=filename;a.click();setTimeout(()=>URL.revokeObjectURL(url),3000)
}
function fileInput2(cb){const el=document.createElement('input');el.type='file';el.accept='.json,application/json';el.onchange=async()=>{try{const f=el.files?.[0];if(!f)return;if(f.size>4000000)throw Error('File too large');cb(JSON.parse(await f.text()))}catch(e){toast('Could not import that Full Marks file.')}};el.click()}
function modal2(title,html){document.querySelector('#dialog2')?.remove();const d=document.createElement('dialog');d.id='dialog2';d.innerHTML='<div class="dialoghead2"><h2>'+esc(title)+'</h2><button class="icon" aria-label="Close" data-a="closeModal2">×</button></div><div class="dialogbody2">'+html+'</div>';document.body.append(d);d.showModal();return d}
function closeModal2(){const d=$('#dialog2');if(d){d.close();d.remove()}}
function profileData2(){return store.get('profile-v2',{games:[],daily:{}})}
function recordProfile2(){
  if(!V?.me||V.phase!=='final'||!V.gameId)return;
  const me=byId(V.me),d=profileData2();if(!me||d.games.some(g=>g.id===V.gameId))return;
  const best=Math.max(...V.players.map(p=>p.score)),win=V.players.length>1&&(V.gameMode==='teams'?teamScores2().filter(t=>t.score===teamScores2()[0].score).some(t=>t.team===me.team):V.gameMode==='survival'?ranked().find(p=>p.id===me.id)?.place===1:me.score===best);
  d.games.unshift({id:V.gameId,date:new Date().toISOString(),day:V.day,name:me.name,mode:V.gameMode,score:me.score,win,stats:me.stats||{},place:ranked().find(p=>p.id===me.id)?.place||1});d.games=d.games.slice(0,100);
  if(V.gameMode==='daily'){const x=d.daily[V.day];if(x===undefined)d.daily[V.day]=me.score}
  store.set('profile-v2',d);
}
function saveLeague2(g){
  const name=(g.settings.league||'').trim();if(!name||!g.gameId||['__proto__','constructor','prototype'].includes(name))return;
  const data=store.get('leagues-v2',{}),list=data[name]||(data[name]=[]);
  if(list.some(x=>x.id===g.gameId))return;
  const players=Object.values(g.players).map(p=>({name:p.name,score:p.score,team:p.team,stats:p.stats,lives:p.lives}));list.unshift({id:g.gameId,at:new Date().toISOString(),mode:g.settings.gameMode,players});data[name]=list.slice(0,100);store.set('leagues-v2',data)
}
function profilePage2(){
 const d=profileData2(),gs=d.games,cat={};let right=0,attempts=0,wins=0,best=0;
 gs.forEach(g=>{right+=g.stats.right||0;attempts+=g.stats.attempted||0;wins+=g.win?1:0;best=Math.max(best,g.score);for(const [c,r] of Object.entries(g.stats.categories||{})){const x=cat[c]||(cat[c]={right:0,n:0});x.right+=r.right;x.n+=r.n}});
 const ach=[['First quiz',gs.length>=1,'🎯'],['Quiz regular',gs.length>=10,'🔥'],['Winner',wins>=1,'🏆'],['Sharp shooter',attempts>=10&&right/attempts>=.8,'🎖'],['Daily regular',Object.keys(d.daily).length>=5,'📅'],['Five figures',best>=10000,'⭐']];
 staticPage2('profile2',title2('Player profile',store.get('name','')||'Your statistics','Local history from this browser.')+'<div class="statgrid2">'+[['Games',gs.length],['Wins',wins],['Accuracy',attempts?Math.round(100*right/attempts)+'%':'None yet'],['Best score',best.toLocaleString('en-GB')]].map(([k,v])=>'<div class="stat2"><small>'+esc(k)+'</small><b>'+esc(v)+'</b></div>').join('')+'</div><section class="panel"><h2>Category performance</h2>'+ (Object.entries(cat).length?Object.entries(cat).sort((a,b)=>b[1].n-a[1].n).map(([k,r])=>'<div class="perf2"><span>'+esc(k)+'</span><div><i style="width:'+Math.round(100*r.right/Math.max(1,r.n))+'%"></i></div><b>'+Math.round(100*r.right/Math.max(1,r.n))+'%</b></div>').join(''):'<p class="hint">Complete a quiz to see your category performance.</p>')+'</section><section class="panel"><h2>Achievements</h2><div class="achgrid2">'+ach.map(([t,ok,i])=>'<div class="'+(ok?'':'dim2')+'"><span>'+i+'</span><b>'+esc(t)+'</b><small>'+(ok?'Unlocked':'Not yet')+'</small></div>').join('')+'</div></section><section class="panel"><h2>Recent games</h2>'+(gs.length?gs.slice(0,20).map(g=>'<div class="historyrow2"><span>'+esc(g.mode)+' · '+esc(g.day||g.date.slice(0,10))+'</span><b>'+g.score.toLocaleString('en-GB')+'</b></div>').join(''):'<p class="hint">No completed games yet.</p>')+'<div class="v2toolbar">'+btn2('exportProfile2','Export history','ghost slim')+btn2('importProfile2','Import history','ghost slim')+'</div></section>');
}
function leaguePage2(){
 const data=store.get('leagues-v2',{});staticPage2('league2',title2('Private leagues','League tables','Results of hosted games saved on this device. Set a league name when creating a room.')+(Object.keys(data).length?Object.entries(data).map(([name,games])=>{const agg={};games.forEach(g=>g.players.forEach(p=>{const k=plain(p.name),r=agg[k]||(agg[k]={name:p.name,score:0,games:0,wins:0});r.score+=p.score;r.games++;if(p.score===Math.max(...g.players.map(x=>x.score)))r.wins++}));return '<section class="panel"><h2>'+esc(name)+'</h2><p class="hint">'+games.length+' quiz nights · ranked by total points</p>'+Object.values(agg).sort((a,b)=>b.score-a.score).map((x,i)=>'<div class="historyrow2"><span>'+(i+1)+'. '+esc(x.name)+' · '+x.games+' games, '+x.wins+' wins</span><b>'+x.score.toLocaleString('en-GB')+'</b></div>').join('')+'</section>'}).join(''):'<section class="panel"><h2>No league results yet</h2><p class="hint">Name your league in host settings. Each completed quiz adds its scores to that league.</p></section>')+'<div class="v2toolbar">'+btn2('exportLeagues2','Export leagues','ghost')+btn2('importLeagues2','Import leagues','ghost')+'</div>')
}
function libraryPage2(){const list=store.get('templates-v2',[]);staticPage2('library2',title2('Quiz library','Your saved quizzes','Create question packs and reuse your favourite setups.')+'<section class="panel"><h2>Your custom questions</h2><p>'+custom2().length+' custom questions</p>'+btn2('custom2','Manage questions','')+'</section><section class="panel"><h2>Saved quiz setups</h2>'+(list.length?list.map((t,i)=>'<div class="historyrow2"><span>'+esc(t.name)+' · '+(t.settings.rounds||[]).length+' rounds</span><button class="btn ghost slim" data-a="libraryRun2" data-i="'+i+'">Host</button><button class="tiny2" data-a="templateDelete2" data-i="'+i+'" aria-label="Delete saved setup">×</button></div>').join(''):'<p class="hint">Save a setup from the host lobby.</p>')+'<div class="v2toolbar">'+btn2('exportTemplates2','Export setups','ghost slim')+btn2('importTemplates2','Import setups','ghost slim')+'</div></section>')}
function prefPage2(){const p=PREF2();staticPage2('prefs2',title2('Preferences','Make it yours','Changes apply on this device.')+'<section class="panel"><label>Display name<input id="name2" value="'+esc(store.get('name',''))+'" maxlength="16"></label><label>Player avatar<select id="avatar2">'+['','🦊','🐶','🐱','🦉','🦁','🐸','🦄','🐼','⭐','🧠','🏆','⚡'].map(a=>'<option value="'+a+'" '+(p.avatar===a?'selected':'')+'>'+(a||'Initials')+'</option>').join('')+'</select></label><label>Theme<select id="theme2">'+[['pub','Classic pub'],['night','Late night'],['christmas','Christmas'],['halloween','Halloween'],['contrast','High contrast']].map(([k,t])=>'<option value="'+k+'" '+(p.theme===k?'selected':'')+'>'+t+'</option>').join('')+'</select></label><label class="check"><input id="vibrate2" type="checkbox" '+(p.vibration?'checked':'')+'>Vibrate on answer reveal (where supported)</label>'+btn2('savePrefs2','Save settings','')+btn2('full2','Full screen','ghost')+'<p class="hint">To install Full Marks, use your browser’s Add to Home Screen or Install option when available.</p></section>')}
function customModal2(){
 const list=custom2();modal2('Write your own questions','<form id="customform2" class="customform2"><label>Question<textarea id="customText2" required rows="2" maxlength="250"></textarea></label><label>Correct answer<input id="customRight2" required maxlength="100"></label><label>Wrong answer 1<input id="customWrong12" required maxlength="100"></label><label>Wrong answer 2<input id="customWrong22" required maxlength="100"></label><label>Wrong answer 3<input id="customWrong32" required maxlength="100"></label><label>Explanation (optional)<textarea id="customNote2" maxlength="250" rows="2"></textarea></label><button class="btn">Add question</button></form><h2>Saved questions ('+list.length+')</h2><div class="customlist2">'+list.map((q,i)=>'<div class="historyrow2"><span>'+esc(q.text)+'</span><button class="tiny2" data-a="customDelete2" data-i="'+i+'" aria-label="Delete question">×</button></div>').join('')+'</div><div class="v2toolbar">'+btn2('customExport2','Export pack','ghost slim')+btn2('customImport2','Import pack','ghost slim')+'</div>');
}
function setCustom2(items){const clean=items.filter(questionValid2).filter(q=>q.type==='mc').slice(0,500).map(q=>({type:'mc',text:String(q.text).slice(0,250),opts:q.opts.map(t=>t.slice(0,100)),c:q.c,note:String(q.note||'').slice(0,250),category:'Custom',key:'custom:'+plain(q.text)}));store.set('custom-v2',clean);if(H){H.G.settings.custom=clean;if(H.G.phase==='lobby')saveSet(true)}}
function cleanSettings2(s){const out={...DEFAULTS};if(!s||typeof s!=='object')return out;for(const k of ['audience','difficulty','topic','league','gameMode'])if(typeof s[k]==='string')out[k]=s[k].slice(0,60);out.rounds=Array.isArray(s.rounds)?[...new Set(s.rounds.filter(x=>PUBLIC_ROUNDS2.includes(x)))]:[...DEFAULTS.rounds];out.per=clamp(+s.per||5,1,15);out.pace=clamp(+s.pace||1,.7,2);out.eras=(s.eras||[]).filter(x=>Object.keys(MUSIC).includes(x));out.categories=(s.categories||[]).filter(x=>CATEGORIES2.includes(x));out.counts=Object.fromEntries(Object.entries(s.counts||{}).filter(([k])=>PUBLIC_ROUNDS2.includes(k)).map(([k,v])=>[k,clamp(+v||5,1,15)]));for(const k of ['auto','speed','tactics','finale','practice','locked'])out[k]=!!s[k];return out}
function hostTools2(){
 if(!H)return;
 const g=H.G,q=H.q(),r=H.round();
 modal2('Quizmaster controls','<p class="hint">This panel can reveal answers. Use only when your screen is private.</p><div class="v2toolbar">'+btn2('preview2','Preview upcoming questions','ghost slim')+(g.phase==='ask'?btn2('replace2','Replace this question','ghost slim'):'')+btn2('score2','Adjust scores','ghost slim')+btn2('checkpoint2','Save checkpoint','ghost slim')+btn2('full2','Full screen','ghost slim')+'</div><section class="panel"><h2>Current status</h2><p>'+esc(r?.title||'Quiz')+' · '+g.phase+'</p><p class="hint">'+(g.reports||[]).length+' player question reports</p>'+btn2('reports2','Review reports','ghost slim')+'</section>');
}
function preview2(){
 const g=H.G;const rows=Object.entries(g.data).filter(([i])=>+i>=g.ri).flatMap(([i,r])=>r.qs.map((q,j)=>({i,j,r,q}))).filter(({i,j})=>+i!==g.ri||j>g.qi);
 modal2('Question preview (private)','<p class="hint">Prepared questions only. Do not display this on the shared screen.</p>'+(rows.length?rows.map(({i,j,r,q})=>'<div class="previewrow2"><small>'+esc(r.title)+' · '+(j+1)+'</small><b>'+esc(q.text||q.type)+'</b><span>'+esc(q.type==='mc'?q.opts[q.c]:q.type==='num'?q.a:q.type==='bluff'?q.truth:q.type==='list'?q.answers.map(x=>x.split('|')[0]).join(', '):q.type==='multi'?q.corrects.map(k=>q.opts[k]).join(', '):q.type==='draw'?'Drawing prompt set':q.place||q.note||'Interactive round')+'</span>'+btn2('replacePreview2','Replace','ghost slim','data-r="'+i+'" data-q="'+j+'"')+'</div>').join(''):'<p>Upcoming questions are not loaded yet.</p>'))
}
async function replacement2(i,j){
 const host=H,g=host?.G,r=g?.data[i],q=r?.qs[j];if(!q)return false;
 toast('Requesting a new live question…');
 const next=await makeRound(r.type,1,{...host.ctx(),used:g.sessionUsed,...(g.topicByRound?.[i]?{topic:g.topicByRound[i]}:{})});
 if(H!==host||g.gameId!==host.G.gameId||g.phase==='final')return false;
 const b=next.qs[0];if(!b){toast('No new question available. Retry or skip.');return false}
 r.qs[j]=b;g.sessionUsed.push(...questionKeys2(b));host.save();return true;
}
Object.assign(ACT,{
 retryRound2(){const h=H,g=h.G;if(!['sourceerror','intro'].includes(g.phase)||h.roundTransition)return;delete g.data[g.ri];g.ri--;h.nextRound()},
 skipRound2(){const h=H,g=h.G;if(g.phase!=='sourceerror'||h.roundTransition)return;(g.skippedRounds||=[]).push({title:ROUNDS[g.plan[g.ri]].t,reason:g.sourceError});h.nextRound()},
 mode2:b=>chooseMode2(b.dataset.key),subject2(){const v=$('#subjectInput2')?.value.trim();if(v)tell({t:'subject',subject:v})},
 solo2(){unlock();startHost('solo',store.get('name','You')||'You')},
 daily2(){unlock();startHost('solo',store.get('name','You')||'You');Object.assign(H.G.settings,{gameMode:'daily',rounds:['daily'],per:10,counts:{},speed:false,auto:false,tactics:false,practice:false,finale:false,league:''});H.start()},
 profile2:profilePage2,league2:leaguePage2,library2:libraryPage2,prefs2:prefPage2,
 soloExit2(){if(H){H.end();H=null}profilePage2()},
 savePrefs2(){const p={theme:$('#theme2').value,vibration:$('#vibrate2').checked,avatar:$('#avatar2').value};store.set('preferences-v2',p);store.set('name',$('#name2').value.trim());applyTheme2();toast('Preferences saved');prefPage2()},
 full2(){if(document.fullscreenElement)document.exitFullscreen?.();else document.documentElement.requestFullscreen?.().catch(()=>toast('Full screen is not available on this device.'))},
 move2(b){const a=H.G.settings.rounds,i=a.indexOf(b.dataset.r),j=i+(+b.dataset.d);if(j<0||j>=a.length)return;[a[i],a[j]]=[a[j],a[i]];saveSet(true)},
 team2(b){const p=H.G.players[b.dataset.id];if(!p||H.G.phase!=='lobby')return;p.teamPref=p.team=p.team==='A'?'B':'A';H.push()},
 lock2(){H.G.locked=!H.G.locked;H.G.settings.locked=H.G.locked;H.push();drawSettings();toast(H.G.locked?'Room locked':'Room unlocked')},
 wager2(b){tell({t:'wager',v:+b.dataset.v})},
 card2(b){tell({t:'card',card:b.dataset.card,k:V.k})},
 multi2(b){if(V.paused||V.mine!==undefined)return;const i=+b.dataset.i,j=local.multi.indexOf(i);if(j<0)local.multi.push(i);else local.multi.splice(j,1);b.classList.toggle('picked',j<0);b.setAttribute('aria-pressed',String(j<0));$('#multiSend2').disabled=!local.multi.length},
 multiSend2(){if(!V.paused&&local.multi?.length)answer([...local.multi])},
 skip2(b){sure(b,'Confirm skip?',()=>{H.G.deadline=0;H.G.paused=false;H.nextQ()})},
 next(){const g=H.G;g.paused=false;g.deadline=0;H.advance()},
 hostTools2,preview2,
 replace2(b){sure(b,'Replace now?',async()=>{const h=H,g=h.G,i=g.ri,j=g.qi,was=g.deadline;g.deadline=0;if(await replacement2(i,j)&&H===h&&g.ri===i&&g.qi===j){closeModal2();g.qi--;h.nextQ()}else if(H===h&&g.ri===i&&g.qi===j){g.deadline=was?Math.max(Date.now()+5000,was):0;h.push()}})},
 async replacePreview2(b){if(await replacement2(+b.dataset.r,+b.dataset.q))preview2()},
 score2(){modal2('Adjust player scores','<p class="hint">Enter a positive or negative points adjustment. Scores cannot go below zero.</p>'+Object.values(H.G.players).map(p=>'<form class="scoreform2" data-id="'+esc(p.id)+'"><label>'+esc(p.name)+' · '+p.score+' points<input type="number" step="1" min="-100000" max="100000" required placeholder="± points"></label><button class="btn slim">Apply</button></form>').join(''))},
 report2(){modal2('Flag this question','<p class="hint">The host will receive the question and your reason.</p><form id="reportform2"><label>What is wrong?<select id="reportReason2"><option>Incorrect answer</option><option>Ambiguous question</option><option>Image or sound did not load</option><option>Other issue</option></select></label><button class="btn">Send report</button></form>')},
 reports2(){const a=H.G.reports||[];modal2('Question reports',a.length?a.map(x=>'<div class="previewrow2"><b>'+esc(x.question)+'</b><span>'+esc(x.reason)+' · '+esc(x.name)+'</span></div>').join('')+btn2('exportReports2','Export reports','ghost slim'):'<p>No reports yet.</p>')},
 exportReports2(){download2('full-marks-question-reports.json',H.G.reports||[])},
 results2(){const p=H.G.players;download2('full-marks-scores.csv','Player,Score,Team,Correct,Attempted\n'+Object.values(p).map(x=>[x.name,x.score,x.team,x.stats.right,x.stats.attempted||0].map(v=>'"'+String(v).replaceAll('"','""').replace(/^([=+@-])/,"'$1")+'"').join(',')).join('\n'),'text/csv')},
 checkpoint2(){if(!H)return;download2('full-marks-host-checkpoint.json',{version:2,type:'checkpoint',at:Date.now(),game:H.G});toast('Checkpoint saved. Keep this file private; it contains answers and reconnect tokens.')},
 restore2(){fileInput2(x=>{if(x?.type!=='checkpoint'||x.version!==2||!x.game||!x.game.settings||!x.game.players||!/^[A-Z]{6}$/.test(x.game.code))throw Error('Invalid checkpoint');if(H)return toast('Close the current room first.');const game=x.game;game.settings={...DEFAULTS,...game.settings};H=new Host({},game);H.wasResumed=true;H.boot();toast('Checkpoint restored. Keep the previous host offline.')})},
 closeModal2,custom2:customModal2,
 customDelete2(b){sure(b,'?',()=>{setCustom2(custom2().filter((_,i)=>i!==+b.dataset.i));customModal2()})},
 customExport2(){download2('full-marks-questions.json',{version:2,type:'questions',questions:custom2()})},
 customImport2(){fileInput2(x=>{if(x?.type!=='questions'||!Array.isArray(x.questions))throw Error('Invalid');setCustom2([...custom2(),...x.questions]);customModal2();toast('Question pack imported')})},
 templateSave2(){modal2('Save quiz setup','<form id="templateform2"><label>Quiz name<input id="templateName2" maxlength="40" required placeholder="Friday night quiz"></label><button class="btn">Save setup</button></form>')},
 templateLoad2(){const list=store.get('templates-v2',[]);modal2('Load quiz setup',list.length?list.map((t,i)=>'<div class="historyrow2"><span>'+esc(t.name)+'</span>'+btn2('templateApply2','Load','ghost slim','data-i="'+i+'"')+'</div>').join(''):'<p>No saved setups.</p>')},
 templateApply2(b){const t=store.get('templates-v2',[])[+b.dataset.i];if(!t||!H)return;const mode=H.G.settings.mode;H.G.settings={...cleanSettings2(t.settings),mode,custom:t.questions||custom2()};saveSet(true);closeModal2();toast('Setup loaded')},
 libraryRun2(b){const t=store.get('templates-v2',[])[+b.dataset.i];if(!t)return;store.set('settings',cleanSettings2(t.settings));startHost('shared');H.G.settings.custom=t.questions||custom2();H.push();drawSettings()},
 templateDelete2(b){sure(b,'?',()=>{store.set('templates-v2',store.get('templates-v2',[]).filter((_,i)=>i!==+b.dataset.i));libraryPage2()})},
 exportTemplates2(){download2('full-marks-quiz-setups.json',{version:2,type:'templates',items:store.get('templates-v2',[])})},
 importTemplates2(){fileInput2(x=>{if(x?.type!=='templates'||!Array.isArray(x.items))throw Error('Invalid');const a=x.items.slice(0,50).filter(t=>typeof t.name==='string').map(t=>({name:t.name.slice(0,40),settings:cleanSettings2(t.settings),questions:(t.questions||[]).filter(questionValid2).slice(0,500)}));store.set('templates-v2',[...a,...store.get('templates-v2',[])].slice(0,50));libraryPage2()})},
 exportProfile2(){download2('full-marks-player-history.json',{version:2,type:'profile',data:profileData2()})},
 importProfile2(){fileInput2(x=>{if(x?.type!=='profile'||!Array.isArray(x.data?.games))throw Error('Invalid');const p=profileData2();const merged=[...p.games,...x.data.games.filter(g=>typeof g.id==='string'&&Number.isFinite(g.score)&&g.stats&&typeof g.name==='string')];p.games=[...new Map(merged.map(g=>[g.id,g])).values()].slice(0,100);p.daily={...p.daily,...x.data.daily};store.set('profile-v2',p);profilePage2()})},
 exportLeagues2(){download2('full-marks-leagues.json',{type:'leagues',version:2,data:store.get('leagues-v2',{})})},
 importLeagues2(){fileInput2(x=>{if(x?.type!=='leagues'||!x.data||typeof x.data!=='object')throw Error('Invalid');const d=store.get('leagues-v2',{});for(const [name,list] of Object.entries(x.data)){if(!Array.isArray(list)||['__proto__','constructor','prototype'].includes(name))continue;const good=list.filter(g=>typeof g.id==='string'&&Array.isArray(g.players)&&g.players.every(p=>typeof p.name==='string'&&Number.isFinite(p.score)));d[name]=[...new Map([...(d[name]||[]),...good].map(g=>[g.id,g])).values()].slice(0,100)}store.set('leagues-v2',d);leaguePage2()})}
});
document.addEventListener('submit',e=>{
 const f=e.target,id=f.id;
 if(id==='listform2'){e.preventDefault();const v=$('#listinput2').value.trim();if(v&&!V.paused)answer(v)}
 if(id==='customform2'){e.preventDefault();const text=$('#customText2').value.trim(),right=$('#customRight2').value.trim(),opts=shuffle([right,$('#customWrong12').value.trim(),$('#customWrong22').value.trim(),$('#customWrong32').value.trim()]);const q={type:'mc',text,opts,c:opts.indexOf(right),note:$('#customNote2').value.trim()};if(!questionValid2(q)||!text)return toast('Enter four distinct answers.');setCustom2([...custom2(),q]);customModal2();toast('Question added')}
 if(id==='templateform2'){e.preventDefault();const name=$('#templateName2').value.trim();if(!name)return;const list=store.get('templates-v2',[]);list.unshift({name,settings:cleanSettings2(H.G.settings),questions:H.G.settings.custom||custom2()});store.set('templates-v2',list.slice(0,50));closeModal2();toast('Quiz setup saved')}
 if(id==='reportform2'){e.preventDefault();tell({t:'report',k:V.k,reason:$('#reportReason2').value});closeModal2()}
 if(f.classList.contains('scoreform2')){e.preventDefault();const p=H?.G.players[f.dataset.id],v=Number(f.querySelector('input').value);if(p&&Number.isInteger(v)){p.score=Math.max(0,p.score+clamp(v,-100000,100000));H.push();closeModal2();toast('Score adjusted')}}
});
document.addEventListener('change',e=>{
 const t=e.target;if(!H||H.G.phase!=='lobby')return;const s=H.G.settings;
 if(t.dataset.v2){const k=t.dataset.v2;s[k]=t.type==='checkbox'?t.checked:t.value;saveSet(k!=='league')}
 if(t.dataset.category){s.categories=$$('[data-category]').filter(x=>x.checked).map(x=>x.dataset.category);saveSet()}
 if(t.dataset.count){(s.counts|| (s.counts={}))[t.dataset.count]=clamp(+t.value||s.per,1,15);saveSet(true)}
});
let dragRound2=null;
document.addEventListener('dragstart',e=>{const r=e.target.closest('.orderedrow2');if(r){dragRound2=r.dataset.round;e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',dragRound2)}});
document.addEventListener('dragover',e=>{if(dragRound2&&e.target.closest('.orderedrow2'))e.preventDefault()});
document.addEventListener('drop',e=>{const target=e.target.closest('.orderedrow2');if(!target||!dragRound2||!H)return;e.preventDefault();const a=H.G.settings.rounds,from=a.indexOf(dragRound2),to=a.indexOf(target.dataset.round);if(from>=0&&to>=0){a.splice(from,1);a.splice(to,0,dragRound2);saveSet(true)}dragRound2=null});
document.addEventListener('dragend',()=>dragRound2=null);
const baseOnHostMsg2=onHostMsg;
onHostMsg=function(m){if(m?.t==='denied'){quit=true;leave(m.reason||'You could not join this room.');return}baseOnHostMsg2(m)};
const oldTick2=Host.prototype.tick;
Host.prototype.tick=function(){if(this.closed)return;oldTick2.call(this)};
const oldMusicError2=()=>{if(V?.phase==='ask'&&V.q?.media?.audio){const b=$('#playbtn');if(b){b.hidden=false;b.textContent='Retry clip'}if(!$('#mediaErr2'))app.insertAdjacentHTML('beforeend','<div class="msg" id="mediaErr2">Audio unavailable. '+(H?'Replace this question using Quizmaster controls.':'Tell the host so they can replace the question.')+'</div>')}};
player.addEventListener('error',oldMusicError2);
window.addEventListener('error',e=>{if(e.target instanceof HTMLImageElement&&e.target.closest?.('.pic')&&H&&!$('#mediaErr2')&&V?.phase==='ask')app.insertAdjacentHTML('beforeend','<p class="msg" id="mediaErr2">Image unavailable. You can replace this question via Quizmaster controls.</p>')},true);
applyTheme2();


