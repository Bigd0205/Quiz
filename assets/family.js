/* Family pack: your own photos and facts. Everything is kept on this device and only sent to players when its question comes up. */
let FAM3={people:[],items:[]};
const famDB3=()=>new Promise((res,rej)=>{const r=indexedDB.open('fullmarks',1);r.onupgradeneeded=()=>r.result.createObjectStore('packs');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
async function famSave3(){try{const db=await famDB3();await new Promise((res,rej)=>{const t=db.transaction('packs','readwrite');t.objectStore('packs').put(FAM3,'family');t.oncomplete=res;t.onerror=()=>rej(t.error)});db.close();return true}catch(e){toast('This browser would not save the family pack.');return false}}
const famLoaded3=(async()=>{try{const db=await famDB3(),v=await new Promise((res,rej)=>{const r=db.transaction('packs').objectStore('packs').get('family');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});db.close();if(v)FAM3=famClean3(v)}catch(e){}})();
const famId3=()=>Math.random().toString(36).slice(2,10);
function famClean3(x){
 const people=(Array.isArray(x?.people)?x.people:[]).filter(p=>typeof p?.name==='string'&&p.name.trim()).slice(0,30).map(p=>({id:String(p.id).slice(0,20),name:p.name.trim().slice(0,24)})),ids=new Set(people.map(p=>p.id));
 return{people,items:(Array.isArray(x?.items)?x.items:[]).filter(i=>ids.has(i?.who)&&(i.kind==='fact'&&typeof i.text==='string'||i.kind==='photo'&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(i.img||'')&&i.img.length<400000)).slice(0,120).map(i=>({id:String(i.id||famId3()).slice(0,20),kind:i.kind,who:i.who,q:String(i.q||'').slice(0,90),...(i.kind==='photo'?{img:i.img}:{text:i.text.slice(0,200)})}))};
}
const famReady3=()=>new Set(FAM3.people.map(p=>plain(p.name))).size>1&&FAM3.items.length>0;
const famPhoto3=id=>FAM3.items.find(i=>i.id===id&&i.kind==='photo')?.img;
async function familyRound3(n,c){
 await famLoaded3;if(!famReady3())return[];const name=id=>FAM3.people.find(p=>p.id===id)?.name;
 return fresh(FAM3.items,i=>'fam:'+i.id).map(i=>mc(i.q||(i.kind==='photo'?'Who is this?':'Who is this about?'),name(i.who),shuffle(FAM3.people.filter(p=>p.id!==i.who)).map(p=>p.name),{key:'fam:'+i.id,category:'Family pack',src:{name:'Your family pack'},note:' ',...(i.kind==='photo'?{media:{photo:i.id}}:{body:i.text})}));
}
ROUNDS.family3=round2('Family pack','📸','Photos and facts about people you know.',familyRound3);
PUBLIC_ROUNDS2.push('family3');
const allBase3=ACT.preset;ACT.preset=function(b){allBase3(b);const s=H.G.settings;s.quick3=0;if(b.dataset.p==='all'){if(famReady3())s.rounds.push('family3');saveSet(true)}};

/* photos travel once per player, apart from the question, so answers stay quick */
const photos3={};
const mediaBase3=media;
media=function(q,rev){
 const id=q.media?.photo;if(!id)return mediaBase3(q,rev);
 const d=H?famPhoto3(id):photos3[id];if(!d&&!H)tell({t:'needphoto',id});
 return'<div class="pic family3" data-photo="'+esc(id)+'">'+(d?'<img src="'+d+'" alt="Family photo">':'<p style="display:block">The photo is on its way.</p>')+'</div>';
};
const hostMsgBase3=onHostMsg;
onHostMsg=function(m){
 if(m?.t==='photo'){if(!/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(m.d||''))return;photos3[m.id]=m.d;const e=[...document.querySelectorAll('[data-photo]')].find(x=>x.dataset.photo===m.id);if(e)e.innerHTML='<img src="'+m.d+'" alt="Family photo">';return}
 return hostMsgBase3(m);
};
const shrink3=file=>new Promise((res,rej)=>{const u=URL.createObjectURL(file),i=new Image();i.onload=()=>{const k=Math.min(1,900/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.width*k));c.height=Math.max(1,Math.round(i.height*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);let q=.8,d=c.toDataURL('image/jpeg',q);while(d.length>260000&&q>.35)d=c.toDataURL('image/jpeg',q-=.12);res(d)};i.onerror=()=>{URL.revokeObjectURL(u);rej(Error('photo'))};i.src=u});

function familyModal3(){
 const who=sel=>'<select id="'+sel+'">'+FAM3.people.map(p=>'<option value="'+esc(p.id)+'">'+esc(p.name)+'</option>').join('')+'</select>',name=id=>FAM3.people.find(p=>p.id===id)?.name||'';
 modal2('Family pack','<p>Add your people, then a photo or a fact about each. The quiz turns them into questions.</p><section class="panel"><h2>People</h2><form id="famPerson3" class="inline"><input id="famName3" maxlength="24" placeholder="Name" aria-label="Name" required><button class="btn slim">Add</button></form><div class="v2chips">'+FAM3.people.map(p=>'<span class="chip3">'+esc(p.name)+'<button data-a="famDrop3" data-id="'+esc(p.id)+'" aria-label="Remove '+esc(p.name)+'">×</button></span>').join('')+'</div>'+(FAM3.people.length<4?'<p class="hint">Four or more people give you four possible answers.</p>':'')+'</section>'
  +(FAM3.people.length>1?'<section class="panel"><h2>Add a photo</h2><label>Who is in it?'+who('famWho3')+'</label><label>Question<input id="famQ3" maxlength="90" list="famIdeas3" placeholder="Who is this?"></label><datalist id="famIdeas3"><option>Whose baby photo is this?</option><option>Whose wedding was this?</option><option>Whose first car was this?</option><option>Whose haircut is this?</option></datalist><label class="btn file3">Choose a photo<input type="file" id="famFile3" accept="image/*"></label></section>'
  +'<section class="panel"><h2>Add a fact</h2><form id="famFact3" class="stack"><label>Who is it about?'+who('famWhoF3')+'</label><label>The fact<textarea id="famText3" rows="2" maxlength="200" required placeholder="Once got locked in Culzean Castle overnight"></textarea></label><button class="btn">Add fact</button></form></section>':'')
  +'<section><h2>'+FAM3.items.length+(FAM3.items.length===1?' question':' questions')+'</h2><div class="famlist3">'+FAM3.items.map(i=>'<div class="historyrow2">'+(i.kind==='photo'?'<img src="'+i.img+'" alt="">':'')+'<span>'+esc(i.kind==='photo'?i.q||'Who is this?':i.text)+' <small>'+esc(name(i.who))+'</small></span><button class="tiny2" data-a="famCut3" data-id="'+esc(i.id)+'" aria-label="Delete">×</button></div>').join('')+'</div></section><p class="hint">Kept on this device only. A photo goes to the players in your room when its question comes up, and nowhere else.</p><div class="v2toolbar">'+btn2('famExport3','Save pack to a file','ghost slim')+btn2('famImport3','Open a pack','ghost slim')+'</div>');
}
async function famDone3(msg){await famSave3();familyModal3();if(H?.G.phase==='lobby')drawSettings();if(msg)toast(msg)}
document.addEventListener('submit',e=>{
 if(e.target.id==='famPerson3'){e.preventDefault();const n=$('#famName3').value.trim();if(!n)return;if(FAM3.people.some(p=>plain(p.name)===plain(n)))return toast(n+' is already in the pack.');FAM3.people.push({id:famId3(),name:n.slice(0,24)});famDone3().then(()=>$('#famName3')?.focus())}
 if(e.target.id==='famFact3'){e.preventDefault();const t=$('#famText3').value.trim();if(!t)return;FAM3.items.push({id:famId3(),kind:'fact',who:$('#famWhoF3').value,q:'',text:t});famDone3('Fact added')}
});
document.addEventListener('change',async e=>{
 if(e.target.id!=='famFile3')return;const f=e.target.files?.[0],who=$('#famWho3').value,q=$('#famQ3').value.trim();if(!f)return;
 try{const img=await shrink3(f);FAM3.items.push({id:famId3(),kind:'photo',who,q,img});await famDone3('Photo added')}catch(x){toast('That photo could not be read. Try a JPEG or a screenshot of it.')}
});
Object.assign(ACT,{
 family3:async()=>{await famLoaded3;familyModal3()},
 famDrop3(b){sure(b,'?',()=>{const id=b.dataset.id;FAM3.people=FAM3.people.filter(p=>p.id!==id);FAM3.items=FAM3.items.filter(i=>i.who!==id);famDone3()})},
 famCut3(b){sure(b,'?',()=>{FAM3.items=FAM3.items.filter(i=>i.id!==b.dataset.id);famDone3()})},
 famExport3(){download2('full-marks-family-pack.json',{version:3,type:'family',pack:FAM3})},
 famImport3(){const el=document.createElement('input');el.type='file';el.accept='.json,application/json';el.onchange=async()=>{try{const x=JSON.parse(await el.files[0].text());if(x?.type!=='family')throw 0;FAM3=famClean3(x.pack);await famDone3('Family pack opened')}catch(e){toast('That file is not a family pack.')}};el.click()}
});
const libraryBase3=ACT.library2;ACT.library2=async function(){libraryBase3();await famLoaded3;$('.v2pagehead',app)?.insertAdjacentHTML('afterend','<section class="panel"><h2>Family pack</h2><p>'+(FAM3.items.length?FAM3.people.length+' people, '+FAM3.items.length+(FAM3.items.length===1?' question.':' questions.'):'Turn your own photos and stories into a round.')+'</p>'+btn2('family3',FAM3.items.length?'Edit family pack':'Start a family pack','')+'</section>')};
famLoaded3.then(()=>{if(H?.G.phase==='lobby'&&$('#settings'))drawSettings()});
