import {eggys,getEggy,questions,finalists} from './data.mjs';
const app=document.querySelector('#app');
let answers=[], step=0, result=null, pending=null, selected=null;
const now=new Date();
let month=new Date(now.getFullYear(),now.getMonth(),1);
let productType='all';
const storage='jeggy.calendar.v1';
const dateKey=d=>[d.getFullYear(),d.getMonth()+1,d.getDate()].map((v,i)=>i?String(v).padStart(2,'0'):v).join('-');
const today=dateKey(now);
const dateLabel=key=>new Date(key+'T12:00:00').toLocaleDateString('en',{dateStyle:'long'});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function readDiary(){try{return JSON.parse(localStorage.getItem(storage))??{}}catch{return {}}}
function writeDiary(records){try{localStorage.setItem(storage,JSON.stringify(records));return true}catch{return false}}
function ink(color){
 const n=color.slice(1).match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);
 return .2126*n[0]+.7152*n[1]+.0722*n[2]>.179?'#111':'#fff';
}
function shape(eggy,size=150){
 return `<span class="letter" style="--size:${size}px;--color:${eggy.color};--ink:${ink(eggy.color)}" aria-hidden="true">${eggy.id}</span>`;
}
const buttonLink=(href,name,dark=false)=>`<a class="btn ${dark?'dark':''}" href="#${href}">${name}</a>`;
const shell=(html,cls='')=>`<section class="wrap page ${cls}">${html}</section>`;
function chapterGrid(){
 const shelves=[eggys.slice(0,13),eggys.slice(13)];
 return `<div class="bookshelf">${shelves.map(shelf=>`<div class="shelf">${shelf.map(e=>`<a class="shelf-book" style="--color:${e.color};--ink:${ink(e.color)}" href="#tot/${e.id}" aria-label="Read ${e.name}"><span class="book-spine" aria-hidden="true"><b>${e.id}</b><span>${e.name}</span></span><img class="book-front" src="assets/${e.pages[0]}" alt="" loading="lazy"></a>`).join('')}</div>`).join('')}</div>`;
}
function home(){
 return `<section class="hero"><div class="wrap hero-inner"><p class="eyebrow">An artist’s book by Peggy Pan</p><h1>Peggy Pan<br>Pocket Pamphlet</h1><div class="home-actions"><a class="diary-link" href="#quiz"><svg viewBox="0 0 64 38" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path class="diary-ink" pathLength="1" d="M4 25q4-7 7-2t6 0t6 0 M5 32q4-5 7-1t6-1t6 0"/><g class="diary-pen"><path d="m24 28 3-8L45 2l5 5-18 18zM27 20l5 5M42 5l5 5"/></g></svg><span>Which Eggy are you today?</span></a></div></div></section><section class="wrap chapter-index"><div class="section-head"><h2>The 26 Eggys</h2><p>Different versions of Peggy, from J to G.</p></div>${chapterGrid()}</section>`;
}
function thesis(){
 return shell(`<article class="thesis">
 <h1>Thesis Statement</h1>
 <p class="thesis-lead">Be you and who you want to be. With Jeggy, you can embrace who you are and explore who you want to become through fun, creative, and cultural experiences.</p>
 <p>For my thesis, I want to develop Jeggy’s brand identity. Jeggy began with my wish to be more J. In MBTI, J stands for Judging, which describes a preference for structure and planning, while P stands for perceiving, spontaneity and randomness. I’m Peggy, a P person who wants to be more organized while holding on to my creativity, randomness, or even craziness. That tension gave me the initial idea for Jeggy: a circle that wears a triangular cloak because it wants to be a triangle. Jeggy embodies both the freedom to imagine a different version of yourself and the joy of being who you already are.</p>
 <p>I realized that <em>Peggy Pan Pocket Pamphlet</em> connects to my catalog, <em>EVERYTHING, EVERYWHEN, all made me</em>. The catalog looks at the long-term life journey, while PPPP captures the states day to day. Together, these two perspectives form the foundation of the Jeggy brand. I want to build a cohesive brand around the X+eggy characters through quizzes that help people find a character they relate to at the moment, journals and calendars that let them track how they feel over time, and collectible blind boxes that let them meet a character by chance. I also want to play with the idea of fate by turning that chance encounter into a moment to reflect on where they are and imagine what might come next. Some feelings are hard to put into words, so I want to create digital sticker packs that use illustration and humor to help people express and share those feelings. Through these products and experiences, I hope Jeggy can bring people joy in their everyday lives and keep them company as they grow into who they want to be.</p>
 </article>`);
}
function quiz(){
 const last=step===questions.length;
 const [prompt,choices]=last?['Which feels closest to you right now?',finalists(answers).map(e=>[e.answer,e.id])]:questions[step];
 return shell(`<p>Who Are You Today? <span class="muted">· ${step+1} / 8</span></p><progress value="${step+1}" max="8" aria-label="Quiz progress"></progress><h1>${prompt}</h1><div class="options">${choices.map(([label,key],i)=>`<button type="button" data-answer="${last?key:i}" aria-pressed="${!last&&answers[step]===i}">${label}</button>`).join('')}</div>${step?'<button data-back>Previous question</button>':buttonLink('home','Back to home')}`,'quiz');
}
function resultPage(id){
 const e=getEggy(id);
 if(!e)return shell(`<h1>Who Are You Today?</h1>${buttonLink('quiz','Find Your Eggy',true)}`);
 return shell(`<p>${dateLabel(today)} · Today, you are…</p><div class="reveal">${shape(e,230,true)}</div><h1>${e.name}</h1><p><strong>${e.id} · ${e.keyword}</strong></p><p>${e.description}</p><p class="muted">You can be a different Eggy tomorrow.</p><div class="actions"><button class="dark" data-pending="${e.id}">Add to My Calendar</button>${buttonLink('tot/'+e.id,'Explore This Eggy')}${buttonLink('shop/'+e.id,'Shop This Eggy')}${buttonLink('quiz','Retake Quiz')}</div>`,'result');
}
function tot(id,page){
 const e=getEggy(id);
 if(!e){
  return shell(`<p class="eyebrow">Peggy Pan Pocket Pamphlet</p><h1>The 26 Eggys</h1><details class="opening"><summary>View the front cover</summary><img src="assets/book/1.webp" alt="Peggy Pan Pocket Pamphlet front cover"><img src="assets/book/2.webp" alt="Inside front cover" loading="lazy"></details>${chapterGrid()}`);
 }
 const requested=Number(page);
 const i=Number.isInteger(requested)?Math.max(0,Math.min(e.pages.length-1,requested)):0;
 const src='assets/'+e.pages[i];
 const pos=eggys.indexOf(e);
 const prev=i?`tot/${id}/${i-1}`:eggys[pos-1]?`tot/${eggys[pos-1].id}/${eggys[pos-1].pages.length-1}`:null;
 const next=i+1<e.pages.length?`tot/${id}/${i+1}`:eggys[pos+1]?`tot/${eggys[pos+1].id}`:null;
 return `<section class="reading" style="--color:${e.color};--ink:${ink(e.color)}"><div class="reading-head wrap"><a href="#tot">All chapters</a><h1>${e.name}</h1><span>${e.keyword}</span></div><div class="reading-stage"><div class="art"><img class="page-image" src="${src}" alt="${e.name}, page ${i+1}">${prev?`<a class="page-side previous" href="#${prev}" aria-label="Previous page"></a>`:""}${next?`<a class="page-side following" href="#${next}" aria-label="Next page"></a>`:""}</div></div><nav class="reading-controls" aria-label="Page controls"><div>${prev?buttonLink(prev,i?'Previous page':'Previous chapter'):''}<span>${i+1} / ${e.pages.length}</span>${next?buttonLink(next,i+1<e.pages.length?'Next page':'Next chapter'):buttonLink('tot','All chapters')}</div><button data-zoom="${src}">Enlarge page</button></nav></section>`;
}
function eggyOptions(current){
 return eggys.map(e=>`<option value="${e.id}" ${e.id===current?'selected':''}>${e.id} · ${e.name}</option>`).join('');
}
function calendar(message=''){
 const records=readDiary();
 const y=month.getFullYear(),m=month.getMonth();
 const days=new Date(y,m+1,0).getDate();
 const offset=month.getDay();
 const entry=selected?records[selected]:null;
 const edit=selected?`<form class="edit" id="day-form"><strong>${dateLabel(selected)}</strong>${entry?`<p>${getEggy(entry.id).name} · ${getEggy(entry.id).description} <small>(${entry.source==='quiz'?'Quiz result':'Chosen sticker'})</small></p>`:''}<p><label>Eggy sticker <select name="eggy">${eggyOptions(pending?.id||entry?.id||'E')}</select></label></p><label>Diary note <textarea name="note" maxlength="500" rows="3">${esc(entry?.note??'')}</textarea></label><div class="actions"><button class="dark" type="submit">${entry?'Save changes':'Place sticker'}</button>${entry?'<button type="button" data-remove>Remove sticker</button>':''}<button type="button" data-close-day>Close</button></div></form>`:'';
 const cells=Array.from({length:days},(_,i)=>{
  const key=dateKey(new Date(y,m,i+1)), entry=records[key], e=entry&&getEggy(entry.id);
  return `<button data-day="${key}" ${key===today?'aria-current="date"':''} aria-label="${dateLabel(key)}${e?', '+e.name:''}"><span>${i+1}</span>${e?shape(e,32,true):''}</button>`;
 });
 return shell(`<h1>My Calendar</h1><p>One day, one Eggy. Your stickers and notes stay in this browser.</p>${pending?`<div class="tray" draggable="true" id="sticker-tray">${shape(getEggy(pending.id),48,true)}<span>${getEggy(pending.id).name} · Drag onto today or select today to place it.</span><button data-day="${today}">Select today</button></div>`:''}<div class="actions"><button data-month="-1">Previous month</button><strong>${month.toLocaleDateString('en',{month:'long',year:'numeric'})}</strong><button data-month="1">Next month</button></div><div class="calendar">${['Sun','Mon','Tue','Wed','Thu','Fri','Sat'].map(d=>`<span class="weekday">${d}</span>`).join('')}${'<span aria-hidden="true"></span>'.repeat(offset)}${cells.join('')}</div><p class="notice" role="status">${message||'Select a date to add or edit a sticker.'}</p>${edit}`);
}
const types={sticker:'Sticker',shirt:'T-shirt',postcard:'Postcard'};
function sample(type,e){
 if(type==='sticker') return shape(e,126,true);
 return `<span class="sample ${type}" style="--color:${e.color};--ink:${ink(e.color)}" aria-hidden="true">${e.id}</span>`;
}
function shop(id){
 const e=getEggy(id)??getEggy('E');
 const products=Object.entries(types).filter(([key])=>productType==='all'||productType===key);
 return shell(`<h1>Shop</h1><p>Take a little Eggy with you.</p><div class="actions"><label>Product <select id="product-type"><option value="all">All products</option>${Object.entries(types).map(([key,label])=>`<option value="${key}" ${key===productType?'selected':''}>${label}</option>`).join('')}</select></label><label>Eggy <select id="shop-eggy">${eggyOptions(e.id)}</select></label></div><div class="preview-grid">${products.map(([key,label])=>`<button class="product" data-product="${key}" data-eggy="${e.id}">${sample(key,e)}<strong>${e.name} ${label}</strong><span>Concept Preview</span></button>`).join('')}</div>`);
}
function render(message=''){
 const [route='home',id,page]=location.hash.slice(1).split('/');
 const views={home,thesis,quiz,result:()=>resultPage(id),tot:()=>tot(id,page),calendar:()=>{
  if(id==='today'){
   selected=today;
   history.replaceState(null,'','#calendar');
   month=new Date(now.getFullYear(),now.getMonth(),1);
  }
  return calendar(message);
 },shop:()=>shop(id)};
 document.body.classList.toggle('reading-route',route==='tot'&&Boolean(getEggy(id)));
 document.querySelectorAll('header nav a').forEach(link=>{
  if(link.hash==='#'+route) link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 app.innerHTML=(views[route]??home)()+'<dialog id="detail"></dialog>';
}
function dialog(content){
 const box=document.querySelector('#detail');
 box.innerHTML='<form method="dialog"><button>Close</button></form>'+content;
 box.showModal();
}
function resetQuiz(){answers=[];step=0;result=null}
function animatePageTurn(oldPage,direction){
 const artwork=app.querySelector('.art');
 if(!oldPage||!artwork||!direction||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const sheet=document.createElement('div');
 sheet.className='turning-sheet '+direction;
 sheet.setAttribute('aria-hidden','true');
 oldPage.alt='';
 sheet.append(oldPage);
 artwork.append(sheet);
 sheet.addEventListener('animationend',()=>sheet.remove(),{once:true});
}
window.addEventListener('hashchange',event=>{
 const route=location.hash.slice(1);
 const oldPage=app.querySelector('.page-image')?.cloneNode();
 const direction=['previous','following'].find(side=>app.querySelector('.page-side.'+side)?.hash===location.hash);
 if(route==='calendar/today'){
  selected=today;
  month=new Date(now.getFullYear(),now.getMonth(),1);
  history.replaceState(null,'','#calendar');
 }
 if(route==='quiz'&&!event.oldURL.endsWith('#quiz')) resetQuiz();
 render();
 animatePageTurn(oldPage,direction);
 window.scrollTo(0,0);
 app.focus({preventScroll:true});
 if(route==='calendar'&&pending) document.querySelector('.tray')?.scrollIntoView({block:'nearest'});
});
app.addEventListener('click',event=>{
 const el=event.target.closest('button');
 if(!el)return;
 const {answer,back,pending:sticker,day,month:delta,remove,closeDay,zoom,product,eggy}=el.dataset;
 if(answer!==undefined){
  if(step===questions.length){
   result=getEggy(answer);
   location.hash='result/'+result.id;
  }else{
   answers[step]=Number(answer);
   answers.length=step+1;
   step++;
   render();
   app.querySelector('h1').setAttribute('tabindex','-1');
   app.querySelector('h1').focus();
  }
 }else if(back!==undefined){step--;render();app.querySelector('.options button[aria-pressed=true]')?.focus()}
 else if(sticker){pending={id:sticker,source:'quiz'};selected=null;month=new Date(now.getFullYear(),now.getMonth(),1);location.hash='calendar'}
 else if(day){selected=day;if(day===today)month=new Date(now.getFullYear(),now.getMonth(),1);render();app.querySelector('#day-form select').focus()}
 else if(delta){month=new Date(month.getFullYear(),month.getMonth()+Number(delta),1);selected=null;render();app.querySelector(`[data-month="${delta}"]`).focus()}
 else if(remove!==undefined){
  const records=readDiary(); delete records[selected];
  if(writeDiary(records)){selected=null;render('Sticker removed.')}else render('Could not update this browser’s diary.');
 }else if(closeDay!==undefined){const old=selected;selected=null;render();app.querySelector(`[data-day="${old}"]`)?.focus()}
 else if(zoom){dialog(`<img src="${zoom}" alt="Original artwork enlarged">`)}
 else if(product){
  const e=getEggy(eggy);
  dialog(`<h2>${e.name} ${types[product]}</h2><p>Concept Preview</p>${sample(product,e)}`);
 }
});
app.addEventListener('change',event=>{
 if(event.target.id==='product-type'){productType=event.target.value;render();document.querySelector('#product-type').focus()}
 if(event.target.id==='shop-eggy')location.hash='shop/'+event.target.value;
});
app.addEventListener('submit',event=>{
 if(event.target.id!=='day-form')return;
 event.preventDefault();
 const fields=new FormData(event.target);
 const records=readDiary(),previous=records[selected];
 const id=fields.get('eggy');
 if(previous&&previous.id!==id&&!window.confirm('Replace the sticker on this date?'))return;
 records[selected]={id,note:fields.get('note'),source:pending?.id===id?'quiz':previous?.id===id?previous.source:'chosen'};
 if(writeDiary(records)){pending=null;render('Sticker saved.')}
 else render('Could not save this diary in the current browser.');
});
app.addEventListener('dragstart',event=>{
 if(!event.target.closest('#sticker-tray')||!pending)return;
 event.dataTransfer.setData('text/plain',pending.id);event.dataTransfer.effectAllowed='copy';
});
app.addEventListener('dragover',event=>{
 if(pending&&event.target.closest(`[data-day="${today}"]`))event.preventDefault();
});
app.addEventListener('drop',event=>{
 if(!pending||!event.target.closest(`[data-day="${today}"]`))return;
 event.preventDefault();
 if(event.dataTransfer.getData('text/plain')!==pending.id)return;
 const records=readDiary();
 if(records[today]&&!window.confirm('Replace today’s sticker?'))return;
 records[today]={...pending,note:records[today]?.note??''};
 if(writeDiary(records)){pending=null;selected=today;render('Sticker saved.')}
 else render('Could not save this diary in the current browser.');
});
render();
