import {mount} from './portrait.js?v=20261229c'
import {roomArt} from './stage-art.js?v=20261229c'
import {HughLivingOrb} from './hugh-orb.js?v=20261229c'

const $=s=>document.querySelector(s)
let handTip=null
const portrait=mount($('#avatar'),$('#pilot'),tip=>{
  handTip=tip
  if(!wallMode)drawBeam()
})

let content=null
let manifest={sticks:{},you:{}}
let sections=[]
let questions=[]
let sectionById=new Map()
let questionById=new Map()

let currentSection=0
let currentQuestion=null
let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
let voiceOn=true
let tourActive=false
let wallMode=false
let sticksForm='sticks'
let acResults=[]
let acIndex=-1
let audioEpoch=0
let audioCtx=null
let activeSource=null
let draDelta=0
let aspState=0
let activeLineIndex=0
let walkTimer=null
let introMorphTimer=null

// ---------------------------------------------------------------------------
// Interactive Spread Sheets (Screenshot 2: clickable lines + beam targets)
// ---------------------------------------------------------------------------

const SHEETS={
  overview:{
    file:'Introduction · Cross Dynamics',
    foot:'Introduction · Pick a topic, open the DRA Paper Stage, or ask Sticks below',
    intro:true,
    lines:[
      {tag:'01',title:'What is Cross Dynamics?',sub:'One spine from algebraic meaning to typed compilers, live GPU demos & guarded agents.',qid:'ov-what'},
      {tag:'02',title:'Why meaning leaks in ordinary code',sub:'Plain float arrays lose units and frames; typed representations keep them intact.',qid:'ov-why'},
      {tag:'03',title:'How DRA, VisiLang, Relativity & ASP fit together',sub:'Read 81 DRA pages with STICKS, test 3 m + 4 s, inspect Saturn, step through ASP.',qid:'ov-connect'},
      {tag:'04',title:'What works today vs what is still open',sub:'Runnable tests, preprints & local demos — honest boundaries with no trained weights.',qid:'ov-solid'},
      {tag:'05',title:'Open, independent & local-first',sub:'Created by Richard Cross · vendor-neutral, zero accounts, zero tracking.',qid:'ov-who'},
    ],
  },
  dra:{
    file:'dra_probes.py',
    foot:'DRA · Standard library only · python -B tests/check.py',
    lines:[
      {op:'ctx',code:'# Domain Representation Algebra · Hidden shifts',qid:'dra-what'},
      {op:'ctx',code:'inputs = [2, 5, 8]              # baseline readings',qid:'dra-what'},
      {op:'add',code:'shifted = [x + d for x in inputs]  # shift all together',qid:'dra-shift'},
      {op:'ctx',code:'diffs = (B - C, C - A, A - B)   # (-3, 6, -3) invariant!',qid:'dra-shift'},
      {op:'add',code:'anchor = sum(shifted) / 3       # keep average to recover',qid:'dra-recover'},
      {op:'ctx',code:'recovered = [anchor - 3, anchor, anchor + 3]',qid:'dra-recover'},
      {op:'ctx',code:'# Try locally: python -B tests/check.py',qid:'dra-run'},
    ],
  },
  visilang:{
    file:'visilang_units.vl',
    foot:'VisiLang · Typed compiler · GLSL -> SPIR-V',
    lines:[
      {op:'ctx',code:'# VisiLang · Keep domain meaning down to GPU shaders',qid:'vl-what'},
      {op:'ctx',code:'left  : Length   = 3 m',qid:'vl-what'},
      {op:'del',code:'right : Length   = 4 m          # 3 m + 4 m = 7 m',qid:'vl-what'},
      {op:'add',code:'right : Duration = 4 s          # Incompatible units!',qid:'vl-units'},
      {op:'ctx',code:'total = left + right            # blocked at compile time',qid:'vl-units'},
      {op:'ctx',code:'lower(kernel) -> GLSL -> SPIR-V # same checked meaning',qid:'vl-gpu'},
      {op:'ctx',code:'# Run locally: python examples/run_walkthroughs.py',qid:'vl-run'},
    ],
  },
  relativity:{
    file:'relativity_frame.scene',
    foot:'Relativity · VisiLang kernel DSL running on real GPU',
    lines:[
      {op:'ctx',code:'# Relativity · Live Solar System gravity showcase',qid:'rel-what'},
      {op:'ctx',code:'body    = "Saturn"              # captured GPU frame',qid:'rel-what'},
      {op:'add',code:'pin[0]  = "Rings"               # near arc hides planet',qid:'rel-rings'},
      {op:'add',code:'pin[1]  = "Shadow"              # planet blocks sunlight',qid:'rel-shadow'},
      {op:'add',code:'pin[2]  = "Night side"          # terminator fade',qid:'rel-night'},
      {op:'ctx',code:'mode    = "captured frame here · live simulator via link"',qid:'rel-live'},
    ],
  },
  asp:{
    file:'asp_guard.json',
    foot:'ASP · Provider-neutral host state machine over MCP',
    lines:[
      {op:'ctx',code:'# Agent State Protocol · Host owns allowed moves',qid:'asp-what'},
      {op:'ctx',code:'state_0 = "Start"   -> allowed: ["Begin"]',qid:'asp-what'},
      {op:'add',code:'state_1 = "Working" -> allowed: ["Step", "Finish"]',qid:'asp-state'},
      {op:'ctx',code:'state_2 = "Done"    -> allowed: ["Reset"]',qid:'asp-install'},
      {op:'ctx',code:'transport = "MCP"   # single config block, any provider',qid:'asp-install'},
      {op:'ctx',code:'principle = "Explicit boundaries, just like DRA & VisiLang"',qid:'asp-compare'},
    ],
  },
}

// 4 Wall Boards for Screenshot 3 Stage Wall Mode
const WALL_BOARDS=[
  {
    id:'overview',num:'01',kind:'OVERVIEW',title:'Maths to machine',cream:true,
    steps:[
      {label:'Intent (Why)',qid:'ov-why'},
      {label:'Typed meaning',qid:'ov-connect'},
      {label:'Solid vs Open',qid:'ov-solid'},
    ],
  },
  {
    id:'dra',num:'02',kind:'DRA · MATHS',title:'Hidden shifts',cream:false,
    steps:[
      {label:'Shift all +1',qid:'dra-shift'},
      {label:'Recover average',qid:'dra-recover'},
      {label:'Run tests/check.py',qid:'dra-run'},
    ],
  },
  {
    id:'visilang',num:'03',kind:'VISILANG',title:'Typed signals',cream:true,
    steps:[
      {label:'3 m + 4 m = 7 m',qid:'vl-what'},
      {label:'3 m + 4 s blocked',qid:'vl-units'},
      {label:'GLSL → SPIR-V GPU',qid:'vl-gpu'},
    ],
  },
  {
    id:'asp',num:'04',kind:'RELATIVITY & ASP',title:'Live & guarded',cream:false,
    steps:[
      {label:'Saturn shadow pin',qid:'rel-shadow'},
      {label:'ASP state machine',qid:'asp-state'},
      {label:'Connect via MCP',qid:'asp-install'},
    ],
  },
]

// ---------------------------------------------------------------------------
// Static audio narration engine with live WebAudio RMS lip-sync
// ---------------------------------------------------------------------------

function stopAudio(){
  audioEpoch++
  if(activeSource){
    try{activeSource.onended=null;activeSource.stop()}catch{}
    activeSource=null
  }
  portrait.audio(null,null)
  $('#replayVoice').classList.remove('playing')
}

async function ensureAudioContext(){
  if(!audioCtx)audioCtx=new (window.AudioContext||window.webkitAudioContext)()
  if(audioCtx.state==='suspended'){
    try{await audioCtx.resume()}catch{}
  }
  return audioCtx
}

async function playClip(url,speaker,epoch){
  if(!url||!voiceOn)return false
  try{
    const ctx=await ensureAudioContext()
    if(epoch!==audioEpoch||ctx.state!=='running')return false
    const resp=await fetch(url)
    if(!resp.ok||epoch!==audioEpoch)return false
    const buf=await resp.arrayBuffer()
    if(epoch!==audioEpoch)return false
    const decoded=await ctx.decodeAudioData(buf)
    if(epoch!==audioEpoch)return false

    const analyser=ctx.createAnalyser()
    analyser.fftSize=1024
    const samples=new Float32Array(analyser.fftSize)
    const src=ctx.createBufferSource()
    src.buffer=decoded
    src.connect(analyser)
    analyser.connect(ctx.destination)
    activeSource=src
    $('#replayVoice').classList.add('playing')

    portrait.audio(speaker,()=>{
      analyser.getFloatTimeDomainData(samples)
      let sum=0
      for(let i=0;i<samples.length;i++)sum+=samples[i]*samples[i]
      const rms=Math.min(1,Math.sqrt(sum/samples.length)*5.8)
      return rms<.035?0:rms
    })

    await new Promise(resolve=>{
      src.onended=()=>{
        if(activeSource===src)activeSource=null
        resolve()
      }
      src.start()
    })
    if(epoch===audioEpoch){
      portrait.audio(null,null)
      $('#replayVoice').classList.remove('playing')
    }
    return true
  }catch{
    if(epoch===audioEpoch){
      portrait.audio(null,null)
      $('#replayVoice').classList.remove('playing')
    }
    return false
  }
}

async function narrateItem(item,{userInitiated=false}={}){
  stopAudio()
  const epoch=audioEpoch
  const youClip=manifest.you?.[item.id]?.file
  const sticksClip=manifest.sticks?.[item.id]?.file
  updateAudioBadge(item)
  if(!voiceOn||!userInitiated)return
  if(youClip){
    const ok=await playClip(youClip,'user',epoch)
    if(epoch!==audioEpoch)return
    if(ok)await new Promise(r=>setTimeout(r,140))
    if(epoch!==audioEpoch)return
  }
  if(sticksClip){
    await playClip(sticksClip,'sticks',epoch)
  }
}

function updateAudioBadge(item){
  const badge=$('#audioBadge')
  const hasSticks=Boolean(manifest.sticks?.[item.id]?.file)
  const hasYou=Boolean(manifest.you?.[item.id]?.file)
  if(hasYou&&hasSticks)badge.textContent='Dual voice · You + Sticks'
  else if(hasSticks)badge.textContent='Sticks voice · Piper'
  else badge.textContent='Text guide'
}

// ---------------------------------------------------------------------------
// Syntax highlighting + Studio Spread Sheet (Screenshot 2 left board)
// ---------------------------------------------------------------------------

function paintCode(span,text){
  const parts=text.split(/(#.*|"[^"]*"|\b(?:for|in|sum|lower|blocked|allowed|pipeline|solid|open|author|inputs|shifted|diffs|anchor|recovered|left|right|total|body|mode|transport|principle)\b|\b\d+(?:\.\d+)?\b)/g)
  for(const part of parts){
    if(!part)continue
    const s=document.createElement('span')
    if(part.startsWith('#'))s.className='noteTok'
    else if(part.startsWith('"'))s.className='strTok'
    else if(/^\d/.test(part))s.className='numTok'
    else if(/^(?:for|in|sum|lower|blocked|allowed|pipeline|solid|open|author|inputs|shifted|diffs|anchor|recovered|left|right|total|body|mode|transport|principle)$/.test(part))s.className='kw'
    s.textContent=part
    span.append(s)
  }
}

function renderSourceSheet(sectionId,targetQid){
  const sec=sectionById.get(sectionId)
  const sheet=SHEETS[sectionId]
  const title=$('#sheetTitle')
  title.replaceChildren()
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
  const path=document.createElementNS('http://www.w3.org/2000/svg','path')
  path.setAttribute('d',sec.iconPath);svg.append(path)
  title.append(svg,sheet.file)

  $('#read').textContent=sec.linkLabel+' ↗'
  $('#read').href=sec.linkUrl
  $('#repoLink').textContent=sec.repoLabel+' ↗'
  $('#repoLink').href=sec.repoUrl
  $('#footMeta').textContent=sheet.foot

  const box=$('#linesBox');box.replaceChildren()
  let chosenIdx=sheet.lines.findIndex(l=>l.qid===targetQid)
  if(chosenIdx<0)chosenIdx=0
  activeLineIndex=chosenIdx

  if(sheet.intro){
    const hero=document.createElement('div');hero.className='introHero'
    hero.innerHTML='<small>GUIDED STUDIO INTRODUCTION</small><h1>One spine, from maths to machine.</h1><p>Explore Cross Dynamics with STICKS — read the 81-page DRA preprints on the studio stage, test live interactive exhibits, or switch STICKS into his HUGH Living Glyph Orb.</p>'
    box.append(hero)
    sheet.lines.forEach((line,i)=>{
      const btn=document.createElement('button')
      btn.type='button'
      btn.className='introRow'+(i===chosenIdx?' pointed':'')
      btn.setAttribute('role','listitem')
      const num=document.createElement('span');num.className='introNum';num.textContent=line.tag
      const body=document.createElement('span');body.className='introBody'
      const h=document.createElement('span');h.className='introTitle';h.textContent=line.title
      const sub=document.createElement('span');sub.className='introSub';sub.textContent=line.sub
      body.append(h,sub)
      btn.append(num,body)
      btn.onclick=()=>{
        stopWalkthrough()
        activeLineIndex=i
        askById(line.qid,{userInitiated:true,lineIdx:i})
      }
      box.append(btn)
    })
    requestAnimationFrame(drawBeam)
    return
  }

  sheet.lines.forEach((line,i)=>{
    const btn=document.createElement('button')
    btn.type='button'
    btn.className='lineRow '+(line.op==='add'?'add':line.op==='del'?'del':'')+(i===chosenIdx?' pointed':'')
    btn.setAttribute('role','listitem')
    const num=document.createElement('span');num.className='num';num.textContent=String(i+1)
    const sign=document.createElement('span');sign.className='sign';sign.textContent=line.op==='add'?'+':line.op==='del'?'−':''
    const txt=document.createElement('span');txt.className='txt'
    paintCode(txt,line.code)
    btn.append(num,sign,txt)
    btn.onclick=()=>{
      stopWalkthrough()
      activeLineIndex=i
      askById(line.qid,{userInitiated:true,lineIdx:i})
    }
    box.append(btn)
  })
  requestAnimationFrame(drawBeam)
}

// ---------------------------------------------------------------------------
// Studio Spread Right Insight Card (Screenshot 2 right board)
// ---------------------------------------------------------------------------

function makeBtn(parent,label,handler,cls=''){
  const b=document.createElement('button')
  b.type='button';b.textContent=label;if(cls)b.className=cls
  b.onclick=handler;parent.append(b);return b
}

function renderInsight(sectionId,action){
  const card=$('#insightCard')
  card.replaceChildren()
  card.classList.toggle('darkExhibit',sectionId==='relativity')

  if(sectionId==='overview'){
    const clips=Object.keys(manifest.sticks||{}).length
    const h=document.createElement('div');h.className='insightHead'
    h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m7 10V4m7 15v-6"/></svg><span>Start exploring</span>'
    const stat=document.createElement('div');stat.className='bigStat'
    stat.innerHTML=action==='status'?'3 <small>solid · 2 open</small>':action==='about'?'Open <small>vendor-neutral</small>':String(questions.length)+' <small>Q&amp;A · '+clips+' voiced clips</small>'
    const sub=document.createElement('div');sub.className='subDelta'+(action==='why'?' warn':'')
    sub.textContent=action==='why'?'Without typed meaning, velocity turns into a raw float[]':action==='status'?'Honest scope: runnable source, preprints & demos — no trained weights':action==='about'?'Independent research by Richard Cross':'Jump straight into the DRA Paper Stage, try the Stage Wall, or ask STICKS below'
    const actions=document.createElement('div');actions.className='introActions'
    makeBtn(actions,'Read DRA Papers with STICKS →',()=>{stopWalkthrough();askById(DraPanel.start)},'ctaPrimary')
    makeBtn(actions,'Open Stage Wall',()=>{stopWalkthrough();setWallMode(true)},'ctaSecondary')
    makeBtn(actions,'Try DRA Probes',()=>{stopWalkthrough();askById('dra-what')},'ctaSecondary')
    const tiles=document.createElement('div');tiles.className='creamTiles'
    const items=action==='status'
      ?[['DRA','3 preprints','lit'],['VisiLang','SPIR-V','lit'],['Glyphs','Provisional','warn']]
      :[['01 Maths','DRA',action==='spine'?'lit':''],['02 Lang','VisiLang',action==='why'?'warn':'lit'],['03 GPU','Relativity','']]
    for(const [k,v,cls] of items){
      const t=document.createElement('div');t.className=('creamTile '+cls).trim()
      t.innerHTML='<span>'+k+'</span><strong>'+v+'</strong>'
      tiles.append(t)
    }
    const f=document.createElement('div');f.className='formulaBox'+(action==='why'?' warn':'')
    f.textContent=action==='why'?'raw float[i]  ≠  Velocity(m/s, orbit_frame)':'Intent  →  Typed meaning  →  GPU Hardware'
    const pills=document.createElement('div');pills.className='creamPills'
    makeBtn(pills,'Why meaning leaks',()=>askById('ov-why'),action==='why'?'active':'')
    makeBtn(pills,'Solid vs Open',()=>askById('ov-solid'),action==='status'?'active':'')
    makeBtn(pills,'About & licence',()=>askById('ov-who'),action==='about'?'active':'')
    card.append(h,stat,sub,actions,tiles,f,pills)
    return
  }

  if(sectionId==='dra'){
    if(action==='reset')draDelta=0
    if(action==='shift')draDelta=Math.min(12,draDelta+1)
    const vals=[2,5,8].map(x=>x+draDelta)
    const avg=5+draDelta
    const h=document.createElement('div');h.className='insightHead'
    h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m7 10V4m7 15v-6"/></svg><span>Difference probes</span>'
    const stat=document.createElement('div');stat.className='bigStat'
    stat.innerHTML=String(avg)+' <small>average anchor</small>'
    const sub=document.createElement('div');sub.className='subDelta'
    sub.textContent=draDelta===0?'Baseline inputs [2, 5, 8] · Shift all +1 to test':'Shifted by +'+(draDelta)+' · All 3 differences stayed unchanged!'
    const meters=document.createElement('div');meters.className='meterList'
    const maxV=Math.max(20,...vals)
    ;[['A · input',vals[0],''],['B · input',vals[1],'mintFill'],['C · input',vals[2],'mintFill']].forEach(([lbl,v,fill])=>{
      const row=document.createElement('div');row.className='meterRow'
      row.innerHTML='<span>'+lbl+'</span><span class="track"><i class="'+fill+'"></i></span><b>'+v+'</b>'
      row.querySelector('.track i').style.width=Math.round(v/maxV*100)+'%'
      meters.append(row)
    })
    const f=document.createElement('div');f.className='formulaBox'
    f.textContent=action==='recover'
      ?'Recovered from average '+avg+':  ['+vals.join(', ')+']'
      :'Diffs:  B−C = −3   ·   C−A = +6   ·   A−B = −3'
    const pills=document.createElement('div');pills.className='creamPills'
    makeBtn(pills,'−1',()=>{draDelta=Math.max(0,draDelta-1);renderInsight('dra','stay')})
    makeBtn(pills,'+1 Shift all',()=>askById('dra-shift'),action==='shift'?'active':'')
    makeBtn(pills,'Recover shift',()=>askById('dra-recover'),action==='recover'?'active':'')
    makeBtn(pills,'Read with STICKS',()=>{stopWalkthrough();askById(DraPanel.start)},'active')
    makeBtn(pills,'Run tests/check.py',()=>askById('dra-run'),action==='code'?'active':'')
    card.append(h,stat,sub,meters,f,pills)
    return
  }

  if(sectionId==='visilang'){
    const mismatch=action==='seconds'
    const h=document.createElement('div');h.className='insightHead'
    h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m7 10V4m7 15v-6"/></svg><span>Domain type check</span>'
    const stat=document.createElement('div');stat.className='bigStat'
    stat.innerHTML=mismatch?'Blocked <small>unit mismatch</small>':'7 <small>metres · valid</small>'
    const sub=document.createElement('div');sub.className='subDelta'+(mismatch?' warn':'')
    sub.textContent=action==='gpu'?'Lowering path: VisiLang → GLSL → SPIR-V GPU kernel':mismatch?'Length + Duration has no single length result':'Both inputs share domain Length (m)'
    const tiles=document.createElement('div');tiles.className='creamTiles'
    const rows=action==='gpu'
      ?[['01 Source','Typed IR','lit'],['02 Shader','GLSL','lit'],['03 GPU','SPIR-V','lit']]
      :[['Left','3 m',''],['Right',mismatch?'4 s':'4 m',mismatch?'warn':''],['Check',mismatch?'Error':'7 m',mismatch?'warn':'lit']]
    for(const [k,v,cls] of rows){
      const t=document.createElement('div');t.className=('creamTile '+cls).trim()
      t.innerHTML='<span>'+k+'</span><strong>'+v+'</strong>'
      tiles.append(t)
    }
    const f=document.createElement('div');f.className='formulaBox'+(mismatch?' warn':'')
    f.textContent=action==='gpu'?'VisiLang source  →  GLSL  →  SPIR-V':mismatch?'3 m  +  4 s  →  Incompatible units':'3 m  +  4 m  =  7 m'
    const pills=document.createElement('div');pills.className='creamPills'
    makeBtn(pills,'4 metres',()=>askById('vl-what'),!mismatch&&action!=='gpu'?'active':'')
    makeBtn(pills,'4 seconds',()=>askById('vl-units'),mismatch?'active':'')
    makeBtn(pills,'GPU shaders',()=>askById('vl-gpu'),action==='gpu'?'active':'')
    makeBtn(pills,'Run walkthroughs',()=>askById('vl-run'),action==='code'?'active':'')
    card.append(h,stat,sub,tiles,f,pills)
    return
  }

  if(sectionId==='relativity'){
    const box=document.createElement('div');box.className='saturnBox'
    const img=document.createElement('img')
    img.src='saturn.webp'
    img.alt='Saturn and its rings captured from the Relativity GPU simulator'
    box.append(img)
    const pins=[['Rings','rel-rings','rings'],['Shadow','rel-shadow','shadow'],['Night side','rel-night','night']]
    pins.forEach(([lbl,qid,key],i)=>{
      const p=makeBtn(box,lbl,()=>askById(qid),'pin pin'+i)
      p.setAttribute('aria-pressed',String(action===key))
    })
    const cap=document.createElement('div');cap.className='saturnCap'
    cap.textContent='Captured Relativity frame · Click any pin'
    box.append(cap)
    card.append(box)
    return
  }

  if(sectionId==='asp'){
    if(action==='start')aspState=0
    else if(action==='working')aspState=1
    else if(action==='done')aspState=2
    const names=['Start','Working','Done']
    const allowed=[['Begin'],['Step','Finish'],['Reset']][aspState]
    const h=document.createElement('div');h.className='insightHead'
    h.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19V9m7 10V4m7 15v-6"/></svg><span>Host state machine</span>'
    const stat=document.createElement('div');stat.className='bigStat'
    stat.innerHTML=names[aspState]+' <small>state '+(aspState+1)+'/3</small>'
    const sub=document.createElement('div');sub.className='subDelta'
    sub.textContent='Allowed tools right now: '+allowed.join(' · ')
    const tiles=document.createElement('div');tiles.className='creamTiles'
    names.forEach((n,i)=>{
      const t=document.createElement('div');t.className='creamTile'+(i===aspState?' lit':'')
      t.innerHTML='<span>0'+(i+1)+'</span><strong>'+n+'</strong>'
      tiles.append(t)
    })
    const f=document.createElement('div');f.className='formulaBox'
    f.textContent='MCP transport · Host rejects out-of-state tool calls'
    const pills=document.createElement('div');pills.className='creamPills'
    makeBtn(pills,'Start',()=>askById('asp-what'),aspState===0?'active':'')
    makeBtn(pills,'Working',()=>askById('asp-state'),aspState===1?'active':'')
    makeBtn(pills,'Done / MCP',()=>askById('asp-install'),aspState===2?'active':'')
    makeBtn(pills,'Compare stack',()=>askById('asp-compare'))
    card.append(h,stat,sub,tiles,f,pills)
  }
}

// ---------------------------------------------------------------------------
// Glowing Aqua Laser Beam from Sticks' Hand to Highlighted Line (Screenshot 2)
// ---------------------------------------------------------------------------

function drawBeam(){
  const beam=$('#beam17')
  if(wallMode||window.innerWidth<=800){beam.style.display='none';return}
  const active=$('#linesBox .pointed')
  const box=$('#linesBox')
  const studio=$('#studio')
  if(!active||!box){beam.style.display='none';return}
  const sr=studio.getBoundingClientRect()
  const br=box.getBoundingClientRect()
  const ar=active.getBoundingClientRect()
  const art=$('#avatar').getBoundingClientRect()
  const rail=$('.rail').getBoundingClientRect()
  if(ar.bottom<br.top+4||ar.top>br.bottom-4||!art.width){beam.style.display='none';return}

  beam.setAttribute('width',String(Math.ceil(sr.width)))
  beam.setAttribute('height',String(Math.ceil(sr.height)))
  beam.setAttribute('viewBox',`0 0 ${sr.width.toFixed(1)} ${sr.height.toFixed(1)}`)
  beam.style.width=sr.width+'px'
  beam.style.height=sr.height+'px'

  const tx=br.right-19-sr.left
  const ty=ar.top+ar.height/2-sr.top
  const side=Math.min(art.width,art.height)
  const tip=handTip||{x:54,y:132}
  const sx=art.left+art.width/2+side*(tip.x/240-.5)-sr.left
  const sy=art.bottom-side*(1-tip.y/240)-sr.top
  const gutterX=br.right+12-sr.left
  const railY=rail.top-2-sr.top
  const bendX=art.left-10-sr.left

  $('#beamPath').setAttribute('d',
    `M${sx.toFixed(1)} ${sy.toFixed(1)} Q${bendX.toFixed(1)} ${(sy-14).toFixed(1)} ${bendX.toFixed(1)} ${(railY+14).toFixed(1)} Q${bendX.toFixed(1)} ${railY.toFixed(1)} ${(bendX-14).toFixed(1)} ${railY.toFixed(1)} H${(gutterX+10).toFixed(1)} Q${gutterX.toFixed(1)} ${railY.toFixed(1)} ${gutterX.toFixed(1)} ${(railY-12).toFixed(1)} V${ty.toFixed(1)} H${tx.toFixed(1)}`
  )
  $('#beamDot').setAttribute('cx',tx.toFixed(1))
  $('#beamDot').setAttribute('cy',ty.toFixed(1))
  beam.style.display='block'
}

// ---------------------------------------------------------------------------
// Interactive Stage Wall + Walking Sticks Sprite + Dotted Laser (Screenshot 3)
// ---------------------------------------------------------------------------

const walkSprite=new Image();walkSprite.src='walk.png'
const pointSprite=new Image();pointSprite.src='point.png'
const wallOrb=new HughLivingOrb({compact:true})
const readerOrb=new HughLivingOrb({compact:true})
const spriteTargetsCache=new Map()
const walker={x:.34,targetX:.34,facing:1,frame:0,moving:false,activeQid:'ov-connect',raf:0,lastTs:0,trail:[]}
const readerWalker={active:false,x:.52,targetX:.52,facing:1,frame:0,moving:false,raf:0,lastTs:0,trail:[],aim:{kind:'visual',rx:.46,ry:.44}}

function sampleSpriteTargets(img,frameIdx,size){
  if(!img.complete||!img.naturalWidth)return null
  const key=img.src+'#'+frameIdx+'@'+Math.round(size)
  if(!spriteTargetsCache.has(key)){
    const side=img.naturalHeight
    const board=document.createElement('canvas')
    board.width=board.height=side
    const bctx=board.getContext('2d')
    bctx.drawImage(img,frameIdx*side,0,side,side,0,0,side,side)
    const data=bctx.getImageData(0,0,side,side).data
    const pts=[]
    const scale=size/side
    for(let k=0;k<data.length;k+=4){
      if(data[k+3]>110){
        const sx=((k/4)%side-side/2)*scale
        const sy=(Math.floor(k/(4*side))-side*0.52)*scale
        pts.push([sx,sy])
      }
    }
    spriteTargetsCache.set(key,pts.length?Array.from({length:120},(_,i)=>pts[Math.floor((i*pts.length)/120)]):null)
  }
  return spriteTargetsCache.get(key)
}

function scheduleWallLoop(){
  if(walker.raf){cancelAnimationFrame(walker.raf);walker.raf=0}
  if(!wallMode)return
  if(!paused&&(walker.moving||sticksForm==='orb'||wallOrb.isMorphing)){
    walker.raf=requestAnimationFrame(renderWalkerFrame)
  }
}

function scheduleReaderLoop(){
  if(readerWalker.raf){cancelAnimationFrame(readerWalker.raf);readerWalker.raf=0}
  if(!readerWalker.active||wallMode)return
  if(!paused&&(readerWalker.moving||sticksForm==='orb'||readerOrb.isMorphing||document.body.dataset.voice==='sticks')){
    readerWalker.raf=requestAnimationFrame(renderReaderWalkerFrame)
  }
}

function resolveReaderTarget(stageEl){
  const sr=stageEl.getBoundingClientRect()
  if(!sr.width||!sr.height)return null
  if(readerWalker.aim.kind==='visual'){
    const el=$('#insightCard .dr-demo canvas')||$('#insightCard .dr-demo .dl-cells')||$('#insightCard .dr-answers')||$('#insightCard .dr-demo')||$('#insightCard .dr-modeGrid')||$('#insightCard .dr-heading')
    if(el){
      const er=el.getBoundingClientRect()
      if(er.width&&er.height){
        return {
          tx:er.left+Math.min(er.width*.28,72)-sr.left,
          ty:er.top+er.height*.48-sr.top,
          side:'right',
        }
      }
    }
  }
  const vp=$('#linesBox .db-viewport')||$('#linesBox')
  if(!vp)return null
  const vr=vp.getBoundingClientRect()
  if(!vr.width||!vr.height)return null
  const rx=typeof readerWalker.aim.rx==='number'?readerWalker.aim.rx:.46
  const ry=typeof readerWalker.aim.ry==='number'?readerWalker.aim.ry:.44
  return {
    tx:vr.left+vr.width*rx-sr.left,
    ty:vr.top+vr.height*ry-sr.top,
    side:'left',
  }
}

function aimReaderWalker(spec){
  if(spec)readerWalker.aim={...readerWalker.aim,...spec}
  const stageEl=$('#spreadView')
  if(!readerWalker.active||wallMode||!stageEl.clientWidth)return
  const pt=resolveReaderTarget(stageEl)
  if(pt){
    const targetRatio=pt.tx/stageEl.clientWidth
    const stand=pt.side==='right'
      ?Math.max(.44,Math.min(.57,targetRatio-.16))
      :Math.max(.56,Math.min(.72,targetRatio+.22))
    readerWalker.targetX=stand
    readerWalker.facing=targetRatio>=readerWalker.targetX?1:-1
    if(paused){readerWalker.x=readerWalker.targetX;readerWalker.moving=false}
    else readerWalker.moving=Math.abs(readerWalker.targetX-readerWalker.x)>.008
  }
  readerWalker.lastTs=0
  renderReaderWalkerFrame(performance.now())
}

function setReaderStage(on){
  readerWalker.active=Boolean(on)
  $('#spreadView').classList.toggle('readerStage',readerWalker.active)
  $('#readerFloor').hidden=!readerWalker.active
  $('#readerWalkerCanvas').hidden=!readerWalker.active
  if(!readerWalker.active){
    if(readerWalker.raf){cancelAnimationFrame(readerWalker.raf);readerWalker.raf=0}
    $('#readerBeam').style.display='none'
    readerWalker.trail=[]
  }else{
    readerWalker.lastTs=0
    requestAnimationFrame(()=>aimReaderWalker())
  }
}

function renderReaderWalkerFrame(ts){
  const canvas=$('#readerWalkerCanvas')
  const stageEl=$('#spreadView')
  const beamSvg=$('#readerBeam')
  if(!readerWalker.active||wallMode||!stageEl.clientWidth||!stageEl.clientHeight){
    beamSvg.style.display='none'
    return
  }
  if(canvas.width!==stageEl.clientWidth||canvas.height!==stageEl.clientHeight){
    canvas.width=stageEl.clientWidth;canvas.height=stageEl.clientHeight
  }
  const dt=readerWalker.lastTs?Math.min(.05,(ts-readerWalker.lastTs)/1000):.016
  readerWalker.lastTs=ts

  if(readerWalker.moving&&!paused){
    const dx=readerWalker.targetX-readerWalker.x
    const step=Math.sign(dx)*Math.min(Math.abs(dx),dt*.46)
    readerWalker.x+=step
    readerWalker.facing=dx>=0?1:-1
    readerWalker.frame=(readerWalker.frame+dt*16)%16
    if(Math.abs(readerWalker.targetX-readerWalker.x)<.006){
      readerWalker.x=readerWalker.targetX
      readerWalker.moving=false
      const pt=resolveReaderTarget(stageEl)
      if(pt)readerWalker.facing=(pt.tx/stageEl.clientWidth)>=readerWalker.x?1:-1
    }
  }

  const c=canvas.getContext('2d')
  c.clearRect(0,0,canvas.width,canvas.height)
  c.imageSmoothingEnabled=false
  const narrow=window.innerWidth<=800
  const px=readerWalker.x*canvas.width
  const py=canvas.height-(narrow?10:16)
  const size=narrow?74:Math.min(92,Math.max(76,canvas.height*.20))
  const orbCenterY=py-size*.52
  const orbRadius=size*.40

  const liveJaw=document.body.dataset.voice==='sticks'?Number($('#avatar').dataset.jaw||0):0
  readerOrb.update(dt,liveJaw,{moving:readerWalker.moving,reduced:paused})
  const blend=readerOrb.morphTimer/readerOrb.morphDuration
  const orbWeight=sticksForm==='orb'?1-blend:blend
  canvas.dataset.form=sticksForm
  canvas.dataset.morph=String(readerOrb.isMorphing)
  canvas.dataset.orbStyle='hugh-living'
  canvas.dataset.aim=readerWalker.aim.kind

  if(orbWeight>.2&&readerWalker.moving&&!paused){
    readerWalker.trail.push({x:px,y:orbCenterY,t:readerOrb.time})
  }
  readerWalker.trail=readerWalker.trail.filter(pt=>readerOrb.time-pt.t<.65).slice(-18)
  if(orbWeight>.2&&readerWalker.trail.length>1){
    c.save()
    c.lineCap='round'
    for(let i=1;i<readerWalker.trail.length;i++){
      const a=readerWalker.trail[i-1],b=readerWalker.trail[i]
      const life=Math.max(0,1-(readerOrb.time-b.t)/.65)*orbWeight
      c.strokeStyle=`rgba(128,244,226,${(life*.18).toFixed(3)})`
      c.lineWidth=Math.max(1.5,size*.08*life)
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()
    }
    c.restore()
  }

  c.fillStyle='rgba(0,0,0,.35)'
  c.beginPath();c.ellipse(px,py-4,size*.22,6,0,0,Math.PI*2);c.fill()
  if(orbWeight<.5){
    c.fillStyle='rgba(123,245,216,.55)'
    c.fillRect(Math.round(px-size*.14),Math.round(py-5),Math.round(size*.28),2)
  }

  const img=readerWalker.moving?walkSprite:pointSprite
  const frameIdx=readerWalker.moving?Math.floor(readerWalker.frame)%16:7

  if(orbWeight<1&&img.complete&&img.naturalWidth){
    const fw=img.naturalHeight
    c.save()
    c.translate(px,py)
    c.scale(readerWalker.facing,1)
    c.globalAlpha=1-orbWeight
    c.drawImage(img,frameIdx*fw,0,fw,fw,-size/2,-size,size,size)
    c.restore()
  }
  if(orbWeight>0){
    readerOrb.render(c,px,orbCenterY,orbRadius,{opacity:orbWeight,reduced:paused,showMeter:true})
  }
  if(readerOrb.isMorphing){
    readerOrb.renderMorphSwirl(c,px,orbCenterY,orbRadius,sampleSpriteTargets(img,frameIdx,size),{facing:readerWalker.facing})
  }

  const pt=resolveReaderTarget(stageEl)
  const shadowLine=$('#readerBeamShadow')
  const line=$('#readerBeamLine')
  const dot=$('#readerBeamDot')
  const core=$('#readerBeamCore')
  if(pt&&!readerWalker.moving&&window.innerWidth>800){
    const sr=stageEl.getBoundingClientRect()
    beamSvg.setAttribute('width',String(Math.ceil(sr.width)))
    beamSvg.setAttribute('height',String(Math.ceil(sr.height)))
    beamSvg.setAttribute('viewBox',`0 0 ${sr.width.toFixed(1)} ${sr.height.toFixed(1)}`)
    beamSvg.style.width=sr.width+'px'
    beamSvg.style.height=sr.height+'px'
    const sx=px+readerWalker.facing*(orbWeight>=.5?orbRadius*.96:size*.33)
    const sy=orbWeight>=.5?orbCenterY:py-size*.54
    for(const el of [shadowLine,line]){
      el.setAttribute('x1',sx.toFixed(1));el.setAttribute('y1',sy.toFixed(1))
      el.setAttribute('x2',pt.tx.toFixed(1));el.setAttribute('y2',pt.ty.toFixed(1))
    }
    for(const el of [dot,core]){
      el.setAttribute('cx',pt.tx.toFixed(1));el.setAttribute('cy',pt.ty.toFixed(1))
    }
    beamSvg.style.display='block'
  }else{
    beamSvg.style.display='none'
  }

  scheduleReaderLoop()
}

function cancelIntroMorph(){
  if(introMorphTimer){clearTimeout(introMorphTimer);introMorphTimer=null}
}

function setSticksForm(next,{instant=false,user=true}={}){
  if(user)cancelIntroMorph()
  const target=next==='orb'?'orb':'sticks'
  if(target===sticksForm&&!instant)return
  sticksForm=target
  document.body.dataset.sticksForm=sticksForm
  portrait.setForm(sticksForm,{instant})
  wallOrb.triggerMorph(sticksForm==='orb')
  readerOrb.triggerMorph(sticksForm==='orb')
  if(paused||instant){wallOrb.morphTimer=0;readerOrb.morphTimer=0}

  const isOrb=sticksForm==='orb'
  $('#formToggle').setAttribute('aria-pressed',String(isOrb))
  $('#formToggle span').textContent=isOrb?'Sticks':'Orb'
  $('#guideFace').setAttribute('aria-pressed',String(isOrb))
  $('#guideFace').title=isOrb?'Click to transform Orb back into Sticks':'Click to transform Sticks into Glyph Orb'
  $('#guideName').textContent=isOrb?'Orb':'Sticks'

  if(wallMode){
    walker.lastTs=0
    renderWalkerFrame(performance.now())
  }else if(readerWalker.active){
    readerWalker.lastTs=0
    renderReaderWalkerFrame(performance.now())
  }else{
    requestAnimationFrame(drawBeam)
  }
}

function buildStageWall(){
  const wrap=$('#wallCards');wrap.replaceChildren()
  for(const board of WALL_BOARDS){
    const card=document.createElement('article')
    card.className='wallCard'+(board.cream?' cream':'')
    card.dataset.board=board.id
    const head=document.createElement('div');head.className='wallCardHead'
    head.innerHTML='<span>'+board.num+' · '+board.kind+'</span><span>v1</span>'
    const h3=document.createElement('h3');h3.textContent=board.title
    const steps=document.createElement('div');steps.className='wallSteps'
    board.steps.forEach((st,idx)=>{
      if(idx>0){
        const arr=document.createElement('span');arr.className='wallArrow';arr.textContent='↓'
        steps.append(arr)
      }
      const b=document.createElement('button')
      b.type='button';b.className='wallStepBtn';b.textContent=st.label;b.dataset.qid=st.qid
      b.onclick=()=>{
        stopWalkthrough()
        focusWallStep(st.qid,{userInitiated:true})
      }
      steps.append(b)
    })
    card.append(head,h3,steps)
    wrap.append(card)
  }
}

function findWallQid(qid,sectionId){
  if($('#wallCards [data-qid="'+qid+'"]'))return qid
  const map={overview:'ov-connect',dra:'dra-shift',visilang:'vl-units',relativity:'rel-shadow',asp:'asp-state'}
  return map[sectionId]||'ov-connect'
}

function focusWallStep(qid,{userInitiated=false,triggerAsk=true}={}){
  const mapped=findWallQid(qid,questionById.get(qid)?.section||sections[currentSection]?.id)
  walker.activeQid=mapped
  for(const btn of $('#wallCards').querySelectorAll('.wallStepBtn')){
    const on=btn.dataset.qid===mapped
    btn.classList.toggle('active',on)
    btn.closest('.wallCard').classList.toggle('active',Boolean(btn.closest('.wallCard').querySelector('.wallStepBtn.active')))
  }
  const targetBtn=$('#wallCards .wallStepBtn[data-qid="'+mapped+'"]')
  const wallEl=$('#wallView')
  if(targetBtn&&wallEl.clientWidth){
    const wr=wallEl.getBoundingClientRect()
    const tr=targetBtn.getBoundingClientRect()
    const centerRatio=(tr.left+tr.width/2-wr.left)/wr.width
    const offset=centerRatio>.72?-.15:centerRatio>.5?-.12:.12
    walker.targetX=Math.max(.12,Math.min(.88,centerRatio+offset))
    walker.facing=centerRatio>=walker.targetX?1:-1
    if(paused){walker.x=walker.targetX;walker.moving=false}
    else walker.moving=Math.abs(walker.targetX-walker.x)>.008
  }
  if(triggerAsk)askById(qid,{userInitiated,fromWall:true})
  renderWalkerFrame(performance.now())
}

function renderWalkerFrame(ts){
  const canvas=$('#walkerCanvas')
  const wallEl=$('#wallView')
  if(!wallMode||!wallEl.clientWidth||!wallEl.clientHeight){return}
  if(canvas.width!==wallEl.clientWidth||canvas.height!==wallEl.clientHeight){
    canvas.width=wallEl.clientWidth;canvas.height=wallEl.clientHeight
  }
  const dt=walker.lastTs?Math.min(.05,(ts-walker.lastTs)/1000):.016
  walker.lastTs=ts

  if(walker.moving&&!paused){
    const dx=walker.targetX-walker.x
    const step=Math.sign(dx)*Math.min(Math.abs(dx),dt*.42)
    walker.x+=step
    walker.facing=dx>=0?1:-1
    walker.frame=(walker.frame+dt*16)%16
    if(Math.abs(walker.targetX-walker.x)<.006){
      walker.x=walker.targetX
      walker.moving=false
      const targetBtn=$('#wallCards .wallStepBtn.active')
      if(targetBtn){
        const wr=wallEl.getBoundingClientRect()
        const tr=targetBtn.getBoundingClientRect()
        walker.facing=(tr.left+tr.width/2-wr.left)/wr.width>=walker.x?1:-1
      }
    }
  }

  const c=canvas.getContext('2d')
  c.clearRect(0,0,canvas.width,canvas.height)
  c.imageSmoothingEnabled=false
  const px=walker.x*canvas.width
  const py=canvas.height-26
  const size=Math.min(116,Math.max(82,canvas.height*.26))
  const orbCenterY=py-size*.52
  const orbRadius=size*.40

  const liveJaw=document.body.dataset.voice==='sticks'?Number($('#avatar').dataset.jaw||0):0
  wallOrb.update(dt,liveJaw,{moving:walker.moving,reduced:paused})
  const blend=wallOrb.morphTimer/wallOrb.morphDuration
  const orbWeight=sticksForm==='orb'?1-blend:blend
  canvas.dataset.form=sticksForm
  canvas.dataset.morph=String(wallOrb.isMorphing)
  canvas.dataset.orbStyle='hugh-living'

  // Subtle glide wake behind the orb when moving across the rug
  if(orbWeight>.2&&walker.moving&&!paused){
    walker.trail.push({x:px,y:orbCenterY,t:wallOrb.time})
  }
  walker.trail=walker.trail.filter(pt=>wallOrb.time-pt.t<.65).slice(-18)
  if(orbWeight>.2&&walker.trail.length>1){
    c.save()
    c.lineCap='round'
    for(let i=1;i<walker.trail.length;i++){
      const a=walker.trail[i-1],b=walker.trail[i]
      const life=Math.max(0,1-(wallOrb.time-b.t)/.65)*orbWeight
      c.strokeStyle=`rgba(128,244,226,${(life*.18).toFixed(3)})`
      c.lineWidth=Math.max(1.5,size*.08*life)
      c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()
    }
    c.restore()
  }

  // Ground shadow + glowing cyan hover footplate
  c.fillStyle='rgba(0,0,0,.35)'
  c.beginPath();c.ellipse(px,py-4,size*.22,6,0,0,Math.PI*2);c.fill()
  if(orbWeight<.5){
    c.fillStyle='rgba(123,245,216,.55)'
    c.fillRect(Math.round(px-size*.14),Math.round(py-5),Math.round(size*.28),2)
  }

  const img=walker.moving?walkSprite:pointSprite
  const frameIdx=walker.moving?Math.floor(walker.frame)%16:7

  if(orbWeight<1&&img.complete&&img.naturalWidth){
    const fw=img.naturalHeight
    c.save()
    c.translate(px,py)
    c.scale(walker.facing,1)
    c.globalAlpha=1-orbWeight
    c.drawImage(img,frameIdx*fw,0,fw,fw,-size/2,-size,size,size)
    c.restore()
  }
  if(orbWeight>0){
    wallOrb.render(c,px,orbCenterY,orbRadius,{opacity:orbWeight,reduced:paused,showMeter:true})
  }
  if(wallOrb.isMorphing){
    wallOrb.renderMorphSwirl(c,px,orbCenterY,orbRadius,sampleSpriteTargets(img,frameIdx,size),{facing:walker.facing})
  }

  // Dotted laser beam from Sticks' fingertip (or Orb rim) directly to active wall step!
  const targetBtn=$('#wallCards .wallStepBtn.active')
  const line=$('#wallBeamLine')
  const dot=$('#wallBeamDot')
  const beamSvg=$('#wallBeam')
  if(targetBtn&&!walker.moving&&window.innerWidth>800){
    const wr=wallEl.getBoundingClientRect()
    const tr=targetBtn.getBoundingClientRect()
    beamSvg.setAttribute('width',String(Math.ceil(wr.width)))
    beamSvg.setAttribute('height',String(Math.ceil(wr.height)))
    beamSvg.setAttribute('viewBox',`0 0 ${wr.width.toFixed(1)} ${wr.height.toFixed(1)}`)
    const sx=px+walker.facing*(orbWeight>=.5?orbRadius*.96:size*.33)
    const sy=orbWeight>=.5?orbCenterY:py-size*.54
    const tx=(tr.left+tr.width*(walker.facing>0?.12:.88))-wr.left
    const ty=tr.top+tr.height/2-wr.top
    line.setAttribute('x1',sx.toFixed(1));line.setAttribute('y1',sy.toFixed(1))
    line.setAttribute('x2',tx.toFixed(1));line.setAttribute('y2',ty.toFixed(1))
    dot.setAttribute('cx',tx.toFixed(1));dot.setAttribute('cy',ty.toFixed(1))
    beamSvg.style.display='block'
  }else{
    beamSvg.style.display='none'
  }

  scheduleWallLoop()
}

function setWallMode(on){
  wallMode=Boolean(on)
  $('#spreadView').hidden=wallMode
  $('#wallView').hidden=!wallMode
  $('#wallToggle').setAttribute('aria-pressed',String(wallMode))
  $('#beam17').style.display=wallMode?'none':'block'
  for(const tab of $('#tabs').children){
    if(tab.dataset.id==='wall')tab.setAttribute('aria-selected',String(wallMode))
    else if(wallMode)tab.setAttribute('aria-selected','false')
  }
  if(wallMode){
    if(readerWalker.raf){cancelAnimationFrame(readerWalker.raf);readerWalker.raf=0}
    const qid=currentQuestion?.id&&questionById.has(currentQuestion.id)?currentQuestion.id:sections[currentSection].defaultQuestion
    walker.lastTs=0
    focusWallStep(qid,{userInitiated:false,triggerAsk:false})
  }else{
    if(walker.raf){cancelAnimationFrame(walker.raf);walker.raf=0}
    syncSectionTabs()
    if(readerWalker.active)requestAnimationFrame(()=>aimReaderWalker())
    else requestAnimationFrame(drawBeam)
  }
}

// ---------------------------------------------------------------------------
// Walkthrough auto-stepper ("Walk me through it")
// ---------------------------------------------------------------------------

function stopWalkthrough(){
  if(walkTimer){clearTimeout(walkTimer);walkTimer=null}
  $('#walkBtn').classList.remove('on')
  $('#walkBtn span').textContent='Walk me through it'
}

function startWalkthrough(){
  if(walkTimer){stopWalkthrough();return}
  $('#walkBtn').classList.add('on')
  $('#walkBtn span').textContent='Stop walkthrough'
  const inDraReader=!wallMode&&DraPanel.active()
  const seq=wallMode
    ?WALL_BOARDS.flatMap(b=>b.steps.map(s=>s.qid))
    :inDraReader
      ?DraPanel.tour
      :questions.filter(q=>q.section===sections[currentSection].id&&q.demoAction!=='reader').map(q=>q.id)
  let stepIdx=inDraReader&&DraPanel.tourIndex()>=0?DraPanel.tourIndex():0
  const advance=()=>{
    if(!$('#walkBtn').classList.contains('on'))return
    const qid=seq[stepIdx]
    if(wallMode)focusWallStep(qid,{userInitiated:true})
    else if(inDraReader)DraPanel.startShowMe(stepIdx)
    else askById(qid,{userInitiated:true})
    stepIdx++
    if(stepIdx<seq.length){
      const durSec=manifest.sticks?.[qid]?.sec||5
      walkTimer=setTimeout(advance,Math.round((durSec+1.4)*1000))
    }else{
      walkTimer=setTimeout(stopWalkthrough,3000)
    }
  }
  advance()
}

// ---------------------------------------------------------------------------
// Section navigation, Q&A presentation, and Guided Tour
// ---------------------------------------------------------------------------

function syncSectionTabs(){
  const secId=sections[currentSection]?.id
  for(const tab of $('#tabs').children){
    if(tab.dataset.id==='wall')tab.setAttribute('aria-selected',String(wallMode))
    else tab.setAttribute('aria-selected',String(!wallMode&&tab.dataset.id===secId))
  }
}

function showSection(sectionId,action,targetQid,{updateHash=true}={}){
  const idx=sections.findIndex(s=>s.id===sectionId)
  if(idx<0)return
  currentSection=idx
  const sec=sections[idx]
  document.body.dataset.topic=sec.id
  document.title=sec.name+' · Cross Dynamics Guided Showcase'
  if(updateHash&&location.hash!=='#'+sec.id)history.replaceState(null,'','#'+sec.id)
  syncSectionTabs()
  if(action==='reader'){
    $('#beam17').style.display='none'
    setReaderStage(true)
    DraPanel.show(questionById.get(targetQid))
  }else{
    setReaderStage(false)
    DraPanel.leave()
    renderSourceSheet(sec.id,targetQid)
    renderInsight(sec.id,action)
  }
  updateTourBar()
}

function askById(id,{userInitiated=true,updateHash=true,fromWall=false,lineIdx=null}={}){
  const item=questionById.get(id)
  if(!item)return
  if(item.demoAction==='reader'&&wallMode)setWallMode(false)
  currentQuestion=item
  closeAutocomplete()
  $('#question').value=''
  portrait.typing(false)

  showSection(item.section,item.demoAction,item.id,{updateHash})
  if(lineIdx!==null){
    const rows=$('#linesBox').querySelectorAll('.lineRow,.introRow')
    rows.forEach((r,idx)=>r.classList.toggle('pointed',idx===lineIdx))
    requestAnimationFrame(drawBeam)
  }
  if(wallMode&&!fromWall)focusWallStep(item.id,{userInitiated:false,triggerAsk:false})

  $('#said').hidden=false
  $('#said').textContent=item.question
  $('#reply').textContent=item.reply
  portrait.say(item.reply,item.question)

  const bar=$('#suggest');bar.replaceChildren()
  for(const fid of item.followUps||[]){
    const follow=questionById.get(fid)
    if(!follow)continue
    makeBtn(bar,follow.question,()=>{stopWalkthrough();askById(follow.id,{userInitiated:true})})
  }
  narrateItem(item,{userInitiated})
}

function showChatText(question,reply,followUps){
  stopAudio()
  $('#said').hidden=!question
  if(question)$('#said').textContent=question
  $('#reply').textContent=reply
  portrait.say(reply,question||'')
  $('#audioBadge').textContent='Interactive challenge'
  const bar=$('#suggest');bar.replaceChildren()
  for(const fid of followUps||[]){
    const follow=questionById.get(fid)
    if(!follow)continue
    makeBtn(bar,follow.question,()=>{stopWalkthrough();askById(follow.id,{userInitiated:true})})
  }
}

function showWelcome({animateIntro=false}={}){
  const draIdx=sections.findIndex(s=>s.id==='dra')
  currentSection=draIdx>=0?draIdx:0
  document.body.dataset.topic='dra'
  document.title='Read DRA with STICKS · Cross Dynamics Showcase'
  if(wallMode)setWallMode(false)
  syncSectionTabs()
  $('#beam17').style.display='none'
  setReaderStage(true)
  const sticksCount=Object.keys(manifest.sticks||{}).length
  DraPanel.showWelcome({questions:questions.length,clips:sticksCount})
  updateTourBar()

  currentQuestion=content.welcome
  $('#said').hidden=true
  const introLine='Welcome to Cross Dynamics. Choose “Show me” for a step-by-step guided paper walkthrough, “Read with STICKS” to explore the papers and visuals yourself, or “Your turn” for six quick predictions.'
  $('#reply').textContent=introLine
  portrait.say(introLine,'')
  updateAudioBadge(content.welcome)

  const bar=$('#suggest');bar.replaceChildren()
  makeBtn(bar,'Show me (12-step walkthrough)',()=>{stopWalkthrough();DraPanel.startShowMe(0)})
  makeBtn(bar,'Read with STICKS',()=>{stopWalkthrough();askById(DraPanel.start,{userInitiated:true})})
  makeBtn(bar,'Your turn (6 challenges)',()=>{stopWalkthrough();DraPanel.showQuiz(0)})
  for(const qid of ['dra-polynomial','dra-hodge']){
    const q=questionById.get(qid)
    if(q)makeBtn(bar,q.question,()=>{stopWalkthrough();askById(q.id,{userInitiated:true})})
  }

  // Opening choreography: start as HUGH Living Glyph Orb, then morph into Agent Sticks!
  cancelIntroMorph()
  if(animateIntro&&!paused){
    setSticksForm('orb',{instant:true,user:false})
    introMorphTimer=setTimeout(()=>{
      introMorphTimer=null
      if(!paused&&sticksForm==='orb')setSticksForm('sticks',{user:false})
    },1150)
  }
}

function updateTourBar(){
  const guide=$('#guide')
  guide.hidden=!tourActive
  $('#studio').classList.toggle('withGuide',tourActive)
  $('#tour').setAttribute('aria-expanded',String(tourActive))
  if(!tourActive)return
  const sec=sections[currentSection]
  $('#step').textContent='STEP '+(currentSection+1)+' / '+sections.length+' · '+sec.name.toUpperCase()
  $('#aim').textContent=sec.tourAim
  $('#tourRepo').textContent=sec.repoLabel+' ↗'
  $('#tourRepo').href=sec.repoUrl
  $('#back').disabled=currentSection===0
  $('#next').textContent=currentSection===sections.length-1?'Finish':'Next'
  requestAnimationFrame(drawBeam)
}

// ---------------------------------------------------------------------------
// Autocomplete Combobox Engine (fuzzy token ranking + highlight + keyboard)
// ---------------------------------------------------------------------------

function scoreQuestion(item,raw){
  const q=raw.trim().toLowerCase()
  if(!q)return item.section===sections[currentSection]?.id?20:10
  const sec=sectionById.get(item.section)
  const hay=(item.question+' '+item.reply+' '+sec.name+' '+sec.title+' '+(item.keywords||[]).join(' ')).toLowerCase()
  if(item.question.toLowerCase().includes(q))return 100
  const tokens=(item.demoAction==='reader'?q.replace(/[?.,!]/g,''):q).split(/\s+/).filter(Boolean)
  if(!tokens.length)return 0
  let score=0
  for(const tok of tokens){
    if(item.question.toLowerCase().includes(tok))score+=28
    else if((item.keywords||[]).some(k=>k.toLowerCase().includes(tok)))score+=20
    else if(sec.name.toLowerCase().includes(tok)||sec.title.toLowerCase().includes(tok))score+=18
    else if(hay.includes(tok))score+=10
    else return 0
  }
  if(item.section===sections[currentSection]?.id)score+=4
  return score
}

function buildHighlighted(text,query){
  const frag=document.createDocumentFragment()
  const tokens=query.trim().toLowerCase().split(/\s+/).filter(t=>t.length>=2)
  if(!tokens.length){frag.append(text);return frag}
  const escaped=tokens.map(t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'))
  const re=new RegExp('('+escaped.join('|')+')','ig')
  for(const part of text.split(re)){
    if(!part)continue
    if(tokens.some(t=>part.toLowerCase()===t)){
      const m=document.createElement('mark');m.textContent=part;frag.append(m)
    }else frag.append(part)
  }
  return frag
}

function openAutocomplete(query=''){
  const list=$('#acList')
  const scored=questions
    .map(item=>({item,score:scoreQuestion(item,query)}))
    .filter(x=>x.score>0)
    .sort((a,b)=>b.score-a.score)
  acResults=scored.map(x=>x.item)
  acIndex=acResults.length?0:-1

  list.replaceChildren()
  const head=document.createElement('li')
  head.className='acHeader'
  head.setAttribute('role','presentation')
  const left=document.createElement('span')
  left.textContent=query.trim()?acResults.length+' matching preset questions':'All '+acResults.length+' preset questions (current section first)'
  const right=document.createElement('span')
  right.textContent='↑↓ · Enter'
  head.append(left,right)
  list.append(head)

  if(!acResults.length){
    const empty=document.createElement('li')
    empty.className='acEmpty'
    empty.textContent='No exact preset match — try “DRA”, “VisiLang”, “Saturn”, “ASP”, or “run”.'
    list.append(empty)
  }else{
    acResults.forEach((item,idx)=>{
      const li=document.createElement('li')
      li.id='ac-opt-'+idx
      li.className='acItem'
      li.setAttribute('role','option')
      li.setAttribute('aria-selected',String(idx===acIndex))
      const sec=sectionById.get(item.section)
      const tag=document.createElement('span');tag.className='acTag';tag.textContent=sec.name
      const txt=document.createElement('span');txt.className='acText'
      txt.append(buildHighlighted(item.question,query))
      const hasAudio=Boolean(manifest.sticks?.[item.id]?.file)
      const aud=document.createElement('span');aud.className='acAudio';aud.textContent=hasAudio?'♪':''
      li.append(tag,txt,aud)
      li.onmousedown=e=>{e.preventDefault();stopWalkthrough();askById(item.id,{userInitiated:true})}
      li.onmousemove=()=>{if(acIndex!==idx)setActiveOption(idx)}
      list.append(li)
    })
  }
  list.hidden=false
  $('#question').setAttribute('aria-expanded','true')
  syncActiveDescendant()
}

function closeAutocomplete(){
  const list=$('#acList')
  list.hidden=true
  acIndex=-1
  $('#question').setAttribute('aria-expanded','false')
  $('#question').removeAttribute('aria-activedescendant')
}

function setActiveOption(idx){
  if(!acResults.length)return
  acIndex=(idx+acResults.length)%acResults.length
  const items=$('#acList').querySelectorAll('[role=option]')
  items.forEach((el,i)=>el.setAttribute('aria-selected',String(i===acIndex)))
  items[acIndex]?.scrollIntoView({block:'nearest'})
  syncActiveDescendant()
}

function syncActiveDescendant(){
  const input=$('#question')
  if(acIndex>=0&&acResults[acIndex])input.setAttribute('aria-activedescendant','ac-opt-'+acIndex)
  else input.removeAttribute('aria-activedescendant')
}

// ---------------------------------------------------------------------------
// Controls, Scenery Resize & Boot
// ---------------------------------------------------------------------------

function applyMotion(){
  $('#motion').setAttribute('aria-pressed',String(paused))
  $('#motion span').textContent=paused?'Low motion':'Animated'
  document.body.classList.toggle('still',paused)
  portrait.pause(paused)
  if(wallMode){
    if(paused){walker.x=walker.targetX;walker.moving=false;wallOrb.morphTimer=0;walker.trail=[]}
    walker.lastTs=0
    renderWalkerFrame(performance.now())
  }
  if(readerWalker.active&&!wallMode){
    if(paused){readerWalker.x=readerWalker.targetX;readerWalker.moving=false;readerOrb.morphTimer=0;readerWalker.trail=[]}
    readerWalker.lastTs=0
    renderReaderWalkerFrame(performance.now())
  }
}

function applyVoiceToggle(){
  $('#voiceToggle').setAttribute('aria-pressed',String(voiceOn))
  $('#voiceToggle span').textContent=voiceOn?'Voice on':'Voice muted'
  if(!voiceOn)stopAudio()
}

function syncScenery(){
  roomArt($('#scenery'))
  if(wallMode)renderWalkerFrame(performance.now())
  else if(readerWalker.active)renderReaderWalkerFrame(performance.now())
  else drawBeam()
}

async function boot(){
  const [cResp,mResp]=await Promise.all([
    fetch('./content.json?v=20261229c',{cache:'no-cache'}),
    fetch('./audio-manifest.json?v=20261229c',{cache:'no-cache'}).catch(()=>null),
  ])
  content=await cResp.json()
  if(mResp&&mResp.ok)manifest=await mResp.json()
  sections=content.sections
  questions=content.questions
  sectionById=new Map(sections.map(s=>[s.id,s]))
  questionById=new Map(questions.map(q=>[q.id,q]))
  DraPanel.attach(questions,questionById,(id,userInitiated)=>{
    stopWalkthrough()
    if(wallMode)setWallMode(false)
    askById(id,{userInitiated})
  },spec=>{
    requestAnimationFrame(()=>aimReaderWalker(spec))
  },(cmd,payload)=>{
    if(cmd==='toggleWalkthrough'){startWalkthrough();return}
    if(cmd==='enterQuiz'||cmd==='say'){
      if(wallMode)setWallMode(false)
      setReaderStage(true)
      showChatText(payload.question,payload.reply,payload.followUps)
    }
  })

  const sticksCount=Object.keys(manifest.sticks||{}).length
  $('#navMeta').textContent=questions.length+' curated Q&A · '+sticksCount+' Sticks clips'

  // Build Horizontal Studio Tab Rail (5 sections + Stage Wall tab!)
  const tabs=$('#tabs');tabs.replaceChildren()
  for(const sec of sections){
    const count=questions.filter(q=>q.section===sec.id).length
    const b=document.createElement('button')
    b.type='button';b.setAttribute('role','tab');b.dataset.id=sec.id
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg')
    svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true')
    const p=document.createElementNS('http://www.w3.org/2000/svg','path')
    p.setAttribute('d',sec.iconPath);svg.append(p)
    const label=document.createElement('span');label.textContent=sec.name
    const sm=document.createElement('small');sm.textContent=count+' Q'
    b.append(svg,label,sm)
    b.onclick=()=>{
      stopWalkthrough()
      if(wallMode)setWallMode(false)
      if(sec.id==='dra')askById(DraPanel.start,{userInitiated:true})
      else askById(sec.defaultQuestion,{userInitiated:true})
    }
    tabs.append(b)
  }
  const wallTab=document.createElement('button')
  wallTab.type='button';wallTab.setAttribute('role','tab');wallTab.dataset.id='wall'
  wallTab.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="4" width="18" height="14" rx="2"/><path d="M9 4v14M15 4v14"/></svg><span>Stage wall</span><small>Walk</small>'
  wallTab.onclick=()=>{stopWalkthrough();setWallMode(true)}
  tabs.append(wallTab)

  buildStageWall()

  $('.brand').onclick=e=>{
    e.preventDefault()
    stopWalkthrough()
    showWelcome({animateIntro:false})
  }
  $('#railLeft').onclick=()=>$('#tabs').scrollBy({left:-220,behavior:paused?'auto':'smooth'})
  $('#railRight').onclick=()=>$('#tabs').scrollBy({left:220,behavior:paused?'auto':'smooth'})
  $('#wallToggle').onclick=()=>{stopWalkthrough();setWallMode(!wallMode)}
  $('#formToggle').onclick=()=>setSticksForm(sticksForm==='orb'?'sticks':'orb')
  $('#guideFace').onclick=()=>setSticksForm(sticksForm==='orb'?'sticks':'orb')
  $('#walkBtn').onclick=startWalkthrough
  $('#nextLineBtn').onclick=()=>{
    stopWalkthrough()
    if(DraPanel.next())return
    const sheet=SHEETS[sections[currentSection].id]
    const nextIdx=(activeLineIndex+1)%sheet.lines.length
    activeLineIndex=nextIdx
    askById(sheet.lines[nextIdx].qid,{userInitiated:true,lineIdx:nextIdx})
  }
  $('#linesBox').addEventListener('scroll',drawBeam)

  $('#motion').onclick=()=>{paused=!paused;applyMotion()}
  $('#voiceToggle').onclick=()=>{voiceOn=!voiceOn;applyVoiceToggle()}
  $('#me').onclick=()=>{
    const compact=document.body.classList.toggle('compact')
    $('#me').setAttribute('aria-pressed',String(compact))
    $('#me').setAttribute('aria-label',compact?'Expand my portrait':'Minimise my portrait')
    requestAnimationFrame(drawBeam)
  }
  $('#replayVoice').onclick=()=>{
    if(!currentQuestion)return
    if($('#replayVoice').classList.contains('playing')){stopAudio();return}
    if(!voiceOn){voiceOn=true;applyVoiceToggle()}
    narrateItem(currentQuestion,{userInitiated:true})
  }

  $('#tour').onclick=()=>{
    stopWalkthrough()
    tourActive=!tourActive
    if(tourActive)askById(sections[currentSection].defaultQuestion,{userInitiated:true})
    else updateTourBar()
  }
  $('#back').onclick=()=>{
    stopWalkthrough()
    if(currentSection>0)askById(sections[currentSection-1].defaultQuestion,{userInitiated:true})
  }
  $('#next').onclick=()=>{
    stopWalkthrough()
    if(currentSection<sections.length-1)askById(sections[currentSection+1].defaultQuestion,{userInitiated:true})
    else{tourActive=false;updateTourBar()}
  }
  $('#leave').onclick=()=>{tourActive=false;updateTourBar()}

  // Autocomplete combobox interactions
  const input=$('#question')
  input.onfocus=()=>openAutocomplete(input.value)
  input.oninput=()=>{portrait.typing(Boolean(input.value));openAutocomplete(input.value)}
  input.onkeydown=e=>{
    const open=!$('#acList').hidden
    if(e.key==='ArrowDown'){
      e.preventDefault()
      if(!open)openAutocomplete(input.value)
      else setActiveOption(acIndex+1)
    }else if(e.key==='ArrowUp'){
      e.preventDefault()
      if(!open)openAutocomplete(input.value)
      else setActiveOption(acIndex-1)
    }else if(e.key==='Escape'){
      if(open){e.preventDefault();closeAutocomplete()}
      else{stopWalkthrough();stopAudio()}
    }
  }
  $('#browseAll').onclick=()=>{
    if($('#acList').hidden){input.focus();openAutocomplete('')}
    else closeAutocomplete()
  }
  $('#chat').onsubmit=e=>{
    e.preventDefault()
    stopWalkthrough()
    const raw=input.value.trim().toLowerCase()
    if(/^(?:use )?(?:the )?(?:glyph )?orb$/.test(raw)||/^(?:use )?(?:sticks|hologram)$/.test(raw)){
      setSticksForm(raw.includes('orb')?'orb':'sticks')
      closeAutocomplete()
      input.value=''
      portrait.typing(false)
      return
    }
    if(acIndex>=0&&acResults[acIndex]){
      askById(acResults[acIndex].id,{userInitiated:true})
      return
    }
    const q=input.value.trim()
    if(!q){openAutocomplete('');return}
    const best=questions
      .map(item=>({item,score:scoreQuestion(item,q)}))
      .filter(x=>x.score>0)
      .sort((a,b)=>b.score-a.score)[0]
    if(best)askById(best.item.id,{userInitiated:true})
    else openAutocomplete(q)
  }
  document.addEventListener('click',e=>{
    if(!e.target.closest('#chat'))closeAutocomplete()
  })

  new ResizeObserver(syncScenery).observe($('#pstage'))
  window.addEventListener('resize',syncScenery)
  walkSprite.onload=pointSprite.onload=()=>{
    if(wallMode)renderWalkerFrame(performance.now())
    if(readerWalker.active)renderReaderWalkerFrame(performance.now())
  }

  applyMotion()
  applyVoiceToggle()

  const hash=location.hash.slice(1)
  if(hash==='wall'){showWelcome({animateIntro:false});setWallMode(true)}
  else if(/^try\/\d+$/.test(hash)){
    showWelcome({animateIntro:false})
    DraPanel.showQuiz(Number(hash.split('/')[1])-1)
  }
  else if(hash==='show-me'){showWelcome({animateIntro:false});DraPanel.startShowMe(0)}
  else if(questionById.has(hash))askById(hash,{userInitiated:false,updateHash:false})
  else if(sectionById.has(hash)){
    if(hash==='dra')showWelcome({animateIntro:true})
    else askById(sectionById.get(hash).defaultQuestion,{userInitiated:false,updateHash:false})
  }
  else showWelcome({animateIntro:true})
  requestAnimationFrame(syncScenery)
}

boot().catch(err=>{
  $('#reply').textContent='Could not load showcase data. Serve this folder over HTTP or GitHub Pages.'
  console.error(err)
})
