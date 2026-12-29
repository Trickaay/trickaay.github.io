/* The viewer reads local, pre-rendered pages. No PDF scripting or remote viewer. */
(() => {
  'use strict'
  function element(tag,cls,txt) {
    const e=document.createElement(tag)
    if(cls) e.className=cls
    if(txt!==undefined) e.textContent=txt
    return e
  }
  function button(cls,txt,title,click) {
    const b=element('button',cls,txt)
    b.type='button'
    b.title=title
    b.setAttribute('aria-label',title)
    b.onclick=click
    return b
  }
  function mount(root,base,onRead) {
    const container=element('div','db-book')
    const bar=element('div','db-bar')
    const prev=button('db-prev','‹','Previous page',()=>go(n-1))
    const index=element('select','db-index')
    index.setAttribute('aria-label','Page and topic')
    const next=button('db-next','›','Next page',()=>go(n+1))
    const zoom=button('db-zoom','Zoom','Change page magnification',()=>scale())
    const source=element('a','db-link','PDF ↗')
    source.target='_blank'
    source.rel='noopener noreferrer'
    source.title='Open this page in the original PDF'
    bar.append(prev,index,next,zoom,source)
    const box=element('div','db-viewport')
    const strip=element('div','db-strip')
    box.tabIndex=0
    box.setAttribute('role','region')
    box.append(strip)
    container.append(bar,box)
    root.replaceChildren(container)
    let paper=null,n=0,level=0,frame=0
    const heights=[1,1.45,2]
    function select(i,notify,explicit=false) {
      const changed=n!==i
      n=i
      index.value=String(n)
      index.title=paper.pages[n-1].title
      prev.disabled=n===1
      next.disabled=n===paper.pages.length
      source.href=base+paper.pdf+'#page='+n
      strip.querySelector('[aria-current]')?.removeAttribute('aria-current')
      strip.children[n-1].setAttribute('aria-current','page')
      if (changed && notify) onRead(paper,n,explicit)
    }
    function top(i) {return strip.children[i-1].offsetTop}
    function move(i) {
      // Hold the measured width through transient viewport reflows. Without this,
      // a brief shrink can clamp a deep scroll position to the wrong page.
      if(box.clientWidth) strip.style.minWidth=box.clientWidth+'px'
      box.scrollTop=top(i)
      box.scrollLeft=0
    }
    function go(i) {
      i=Math.min(paper.pages.length,Math.max(1,i))
      select(i,true,true)
      move(i)
    }
    function follow() {
      frame=0
      if(!paper||!box.clientHeight) return
      const marker=box.scrollTop+Math.min(135,box.clientHeight*.32)
      let i=1
      while(i<paper.pages.length && top(i+1)<=marker) i++
      if(box.scrollHeight>box.clientHeight && box.scrollTop+box.clientHeight>=box.scrollHeight-2) i=paper.pages.length
      if(i!==n) select(i,true)
    }
    box.onscroll=()=>{if(!frame) frame=requestAnimationFrame(follow)}
    index.onchange=()=>go(Number(index.value))
    box.onkeydown=e=>{
      if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||level!==0)return
      if(e.key==='ArrowRight'||e.key==='ArrowLeft') {
        e.preventDefault()
        go(n+(e.key==='ArrowRight'?1:-1))
      }
    }
    function scale(){
      level=(level+1)%heights.length
      strip.dataset.zoom=String(level)
      zoom.textContent=['Zoom','145%','200%'][level]
      zoom.title=['Enlarge the paper','Zoom to 200%','Fit page width'][level]
      move(n)
    }
    let priorWidth=0
    const ro=new ResizeObserver(()=>{
      if(!paper||!box.clientWidth)return
      if(priorWidth!==box.clientWidth){priorWidth=box.clientWidth;move(n)}
    })
    ro.observe(box)
    function show(book,page,reset=true) {
      if(paper!==book) {
        paper=book
        n=0
        strip.replaceChildren()
        index.replaceChildren()
        box.setAttribute('aria-label',book.title+'. Scroll the paper or use the page selector.')
        paper.pages.forEach((p,i)=>{
          const num=String(i+1).padStart(2,'0')
          const item=element('option','',num+' / '+paper.pages.length+'   ·   '+p.title)
          item.value=String(i+1)
          index.append(item)
          const card=element('div','db-page')
          const img=element('img')
          img.width=paper.width
          img.height=paper.height
          img.loading=Math.abs(i+1-page)<=1?'eager':'lazy'
          img.decoding='async'
          img.alt='Page '+(i+1)+'. '+p.title+'. '+p.reply
          img.onerror=()=>{
            const fallback=element('a','db-fallback','Open page '+(i+1)+' in the source PDF ↗')
            fallback.href=base+book.pdf+'#page='+(i+1)
            fallback.target='_blank'
            fallback.rel='noopener noreferrer'
            card.append(fallback)
          }
          img.src=base+'pages/'+paper.id+'/'+num+'.webp'
          card.append(img)
          strip.append(card)
        })
      }
      const i=Math.max(1,Math.min(paper.pages.length,Number(page)||1))
      const changed=n!==i
      select(i,false)
      if(changed||reset)move(n)
    }
    return {show,go,page:()=>n,dispose(){cancelAnimationFrame(frame);ro.disconnect();container.remove()}}
  }
  globalThis.DraBook={mount,element,button}
})()
