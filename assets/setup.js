/* The host's setup page: pick a format and start. Everything else is folded away until it is wanted. */
const GROUPS3=[
 ['Quiz rounds',['trivia','curated','wiki','scotland','british','news','impossible3','eliminator','connection','higher','top10','closest','order','year3','views','topic','season3','custom']],
 ['Music, pictures and sound',['music','sing3','picture','reveal','zoom','sound3']],
 ['Film and famous faces',['movie','pitch3','links3','cost3','celeb','person3','before3']],
 ['Around the world',['world','map','tourist3','impostor3','real3','onlyscot3']],
 ['Silly and creative',['family3','draw','bluff','emoji','memory','survey']],
 ['Against each other',['buzz3','buzztune3','duel3','heist3','auction3','bomb3','confidence3']]
];
const open3={};
const drawFull3=drawSettings;
drawSettings=function(){
 drawFull3();const e=$('#settings');if(!e||!H)return;
 const s=H.G.settings,take=x=>{if(x)x.remove();return x},detail=t=>$$('details',e).find(d=>d.firstElementChild?.textContent.startsWith(t));
 const format=take($('.v2section',e)),grid=take($('.rounds',e)),topic=take($('#topicbox',e)),basics=take($('.grid2',e)),eras=take([...e.children].find(x=>x.tagName==='FIELDSET')),order=take(detail('Round order')),quality=take(detail('Question quality')),rules=take(detail('Game rules')),show=take(detail('Game-show rules')),bars=$$('.v2toolbar',e).map(take),count=take($$('.hint',e).find(x=>/questions planned/.test(x.textContent)));
 e.innerHTML='';
 const multi=s.mode!=='solo';
 e.insertAdjacentHTML('beforeend','<section class="v2section"><div class="v2sectionhead"><h2>Quick start</h2><span class="small">Tap again for a different mix</span></div><div class="quick3">'+[15,30,60].map(m=>'<button class="mode2 '+(s.quick3===m?'chosen':'')+'" data-a="quick3" data-m="'+m+'" aria-pressed="'+(s.quick3===m)+'"><b>'+m+' minutes</b></button>').join('')+'</div></section>');
 const tiles=$('.modegrid',format);
 const all=PRE.all.filter(k=>ROUNDS[k]&&(s.mode!=='solo'||!ROUNDS[k].min)),isAll=s.gameMode==='classic'&&all.length===s.rounds.length&&all.every(k=>s.rounds.includes(k));
 tiles.insertAdjacentHTML('beforeend','<button class="mode2 '+(isAll?'chosen':'')+'" data-a="preset" data-p="all"><b>Everything</b><span>Every round, one after another</span></button>');
 if(isAll)$('[data-key=classic]',tiles)?.classList.remove('chosen');
 $$('.mode2',tiles).forEach(b=>b.setAttribute('aria-pressed',b.classList.contains('chosen')));
 const say={buzzer:'Say it out loud',tourney:'Knockout, one champion',gameshow:'Challenges and chaos'};for(const k in say){const sp=$('[data-key='+k+'] span',tiles);if(sp)sp.textContent=say[k]}
 if(!multi)for(const k of ['buzzer','tourney','teams','gameshow'])$('[data-key='+k+']',tiles)?.remove();
 if(s.quick3)$('[data-key=classic]',tiles)?.classList.remove('chosen');
 e.append(format);
 const names=s.rounds.filter(r=>ROUNDS[r]).map(r=>r==='topic'&&s.topic?cap(s.topic):ROUNDS[r].t);
 e.insertAdjacentHTML('beforeend','<div class="plan3"><p><b>'+esc(planLine3(s))+'</b></p><p>'+(s.gameMode==='specialist'?'Each player names a subject.':s.gameMode==='tourney'?'Players meet in pairs. Five questions a match, and the winner goes through.':esc(names.length>9?names.slice(0,8).join(', ')+' and '+(names.length-8)+' more':names.join(', ')||'No rounds chosen yet.'))+'</p></div>');
 if(topic){topic.hidden=!s.rounds.includes('topic');e.append(topic)}
 const fold=(key,title,note,...parts)=>{const d=document.createElement('details');d.className='v2details';d.open=!!open3[key];d.innerHTML='<summary>'+esc(title)+' <span>'+esc(note)+'</span></summary>';const box=document.createElement('div');box.className='fold3';box.append(...parts.filter(Boolean));d.append(box);d.addEventListener('toggle',()=>open3[key]=d.open);e.append(d);return box};
 const chooser=document.createElement('div');chooser.className='fold3';
 for(const [title,keys] of GROUPS3){const bs=keys.map(k=>$('[data-r="'+k+'"]',grid)).filter(Boolean);if(!bs.length)continue;chooser.insertAdjacentHTML('beforeend','<h3>'+esc(title)+'</h3>');const g=document.createElement('div');g.className='rounds roundgrid2';g.append(...bs);chooser.append(g)}
 const left=$$('.rd',grid);if(left.length){const g=document.createElement('div');g.className='rounds roundgrid2';g.append(...left);chooser.append(g)}
 const rows=$('.ordered2',order);if(rows)rows.insertAdjacentHTML('beforebegin','<h3>Order and length</h3>');
 fold('rounds','Choose rounds',s.rounds.length+(s.rounds.length===1?' round':' rounds'),chooser,...(order?[...order.children].slice(1):[]));
 fold('basics','Level, timing and topics',(s.audience==='family'?'Family':'Pub quiz')+', '+s.per+' per round',basics,eras,...(quality?[...quality.children].slice(1).filter(x=>!/generated live/.test(x.textContent)):[]));
 const on=['tactics','finale','practice','catchup3',...FLAGS3].filter(k=>s[k]).length;
 const more=document.createElement('div');more.className='fold3';more.innerHTML='<label class="check"><input type="checkbox" data-v2="catchup3" '+(s.catchup3?'checked':'')+'><span>Catch-up scoring: the last round counts double, and anyone 2,000 behind earns a quarter extra</span></label>'+(multi?'<label class="check"><input type="checkbox" data-v2="latejoin3" '+(s.latejoin3!==false?'checked':'')+'><span>Let people join late, with an average score</span></label><label>Who marks buzzer answers?<select data-v2="judge3"><option value="turns">Take turns</option>'+Object.values(H.G.players).map(p=>'<option value="'+esc(p.id)+'" '+(s.judge3===p.id?'selected':'')+'>'+esc(p.name)+'</option>').join('')+'</select></label>':'');
 fold('rules','Extra rules',on?on+' on':'None on',more,...(rules?[...rules.children].slice(1).filter(x=>x.tagName!=='P'):[]),...(show?[...show.children].slice(1).filter(x=>x.tagName!=='P'):[]));
 const tools=document.createElement('div');tools.className='v2toolbar';tools.insertAdjacentHTML('beforeend',btn2('family3','Family pack','ghost slim'));$('[data-r=family3]',e)?.classList.toggle('dim2',!famReady3());for(const b of bars)tools.append(...b.children);
 fold('tools','Save, load and room tools','',tools);
};
function planLine3(s){
 const count=Object.keys(H.G.players).length,n=s.rounds.reduce((t,r)=>t+(ROUNDS[r]?(s.counts?.[r]||s.per):0),0);
 if(s.gameMode==='tourney')return count>1?(count-1)+(count===2?' match':' matches')+', about '+Math.max(3,Math.round((count-1)*3.2))+' minutes':'Needs at least two players';
 if(!s.rounds.length)return 'Choose at least one round';
 return s.rounds.length+(s.rounds.length===1?' round, ':' rounds, ')+n+' questions, about '+Math.max(1,Math.round(quizSecs3(s,Math.max(2,count))/60))+' minutes';
}
/* shows, on the real site, which rounds can reach their questions today */
const checkButton3=()=>btn2('check3','Check every round','ghost');
const basePrefs3=ACT.prefs2;
ACT.prefs2=function(){basePrefs3();const p=$('.panel',app);if(p)p.insertAdjacentHTML('afterend','<section class="panel" id="checks3"><h2>Before a quiz night</h2><p class="hint">Asks every round for two questions, using the live sources. Takes about a minute.</p>'+checkButton3()+'<ol class="res" id="checklist3"></ol></section>')};
let checking3=false;
ACT.check3=async function(b){
 if(checking3||H)return;checking3=true;b.disabled=true;b.textContent='Checking';
 const list=$('#checklist3'),keep=[...seen],ctx={family:false,topic:'Robert Burns',eras:Object.keys(MUSIC),players:['a','b'],difficulty:'mixed',categories:[],custom:[],used:[],season3:'auto'};let bad=0;list.innerHTML='';
 for(const k of [...PUBLIC_ROUNDS2.filter(x=>!['custom','family3'].includes(x)),'daily','finale']){
  let got=0,err='';const from=Date.now();try{const r=await makeRound(k,2,ctx);got=r.qs.length;err=r.warn}catch(e){err=e.message}
  seen=[...keep];store.set('seen',seen);if(!list.isConnected)break;if(!got)bad++;
  list.insertAdjacentHTML('beforeend','<li data-round="'+k+'" data-got="'+got+'"><span>'+esc(ROUNDS[k].t)+'</span><b>'+(got?'Working':'No questions')+'</b><i>'+((Date.now()-from)/1000).toFixed(1)+'s</i></li>');
 }
 seen=keep;store.set('seen',seen);checking3=false;if(b.isConnected){b.disabled=false;b.textContent='Check again';toast(bad?bad+(bad===1?' round is':' rounds are')+' not working today.':'Every round is working.')}
};
