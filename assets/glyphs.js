// Cross Dynamics | Adapted from VisiLang studies 01 and 11. Visual language draft.
window.GlyphLab=(()=>{

'use strict';
const Atlas = (() => {
  const schema = 'visilang.math-query.v0.1-candidate';
  const drawing = 'visilang.atlas.visual.draft-01';
  // The seven rc1 templates are presentation aliases. Request roles come from SEMANTICS.
  const entries = [
    {
      symbol_id:'arith.factor.integer', reference_operation:'arithmetic.factor_integer',
      roles:['n'], argument_type:'Z≥2', result_type:'PrimeExponents[Z]',
      glyph:'𝔉ℤ(n)', ascii:'factor_integer(n)',
      short:'Factor integer', title:'Factor an integer', shape:'integer',
      meaning:'Split a whole number into primes and count how often each one appears.',
      maths:'15 = 3 · 5', note:'The primes 3 and 5 each occur once.'
    },
    {
      symbol_id:'arith.order.mod', reference_operation:'arithmetic.order.discover',
      roles:['N','a'], argument_type:'UnitGroup(Z/NZ)', result_type:'CertifiedOrder[ZModUnits]',
      glyph:'ordₙ(a)', ascii:'ord_N(a)',
      short:'Find order', title:'Discover the order', shape:'discover',
      meaning:'Find the first positive power of 2 that leaves a remainder of 1 when divided by 15.',
      maths:'ord₁₅(2) = 4', note:'The first return to 1 takes four steps.'
    },
    {
      symbol_id:'arith.order.certificate', reference_operation:'arithmetic.order.verify',
      roles:['N','a','r'], argument_type:'(N,a,r), gcd(N,a)=1', result_type:'CertifiedOrder[ZModUnits]',
      glyph:'CertOrd(N,a,r)', ascii:'cert_order(N,a,r)',
      short:'Verify order', title:'Verify an order', shape:'verify',
      meaning:'Test a proposed return time. It must bring us back to 1 for the first time.',
      maths:'2⁴ ≡ 1 (mod 15)', note:'The only prime divisor of 4 is 2. Halving the exponent gives 2² ≡ 4, so the return is minimal.'
    },
    {
      symbol_id:'arith.factor.order', reference_operation:'arithmetic.factor_order',
      roles:['N','a','r'], argument_type:'CertifiedOrder', result_type:'PrimeExponents[Order]',
      glyph:'𝔉ℤ(r)', ascii:'factor_order(r)',
      short:'Factor order', title:'Factor a checked order', shape:'order',
      meaning:'Recheck that 4 is the order of 2 modulo 15, then split that count into primes.',
      maths:'4 = 2²', note:'Two factors of 2. The request retains the modulus and base that give 4 its meaning.'
    },
    {
      symbol_id:'poly.cyclotomic.product', reference_operation:'polynomial.cyclotomic.decompose',
      roles:['N','a','r'], argument_type:'r from CertifiedOrder, polynomial over QQ',
      result_type:'CyclotomicFactorGraph[Q[x]]', glyph:'∏_{d|r} Φ_d(x)', ascii:'cyclotomic_decompose(r)',
      short:'Cyclotomic product', title:'Cyclotomic product', shape:'product',
      meaning:'Use the divisors of the checked order as indices for a symbolic polynomial product over the rationals.',
      maths:'x⁴ − 1 = Φ₁(x) Φ₂(x) Φ₄(x)', note:'The indices are 1, 2 and 4. The reference leaves the product unexpanded.'
    },
    {
      symbol_id:'geom.root.unity', reference_operation:'geometric.roots_of_unity',
      roles:['N','a','r'], argument_type:'CertifiedOrder and k mod r',
      result_type:'FormalRoots[ComplexUnitCircle]', glyph:'ωᵣᵏ', ascii:'root_unity(r,k)',
      short:'Roots of unity', title:'Roots of unity', shape:'roots',
      meaning:'Describe the four evenly spaced roots of unity on a circle. The index k names a member of the family.',
      maths:'ω₄ᵏ = exp(2πik / 4)', note:'The primitive indices are 1 and 3. The request describes the whole family, so k stays in the notation.'
    },
    {
      symbol_id:'time.modular.cycle', reference_operation:'temporal.cycle_from_order',
      roles:['N','a','r'], argument_type:'CertifiedOrder for modular generator',
      result_type:'PeriodCertificate[ModularOrbit]', glyph:'𝒯ₙ,ₐ', ascii:'modular_cycle(N,a,r)',
      short:'Modular cycle', title:'Modular cycle', shape:'cycle',
      meaning:'Start at 1. Double the last remainder and take the remainder modulo 15 again. Describe the repeating orbit.',
      maths:'1 → 2 → 4 → 8 → 1', note:'The period is 4. Each step advances one quarter of the cycle.'
    }
  ];
  const requireThat = (ok, label) => { if (!ok) throw new TypeError('Invalid ' + label); };
  function fields(x, names) {
    requireThat(x && typeof x === 'object' && !Array.isArray(x)
      && Object.keys(x).length === names.length && names.every(k => Object.hasOwn(x,k)), 'fields');
  }
  function lookup(key, value) {
    const entry = entries.find(x => x[key] === value);
    requireThat(entry, key);
    return entry;
  }
  function checkValues(entry, args) {
    fields(args,entry.roles);
    requireThat(entry.roles.every(k=>Number.isSafeInteger(args[k])), 'integer');
    const {n,N,a,r} = args;
    if (entry.roles.includes('n')) {
      requireThat(n>=2 && n<=1000000, 'n');
      return;
    }
    requireThat(N>=3 && N<=100000 && a>1 && a<N, 'N or a');
    let x=N, y=a;
    while (y) [x,y] = [y,x%y];
    requireThat(x===1,'unit');
    if (entry.roles.includes('r')) requireThat(r>=1 && r<N, 'r');
    if (entry.symbol_id==='geom.root.unity') requireThat(r<=128,'sector count');
    // A well-formed proposal can fail verification. No certificate is issued here.
  }
  function makeRequest(id, args, scope) {
    const e = lookup('symbol_id',id);
    fields(scope,['source_id','revision']);
    for (const v of [scope.source_id, scope.revision]) {
      requireThat(typeof v==='string' && /^[A-Za-z0-9][A-Za-z0-9._/-]{0,95}$/.test(v),'scope');
    }
    checkValues(e,args);
    return {
      arguments:Object.fromEntries(e.roles.map(k=>[k,args[k]])),
      operation:e.reference_operation, schema,
      scope:{revision:scope.revision,source_id:scope.source_id}
    };
  }
  function validate(q) {
    fields(q,['arguments','operation','schema','scope']);
    requireThat(q.schema===schema,'query schema');
    return makeRequest(lookup('reference_operation',q.operation).symbol_id,q.arguments,q.scope);
  }
  function checkStyle(style) { requireThat(style==='A'||style==='B','style'); }
  function toVisual(record,style) {
    checkStyle(style);
    const q=validate(record), e=lookup('reference_operation',q.operation);
    return {
      schema:drawing, symbol_id:e.symbol_id, style, scope:q.scope,
      input_type:e.argument_type, result_type:e.result_type,
      slots:e.roles.map(role=>({role,type:'integer',value:q.arguments[role]}))
    };
  }
  function fromVisual(v) {
    fields(v,['schema','symbol_id','style','scope','input_type','result_type','slots']);
    checkStyle(v.style);
    const e = lookup('symbol_id',v.symbol_id);
    requireThat(v.schema===drawing && v.input_type===e.argument_type && v.result_type===e.result_type,'visual type');
    requireThat(Array.isArray(v.slots) && v.slots.length===e.roles.length,'slots');
    const args={};
    for (const [i,role] of e.roles.entries()) {
      const slot=v.slots[i];
      fields(slot,['role','type','value']);
      requireThat(slot.type==='integer' && slot.role===role,'slot');
      args[role]=slot.value;
    }
    return makeRequest(v.symbol_id,args,v.scope);
  }
  // All permitted strings are ASCII. makeRequest emits keys in lexical order at each level.
  return {entries,makeRequest,toVisual,fromVisual,canonical:q=>JSON.stringify(validate(q))};
})();

const state={placement:'lower',mark:'loops',diamonds:true,returns:true,verify:true,sequence:[3,4,8]};
const narrow=matchMedia('(max-width:600px)'),stacked=matchMedia('(max-width:1110px)');
const fork='<path d="M25 105C25 43 103 43 103 105"/><circle cx="25" cy="105" r="11" fill="currentColor" stroke="none"/><circle cx="103" cy="105" r="11" fill="currentColor" stroke="none"/>';
const diamond='<path d="M64 45V53M64 53 100 85 64 117 28 85Z M49 85H79"/>';
const triple=['N','a','r'];
const words=[
  {id:'arith.order.mod',name:'Find order',roles:['N','a'],body:'<path d="M64 44v11M81 98l21 20"/><circle cx="64" cy="79" r="24"/><path d="M55 88 72 71m-13 0h13v13" stroke-width="5"/>'},
  {id:'arith.order.certificate',name:'Verify order',roles:triple,body:diamond},
  {id:'arith.factor.order',name:'Factor order',roles:triple,uses:true,stem:15,body:fork},
  {id:'poly.cyclotomic.product',name:'Cyclotomic product',roles:triple,uses:true,stem:16,
    body:'<path d="M17 60h94M36 60v50H24M92 60v50h12"/>'},
  {id:'geom.root.unity',name:'Roots of unity',roles:triple,uses:true,stem:13,
    body:'<circle cx="64" cy="85" r="29" stroke-width="6"/>'+
      '<path d="M64 56 93 85 64 114 35 85Z" stroke-width="5"/>'+
      '<g stroke="none" fill="currentColor"><circle cx="64" cy="56" r="8"/><circle cx="93" cy="85" r="8"/><circle cx="64" cy="114" r="8"/><circle cx="35" cy="85" r="8"/></g>'},
  {id:'time.modular.cycle',name:'Modular cycle',roles:triple,uses:true,stem:11,
    body:'<path d="M94 77a31 31 0 1 0-4 25M76 71l18 7 7-18M64 71v15l13 8" stroke-width="7"/>'},
  {id:'arith.factor.integer',name:'Factor integer',roles:['n'],stem:15,body:fork}
];
const consumers=words.map((word,i)=>word.uses?i:null).filter(i=>i!==null);
const wide={top:0,width:880,height:248,wireY:158,x:[60,166,334,440,546,652,808],tagX:250};
const phone={top:-12,width:558,height:474,wireY:147,x:[146,258,62,168,274,380,510],tagX:354};
// For the comparison, all panels use the same scale and the same input positions.
// On a phone the wire wraps once before reaching the branch point.
const fanWide={...wide,height:462,wireY:270,split:311,level:270,fanEnd:420,actionX:514};
const fanPhone={...phone,height:706,split:56,level:502,fanEnd:161,actionX:238};
const branchY=(layout,index)=>layout.level+(index-(consumers.length-1)/2)*108;
function dimmed(index){
  return state.parallel&&state.trace&&state.pick&&index+1!==state.pick?' muted':'';
}
function roles(letters,y,spacing){
  return '<g class="roles">'+letters.map((letter,j)=>{
    const x=spacing*(j-(letters.length-1)/2);
    return '<text class="'+(letter==='r'?'order':'integerRole')+'" x="'+x+'" y="'+y+'">'+letter+'</text>';
  }).join('')+'</g>';
}
function inputs(letters){
  return letters.map((letter,j)=>{
    const x=30*(j-(letters.length-1)/2);
    return letter==='r'?'<circle cx="'+(x+1)+'" cy="0" r="10"/>':
      '<rect x="'+(x-9)+'" y="-10" width="18" height="19"/>';
  }).join('');
}
function wordAt(word,x,base,shared,named,reader,branch){
  const inherited=shared&&word.uses;
  // Put each parallel action closer to its own tap than to the previous line.
  const start=base-134+(branch?7:0);
  let input='',stem='',caption='';
  if(!inherited){
    const n=word.roles.length;
    const d=n===1?'M0 12V20':n===2?'M-15 14v6h30v-6':'M-30 14v6h61v-6';
    input='<g class="input" transform="translate(64 25)">'+inputs(word.roles)+'<path d="'+d+'"/></g>';
    if(word.stem)stem='<path d="M64 44v'+word.stem+'"'+(word.stem===11?' stroke-width="7"':'')+'/>';
    if(named)input+='<g transform="translate(64 0)">'+roles(word.roles,0,30)+'</g>';
  }
  if(named){
    const split=word.name.lastIndexOf(' ');
    const dx=branch?121:0,dy=branch?-54:38;
    caption='<text class="name" x="'+dx+'" y="'+(base+dy)+'">'+word.name.slice(0,split)+
      '<tspan x="'+dx+'" dy="22">'+word.name.slice(split+1)+'</tspan></text>';
  }
  return '<g class="word '+(word.uses?'consumer':'dim')+(inherited?' inherited':'')+(reader>=0?dimmed(reader):'')+'" transform="translate('+x+' 0)">'+
    '<g transform="translate(-54 '+start+') scale(.84375)">'+
    '<g class="operation">'+stem+'<g class="action">'+word.body+'</g></g>'+input+'</g>'+caption+'</g>';
}
// The tag belongs to the outgoing edge. Flipping it preserves the role order.
function wireTag(x,y,named){
  const sign=state.placement==='upper'?-1:1;
  const brace='<path transform="scale(1 '+sign+')" d="M0 0V18M-30 25v-7h60v7"/>';
  const names=named?roles(triple,sign*75+8,30):'';
  return '<g class="tag" transform="translate('+x+' '+y+') scale(.68)">'+brace+
    '<g class="payload" transform="translate(0 '+sign*44+')">'+inputs(triple)+'</g>'+names+'</g>';
}
// Two strands mark the scope, one tap per reader. The ends stay apart.
function doubleWire(start,end,first,second){
  // Eight dashes per interval. Centre one dash behind each ring so its edges stay clear.
  const period=(second-first)/8;
  const phase=period*.25-(first-start-17)%period;
  return [-6,6].map(offset=>
    '<path class="lineage" d="M'+start+' 0c7 0 9 '+offset+' 17 '+offset+'"/>'+
    '<path class="rail dash lineage" style="stroke-dasharray:'+period/2+' '+period/2+'" stroke-dashoffset="'+phase+'" d="M'+(start+17)+' '+offset+'H'+end+'"/>'+
    '<circle cx="'+end+'" cy="'+offset+'" r="4.5" fill="currentColor" stroke="none"/>'
  ).join('');
}
// Only the three illustrated witnesses for the unit 2 modulo 15 are selectable.
// Recompute from the proposed input. A rejected check has no prior value to reuse.
const proposals=[3,4,8];
function checkOrder(r){
  if(!proposals.includes(r))throw new RangeError('Unexpected proposed order');
  const N=15,a=2;
  let residue=1;
  const residues=[],returns=[];
  for(let step=1;step<=r;step++){
    residue=residue*a%N;
    residues.push(residue);
    if(residue===1)returns.push(step);
  }
  const first=returns[0]??null;
  const checked=first===r?{N,a,r}:null;
  return {r,residue,residues,returns,first,checked,inputs:consumers.map(()=>checked)};
}
function checkMark(x,y,ok){
  const mark=ok?'M-10 0l7 7 14-16':'M-8-8l16 16M-8 8l16-16';
  return '<path class="verdict" transform="translate('+x+' '+y+')" d="'+mark+'"/>';
}
// An optional outline preserves the grouping. It has no source, taps or terminals.
function absentWire(start,end,y,x){
  const outline=state.outline&&!state.returns?'<path class="outline dash" d="M'+start+' -6H'+end+'M'+start+' 6H'+end+'"/>':'';
  return '<g class="idle" transform="translate(0 '+y+')">'+outline+
    consumers.map(i=>'<g class="socket" transform="translate('+x[i]+' 0)">'+
      '<circle class="absent" r="9"/><path class="cut" d="M-10 10L10-10"/></g>').join('')+'</g>';
}
// The marker counts observed returns. The separate wire check still requires minimality.
function loopShape(count,inside){
  const r=inside?(count===2?8.4:13):15;
  const dot=inside?(count===2?3.1:4.3):5.5;
  const origin='<circle class="origin" cy="-'+r+'" r="'+dot+'"/>';
  if(!count)return '<path class="partial" d="M0 -'+r+'A'+r+' '+r+' 0 1 1 -'+r+' 0"/>'+origin;
  return Array.from({length:count},(_,i)=>{
    const cx=(i-(count-1)/2)*(inside?23:40);
    return '<g transform="translate('+cx+' 0)"><circle class="lap" r="'+r+'"/>'+origin+'</g>';
  }).join('');
}
function returnMark(layout,trial,mark=state.mark){
  if(mark==='none')return '';
  const count=trial.returns.length;
  // Anchor at the upper right of Verify. Keep the flat signal off the glyph baseline.
  const dx=mark==='loops'?(count===2?79:59):(count===2?82:72);
  const x=layout.x[1]+dx,y=layout.wireY-94;
  let shape='';
  if(mark==='loops'){
    shape=loopShape(count,false);
  }else{
    // A compact pulse count, with full step timing available below the sentence.
    const tops=trial.returns.map((_,i)=>(i-(count-1)/2)*32);
    const half=count===2?34:24;
    const d='M-'+half+' 11'+tops.map(cx=>'H'+(cx-8)+'V-12h16V11').join('')+'H'+half;
    shape='<path class="pulses" d="'+d+'"/>';
  }
  return '<g class="returnMark" transform="translate('+x+' '+y+')" aria-hidden="true">'+shape+'</g>';
}
function timingStrip(trial,named){
  const width=56,centre=i=>44+i*width;
  const height=named?74:49;
  const columns=Array.from({length:Math.max(...proposals)},(_,i)=>{
    const x=centre(i);
    const label=named?'<text class="'+(trial.residues[i]===1?'high':'')+'" x="'+x+'" y="66">'+(i+1)+'</text>':'';
    return '<path class="tick" d="M'+x+' 4V45"/>'+label;
  }).join('');
  let signal='M16 37',dots='';
  for(const [i,v] of trial.residues.entries()){
    const x=centre(i),high=v===1,y=high?10:37;
    signal+='V'+y+'H'+(x+width/2);
    dots+='<circle class="sample'+(high?' hit':'')+'" cx="'+x+'" cy="'+y+'" r="'+(high?5:3.8)+'"/>';
  }
  const desc=named?'Steps 1 to '+trial.r+'. '+(trial.returns.length?'Returns to 1 at '+trial.returns.join(' and ')+'.':'No return to 1.'):'Unlabelled trace';
  return '<div class="timing"><svg viewBox="0 0 480 '+height+'" role="img" aria-label="'+desc+'">'+columns+
    '<path class="signal" d="'+signal+'"/>'+dots+'</svg></div>';
}
function returnTitle(trial){
  if(trial.checked)return 'First return';
  return trial.returns.length?'Second return':'No return yet';
}
function trialCaption(trial,side){
  if(state.returns)return '<strong>'+returnTitle(trial)+'</strong><span class="proposal">r = '+trial.r+'</span>';
  const choices=proposals.map(r=>'<button data-side="'+side+'" data-r="'+r+'" aria-pressed="'+(r===trial.r)+'">'+r+'</button>').join('');
  return '<strong>'+(trial.checked?'Verify passes':'Verify fails')+'</strong>'+
    '<span class="proposals">r <span class="segment" role="group" aria-label="Proposed order in example '+(side+1)+'">'+choices+'</span></span>';
}
function reading(trial){
  const why=state.returns?(trial.checked?'Pass':'Fail'):
    trial.checked?'First return':trial.first?'First return at '+trial.first:'No return at '+trial.r;
  const count=trial.inputs.filter(Boolean).length;
  return '<div class="reading" aria-live="polite"><span><span class="formula">2<sup>'+trial.r+'</sup> ≡ '+trial.residue+' (mod 15)</span> · '+why+'</span>'+
    '<span class="count">'+(count?count+' available':consumers.length+' unavailable')+'</span></div>'+
    '<output hidden></output>';
}
function bindTrial(panel,trial){
  const out=panel.querySelector('output');
  const actions=[...panel.querySelectorAll('.consumer')];
  actions.forEach((action,j)=>{
    const reader=j%consumers.length;
    const input=trial.inputs[reader],name=words[consumers[reader]].name;
    action.setAttribute('role','button');
    action.setAttribute('aria-label',input?'Inspect inputs for '+name:name+' unavailable');
    action.setAttribute('aria-disabled',String(!input));
    if(!input)return;
    // Make the space between thin strokes usable as part of the same button.
    const hit=document.createElementNS('http://www.w3.org/2000/svg','rect');
    const bounds=action.getBBox();
    for(const [attr,value] of Object.entries({x:-52,y:bounds.y-3,width:104,height:bounds.height+6,fill:'transparent'}))
      hit.setAttribute(attr,value);
    action.prepend(hit);
    action.setAttribute('tabindex','0');
    action.setAttribute('aria-pressed','false');
    action.onclick=()=>{
      const close=action.getAttribute('aria-pressed')==='true';
      for(const other of actions)other.setAttribute('aria-pressed',String(other===action&&!close));
      out.hidden=close;
      out.textContent=close?'':name+' reads N = '+input.N+', a = '+input.a+', r = '+input.r+' from Verify order.';
    };
    action.onkeydown=e=>{
      if(e.key==='Enter'||e.key===' '){
        e.preventDefault();
        if(!e.repeat)action.onclick();
      }
    };
  });
}
// Each branch starts at one shared node and has its own terminal. No implicit join.
function wireAt(layout,shared,named,parallel,double,trial){
  const {wireY:y,tagX,x}=layout;
  const mobile=layout===phone||layout===fanPhone;
  const start=mobile?82:17, end=mobile?426:708;
  const last=parallel?layout.level:(mobile?384:y);
  const [left,right]=mobile?[466,548]:[756,863];
  const arrow=at=>'<path d="M'+(at-5)+' -9l10 9-10 9" stroke-width="4"/>';
  const dot=at=>'<circle cx="'+at+'" cy="0" r="6" fill="currentColor" stroke="none"/>';
  const radius=double?8:6;
  const tap=(at,j)=>'<g class="port'+(parallel?'':dimmed(j))+'" transform="translate('+at+' 0)"><path d="M0 -19V-'+radius+'"/><circle class="tap" r="'+radius+'"/></g>';
  const gate=tagX-37;
  const leadEnd=trial?gate-16:tagX-27;
  const lead='<g class="leadWire" transform="translate(0 '+y+')"><path class="dash" d="M'+start+' 0H'+leadEnd+'"/>'+
      dot(start)+arrow((x[0]+x[1])/2)+'</g>';
  const turn=mobile?'H450q13 0 13 13V213q0 13-13 13H25q-13 0-13 13V'+(last-13)+'q0 13 13 13':'';
  // In the wrapped layout the double line starts on the continuation row.
  const splitAt=double?(mobile?27:tagX+32):parallel?layout.split:end;
  const mark=trial?checkMark(gate,y,!!trial.checked):
    '<g transform="translate(0 '+y+')">'+arrow(tagX-27)+'</g>';
  const linkStart=trial?gate+16:tagX-27;
  const link='<path class="dash lineage" d="M'+linkStart+' '+y+turn+'H'+splitAt+'"/>'+mark;
  const independent='<g transform="translate(0 '+last+')">'+
    '<path class="break" d="M'+((end+left)/2-4)+' -14v28m8-28v28"/>'+
    '<g class="integer"><path d="M'+left+' 0H'+right+'"/>'+dot(left)+dot(right)+'</g></g>';
  if(trial&&!trial.checked){
    return '<g class="wire">'+lead+mark+absentWire(splitAt,end,last,x)+independent+'</g>';
  }
  let uses;
  if(parallel){
    const {split,level,fanEnd,actionX}=layout;
    uses='<circle class="trunk" cx="'+split+'" cy="'+level+'" r="6"/>'+
      consumers.map((_,j)=>{
        const lane=branchY(layout,j);
        const curve='M'+split+' '+level+'C'+(split+42)+' '+level+' '+(fanEnd-58)+' '+lane+' '+fanEnd+' '+lane;
        return '<g class="lane'+dimmed(j)+'"><path class="dash lineage" d="'+curve+'H'+end+'"/>'+
          '<g transform="translate(0 '+lane+')">'+arrow(fanEnd+14)+tap(actionX,j)+dot(end)+'</g></g>';
      }).join('');
  }else{
    uses='<g transform="translate(0 '+last+')">'+(double?doubleWire(splitAt,end,x[consumers[0]],x[consumers[1]]):mobile?arrow(31):'')+
      consumers.map((i,j)=>tap(x[i],j)).join('')+(double?'':dot(end))+'</g>';
  }
  return '<g class="wire">'+lead+link+uses+independent+'</g>'+(shared?wireTag(tagX,y,named):'');
}
function showTiming(){return state.diamonds?state.compareTiming:state.timing;}
function compareChecks(layout,trial,named,phase,title,desc,side){
  const {top,width,height,x,wireY}=layout;
  const focus=state.closeup;
  const windowBox=focus?'106 3 181 222':'0 '+top+' '+width+' '+height;
  const wire=wireAt(layout,true,named,false,true,trial);
  const draw=inside=>{
    const name=inside?'Inside':'Beside';
    const checkBody=diamond.replace(' M49 85H79','')+
      '<g class="returnMark inside" transform="translate(64 85)" aria-hidden="true">'+loopShape(trial.returns.length,true)+'</g>';
    const ink=words.map((word,i)=>{
      if(focus&&i!==1)return '';
      const base=layout===phone&&i>=2?384:wireY;
      const entry=i===1&&inside?{...word,body:checkBody}:word;
      return wordAt(entry,x[i],base,true,named,consumers.indexOf(i),false);
    }).join('');
    const label=named?name:(inside?'B':'A');
    return '<div class="pairDraw '+(inside?'inner':'outer')+'"><b>'+label+'</b><div class="drawing">'+
      '<svg class="plate" viewBox="'+windowBox+'" role="'+(named&&!focus?'group':'img')+'" aria-label="'+
      (named?name+'. '+desc:'Unlabelled example '+label)+'">'+wire+ink+(inside?'':returnMark(layout,trial,'loops'))+'</svg></div></div>';
  };
  return '<figure class="double trial '+phase+'"><figcaption><b>E · '+(side+1)+'</b>'+title+'</figcaption>'+
    '<div class="'+(focus?'detail':'sentences')+'">'+draw(false)+draw(true)+'</div>'+
    (showTiming()?timingStrip(trial,named):'')+(named?reading(trial):'')+'</figure>';
}
function diagram(variant,named,trial=null,side=0){
  const parallel=variant==='D',double=variant==='E',shared=variant!=='B';
  const aligned=state.parallel&&!state.layout&&!stacked.matches;
  const layout=state.diamonds&&state.closeup?wide:narrow.matches?(parallel?fanPhone:phone):((parallel||aligned)?fanWide:wide);
  const {width,height,x,wireY}=layout;
  const glyphs=state.diamonds?'':words.map((word,i)=>{
    const reader=consumers.indexOf(i);
    const branch=parallel&&reader>=0;
    let base=wireY;
    if(branch)base=branchY(layout,reader);
    else if(parallel&&i===words.length-1)base=layout.level;
    else if(layout===phone&&i>=2)base=384;
    return wordAt(word,branch?layout.actionX:x[i],base,shared,named,reader,branch);
  }).join('');
  const titles={B:'Arguments on every glyph',C:state.parallel?'Shared wire':'One tag on the wire',D:'Four parallel branches',E:'Double wire'};
  if(trial){
    const phase=trial.checked?'ready':'blocked';
    const title=named?trialCaption(trial,side):'<small>Glyphs only</small>';
    const mark=state.returns&&!state.diamonds?returnMark(layout,trial):'';
    const timing=state.returns&&!state.diamonds&&state.timing?timingStrip(trial,named):'';
    const desc=named?'Proposed order '+trial.r+'. '+(state.returns?returnTitle(trial)+'. ':'')+(trial.checked?'Four available operations.':'Four unavailable operations.')+
      ' Factor integer is independent.':'Seven unlabelled glyphs';
    if(state.diamonds)return compareChecks(layout,trial,named,phase,title,desc,side);
    return '<figure class="double trial '+phase+'"><figcaption><b>E · '+(side+1)+'</b>'+title+'</figcaption>'+
      '<div class="drawing"><svg class="plate" viewBox="0 '+layout.top+' '+width+' '+height+'" role="'+(named?'group':'img')+'" aria-label="'+desc+'">'+
      wireAt(layout,shared,named,parallel,double,trial)+glyphs+mark+'</svg></div>'+timing+(named?reading(trial):'')+'</figure>';
  }
  const title=named?titles[variant]:'';
  const tag=shared?'Tag '+(state.placement==='upper'?'above':'below')+' the wire after Verify carries N, a, r. ':'';
  const desc=named?tag+(double?'Four parallel readers on one double wire. ':'')+words.map(w=>w.name+' '+(shared&&w.uses?(parallel?'on its own branch':'from the wire'):w.roles.join(', '))).join('. '):'Seven unlabelled glyphs';
  const kind=double?'double':parallel?'parallel':shared?'shared':'explicit';
  return '<figure class="'+kind+'"><figcaption><b>'+variant+'</b>'+title+
    '<small>'+(named?'Labelled':'Glyphs only')+'</small></figcaption>'+
    '<div class="drawing"><svg class="plate" viewBox="0 '+layout.top+' '+width+' '+height+'" role="img" aria-label="'+desc+'">'+
    wireAt(layout,shared,named,parallel,double)+glyphs+'</svg></div></figure>';
}
return {Atlas,words,checkOrder,
  glyph(i,named){
    return wordAt(words[i],60,158,false,named,-1,false);
  },
  mount(container,{labels,detail,timing}){
    state.closeup=detail;
    state.compareTiming=timing;
    const trials=proposals.map(checkOrder);
    container.innerHTML=trials.map((t,i)=>diagram('E',labels,t,i)).join('');
    if(labels)trials.forEach((t,i)=>bindTrial(container.children[i],t));
  }
};
})();
