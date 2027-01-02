import {listen,halt} from './playback.js'
import '@fontsource-variable/dm-sans'
import './style.css'
import stories from './stories'
import {createElement,BookOpen,Bookmark,Compass,Languages,Search,Settings2,Clock3,SlidersHorizontal,ChevronDown,ArrowLeft,Volume2,Check,X,Plus,Star,Pause,Play,Trash2,ArrowRight} from 'lucide'
const $=s=>document.querySelector(s), main=$('main'), modal=$('dialog')
const icon=(type,size=19)=>createElement(type,{width:size,height:size,'stroke-width':1.85,'aria-hidden':true}).outerHTML
const button=(action,label,cls='',title='')=>`<button data-action="${action}" class="${cls}" ${title?'aria-label="'+title+'" title="'+title+'"':''}>${label}</button>`
let storage
try { storage=window.localStorage } catch { storage={} }
const state=JSON.parse(storage.yuedu||'{"saved":[],"words":[],"read":[],"level":3,"pin":true,"speed":0.8}')
const save=()=>{try{storage.yuedu=JSON.stringify(state)}catch{toast('Storage unavailable. Progress lasts for this session only.')}}
let page='Explore',topic='All topics',current,selected,playing=false,timer
const tabs={Explore:Compass,Saved:Bookmark,Vocabulary:Languages}
function header(){
$('header').innerHTML=`<div class="wrap"><button class="brand" data-action="Explore"><svg width="40" height="40" viewBox="0 0 40 40" fill="currentColor"><path d="M2 9Q11 9 18.8 16V35Q12 29 2 29Z M38 9Q29 9 21.2 16V35Q28 29 38 29Z"/><circle cx="20" cy="7" r="5"/></svg>Yuedu</button>
<nav>${Object.entries(tabs).map(([k,v])=>button(k,icon(v)+k,k===page?'active':'')).join('')}</nav>
<div class="tools">${button('search',icon(Search,22),'','Search stories')}${button('settings',icon(Settings2,22),'','Reading settings')}${button('profile','学','avatar','Reading progress')}</div></div>`
}
const mark=s=>button('save '+s.id,icon(Bookmark,20),'mark '+(state.saved.includes(s.id)?'on':''),state.saved.includes(s.id)?'Remove bookmark':'Save story')
const meta=s=>`<div class="meta"><b class="level l${s.level}">HSK ${s.level}</b><span>${icon(Clock3,15)}${s.minutes} min</span><i></i>${s.topic}${state.read.includes(s.id)?icon(Check,17):''}</div>`
const title=s=>`<h2 lang="zh-CN">${s.zh}</h2><div class="en">${s.en}</div>`
function card(s){
return `<article><button class="card" data-action="open ${s.id}"><img src="/${s.id}.webp" alt=""><div class="info">${meta(s)}${title(s)}${s.chapters.length?`<div class="resume">${state.positions?.[s.id]?'Resume chapter '+(state.positions[s.id]+1):s.chapters.length+' chapters'}</div>`:''}</div></button>${mark(s)}</article>`
}
function library(){
header()
if(page==='Vocabulary'){vocab();return}
const explore=page==='Explore',s=stories[0]
main.innerHTML=`${explore?`<section class="hero"><div class="eyebrow">${icon(Star,17)} Featured story</div>${title(s)}${meta(s)}<div class="row">${button('open 0',icon(BookOpen,19)+'Start reading','primary')}${mark(s)}</div></section>`:''}
<h1>${explore?'Explore stories':'Saved stories'}</h1>
<div class="filters"><div class="chips">${[0,1,2,3,4].map(n=>button('level '+n,n?'HSK '+n:'All levels',state.level===n?'chosen':'')).join('')}</div>
<label>${icon(SlidersHorizontal,16)}${topic}${icon(ChevronDown,16)}<select aria-label="Story topic" id="topic">${['All topics',...new Set(stories.map(s=>s.topic))].map(t=>`<option ${topic===t?'selected':''}>${t}</option>`).join('')}</select></label></div>
<div class="grid"></div>`
$('#topic').onchange=e=>{topic=e.target.value;library()}
const list=[...stories.slice(10),...stories.slice(7,10),...stories.slice(1,7),s].filter(s=>(explore||state.saved.includes(s.id))&&(!state.level||state.level===s.level)&&(topic==='All topics'||topic===s.topic))
$('.grid').innerHTML=list.map(card).join('')||`<div class="empty">${!explore&&!state.saved.length?'Bookmark a story to find it here.':'No stories match these filters.'}<br>${button(!explore&&!state.saved.length?'Explore':'reset',!explore&&!state.saved.length?'Explore stories':'Clear filters','primary')}</div>`
}
function vocab(){
main.innerHTML=`<h1>Vocabulary</h1><p>${state.words.length} saved words</p>`+(state.words.map((w,i)=>`<div class="entry"><strong>${w.w}</strong><span>${w.py}</span><div>${w.m}</div>${button('say '+i,icon(Volume2),'','Listen')}${button('remove '+i,icon(Trash2),'','Remove word')}</div>`).join('')||`<div class="empty">Tap any word in a story to save it here.<br>${button('Explore','Explore stories','primary')}</div>`)
}
state.positions ??= {}
function showChapter(story,index){
 stop()
 const chapter=story.chapters[index]
 if(chapter)state.positions[story.id]=index
 current={...story,index,lines:chapter?story.lines.slice(chapter.start,story.chapters[index+1]?.start):story.lines}
 reader()
 scrollTo(0,0)
}
function reader(){
const s=current,chapter=s.chapters[s.index]
main.innerHTML=`<div class="reader"><div class="between">${button('back',icon(ArrowLeft)+page)}${mark(s)}</div>${title(s)}${meta(s)}
${chapter?`<div class="chapters"><select aria-label="Choose chapter">${s.chapters.map((c,i)=>`<option value="${i}" ${i===s.index?'selected':''}>Chapter ${i+1} of ${s.chapters.length} · ${c.title}</option>`).join('')}</select>${state.english?'<p>'+chapter.translation+'</p>':''}</div>`:''}
<div class="bar">${button('listen',icon(Play,16)+'Listen','primary')}${button('pin','Pinyin',state.pin?'chosen':'')}${button('english','English',state.english?'chosen':'')}</div>
<p class="hint">Tap a word for its meaning and pronunciation.</p>
${s.lines.map((l,i)=>`<section class="line"><div lang="zh-CN">${l.words.map((t,j)=>t.m?button('word '+i+','+j,`<ruby>${t.w}${state.pin?'<rt>'+t.py+'</rt>':''}</ruby>`,'token'):t.w).join('')}</div>${state.english?'<p>'+l.english+'</p>':''}</section>`).join('')}
<div class="between">${s.index>0?button('chapter '+(s.index-1),icon(ArrowLeft)+'Previous'):''}
${s.index+1<s.chapters.length?button('chapter '+(s.index+1),'Next chapter'+icon(ArrowRight),'primary'):button('finish',icon(Check)+(state.read.includes(s.id)?'Finished · Back to '+page:'Finish story'),'primary')}</div></div>`
if(chapter) $('.chapters select').onchange=e=>{showChapter(stories[s.id],+e.target.value);save()}
}
// Use native light dismissal where supported. Older browsers target the
// dialog itself for clicks on both its padding and the backdrop.
if ('closedBy' in modal) {
  modal.closedBy = 'any'
} else {
  function onBackdrop(event) {
    if (event.target !== modal) return false
    const {left,right,top,bottom} = modal.getBoundingClientRect()
    return event.clientX < left || event.clientX > right ||
      event.clientY < top || event.clientY > bottom
  }
  let startedOutside = false
  modal.addEventListener('pointerdown', event => { startedOutside = onBackdrop(event) })
  modal.addEventListener('click', event => {
    if (startedOutside && onBackdrop(event)) modal.close()
    startedOutside = false
  })
}
function dialog(content){
modal.innerHTML=button('close',icon(X),'close','Close')+content
if(!modal.open)modal.showModal()
}
function word(){
const saved=state.words.some(x=>x.w===selected.w&&x.m===selected.m)
dialog(`<h2>${selected.w}</h2><p>${selected.py}</p><h3>${selected.m}</h3><div class="row">${button('say',icon(Volume2)+'Listen','chosen')}${button('add',icon(saved?Check:Plus)+(saved?'Saved':'Save word'),'primary')}</div>`)
}
function toast(msg){
if(modal.open){let status=modal.querySelector('small')||modal.appendChild(document.createElement('small'));status.textContent=msg;return}clearTimeout(timer);$('#toast').textContent=msg;timer=setTimeout(()=>$('#toast').textContent='',3200)
}
function stop(){
 halt()
 playing=false
 $('.speaking')?.classList.remove('speaking')
 const b=$('[data-action=listen]')
 if(b)b.innerHTML=icon(Play,16)+'Listen'
 const sayButton=$('.pronouncing')
 if(sayButton){
  sayButton.classList.remove('pronouncing')
  sayButton.innerHTML=icon(Volume2)+(modal.open?'Listen':'')
 }
}
function startAudio(button,word){
 stop()
 if(word){
  button.classList.add('pronouncing')
  button.innerHTML=icon(Volume2)+(modal.open?'Playing…':'')
 }else{
  playing=true
  button.innerHTML=icon(Pause,16)+'Stop'
 }
 listen({story:word?null:current,word,speed:state.speed,finish:stop,
  highlight(i){
   $('.speaking')?.classList.remove('speaking')
   const line=document.querySelectorAll('.line')[i]
   line?.classList.add('speaking')
   line?.scrollIntoView({block:'nearest'})
  },
  error(){
   stop()
   toast('Audio could not load. Check your connection and tap Listen again.')
  }
 })
}
modal.addEventListener('close',()=>{if($('.pronouncing'))stop()})
function search(){
dialog('<h2>Search stories</h2><input placeholder="Chinese, English or topic" aria-label="Search stories"><div id="results"></div>')
const input=$('input')
input.oninput=()=>$('#results').innerHTML=stories.filter(s=>[s.zh,s.en,s.topic,...s.lines.map(l=>l.cn+' '+l.english)].join(' ').toLowerCase().includes(input.value.trim().toLowerCase())).map(s=>button('open '+s.id,s.zh+' · '+s.en+icon(ArrowRight,15),'result')).join('')||'<p>No matching stories</p>'
input.oninput();input.focus()
}
document.onclick=e=>{
const b=e.target.closest('button')
if(!b)return
const [action,arg]=b.dataset.action.split(' '),n=Number(arg)
if(action in tabs||action==='back'){
stop();current=null;modal.close();if(action!=='back'){page=action;topic='All topics'}library();scrollTo(0,0)
}else switch(action){
case 'level':state.level=n;library();break
case 'reset':state.level=0;topic='All topics';library();break
case 'open':stop();modal.close();showChapter(stories[n],state.positions[n]||0);break
case 'chapter':showChapter(stories[current.id],n);break
case 'save':
if(state.saved.includes(n))state.saved=state.saved.filter(x=>x!==n)
else state.saved.push(n)
document.querySelectorAll('[data-action="save '+n+'"]').forEach(el=>el.outerHTML=mark(stories[n]))
if(page==='Saved'&&!current)library()
break
case 'word':{stop();const [i,j]=arg.split(',');selected=current.lines[i].words[j];word();break}
case 'add':{const i=state.words.findIndex(x=>x.w===selected.w&&x.m===selected.m);if(i<0)state.words.unshift(selected);else state.words.splice(i,1);word();break}
case 'remove':state.words.splice(n,1);vocab();break
case 'finish':delete state.positions[current.id];if(!state.read.includes(current.id))state.read.push(current.id);stop();current=null;library();scrollTo(0,0);toast('Story completed!');break
case 'pin':case 'english':stop();state[action]=!state[action];if(current)reader();if(modal.open)settings();break
case 'settings':settings();break
case 'search':search();break
case 'profile':dialog('<h2>Reading progress</h2><p>'+state.read.length+' of '+stories.length+' stories completed</p><progress max="'+stories.length+'" value="'+state.read.length+'"></progress><p>'+state.words.length+' words saved</p>'+state.read.map(i=>button('open '+i,icon(Check)+stories[i].en,'result')).join(''));break
case 'say':startAudio(b,arg?state.words[n]:selected);break
case 'listen':if(playing)stop();else startAudio(b);break
case 'close':modal.close()
}
save()
}
function settings(){
dialog(`<h2>Reading settings</h2><p>Show while reading</p><div class="row">${button('pin','Pinyin',state.pin?'chosen':'')}${button('english','English',state.english?'chosen':'')}</div><p>Story playback speed</p><select aria-label="Story playback speed">${[0.5,0.65,0.8,1,1.2].map(x=>`<option value="${x}" ${x===state.speed?'selected':''}>${x}×</option>`).join('')}</select>`)
$('dialog select').onchange=e=>{state.speed=+e.target.value;save()}
}
library()
