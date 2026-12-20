// Playwright. Isolierte Browserkontexte, ausschließlich synthetische Daten.
const assert=require('node:assert/strict'),pw=require('playwright'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url')
const dir=fs.mkdtempSync(path.join(os.tmpdir(),'offline-test-')),src=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),file=path.join(dir,'index.html'),url=pathToFileURL(file).href
const errors=[],requests=[]
const hooks='openTaskModal,saveState,get state(){return state},commit,constraint,mergeBoard,attach:bindDC'
const cut=src.lastIndexOf('})();',src.indexOf('// Native Schaltflächen')-1)
assert.ok(cut>0)
fs.writeFileSync(file,src.slice(0,cut)+'\nwindow.testApi={'+hooks+'};\n'+src.slice(cut))
async function twoWindows(browser,localFile,source,action){
 for(const web of [false,true]){
  const context=await browser.newContext({viewport:{width:1280,height:940}})
  try{
   const target=web?'https://offline.invalid/example/index.html':localFile
   await context.route(/^https?:/,route=>route.request().url().split('?')[0]===target?route.fulfill({contentType:'text/html',body:source}):route.abort())
   const a=await context.newPage(),b=await context.newPage()
   for(const p of [a,b]){
    p.setDefaultTimeout(5800)
    p.on('dialog',d=>d.accept())
    await p.goto(target);await p.waitForTimeout(325)
   }
   const token='Synchronprobe841'
   const [menu,control]=await action(a,b,token)
   await b.bringToFront()
   await b.waitForFunction(t=>document.body.innerText.includes(t)||[...document.querySelectorAll('input,textarea')].some(e=>e.value===t),token)
   if(control==='#btnExpMd')await b.locator('[data-rec]').filter({hasText:token}).click()
   if(menu)await b.click(menu)
   const [file]=await Promise.all([b.waitForEvent('download'),b.click(control)])
   const data=fs.readFileSync(await file.path(),'utf8')
   assert.ok(data.includes(token),'Empfangener Inhalt fehlt im Export')
   if(control==='#io-exp')assert.doesNotMatch(data,/secretNote|secretIniBonus|SL-Detail/)
   console.log(web?'Gemeinsamer Testursprung OK':'Lokale Datei OK')
  }finally{await context.close()}
 }
}

const fileAction=async(a,b,token)=>{
  await a.click('#btn-new-task');await a.fill('#t-title',token);await a.click('#t-save')
  return ['#btn-io','#exp-json']
}
async function main(engine){
 const browser=await pw[engine].launch(engine==='chromium'?{executablePath:process.env.CHROMIUM_PATH}:{})
 async function page(profile='',context){
  const c=context||await browser.newContext({offline:engine==='chromium'&&profile!=='rtc',timezoneId:'Europe/Berlin'})
  await c.route(/^https?:/,r=>r.abort())
  const p=await c.newPage();p.setDefaultTimeout(12000)
  p.on('pageerror',e=>errors.push(String(e)))
  p.on('request',r=>{if(/^https?:/.test(r.url()))requests.push(r.url())})
  p.on('dialog',d=>d.dismiss())
  if(profile==='absent')await p.addInitScript(()=>{
    Object.defineProperty(window,'toolManager',{value:undefined})
    Object.defineProperty(document,'modelContext',{value:undefined})
  })
  if(['draft','chrome','both'].includes(profile))await p.addInitScript(mode=>{
    // Testdoubles für die beiden Plattformprofile, niemals in der Anwendung
    window.registered=[]
    if(mode!=='chrome')Object.defineProperty(window,'toolManager',{value:{registerTool:t=>registered.push(['draft',t])}})
    if(mode!=='draft')Object.defineProperty(document,'modelContext',{value:{registerTool:t=>registered.push(['chrome',t])}})
  },profile)
  await p.goto(url);await p.waitForTimeout(150)
  assert.ok(await p.evaluate(()=>!!window.testApi),errors.join('\n'))
  return p
 }
 try{
 {
  const ui=await page()
  const icon=async name=>{
   const button=ui.getByRole('button',{name,exact:true})
   assert.equal(await button.locator('svg').getAttribute('width'),'20')
   await button.press('Enter')
  }

  ui.removeAllListeners('dialog');ui.on('dialog',d=>d.accept('Zusage'))
  await ui.click('[data-tid=t6]');await ui.fill('#t-due',await ui.inputValue('#t-start'))
  await ui.fill('#t-points','12');await ui.click('#t-save')
  const points=()=>ui.evaluate(()=>testApi.state.tasks.find(t=>t.id==='t6').points)
  assert.equal(await points(),12)
  await icon('Rückgängig');assert.notEqual(await points(),12)
  await icon('Wiederholen');assert.equal(await points(),12)
  await ui.click('#btn-add-col');await ui.click('[data-view=list]')
  await ui.selectOption('[data-inline-st=t7]',{label:'Zusage'})
  await ui.waitForTimeout(500);await ui.reload();await ui.waitForTimeout(300)
  await ui.click('[data-view=list]')
  const sort=async dir=>{
   await ui.press('[data-sort=status] button','Enter')
   const labels=await ui.locator('[data-inline-st]').evaluateAll(ls=>ls.map(s=>s.selectedOptions[0].textContent))
   assert.deepEqual(labels,[...labels].sort((a,b)=>a.localeCompare(b,'de')*dir))
   return labels
  }
  assert.ok((await sort(1)).includes('Zusage'));await sort(-1)
  await ui.evaluate(()=>{
   const c=testApi.state.columns.find(c=>c.title==='Zusage')
   testApi.mergeBoard({tasks:[],columns:[{...c,title:'Abnahme',modified:Date.now()+1}]})
  })
  assert.equal((await sort(1))[0],'Abnahme');await sort(-1)
  await ui.click('[data-view=gantt]')
  const bar=ui.locator('[data-gid=t6]')
  const check=async()=>{
   const r=await bar.evaluate(g=>{
    const b=g.querySelector('rect').getBoundingClientRect(),t=g.querySelector('text').getBoundingClientRect()
    return [b.width,t.left-b.right,g.ownerSVGElement.getBoundingClientRect().right-t.right,
     getComputedStyle(g.querySelector('text')).fill,getComputedStyle(g.closest('#gantt-container')).backgroundColor]
   })
   assert.equal(r[0],34);assert.ok(r[1]>2&&r[2]>1,JSON.stringify(r));assert.notEqual(r[3],r[4])
  }
  await check();await ui.setViewportSize({width:320,height:820})
  for(const [date,scheme] of [['2024-12-01','light'],['2028-01-03','dark']]){
   await ui.emulateMedia({colorScheme:scheme})
   await bar.press('Enter');await ui.fill('#t-start',date);await ui.fill('#t-due',date)
   await ui.fill('#t-assignee','Planung und Qualitätssicherung mit langer Bezeichnung')
   await ui.click('#t-save');await check()
   assert.ok(await ui.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
  }
  await ui.context().close()
 }
 await twoWindows(browser,url,src,fileAction)
 {
  const leader=await page('rtc'),visitor=await page('rtc')

  for(const tab of [leader,visitor]){
   await tab.setViewportSize({width:320,height:820})
   await tab.click('#btn-collab');await tab.fill('#c-ice','')
   assert.match(await tab.textContent('#rtcProgress'),/Nicht verbunden/)
   assert.ok(await tab.isDisabled('#rtcDisconnect'))
  }
  const local=async tab=>assert.match(await tab.innerText("#c-status"),/^Lokaler Raum/)
  for(const tab of [leader,visitor])await local(tab)
  await visitor.fill('#rtc-sdp','{}');await visitor.click('#rtc-answer')
  await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.includes('vollständige Angebot'))
  for(let i=0;i<2;i++){
   await leader.click('#rtc-offer');await leader.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Angebot bereit'))
   await visitor.fill('#rtc-sdp',await leader.inputValue('#rtc-sdp'))
   await visitor.click('#rtc-answer');await visitor.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Antwort bereit'))
   for(const tab of [leader,visitor])await local(tab)
   await leader.fill('#rtc-sdp',await visitor.inputValue('#rtc-sdp'));await leader.click('#rtc-accept')
   await leader.waitForFunction(()=>/aufgebaut|Nachrichtenkanal offen/.test(document.querySelector('#rtcProgress').innerText))
   for(const tab of [leader,visitor]){
    await local(tab)
    if(engine==='chromium')await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nachrichtenkanal offen'))
    assert.equal(await tab.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true)
   }
   await leader.click('#rtcDisconnect')
   if(engine==='webkit'&&await visitor.isEnabled('#rtcDisconnect'))await visitor.click('#rtcDisconnect')
   for(const tab of [leader,visitor]){
    await tab.waitForFunction(()=>document.querySelector('#rtcProgress').textContent.startsWith('Nicht verbunden'))
    await local(tab)
   }
  }
  console.log('Lokaler Raum und zwei Verbindungsversuche OK')
  await visitor.context().close();await leader.context().close()
 }
 if(engine==='chromium')for(const incumbent of ['t7','t3','t6']){
  const network='rtc'
  const host=await page(network),guest=await page(network,network==='tabs'?host.context():undefined)
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  const both=[host,guest]
  if(network==='rtc'){await connect();await guest.waitForFunction(()=>packets.length)}
  const disconnect=async()=>{
   if(network==='rtc'){
    for(const t of both)await t.evaluate(()=>peer.close())
    await guest.waitForFunction(()=>link.readyState==='closed')
   }
  }
  await disconnect()
  const move=(t,id)=>t.evaluate(id=>testApi.commit(s=>{const task=s.tasks.find(x=>x.id===id);task.status='review';task.updatedAt=Date.now()}),id)
  if(incumbent!=='t3'){
   assert.ok(await host.evaluate(()=>testApi.commit(s=>s.tasks.find(x=>x.id==='t3').status='backlog')))
   assert.ok(await move(host,incumbent))
   await connect()
   for(const t of both)await t.waitForFunction(id=>testApi.state.tasks.filter(x=>x.status==='review').map(x=>x.id).join()===id,incumbent)
   await disconnect()
  }
  const candidates=['t3','t6','t7'].filter(id=>id!==incumbent)
  const expected=[incumbent,candidates[0]].sort(),waiting=candidates[1]
  if(incumbent==='t6')candidates.reverse()
  assert.ok(await move(host,candidates[0]));assert.ok(await move(guest,candidates[1]))
  await host.evaluate(()=>testApi.commit(s=>s.tasks.push({...s.tasks[0],id:'separate',title:'Unabhängig',status:'backlog'})))
  await connect()
  const check=async t=>{
   await t.waitForFunction(()=>testApi.state.tasks.some(x=>x.id==='separate')&&testApi.state.tasks.some(x=>x.waitingFor==='review'))
   return t.evaluate(()=>testApi.state.tasks.filter(x=>x.status==='review').map(x=>x.id).sort())
  }
  for(const t of both)assert.deepEqual(await check(t),expected)
  await disconnect();await connect()
  for(const t of both)assert.deepEqual(await check(t),expected)
  await host.waitForTimeout(450);await disconnect()
  for(const t of both){await t.reload();assert.deepEqual(await check(t),expected)}
  for(const t of both){
   const returned=t.locator('[data-col=backlog] [data-tid='+waiting+']')
   assert.match(await returned.innerText(),/Kein freier Platz.*Review/)
   assert.equal(await t.evaluate(()=>testApi.constraint(testApi.state)||''),'')
  }
  await host.context().close();if(network==='rtc')await guest.context().close()
 }
 const p=await page(),click=s=>p.locator(s).click(),fill=(s,v)=>p.locator(s).fill(v),val=s=>p.inputValue(s),txt=s=>p.locator(s).textContent()
 const share=await page()
 share.removeAllListeners('dialog')
 let promptText=''
 share.on('dialog',d=>{promptText=d.message();d.accept('0')})
 await share.click('[data-wip-col=review]')
 assert.match(promptText,/Aufgabenlimit.*Review.*0 bedeutet unbegrenzt/)
 await share.click('#btn-collab')
 assert.match(await share.innerText('#share-scope'),/Spalten.*Verlauf.*lesen/s)
 await share.getByRole('button',{name:'Link mit Kopie aller Aufgaben erstellen',exact:true}).click()
 await share.waitForFunction(()=>document.querySelector('#share-url-out').value.includes('#board='))
 const fromLink=await share.evaluate(async()=>{
  const text=decodeURIComponent(document.querySelector('#share-url-out').value.split('#board=')[1])
  const binary=Uint8Array.from(atob(text.slice(text.indexOf(':')+1)),c=>c.charCodeAt(0))
  const stream=new Blob([binary]).stream()
  return new Response(text.startsWith('gz:')?stream.pipeThrough(new DecompressionStream('gzip')):stream).json()
 })
 assert.deepEqual(fromLink.tasks,await share.evaluate(()=>testApi.state.tasks))
 assert.equal(fromLink.columns.find(c=>c.id==='review').wipLimit,0)
 assert.deepEqual(fromLink.history,await share.evaluate(()=>testApi.state.history))
 await share.context().close()
 const localDay=await page()
 await localDay.clock.setFixedTime(new Date('2027-01-01T00:01:00+01:00'))
 await localDay.click('#btn-new-task')
 assert.equal(await localDay.inputValue('#t-start'),'2027-01-01')
 assert.equal(await localDay.inputValue('#t-due'),'2027-01-05')
 await localDay.context().close()
 const actionPage=await page()
 for(const width of [320,1366]){
  await actionPage.setViewportSize({width,height:820})

  const card=actionPage.locator('[data-tid]').first()
  assert.match(await card.ariaSnapshot(),/button .*Aufgabe bearbeiten/)
  assert.equal(await card.locator('button').count(),0)
  await card.evaluate(el=>{el.activations=0;if(!el.counted)el.addEventListener('click',()=>el.activations++);el.counted=true})
  for(const key of ['Enter','Space']){
   await card.focus();await actionPage.keyboard.press('Shift+Tab');await actionPage.keyboard.press('Tab')
   assert.ok(await card.evaluate(el=>document.activeElement===el))
   await actionPage.keyboard.press(key)
   await actionPage.waitForSelector('dialog[open]')
   assert.ok((await card.getAttribute('aria-label')).includes(await actionPage.inputValue('#t-title')))
   await actionPage.keyboard.press('Escape');await actionPage.waitForFunction(()=>!document.querySelector('dialog[open]'))
   assert.ok(await card.evaluate(el=>document.activeElement===el))
  }
  assert.equal(await card.evaluate(el=>el.activations),2)
 }
 await actionPage.context().close()
 for(const width of [320,390,768,1280]){
  await p.setViewportSize({width,height:860});await p.emulateMedia({colorScheme:width%3?'dark':'light'})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'Breite '+width)
 }
 await p.setViewportSize({width:320,height:840})
 assert.ok(await p.evaluate(()=>document.querySelector('.nav').offsetHeight<210))
 await p.setViewportSize({width:1280,height:840})
 await p.keyboard.press('Tab');assert.notEqual(await p.evaluate(()=>document.activeElement.tagName),'BODY')
 const expected={"get_sprint_summary": ["tasks", "columns"], "create_task": ["requested"]}
 const absent=await page('absent')
 assert.equal(await absent.evaluate(()=>!!window.toolManager||!!document.modelContext),false)
 await absent.context().close()
 for(const profile of ['both','draft','chrome']){
  const t=await page(profile),results=await t.evaluate(async()=>{
    const data=[]
    for(const [kind,x] of registered){
      const props=kind==='draft'?x.naturalLanguageProperties:x
      const input=x.name==='check_json'?{json:'{"private":"SYNTHETIC_1729"}'}:{}
      const value=await x.execute(input)
      data.push({kind,name:x.name,props:JSON.parse(JSON.stringify(props)),value})
      if(x.name==='check_json'&&(await x.execute({json:'{'})).valid!==false)throw Error('JSON')
    }
    return data
  })
  assert.deepEqual(results.map(x=>x.name).sort(),Object.keys(expected).sort())
  for(const {kind,name,props,value} of results){
   assert.equal(kind,profile==='chrome'?'chrome':'draft')
   assert.ok(props.description.length)
   const {inputSchema:input,outputSchema:output}=props
   assert.equal(input.type,'object');assert.equal(input.additionalProperties,false)
   assert.deepEqual(input.required,name==='check_json'?['json']:[])
   assert.deepEqual(Object.keys(input.properties),input.required)
   assert.equal(output.type,'object');assert.equal(output.additionalProperties,false)
   assert.deepEqual(Object.keys(output.properties).sort(),[...expected[name]].sort())
   assert.deepEqual(output.required.sort(),[...expected[name]].sort())
   assert.deepEqual(Object.keys(value).sort(),[...expected[name]].sort())
   for(const key of expected[name]){
    const flag=key==='requested'||key==='valid'
    assert.equal(output.properties[key].type,flag?'boolean':'integer')
    if(flag)assert.equal(value[key],key==='valid')
    else assert.ok(Number.isSafeInteger(value[key])&&value[key]>=0)
   }
   assert.equal(props.annotations.readOnlyHint,!('requested' in value))
  }
  await t.context().close()
 }
 await p.emulateMedia({colorScheme:'light'})
 assert.deepEqual(await p.evaluate(()=>{
 const a=testApi
 const task=(id,points)=>({id,points,title:id,status:'backlog',tags:[],updatedAt:Date.now()})
 a.commit(s=>{s.tasks=[task('a',3),task('b',5)];s.columns[0].wipLimit=2})
 a.commit(s=>s.tasks[0].status='done');a.commit(s=>s.tasks.push(task('c',5)))
 const full=a.commit(s=>s.tasks.push(task('d',2)))
 const cycle=a.commit(s=>{s.tasks[1].dependsOn='c';s.tasks[2].dependsOn='b'})
 const rejected=a.mergeBoard({tasks:[task('d',2)]})
 return [a.state.history.slice(-3).map(x=>[x.left,x.total]),full,cycle,rejected]
 }),[[[8,8],[5,8],[10,13]],false,false,0])
 await p.reload();await p.waitForFunction(()=>testApi.state.history?.at(-1).left===10)
 await p.evaluate(()=>{
   const dt=new DataTransfer();dt.setData('text/plain','a')
   document.querySelector('[data-col=backlog]').dispatchEvent(new DragEvent('drop',{dataTransfer:dt,bubbles:true,cancelable:true}))
 })
 assert.match(await txt('#toast'),/Spalte voll/)
 await click('[data-view=list]');await p.getByRole('button',{name:'Punkte ↕'}).press('Enter')
 assert.equal(await p.getAttribute('[data-sort=points]','aria-sort'),'ascending')
 await p.press('[data-sort=title] button','Enter')
 assert.equal(await p.getAttribute('[data-sort=title]','aria-sort'),'ascending')
 const bars=await page()
 await bars.click('[data-view=gantt]');await bars.locator('.gantt-bar').first().press('Enter')
 await bars.waitForSelector('#dlg-task[open]');await bars.keyboard.press('Escape')
 await bars.click('[data-view=dashboard]')
 assert.deepEqual(await bars.evaluate(()=>{
   const a=testApi,last=a.state.history.at(-1),start=last.at-100000
   a.state.history=[{at:start,total:18,left:14},last]
   const packet={tasks:[],history:[{at:start+10000,total:16,left:11},{at:5,total:3,left:9}]}
   a.mergeBoard(packet);const again=a.mergeBoard(packet)
   const points=document.querySelector('#burndown-svg polyline').getAttribute('points').split(' ')
   return [a.state.history.length,again,Math.round(parseFloat(points[1]))]
 }),[3,0,75])
 await bars.context().close()

 if(engine==='chromium'){
  const host=await page('rtc'),guest=await page('rtc')
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  await connect()
  await host.evaluate(()=>link.send('{'))
  await host.waitForTimeout(140)
  await host.evaluate(()=>testApi.commit(s=>s.tasks.push({...s.tasks[0],id:"fixture",status:"backlog",updatedAt:Date.now()})))
  await guest.waitForFunction(()=>testApi.state.tasks.some(x=>x.id==="fixture"))
  await host.evaluate(()=>link.close());await guest.waitForFunction(()=>link.readyState==='closed')
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
  await connect()
  await guest.waitForFunction(()=>packets.length>0)
  for(const p of [host,guest])await p.evaluate(()=>peer.close())
 }

 if(engine==='chromium')for(const network of ['tabs','rtc']){
  const host=await page(network),guest=await page(network,network==='tabs'?host.context():undefined)
  host.removeAllListeners('dialog');host.on('dialog',d=>d.accept())
  const connect=async()=>{
   for(const [p,init] of [[host,true],[guest,false]])await p.evaluate(init=>{
    const pc=window.peer=new RTCPeerConnection({iceServers:[]})
    const attach=ch=>{window.link=ch;window.packets=[];ch.addEventListener('message',e=>packets.push(e.data));testApi.attach(ch)}
    if(init)attach(pc.createDataChannel('offline'));else pc.ondatachannel=e=>attach(e.channel)
    window.negotiate=async desc=>{
     if(desc)await pc.setRemoteDescription(desc)
     await pc.setLocalDescription(desc?await pc.createAnswer():await pc.createOffer())
     if(pc.iceGatheringState!=='complete')await new Promise(r=>pc.onicegatheringstatechange=()=>{if(pc.iceGatheringState==='complete')r()})
     return pc.localDescription.toJSON()
    }
   },init)
   const offer=await host.evaluate(()=>negotiate()),answer=await guest.evaluate(d=>negotiate(d),offer)
   await host.evaluate(d=>peer.setRemoteDescription(d),answer)
   for(const p of [host,guest])await p.waitForFunction(()=>window.link?.readyState==='open')
  }
  if(network==='rtc')await connect()
  await host.evaluate(()=>testApi.commit(s=>s.history.unshift({at:1555555555,total:20,left:15})))
  await guest.waitForFunction(()=>testApi.state.history?.some(r=>r.at===1555555555))
  const editRow=t=>t.evaluate(()=>testApi.openTaskModal('t1'))
  const checkBoth=t=>t.waitForFunction(()=>testApi.state.tasks.some(r=>r.id==='t1'&&r.title==='Gemeinsamer Titel'&&r.description==='Neuer Inhalt'))
  for(const t of [host,guest])await editRow(t)
  await host.fill('#t-title','Gemeinsamer Titel');await host.click('#t-save')
  await guest.waitForFunction(()=>testApi.state.tasks.some(r=>r.id==='t1'&&r.title==='Gemeinsamer Titel'))
  await guest.fill('#t-desc','Neuer Inhalt');await guest.click('#t-save')
  for(const t of [host,guest]){await checkBoth(t);await editRow(t)}
  await host.fill('#t-title','Links');await guest.fill('#t-title','Rechts')
  await host.click('#t-save');await guest.click('#t-save')
  for(const t of [host,guest])await t.waitForSelector('[data-resolve=title]')
  await host.locator('[data-resolve=title]').filter({hasText:'Links'}).click()
  for(const t of [host,guest])await t.waitForFunction(()=>testApi.state.tasks.some(r=>r.id==='t1'&&r.title==='Links'&&r.description==='Neuer Inhalt')&&!document.querySelector('[data-resolve=title]'))
  const write=(tab,id)=>tab.evaluate(id=>{
    const fn=s=>{
      const list=s.tasks
      const old=list.find(x=>x.id===id)
      const update={id,title:'Änderung '+id,updatedAt:Math.max((old?.updatedAt||0)+1,Date.now())}
      if(old)Object.assign(old,update)
      else list.push({...structuredClone(list[0]),...update})
    }
    testApi.commit(fn)
  },id)
  const remove=id=>host.evaluate(id=>{testApi.openTaskModal(id);document.querySelector("#t-delete").click()},id)
  const wait=(tab,id)=>tab.waitForFunction(id=>testApi.state.tasks.some(x=>x.id===id),id)
  const exists=(tab,id)=>tab.evaluate(id=>testApi.state.tasks.some(x=>x.id===id),id)
  await write(host,'gone');await wait(guest,'gone')
  const old=await guest.evaluate(()=>structuredClone(testApi.state))
  await remove('gone');await guest.waitForTimeout(300)
  await write(guest,'other');await wait(host,'other')
  const bad=[await exists(host,'gone'),await exists(guest,'gone')]
  console.log('Reproduktion',network,JSON.stringify(bad))
  assert.deepEqual(bad,[false,false])
  await host.evaluate(s=>testApi.mergeBoard(s),old)
  assert.equal(await exists(host,'gone'),false)
  if(network==='rtc'){
   await write(host,'conflict');await wait(guest,'conflict')
   for(const t of [host,guest])await t.evaluate(()=>peer.close())
   await guest.waitForFunction(()=>link.readyState==='closed')
   await remove('conflict');await write(guest,'conflict')
   await connect()
   await guest.waitForFunction(()=>!testApi.state.tasks.some(x=>x.id==='conflict'))
   await guest.waitForSelector('#syncConflicts')
   for(const t of [host,guest])await t.evaluate(()=>peer.close())
  }
  await host.waitForTimeout(380)
  for(const t of [host,guest]){
   await t.reload();await wait(t,'other');assert.equal(await exists(t,'gone'),false)
   if(network==='rtc')assert.equal(await exists(t,'conflict'),false)
  }
  if(network==='rtc')await guest.waitForSelector('#syncConflicts')
  await host.context().close();if(network==='rtc')await guest.context().close()
 }

 // Testdoubles for both storage backends, scoped to this temporary page.
 const denied=await page()
 await denied.evaluate(async()=>{
   const fail=()=>{throw new DOMException('Test','QuotaExceededError')}
   IDBDatabase.prototype.transaction=fail
   Storage.prototype.setItem=fail
   await testApi.saveState(testApi.state)
 })
 assert.ok(await denied.isVisible('#writeProblem'))
 assert.doesNotMatch(await denied.locator('body').innerText(),/Lokal gespeichert/)
 await denied.context().close()
 assert.deepEqual(errors,[]);assert.deepEqual(requests,[])
 console.log(engine,'OK')
 }finally{await browser.close()}
}
;(async()=>{try{for(const engine of (process.argv.slice(2).length?process.argv.slice(2):['chromium','webkit']))await main(engine)}finally{fs.rmSync(dir,{recursive:true,force:true})}})().catch(e=>{console.error(e);process.exitCode=1})
