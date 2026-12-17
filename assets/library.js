(() => {
  const dra=document.body.dataset.project==='dra';
  const path=dra?'assets/studies/':'../assets/studies/';
  const collection=dra?[
    ['ternary','Foundations','What does −1 mean?','Give three values a new meaning by switching the field contract.'],
    ['matrix','Foundations','Graph or matrix?','Follow the same weighted edges through two calculations of energy.'],
    ['boundary','Measurement','What can a boundary see?','Reverse a six-face observation and vary a hidden component.'],
    ['choice','Measurement','Choose before measuring','Pick a task and a field, then reveal what the measurement preserves.'],
    ['transfer','Measurement','When three readings agree','Try a different observation rule and look for what it misses.'],
    ['reference','Measurement','Find a shared zero','Shift and mirror a dial. Test which reference marks two observers need.'],
    ['paired','Observers','One exchange, two observers','Change the instrument and ask whether the same rule still travels.'],
    ['clocks','Observers','Two clocks, no labels','Match events across recordings without a shared clock.'],
    ['uncertainty','Observers','Which part changed?','Adjust a bias and compare a change in the reader with a change in the system.'],
    ['curvature','Observers','Which surface is curved?','Choose the number of samples and make a prediction before revealing the surface.'],
    ['exchange','Observers','Swap the observers','Move two instruments between sites. Follow the discrepancy after the swap.']
  ]:[
    ['atlas','Glyphs','Visual grammar atlas','Compare geometric families, inspect a typed request and magnify a drawing.'],
    ['features','Glyphs','One fork, four meanings','Change shape, fill and wire position one feature at a time.'],
    ['seven#blind','Glyphs','Read all seven','Try a shuffled sheet without names. Reveal the readings and compare pairs.'],
    ['sentences#plain','Wires','A sentence on a wire','Start with Find, Verify and Factor. Read all seven in the next line.'],
    ['sentences#arguments','Wires','A sentence inside a glyph','Compare arguments above each action with a more compact reading.'],
    ['shared','Wires','Who carries the arguments?','Move N, a and r from individual glyphs to a single shared tag.'],
    ['shared#parallel','Wires','One wire or four branches?','Compare the shared line with four parallel readers after Verify.'],
    ['shared#double','Wires','Read the double wire','Follow one input across three ways to draw the same dependencies.'],
    ['shared#verify','Verification','What stops at Verify?','Compare a pass with a failure. Change the input and inspect each socket.'],
    ['shared#returns','Verification','Too early or too late?','Switch between loops and pulses. Read the proposals with timing on or off.'],
    ['shared#diamonds','Verification','Inside or beside?','Shuffle three proposals, compare each diamond and zoom in on the differences.'],
    ['roles','Verification','Does argument order matter?','Swap two integers in labelled slots. Compare the result with a named record.'],
    ['sampler','Computation','Reading between pixels','Move a sample across an image boundary. Compare four wrap and filter combinations.'],
    ['passes','Computation','Before target code','Step through four proposed State IR passes in a conceptual walkthrough.']
  ];
  const $=id=>document.getElementById(id);
  const ids=collection.map(([route])=>'study-'+route.replace('#','-'));
  const num=i=>String(i+1).padStart(2,'0');
  const cards=$('shelf'),filters=$('topics'),dialog=$('reader'),frame=$('study');
  // Small diagrams echo the geometry of the selected experiment.
  function print(i){
    const dot=(x,y,r=4,c='currentColor')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
    const line=(d,w=2)=>'<path d="'+d+'" stroke-width="'+w+'"/>';
    const ring=(x,y,r)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'"/>';
    const many=(n,f)=>Array.from({length:n},(_,j)=>f(j)).join('');
    const orange='var(--ember)',lime='#d0e769';
    const motif=[
      ()=>line('M12 44H168')+dot(38,44,17,orange)+dot(90,44,17,'var(--surface-card)')+dot(142,44,17,lime),
      ()=>line('M24 64L58 20 90 64 24 64M58 20V64')+dot(24,64,6,orange)+dot(58,20,6,lime)+dot(90,64,6)+many(9,j=>dot(116+j%3*17,27+Math.floor(j/3)*17,j%4?3:6,j%4?'currentColor':orange)),
      ()=>ring(90,44,33)+line('M31 44H149M73 16L107 72M107 16L73 72')+many(6,j=>dot(90+33*Math.cos(j*Math.PI/3),44+33*Math.sin(j*Math.PI/3),5,j%2?orange:lime)),
      ()=>line('M20 44H54L86 16H155M54 44H155M54 44L86 72H155')+dot(20,44,7,orange)+many(3,j=>dot(155,16+j*28,6,j===1?lime:'var(--surface-card)')),
      ()=>many(3,j=>line('M12 '+(27+j*17)+'q28 -27 51 0t50 0t52 0'))+dot(64,44,7,orange)+dot(113,61,6,lime),
      ()=>many(2,j=>ring(54+j*72,44,29)+line(j?'M126 44L149 28':'M54 44V16')+dot(54+j*72,44,5,j?orange:lime)),
      ()=>ring(65,44,30)+ring(115,44,30)+line('M28 44H152M141 35L152 44 141 53')+dot(65,44,6,lime)+dot(115,44,6,orange),
      ()=>line('M8 25H172M8 64H172M42 25L78 64M99 25L134 64')+many(5,j=>dot(20+j*35,25,4,j%2?orange:'currentColor')+dot(23+j*37,64,4,j%2?lime:'currentColor')),
      ()=>line('M13 57L40 44 60 49 90 23 110 42 135 15 164 33M13 64L48 56 77 63 111 50 165 68')+dot(135,15,6,orange)+dot(111,50,6,lime),
      ()=>many(5,j=>line('M'+(22+j*30)+' 14q'+((j-2)*15)+' 30 0 60M18 '+(12+j*16)+'Q90 '+(70-j*12)+' 162 '+(12+j*16),1.3))+dot(90,44,6,orange),
      ()=>line('M36 32Q90 -5 144 32M132 13L144 32 124 34M144 56Q90 93 36 56M48 75L36 56 56 54')+dot(36,32,9,orange)+dot(144,56,9,lime)
    ];
    let ink='';
    if(dra)ink=motif[i]();
    else if(i<3){
      ink=Array.from([0,1,2],(n)=>'<g transform="translate('+(n*52+10)+' 13) scale(.46)">'+
        window.GlyphLab.glyph((i*3+n)%7,false)+'</g>').join('');
    }else if(i<8){
      ink=line('M10 49H170')+(i>5?line('M68 57H170'):'')+many(4,j=>line('M'+(36+36*j)+' 49V31')+dot(36+36*j,28,8,j===0?orange:'var(--surface-card)'));
      if(i===6)ink+=line('M68 49L92 70H169M68 49L92 10H169',1.6);
      if(i===4||i===5)ink+=many(i===4?4:1,j=>dot(36+36*j,i===4?12:66,3,orange));
    }else if(i<12){
      ink=line('M8 44H59M90 14L121 44 90 74 59 44Z',3)+(i===8?line('M67 44H113M132 34L152 54M132 54L152 34',3):i===9?ring(90,44,13)+line('M121 44H171'):i===10?ring(81,44,7)+ring(99,44,7):dot(79,44,7,orange)+dot(101,44,7,lime)+line('M121 44H171'));
    }else if(i===12)ink=many(24,j=>'<rect x="'+(34+j%6*19)+'" y="'+(7+Math.floor(j/6)*19)+'" width="16" height="16" fill="'+[orange,lime,'var(--steel)','var(--surface-card)'][j%4]+'"/>')+ring(91,44,13);
    else ink=motif[3]();
    return '<svg class="study-art" aria-hidden="true" viewBox="0 0 180 88" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">'+ink+'</svg>';
  }
  collection.forEach(([route,topic,title,desc],i)=>{
    const a=document.createElement('a');
    a.href='#'+ids[i];a.id=ids[i];a.dataset.group=topic;
    a.innerHTML='<span class="stamp"><span>'+num(i)+' / '+topic+'</span><span aria-hidden="true">↗</span></span>'+print(i)+'<h3>'+title+'</h3><p>'+desc+'</p>';
    cards.append(a);
  });
  for(const name of ['All',...new Set(collection.map(x=>x[1]))]){
    const b=document.createElement('button');
    b.textContent=name;b.setAttribute('aria-pressed',String(name==='All'));
    b.onclick=()=>{
      for(const t of filters.children)t.setAttribute('aria-pressed',String(t===b));
      for(const card of cards.children)card.hidden=name!=='All'&&card.dataset.group!==name;
      $('showing').textContent=cards.querySelectorAll('a:not([hidden])').length+' of '+collection.length;
    };
    filters.append(b);
  }
  let index=-1;
  function available(){return Array.from(cards.children).map((c,i)=>c.hidden?-1:i).filter(i=>i>=0);}
  function close(){
    const which=index;
    dialog.close();
    frame.removeAttribute('src');
    document.body.classList.remove('reading-study');
    index=-1;
    if(which>=0)cards.children[which].focus({preventScroll:true});
  }
  function show(){
    const i=ids.indexOf(location.hash.slice(1));
    if(i<0){if(dialog.open)close();return;}
    if(cards.children[i].hidden)filters.firstElementChild.click();
    const [route,group,title]=collection[i];
    index=i;
    $('readerTitle').textContent=num(i)+' / '+title;
    frame.title=title;
    const [file,anchor]=route.split('#');
    frame.src=path+file+'.html?theme='+document.documentElement.dataset.theme+'&entry='+i+(anchor?'#'+anchor:'');
    document.body.classList.add('reading-study');
    if(!dialog.open)dialog.showModal();
    $('dismissStudy').focus({preventScroll:true});
  }
  function go(by){
    const vis=available(), n=vis[(vis.indexOf(index)+by+vis.length)%vis.length];
    history.replaceState(null,'','#'+ids[n]);show();
  }
  function done(){
    const origin=cards.children[index];
    history.replaceState(null,'','#library');
    close();
    origin?.scrollIntoView({behavior:'instant',block:'center'});
  }
  $('prevStudy').onclick=()=>go(-1);
  $('nextStudy').onclick=()=>go(1);
  $('dismissStudy').onclick=done;
  dialog.oncancel=e=>{e.preventDefault();done();};
  $('readerTheme').onclick=()=>$('theme').click();
  function sync(){
    const mode=document.documentElement.dataset.theme;
    $('readerTheme').textContent=mode==='dark'?'Light':'Dark';
    if(dialog.open)frame.contentWindow.postMessage(mode,'*');
  }
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  window.addEventListener('hashchange',show);
  sync();show();
})();
