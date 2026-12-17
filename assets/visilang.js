(() => {
  const $=name=>document.getElementById(name);
  const {words,glyph,checkOrder,mount,Atlas}=window.GlyphLab;
  let detail=true;
  function redraw(){
    const labels=$('labels').checked,timing=$('time').checked;
    $('detail').setAttribute('aria-pressed',detail);
    $('full').setAttribute('aria-pressed',!detail);
    $('pairs').className='checking diamonds '+(labels?'named':'plain')+(detail?' zoom':'');
    mount($('pairs'),{labels,detail,timing});
    $('hint').textContent=!labels?'Read the shapes first, then check your interpretation.':
      detail?'Compare r = 3, 4 and 8. Only the first return passes.':'Select a reader on the live double wire to inspect its inputs.';
    $('reveal').textContent=labels?'Hide labels':'Reveal labels';
  }
  $('detail').onclick=()=>{detail=true;redraw();};
  $('full').onclick=()=>{detail=false;redraw();};
  $('labels').onchange=$('time').onchange=redraw;
  $('reveal').onclick=()=>{$('labels').checked=!$('labels').checked;redraw();};
  matchMedia('(max-width:600px)').addEventListener('change',redraw);
  redraw();
  words.forEach((w,i)=>{
    const b=document.createElement('button');
    b.innerHTML='<svg class="plate" viewBox="0 7 120 132" aria-hidden="true">'+glyph(i,false)+'</svg><span>'+w.name+'</span>';
    b.onclick=()=>select(i);
    $('words').append(b);
  });
  function select(i){
    const entry=Atlas.entries.find(e=>e.symbol_id===words[i].id);
    const args=Object.fromEntries(entry.roles.map(k=>[k,({N:15,a:2,r:4,n:15})[k]]));
    const q=Atlas.makeRequest(entry.symbol_id,args,{source_id:'example/order',revision:'example-v1'});
    $('word').textContent=entry.short;
    $('meaning').textContent=entry.meaning;
    $('math').textContent=entry.maths;
    $('note').textContent=entry.note;
    $('roles').textContent=entry.roles.map(k=>k+' = '+q.arguments[k]).join(', ');
    $('record').textContent=JSON.stringify(q,null,2);
    Array.from($('words').children).forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
  }
  select(1);
  const readings={3:'No return yet. The remainder is 8 and the wire stops.',4:'First return to 1. The four readers receive (15, 2, 4).',8:'Second return to 1. Step 4 was earlier, so 8 fails and the wire stops.'};
  function inspect(r){
    const trial=checkOrder(r);
    $('steps').replaceChildren(...[1,...checkOrder(8).residues].map((value,k)=>{
      const cell=document.createElement('div');
      cell.className=(k>r?'later':trial.returns.includes(k)?'hit':'')+(k===r?' current':'');
      cell.innerHTML='<small>'+k+'</small><b>'+value+'</b>';
      cell.setAttribute('aria-label','Step '+k+', remainder '+value);
      return cell;
    }));
    $('why').textContent=readings[r];
    for(const b of $('candidates').children)b.setAttribute('aria-pressed',Number(b.value)===r);
  }
  [3,4,8].forEach(r=>{
    const b=document.createElement('button');
    b.value=r;
    b.textContent='r = '+r;
    b.onclick=()=>inspect(r);
    $('candidates').append(b);
  });
  inspect(4);
})();
