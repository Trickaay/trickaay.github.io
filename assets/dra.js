(() => {
  const $=s=>document.getElementById(s);
  const {key}=window.Probes, alphabet=[-1,0,1];
  const triples=alphabet.flatMap(a=>alphabet.flatMap(b=>alphabet.map(c=>[a,b,c])));
  const modes={
    exact:['Differences','b − c, c − a, a − b'],
    sign_only:['Signs only','sign(b − c), sign(c − a), sign(a − b)'],
    exact_plus_total:['Differences + total','b − c, c − a, a − b, a + b + c'],
    modulo_three_with_total:['Differences + total (mod 3)','b − c, c − a, a − b, a + b + c  (mod 3)'],
    modulo_three_with_lane:['Differences + c (mod 3)','b − c, c − a, a − b, c  (mod 3)']
  };
  const fmt=x=>'('+x.join(', ').replaceAll('-','−')+')';
  const same=(x,y)=>x.join()===y.join();
  const groups={};
  let state=[-1,0,0], mode='exact';
  for(const [id,[label]] of Object.entries(modes)){
    const byReading=new Map();
    for(const t of triples){
      const k=key(t,id).join();
      if(!byReading.has(k))byReading.set(k,[]);
      byReading.get(k).push(t);
    }
    groups[id]=byReading;
    $('mode').add(new Option(label,id));
    const b=document.createElement('button'),n=byReading.size;
    b.innerHTML='<span>'+label+'</span><span class="track"><i style="width:'+100*n/27+'%"></i></span><span class="mono">'+n+' / 27</span>';
    b.dataset.mode=id;
    b.onclick=()=>{setMode(id);location.hash='experiment';$('mode').focus({preventScroll:true});};
    $('bars').append(b);
  }
  for(const [i,letter] of [...'abc'].entries()){
    const lane=document.createElement('div');
    lane.className='controls';
    lane.setAttribute('role','group');
    lane.setAttribute('aria-label','Value of '+letter);
    lane.innerHTML='<i>'+letter+'</i>';
    for(const v of alphabet){
      const b=document.createElement('button');
      b.textContent=['−1','0','+1'][v+1];
      b.onclick=()=>change(state.map((x,j)=>j===i?v:x));
      lane.append(b);
    }
    $('lanes').append(lane);
  }
  function change(next){
    const equal=same(key(state,mode),key(next,mode));
    const note=same(next,state)?'Same input.':equal?'Different input. The readings stayed the same.':'The readings changed.';
    state=next;
    render(note);
  }
  function setMode(next){
    mode=next;
    render(groups[mode].size+' distinct readings across all 27 inputs.');
  }
  function render(note){
    $('mode').value=mode;
    const raw=[...state,...window.Probes.diff(state)];
    $('cycle').querySelectorAll('[data-values] > span').forEach((s,i)=>s.textContent=String(raw[i]).replace('-','−'));
    $('lanes').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',state[Math.floor(i/3)]===alphabet[i%3]));
    $('up').disabled=state.includes(1);
    $('down').disabled=state.includes(-1);
    $('bars').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.mode===mode));
    const result=key(state,mode),matches=groups[mode].get(result.join());
    $('observed').textContent=fmt(result);
    $('formula').textContent=modes[mode][1];
    $('count').textContent=matches.length===1?'One possible input':matches.length+' possible inputs';
    const focusIndex=Array.from($('matches').children).indexOf(document.activeElement);
    $('matches').replaceChildren(...matches.map(t=>{
      const b=document.createElement('button');
      b.textContent=fmt(t);
      b.setAttribute('aria-pressed',same(t,state));
      b.onclick=()=>change(t);
      return b;
    }));
    if(focusIndex>=0)$('matches').children[focusIndex]?.focus({preventScroll:true});
    $('message').textContent=note;
  }
  $('mode').onchange=e=>setMode(e.target.value);
  for(const [name,d] of [['up',1],['down',-1]])$(name).onclick=()=>change(state.map(x=>x+d));
  $('reset').onclick=()=>{state=[-1,0,0];setMode('exact');};
  setMode(mode);
})();
