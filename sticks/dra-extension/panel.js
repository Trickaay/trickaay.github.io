/* STICKS showcase adapter. Powers the main Stage-Wall DRA Paper Reader with:
   - Landing welcome choices: "Show me" (12-step guided walkthrough), "Read with STICKS"
     (self-guided exploration), and "Your turn" (6 prediction challenges in the same UI)
   - Synchronized Walking Sticks / HUGH Living Orb laser targeting across pages & visuals. */
(() => {
  'use strict'
  const data=globalThis.STICKS_READER
  const {element:e,button:b}=globalThis.DraBook
  const by=id=>document.getElementById(id)
  const base='dra-extension/reader/'
  const papers=new Map(data.papers.map(p=>[p.id,p]))
  const pages=new Map()
  let viewer=null,read,onAim=null,onControl=null
  let more=false,aimMode='visual',tourStep=-1,quizIdx=-1,quizSolved=false,viewKind='none'
  const noteId=(p,n)=>'dra-page-'+p.id+'-'+n

  // Curated default focal regions (rx, ry inside the visible paper viewport) for key pages/topics
  const PAPER_SPOTS={
    'wave:1':[0.46,0.44],
    'wave:2':[0.48,0.46],
    'wave:7':[0.46,0.40],
    'wave:8':[0.46,0.44],
    'wave:11':[0.48,0.48],
    'wave:12':[0.46,0.44],
    'wave:14':[0.48,0.48],
    'wave:17':[0.48,0.46],
    'wave:26':[0.46,0.42],
    'wave:32':[0.46,0.42],
    'ring:1':[0.46,0.42],
    'ring:2':[0.48,0.46],
    'ring:3':[0.48,0.46],
    'ring:13':[0.48,0.48],
    'fibre:1':[0.46,0.42],
    'fibre:8':[0.48,0.46],
    'fibre:27':[0.50,0.68],
  }

  function defaultSpot(paperId,page){
    return PAPER_SPOTS[paperId+':'+page]||[0.46,0.45]
  }

  function attach(questions,map,ask,aimCallback,controlCallback){
    const extra=data.questions.map(q=>({...q,keywords:[...q.keywords,'dra','what','are','is','a','the','explain','me']}))
    data.papers.forEach(p=>p.pages.forEach((pg,i)=>{
      const id=noteId(p,i+1)
      pages.set(id,{id,section:'dra',question:pg.title,reply:pg.reply,detail:pg.detail,
        demoAction:'reader',followUps:pg.ask,paper:p.id,page:i+1})
    }))
    for(const q of [...extra,...pages.values()]){
      if(map.has(q.id))throw new Error('Duplicate STICKS ID '+q.id)
    }
    extra.forEach(q=>{questions.push(q);map.set(q.id,q)})
    pages.forEach(q=>map.set(q.id,q))
    read=ask
    onAim=typeof aimCallback==='function'?aimCallback:null
    onControl=typeof controlCallback==='function'?controlCallback:null
  }

  function ensureViewer(book,page,hashTarget){
    const box=by('linesBox')
    if(!viewer){
      box.setAttribute('role','group')
      box.setAttribute('aria-label','Paper reader')
      box.classList.add('dr-slot')
      viewer=DraBook.mount(box,base,(p,n,explicit)=>{
        tourStep=-1;quizIdx=-1
        read(noteId(p,n),Boolean(explicit))
      })
      box.addEventListener('click',ev=>{
        const vp=box.querySelector('.db-viewport')
        if(!vp||!ev.target.closest('.db-page'))return
        const r=vp.getBoundingClientRect()
        if(!r.width||!r.height)return
        const rx=Math.max(0.08,Math.min(0.92,(ev.clientX-r.left)/r.width))
        const ry=Math.max(0.10,Math.min(0.90,(ev.clientY-r.top)/r.height))
        aimMode='paper'
        syncToolbarAim()
        onAim?.({kind:'paper',rx,ry,paper:book.id,page:viewer.page()})
      })
    }
    viewer.show(book,page,false)
    by('sheetTitle').textContent=book.label+' · '+page+' / '+book.pages.length
    by('read').textContent='Full reader ↗'
    by('read').href=base+'index.html#'+hashTarget
    by('repoLink').textContent='DRA repo ↗'
    by('repoLink').href='https://github.com/Trickaay/Domain-Representation-Algebra'
    by('footMeta').textContent=book.pages[page-1].title
    by('nextLineBtn').textContent=page<book.pages.length?'Next page ›':'First page ›'
  }

  function syncToolbarAim(){
    const card=by('insightCard')
    card.querySelectorAll('.dr-aimBtn').forEach(btn=>{
      btn.setAttribute('aria-pressed',String(btn.dataset.aim===aimMode))
    })
  }

  function makePaperSelect(book){
    const topic=e('select')
    topic.setAttribute('aria-label','Select paper')
    data.papers.forEach(p=>{
      const opt=e('option','',p.label)
      opt.value=p.id
      topic.append(opt)
    })
    topic.value=book.id
    topic.onchange=()=>{tourStep=-1;quizIdx=-1;read(noteId(papers.get(topic.value),1),true)}
    return topic
  }

  function leave(){
    if(!viewer)return
    viewer.dispose();viewer=null
    const box=by('linesBox')
    box.classList.remove('dr-slot')
    box.setAttribute('role','list')
    box.setAttribute('aria-label','Interactive walkthrough lines')
    by('insightCard').classList.remove('dr-guide')
    by('nextLineBtn').textContent='Next highlight ›'
    more=false;tourStep=-1;quizIdx=-1;viewKind='none'
  }

  // Main landing Welcome screen inside the unified Stage-Wall DRA Reader UI
  function showWelcome(counts={questions:63,clips:145}){
    const book=papers.get('wave')
    tourStep=-1;quizIdx=-1;viewKind='welcome'
    ensureViewer(book,1,'dra-start')
    const card=by('insightCard')
    card.classList.remove('darkExhibit')
    card.classList.add('dr-guide')
    card.replaceChildren()
    card.scrollTop=0

    const header=e('div','dr-toolbar')
    header.append(
      makePaperSelect(book),
      b('','Back to probes','View original DRA shift probes',()=>{tourStep=-1;quizIdx=-1;read('dra-what',true)})
    )

    const kicker=e('div','dr-kicker','READ DRA WITH STICKS · 3 PREPRINTS · 81 PAGES · '+counts.clips+' VOICED CLIPS')
    const title=e('h3','dr-heading','Domain Representation Algebra')
    const desc=e('p','dr-copy','Let STICKS walk you through the paper step by step, or explore the pages, interactive visuals, and six quick predictions yourself.')

    const modes=e('div','dr-modeGrid')
    const showMeBtn=b('dr-modeBtn dr-modePrimary','','Guided step-by-step paper walkthrough with STICKS',()=>startShowMe(0))
    showMeBtn.dataset.mode='show-me'
    showMeBtn.innerHTML='<strong>Show me →</strong><span>Guided step-by-step walkthrough · 12 narrated stops</span>'

    const readBtn=b('dr-modeBtn dr-modeExplore','','Explore pages, visuals and questions yourself with STICKS',()=>{
      tourStep=-1;quizIdx=-1;read(data.entry,true)
    })
    readBtn.dataset.mode='read-with-sticks'
    readBtn.innerHTML='<strong>Read with STICKS</strong><span>Explore all 81 pages, live mini-labs &amp; '+counts.questions+' Q&amp;A</span>'
    modes.append(showMeBtn,readBtn)

    const footerBar=e('div','dr-toolbar')
    const quizBtn=b('dr-quizLaunch','Your turn · 6 challenges','Try six quick prediction challenges in this view',()=>showQuiz(0))
    const ptPaper=b('dr-aimBtn','Point: Paper','Point STICKS at the paper',()=>{
      aimMode='paper';syncToolbarAim()
      const [rx,ry]=defaultSpot('wave',1)
      onAim?.({kind:'paper',rx,ry,paper:'wave',page:1})
    })
    ptPaper.dataset.aim='paper'
    const ptVisual=b('dr-aimBtn','Point: Choices','Point STICKS at the starting choices',()=>{
      aimMode='visual';syncToolbarAim()
      onAim?.({kind:'visual',paper:'wave',page:1})
    })
    ptVisual.dataset.aim='visual'
    footerBar.append(quizBtn,ptPaper,ptVisual)

    const papersRow=e('div','dr-paperPills')
    data.papers.forEach((p,idx)=>{
      const pb=b('','0'+(idx+1)+' '+p.label+' · '+p.pages.length+'p','Open '+p.title,()=>{
        tourStep=-1;quizIdx=-1;read(noteId(p,1),true)
      })
      papersRow.append(pb)
    })

    card.append(header,kicker,title,desc,modes,footerBar,papersRow)
    aimMode='visual'
    syncToolbarAim()
    const [rx,ry]=defaultSpot('wave',1)
    onAim?.({kind:'visual',rx,ry,paper:'wave',page:1})
  }

  // Interactive 12-step guided walkthrough ("Show me")
  function startShowMe(step=0){
    const idx=Math.max(0,Math.min(data.tour.length-1,step))
    tourStep=idx
    quizIdx=-1
    read(data.tour[idx],true)
  }

  // Interactive 6-challenge "Your turn" inside the exact same Stage-Wall UI!
  function showQuiz(index=0){
    const i=Math.max(0,Math.min(data.quiz.length-1,index))
    quizIdx=i
    quizSolved=false
    tourStep=-1
    viewKind='quiz'
    const prompt=data.quiz[i]
    const topic=data.questions.find(q=>q.id===prompt.topic)||data.questions[0]
    const book=papers.get(topic.paper)
    ensureViewer(book,topic.page,'try/'+(i+1))

    const card=by('insightCard')
    card.classList.remove('darkExhibit')
    card.classList.add('dr-guide')
    card.replaceChildren()
    card.scrollTop=0

    const prog=e('div','dr-progress')
    const badge=e('span','dr-stepBadge','YOUR TURN · '+(i+1)+' / '+data.quiz.length)
    const backBtn=b('','‹ Back','Previous challenge',()=>showQuiz(i-1))
    backBtn.disabled=i===0
    const nextBtn=b('dr-nextPrimary',i===data.quiz.length-1?'Finish':'Next challenge ›','Next challenge',()=>{
      if(i+1<data.quiz.length)showQuiz(i+1)
      else read(topic.id,true)
    })
    nextBtn.disabled=true
    const exitBtn=b('','Read with STICKS','Return to paper explorer',()=>{quizIdx=-1;read(topic.id,true)})
    prog.append(badge,backBtn,nextBtn,exitBtn)

    const title=e('h3','dr-heading',prompt.question)
    const copy=e('p','dr-copy','Make a prediction, then see STICKS’ explanation.')

    const answersBox=e('div','dr-demo dr-answers')
    const feedbackActions=e('div','dr-toolbar')
    feedbackActions.hidden=true

    prompt.choices.forEach((choiceText,k)=>{
      const btn=b('dr-choiceBtn',choiceText,choiceText,()=>{
        if(quizSolved)return
        quizSolved=true
        Array.from(answersBox.children).forEach((el,j)=>{
          el.disabled=true
          if(j===prompt.answer)el.classList.add('dr-correct')
          else if(j===k)el.classList.add('dr-retry')
        })
        const verdict=(k===prompt.answer?'You got it. ':'The answer is “'+prompt.choices[prompt.answer]+'”. ')+prompt.why
        copy.textContent=verdict
        nextBtn.disabled=false
        feedbackActions.hidden=false
        onControl?.('say',{question:prompt.question,reply:verdict,followUps:topic.followUps})
        onAim?.({kind:'visual',paper:book.id,page:topic.page})
      })
      answersBox.append(btn)
    })

    feedbackActions.append(
      b('dr-modePrimarySmall','Explore this idea ›','Explore this topic with STICKS',()=>{quizIdx=-1;read(topic.id,true)}),
      b('','Try again','Reset this prediction',()=>showQuiz(i))
    )

    const tools=e('div','dr-toolbar')
    const ptPaper=b('dr-aimBtn','Point: Paper','Point STICKS at this page',()=>{
      aimMode='paper';syncToolbarAim()
      const [rx,ry]=defaultSpot(book.id,topic.page)
      onAim?.({kind:'paper',rx,ry,paper:book.id,page:topic.page})
    })
    ptPaper.dataset.aim='paper'
    const ptVisual=b('dr-aimBtn','Point: Challenge','Point STICKS at the prediction choices',()=>{
      aimMode='visual';syncToolbarAim()
      onAim?.({kind:'visual',paper:book.id,page:topic.page})
    })
    ptVisual.dataset.aim='visual'
    const showMeBtn=b('','Show me','Switch to 12-step guided walkthrough',()=>startShowMe(0))
    tools.append(ptPaper,ptVisual,showMeBtn)

    card.append(prog,title,copy,answersBox,feedbackActions,tools)
    aimMode='visual'
    syncToolbarAim()
    onControl?.('enterQuiz',{question:'Your turn ('+(i+1)+' / '+data.quiz.length+'): '+prompt.question,reply:'Make a prediction on the right board, then I will explain what holds and why.',followUps:topic.followUps})
    const [rx,ry]=defaultSpot(book.id,topic.page)
    onAim?.({kind:'visual',rx,ry,paper:book.id,page:topic.page})
  }

  function show(item){
    const book=papers.get(item.paper)
    if(!book) throw new Error('Unknown paper')
    viewKind='reader'
    quizIdx=-1
    if(tourStep>=0&&data.tour[tourStep]!==item.id){
      const matchIdx=data.tour.indexOf(item.id)
      if(matchIdx<0)tourStep=-1
    }
    ensureViewer(book,item.page,item.action?item.id:item.paper+'/'+item.page)

    const card=by('insightCard')
    card.classList.remove('darkExhibit')
    card.classList.add('dr-guide')
    card.replaceChildren()
    card.scrollTop=0

    // If in "Show me" step-by-step guided walkthrough, display prominent step controls!
    if(tourStep>=0){
      const prog=e('div','dr-progress')
      const badge=e('span','dr-stepBadge','SHOW ME · STEP '+(tourStep+1)+' / '+data.tour.length)
      const backBtn=b('','‹ Back','Previous guided step',()=>startShowMe(tourStep-1))
      backBtn.disabled=tourStep===0
      const nextBtn=b('dr-nextPrimary',tourStep===data.tour.length-1?'Finish':'Next step ›','Next guided step',()=>{
        if(tourStep+1<data.tour.length)startShowMe(tourStep+1)
        else{tourStep=-1;show(item)}
      })
      const autoBtn=b('','Auto-play','Auto-advance through the narrated walkthrough',()=>{
        onControl?.('toggleWalkthrough')
      })
      const exitBtn=b('','Explore','Exit guided mode and explore freely',()=>{tourStep=-1;show(item)})
      prog.append(badge,backBtn,nextBtn,autoBtn,exitBtn)
      card.append(prog)
    }

    const header=e('div','dr-toolbar')
    const topic=makePaperSelect(book)
    const detail=b('','','Change explanation level',()=>{more=!more;setLevel()})
    const back=b('','Back to probes','Return to original DRA exhibit',()=>{tourStep=-1;read('dra-what',true)})
    header.append(topic,detail,back)

    const title=e('h3','dr-heading',item.question),description=e('p','dr-copy')
    function setLevel(){
      detail.textContent=more?'Plain English':'More detail'
      description.textContent=more?item.detail:item.reply
    }
    setLevel()
    card.append(header,title,description)

    let cell=null
    if(item.action){
      cell=e('div','dr-demo')
      card.append(cell)
      DraMini.mount(cell,item.action,item.id)
      cell.addEventListener('click',()=>{
        aimMode='visual';syncToolbarAim()
        onAim?.({kind:'visual',paper:book.id,page:item.page})
      })
      cell.addEventListener('input',()=>{
        aimMode='visual';syncToolbarAim()
        onAim?.({kind:'visual',paper:book.id,page:item.page})
      })
    }

    const links=e('div','dr-toolbar')
    const ptPaper=b('dr-aimBtn','Point: Paper','Point STICKS at this page',()=>{
      aimMode='paper';syncToolbarAim()
      const [rx,ry]=defaultSpot(book.id,item.page)
      onAim?.({kind:'paper',rx,ry,paper:book.id,page:item.page})
    })
    ptPaper.dataset.aim='paper'
    links.append(ptPaper)
    if(cell){
      const ptVisual=b('dr-aimBtn','Point: Visual','Point STICKS at the interactive visual',()=>{
        aimMode='visual';syncToolbarAim()
        onAim?.({kind:'visual',paper:book.id,page:item.page})
      })
      ptVisual.dataset.aim='visual'
      links.append(ptVisual)
    }
    if(item.action)links.append(b('','Explain this page','Explain the current page',()=>{tourStep=-1;read(noteId(book,item.page),true)}))
    if(tourStep<0)links.append(b('','Show me','Start the 12-step guided walkthrough',()=>startShowMe(0)))
    links.append(b('dr-quizLaunch','Your turn','Try six quick prediction challenges in this view',()=>showQuiz(0)))
    card.append(links)

    aimMode=cell?'visual':'paper'
    syncToolbarAim()
    const [rx,ry]=defaultSpot(book.id,item.page)
    onAim?.({kind:aimMode,rx,ry,paper:book.id,page:item.page})
  }

  function next(){
    if(!viewer)return false
    by('linesBox').querySelector('.db-next').disabled?viewer.go(1):viewer.go(viewer.page()+1)
    return true
  }

  globalThis.DraPanel={
    show,showWelcome,startShowMe,showQuiz,attach,leave,next,
    active:()=>Boolean(viewer),
    mode:()=>viewKind,
    tourIndex:()=>tourStep,
    tour:data.tour,
    start:data.entry,
  }
})()
