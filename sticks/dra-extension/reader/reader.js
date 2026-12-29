/* One fixed response per page or question. The URL stores a location, never a prediction. */
(() => {
  'use strict'
  const data=globalThis.STICKS_READER
  const $=id=>document.getElementById(id)
  const {element:e,button:b}=DraBook
  const papers=new Map(data.papers.map(p=>[p.id,p]))
  const topics=new Map(data.questions.map(q=>[q.id,q]))
  const book=DraBook.mount($('paper'),'',(p,n)=>showPage(p,n,true))
  let active, page=1, current, more=false, touring=-1, quiz=-1, solved=false
  let matches=[],selected=0
  const positions=new Map()
  document.title=data.title+' · STICKS'
  $('name').textContent=data.title
  $('edition').textContent=data.edition
  $('credit').textContent=data.credit
  $('home').href=data.home
  $('home').hidden=false
  const booklet=e('a','print-guide','STICKS reading guide · PDF ↗')
  booklet.href='STICKS-DRA-Guide.pdf'
  booklet.target='_blank'
  booklet.rel='noopener'
  $('position').nextElementSibling.replaceWith(booklet)
  $('search').placeholder='Try “polynomials” or “Hodge”'
  $('note').textContent=data.questions.length+' preset questions · '+data.papers.reduce((s,p)=>s+p.pages.length,0)+' pages · No answers saved'
  data.papers.forEach((p,i)=>{
    const btn=b('',p.label,p.title+' · '+p.pages.length+' pages',()=>showPage(p,positions.get(p.id)||1))
    btn.prepend(e('span','',String(i+1).padStart(2,'0')))
    btn.dataset.book=p.id
    $('books').append(btn)
  })
  function setLocation(hash){
    if(location.hash==='#'+hash)return
    try {history.replaceState(null,'','#'+hash)} catch {location.hash=hash}
  }
  function sync(p,n,fromScroll){
    stopSpeech()
    closeSearch()
    active=p;page=n
    positions.set(p.id,n)
    $('paper-title').textContent=p.title
    $('position').textContent=p.role+' · Page '+n+' of '+p.pages.length
    $('by').textContent=(current?.scope?current.scope+' · ':'')+p.label+' / p. '+n
    Array.from($('books').children).forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.book===p.id)))
    if(!fromScroll) book.show(p,n)
    $('stage').scrollTop=0
    $('demo').replaceChildren()
    $('follow').replaceChildren()
    $('explain').hidden=false
    $('more').hidden=false
    $('choice').hidden=false
    $('status').textContent=current?'Preset answer':'Page notes'
    $('listen').hidden=!voice
    showProgress()
  }
  function row(){
    return current||active.pages[page-1]
  }
  function displayNote(){
    $('title').textContent=current?current.question:row().title
    $('answer').textContent=more?row().detail:row().reply
    $('plain').setAttribute('aria-pressed',String(!more))
    $('detail').setAttribute('aria-pressed',String(more))
  }
  function follow(ids){
    ids.forEach(id=>{
      const q=topics.get(id)
      const btn=b('',q.label,q.question,()=>ask(id))
      btn.dataset.id=id
      $('follow').append(btn)
    })
  }
  function reveal(){
    if(innerWidth<=780)$('guide').scrollIntoView({block:'start',behavior:'instant'})
  }
  function showPage(p,n,fromScroll=false){
    current=null;quiz=-1;touring=-1
    sync(p,n,fromScroll)
    $('explain').hidden=true
    displayNote()
    follow(row().ask)
    setLocation(p.id+'/'+n)
  }
  function ask(id,step=-1,jump=true){
    const q=topics.get(id)
    if(!q)return
    current=q;touring=step;quiz=-1
    sync(papers.get(q.paper),q.page,false)
    displayNote()
    DraMini.mount($('demo'),q.action,q.id)
    follow(q.followUps)
    setLocation(touring<0?q.id:'tour/'+(touring+1))
    if(jump) reveal()
  }
  function showProgress(){
    const game=quiz>=0
    $('progress').hidden=!game&&touring<0
    if($('progress').hidden)return
    const i=game?quiz:touring
    const size=game?data.quiz.length:data.tour.length
    $('step').textContent=(game?'Your turn':'Tour')+' '+(i+1)+' / '+size
    $('back').disabled=!i
    $('next').textContent=i===size-1?'Finish':'Next ›'
    $('next').disabled=game&&!solved
  }
  function test(i,jump=true){
    current=null;quiz=i;solved=false;touring=-1
    const prompt=data.quiz[i],q=topics.get(prompt.topic)
    sync(papers.get(q.paper),q.page,false)
    $('status').textContent='Your turn'
    $('choice').hidden=true
    $('more').hidden=true
    $('listen').hidden=true
    $('explain').hidden=true
    $('title').textContent=prompt.question
    $('answer').textContent='Make a prediction, then see the explanation.'
    const answers=e('div','dl-answers')
    prompt.choices.forEach((value,k)=>{
      const btn=b('',value,value,()=>{
        if(solved)return
        solved=true
        Array.from(answers.children).forEach((a,j)=>{
          a.disabled=true
          if(j===prompt.answer)a.classList.add('dl-correct')
          else if(j===k)a.classList.add('dl-retry')
        })
        const result=k===prompt.answer?'You got it. ':'The answer is “'+prompt.choices[prompt.answer]+'”. '
        $('answer').textContent=result+prompt.why
        $('demo').append(b('','Explore this idea ›','Explore this idea',()=>ask(q.id)),
          b('','Try again','Try this question again',()=>test(i)))
        showProgress()
      })
      answers.append(btn)
    })
    $('demo').append(answers)
    setLocation('try/'+(i+1))
    if(jump)reveal()
  }
  function leave(){
    if(quiz>=0)ask(data.quiz[quiz].topic)
    else if(current)ask(current.id)
    else showPage(active,page)
  }
  $('end').onclick=leave
  $('next').onclick=()=>{
    if(quiz>=0) {if(solved)quiz+1<data.quiz.length?test(quiz+1):leave()}
    else if(touring+1<data.tour.length) ask(data.tour[touring+1],touring+1)
    else leave()
  }
  $('back').onclick=()=>{
    if(quiz>0)test(quiz-1)
    else if(touring>0)ask(data.tour[touring-1],touring-1)
  }
  $('tour').onclick=()=>{more=false;ask(data.tour[0],0)}
  $('try').onclick=()=>test(0)
  $('plain').onclick=()=>{stopSpeech();more=false;displayNote()}
  $('detail').onclick=()=>{stopSpeech();more=true;displayNote()}
  $('explain').onclick=()=>showPage(active,page,true)

  // A closed set of questions. Unsupported phrases stay in the search box.
  const tokens=s=>s.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').match(/[\p{L}\d∑]+/gu)||[]
  const stop=new Set(tokens('a an and are as at can could do does explain for how i in is it me my of on or our please tell that the this to we what when why with you your'))
  function score(q,phrase){
    if(!phrase)return 1
    if(q.question.toLowerCase()===phrase)return 1000
    const bits=tokens(phrase).filter(w=>!stop.has(w))
    if(!bits.length)return 0
    const title=tokens(q.question),keys=tokens(q.keywords.join(' ')),answer=tokens(q.reply)
    const hits=bits.map(k=>title.includes(k)?12:keys.includes(k)?9:
      k.length>2&&[...keys,...title].some(x=>x.startsWith(k))?6:answer.includes(k)?2:0)
    if(hits.some(x=>!x))return 0
    return hits.reduce((a,x)=>a+x,0)
  }
  function highlight(){
    Array.from($('results').querySelectorAll('button')).forEach((el,i)=>{
      el.setAttribute('aria-pressed',String(i===selected))
      if(i===selected)el.scrollIntoView({block:'nearest'})
    })
  }
  function closeSearch(){
    $('results').hidden=true
    $('browse').setAttribute('aria-expanded','false')
  }
  function choose(q){
    $('search').value=''
    closeSearch()
    ask(q.id)
  }
  function find(){
    const phrase=$('search').value.trim().toLowerCase()
    matches=data.questions.map(q=>[q,score(q,phrase)]).filter(x=>x[1]>0)
      .sort((a,b)=>b[1]-a[1]).map(x=>x[0])
    const results=$('results')
    selected=0
    results.replaceChildren()
    results.hidden=false
    results.scrollTop=0
    $('browse').setAttribute('aria-expanded','true')
    if(!matches.length) results.append(e('p','','No matching preset. Try one keyword, or clear the search to browse every question.'))
    matches.forEach((q,i)=>{
      const opt=b('',q.question,q.question,()=>choose(q))
      opt.setAttribute('aria-pressed',String(i===0))
      opt.append(e('small','',papers.get(q.paper).label+' · p. '+q.page))
      results.append(opt)
    })
  }
  $('browse').onclick=()=>{
    if(!$('results').hidden&&!$('search').value){closeSearch();return}
    $('search').value='';$('search').focus();find()
  }
  $('search').oninput=find
  $('search').onclick=find
  $('search').onkeydown=ev=>{
    const sign=ev.key==='ArrowDown'?1:ev.key==='ArrowUp'?-1:0
    if(!sign&&ev.key!=='Enter')return
    ev.preventDefault()
    if($('results').hidden)find()
    if(!matches.length)return
    if(!sign){choose(matches[selected]);$('search').blur()}
    else {selected=(selected+sign+matches.length)%matches.length;highlight()}
  }
  document.addEventListener('keydown',ev=>{if(ev.key==='Escape')closeSearch()})
  document.addEventListener('click',ev=>{if(!ev.target.closest('.search-foot'))closeSearch()})
  $('results').onkeydown=ev=>{
    if(ev.key==='Escape')$('search').focus()
  }

  // Only offer a device voice that explicitly reports local service. Never autoplay.
  const synth=window.speechSynthesis
  let voice,utterance
  const listen=b('','Read aloud','Use a local English device voice',()=>{
    if(utterance){stopSpeech();return}
    if(!voice||quiz>=0)return
    const text=($('title').textContent+' '+$('answer').textContent)
      .replaceAll('DRA','D R A').replaceAll('β',' beta ')
      .replaceAll('σ',' sigma ').replaceAll('Σ',' capital sigma ').replaceAll('²',' squared ')
      .replaceAll('√',' square root of ').replaceAll('π',' pi ').replaceAll('−',' minus ')
    const u=new SpeechSynthesisUtterance(text)
    u.voice=voice;u.lang=voice.lang;u.rate=.96
    u.onend=u.onerror=()=>{if(utterance===u){utterance=null;listen.textContent='Read aloud'}}
    utterance=u;listen.textContent='Stop';synth.speak(u)
  })
  listen.id='listen';listen.hidden=true
  $('note').before(listen)
  function localVoice(){
    voice=synth?.getVoices().filter(v=>v.localService&&/^en([-_]|$)/i.test(v.lang))
      .sort((a,b)=>Number(b.lang==='en-GB')-Number(a.lang==='en-GB'))[0]
    listen.hidden=!voice||quiz>=0
  }
  function stopSpeech(){
    if(utterance){utterance=null;synth.cancel();listen.textContent='Read aloud'}
  }
  synth?.addEventListener('voiceschanged',localVoice)
  localVoice()
  window.addEventListener('pagehide',stopSpeech)
  function route(){
    const [id,t]=location.hash.slice(1).split('/')
    const n=Number(t)
    if(papers.has(id)) {
      const p=papers.get(id)
      showPage(p,Number.isInteger(n)&&n>=1&&n<=p.pages.length?n:1)
    } else if(id==='tour'&&Number.isInteger(n)&&n>0&&n<=data.tour.length) ask(data.tour[n-1],n-1,false)
    else if(id==='try')test(Number.isInteger(n)&&n>0&&n<=data.quiz.length?n-1:0,false)
    else ask(topics.has(id)?id:data.entry,-1,false)
  }
  window.addEventListener('hashchange',()=>{if(location.hash!=='#guide')route()})
  route()
})()
