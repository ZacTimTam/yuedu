import {chromium} from 'playwright-core'
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH || undefined})
const p=await browser.newPage({hasTouch:true})
p.setDefaultTimeout(15000)
p.on('pageerror',console.error)
await p.context().setOffline(true)
await p.route("**/*",r=>r.request().isNavigationRequest()?r.fulfill({path:"./Yuedu.html",contentType:"text/html"}):r.abort())
await p.goto("http://localhost/Yuedu.html")
await p.waitForSelector('.card')
for(const width of [1360,390]){
await p.setViewportSize({width,height:950})
await p.evaluate(()=>document.fonts.ready)
}
const click=a=>p.click('[data-action="'+a+'"]')
async function checkDismissal(action,touch=false){
 await click(action)
 const popup=p.locator('dialog[open]')
 await popup.locator('h2').click()
 await popup.click({position:{x:16,y:32}})
 if(!await popup.isVisible())throw Error('Inside click dismissed '+action)
 if(touch)await p.touchscreen.tap(4,4)
 else await p.mouse.click(4,4)
 await popup.waitFor({state:'hidden'})
}
for(const action of ['search','settings','profile'])await checkDismissal(action)
await click('save 1')
await click('open 0')
await click('english')
await checkDismissal('word 0,0',true)
await click('word 0,0')
async function checkDialogContrast(){
 const colors=await p.locator('dialog .row button').evaluateAll(buttons=>buttons.map(b=>{
  const style=getComputedStyle(b)
  return [style.color,style.backgroundColor]
 }))
 if(colors.length!==2||colors.some(([text,background])=>text===background))throw Error('Unreadable dialog buttons')
}
await checkDialogContrast()
await click('add')
await checkDialogContrast()
await click('close')
await click('finish')
await click('level 2')
await p.reload()
await p.waitForSelector(".card")
await p.waitForSelector('.card')
console.log(await p.evaluate(()=>localStorage.yuedu))
await click('level 0')
await click('Saved')
await p.waitForSelector('.card')
await click('Vocabulary')
await p.waitForSelector('.entry')
await click("Explore");await click("level 0");await p.waitForFunction(()=>document.images.length===12&&Array.from(document.images).every(i=>i.naturalWidth))
for(const id of [7,8,9]){
 await click("open "+id)
 await p.waitForFunction(()=>document.querySelectorAll(".line").length>=20)
 await click("word 0,0");await click("close");await click("back")
}
await p.selectOption('#topic','Crime')
for(const id of [10,11]){
 await click('open '+id)
 for(let i=0;i<5;i++){
  if(i) await click('chapter '+i)
  await p.waitForFunction(i=>document.querySelector('.chapters select')?.selectedIndex===i,i)
  if(await p.locator('.line p').count()<9)throw Error('Missing translation')
  if(await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth))throw Error('Reader too wide')
  if(i===2){
   await click('word 0,0');await click('close')
   await p.reload();await click('open '+id)
   await p.waitForFunction(()=>document.querySelector('.chapters select').selectedIndex===2)
  }
 }
 await click('finish')
}
await browser.close()
