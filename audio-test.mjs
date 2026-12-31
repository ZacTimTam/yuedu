// Run against both the production HTTP build and the self-contained HTML file.
import { chromium } from 'playwright-core'
import { strict as assert } from 'node:assert'
import stories from './stories.js'
import {readFileSync} from 'node:fs'
const audio=JSON.parse(readFileSync('audio.json','utf8'))
for(const story of stories){
  const starts=story.chapters.length?story.chapters.map(c=>c.start):[0]
  starts.forEach((start,i)=>{
    const timings=audio.tracks[story.id+'-'+i]
    assert.equal(timings.length,(starts[i+1]??story.lines.length)-start+1)
  })
  for(const line of story.lines)for(const word of line.words)if(word.m)assert.ok(audio.words[word.py],word.w)
}
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||undefined})
try{
 const p=await browser.newPage({viewport:{width:390,height:820}})
 p.setDefaultTimeout(7000)
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{
   Object.defineProperty(window,'speechSynthesis',{value:undefined})
   const Native=Audio
   window.Audio=function(...args){return window.track=new Native(...args)}
   const start=AudioBufferSourceNode.prototype.start
   window.spoken=0
   AudioBufferSourceNode.prototype.start=function(when,offset,duration){
     const samples=this.buffer.getChannelData(0)
     const hz=this.buffer.sampleRate
     if(samples.subarray(offset*hz,(offset+duration)*hz).some(v=>Math.abs(v)>.05))window.spoken++
     return start.call(this,when,offset,duration)
   }
 })
 if(!process.env.TEST_URL){
   await p.context().setOffline(true)
   await p.route('**/*',r=>r.request().isNavigationRequest()?r.fulfill({path:'./Yuedu.html',contentType:'text/html'}):r.abort())
 }
 await p.goto(process.env.TEST_URL||'http://localhost/Yuedu.html')
 const click=a=>p.click('[data-action="'+a+'"]')
 await click('open 0')
 await click('listen')
 await p.waitForFunction(()=>window.track?.currentTime>.1&&document.querySelector('.speaking'))
 assert.equal(await p.evaluate(()=>track.playbackRate),.8)
 await p.waitForFunction(()=>document.querySelectorAll('.line')[1].classList.contains('speaking'))
 await click('listen')
 assert.ok(await p.evaluate(()=>track.paused&&!document.querySelector('.speaking')))
 await click('word 0,0')
 await click('say')
 await p.waitForFunction(()=>window.spoken===1&&!document.querySelector('.pronouncing'))
 await click('add')
 await click('close')
 await click('Vocabulary')
 await click('say 0')
 await p.waitForFunction(()=>window.spoken===2)
 await click('Explore')
 await click('open 11')
 await click('listen')
 await p.waitForFunction(()=>track.currentTime>.1)
 await p.selectOption('.chapters select','3')
 assert.ok(await p.evaluate(()=>track.paused))
 await click('listen')
 await p.waitForFunction(()=>track.currentTime>.1)
 assert.deepEqual(errors,[])
 console.log('Playback passed',process.env.TEST_URL||'offline')
}finally{await browser.close()}
