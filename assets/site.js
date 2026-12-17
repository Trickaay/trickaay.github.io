(() => {
  const root=document.documentElement, button=document.querySelector('#theme'), menu=document.querySelector('#menu');
  const pref='cd.research.theme';
  function paint(mode) {
    root.dataset.theme=mode;
    const next=mode==='dark'?'Light':'Dark';
    button.textContent='◐  '+next;
    button.setAttribute('aria-label','Switch to '+next.toLowerCase()+' theme');
  }
  function restoreTheme() {
    try { paint(localStorage.getItem(pref)==='dark'?'dark':'warm'); }
    catch { paint(root.dataset.theme); }
  }
  restoreTheme();
  window.addEventListener('pageshow',e=>{if(e.persisted)restoreTheme();});
  window.addEventListener('storage',e=>{if(e.key===pref||e.key===null)restoreTheme();});
  button.onclick=()=>{
    paint(root.dataset.theme==='dark'?'warm':'dark');
    try { localStorage.setItem(pref,root.dataset.theme); } catch {}
  };
  if(!menu)return;
  document.addEventListener('click',e=>{if(!e.target.closest('#menu summary'))menu.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.open){menu.open=false;menu.querySelector('summary').focus();}});
  const links=Array.from(document.querySelectorAll('.indexnav a'));
  function current(){
    let active=links.filter(a=>document.querySelector(a.hash).getBoundingClientRect().top<=100).pop();
    if(window.innerHeight+window.scrollY+3>=document.documentElement.scrollHeight)active=links.at(-1);
    for(const a of links) if(a===active)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');
  }
  window.addEventListener('scroll',current,{passive:true});
  window.addEventListener('load',current);
  const box=document.querySelector('#releases'), id=document.body.dataset.project;
  function toolURL(raw){
    if(!raw)return null;
    try{
      const url=new URL(raw);
      return url.protocol==='https:'&&!url.username&&!url.password ? url : null;
    }catch{return null;}
  }
  // The reviewed project sites expose these paths next to their landing page.
  // A direct link to a single file still works without the additional routes.
  function addRoutes(container,root,routes){
    if(!root || !/(?:\/|\/index\.html)$/.test(root.pathname) || root.search || root.hash)return;
    for(const [label,path] of routes){
      const a=document.createElement('a');
      a.href=new URL(path,root).href;
      a.textContent=label+' ↗';
      container.append(a);
    }
  }
  if(id==='visilang'){
    addRoutes(document.querySelector('#pipelineLinks'),toolURL(window.releases?.relativity?.tool),[
      ['Inspect the gravity pipeline','play.html?view=pipeline']
    ]);
  }
  for(const [key,title] of [['tool',{dra:'Full DRA reader',visilang:'Visual grammar atlas',relativity:'Relativity showcase'}[id]],['source','Source repository']]){
    const url=toolURL(window.releases?.[id]?.[key]);
    if(!url)continue;
    const link=document.createElement('a');
    link.className='pill';
    link.href=url.href;
    link.textContent=title+' ↗';
    box.append(link);
    box.hidden=false;
    if(key!=='tool')continue;
    document.querySelector('.hero .action').append(link.cloneNode(true));
    if(id==='dra'){
      const row=document.querySelector('#readerLinks');
      row.append(link.cloneNode(true));
      addRoutes(row,url,[['Swap observers','exchange/index.html'],['Compare surfaces','curvature/index.html']]);
      document.querySelector('#readerStudies').hidden=false;
    }
    if(id==='relativity'){
      const row=document.querySelector('#viewerLink');
      row.append(link.cloneNode(true));
      document.querySelector('#viewerStudies').hidden=false;
    }
  }
})();
