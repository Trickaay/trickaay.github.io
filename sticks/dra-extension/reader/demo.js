/* Small local examples. The constants in the comparison cards come from the paper. */
(() => {
  'use strict'
  const {element:e,button:b}=DraBook
  const f=x=>String(x).replaceAll('-','−')
  const list=x=>'('+x.map(f).join(', ')+')'
  const mod=x=>((x%3)+3)%3
  function mount(el,mode,key) {
    el.replaceChildren()
    function draw(tag,cls,text){const node=e(tag,cls,text);el.append(node);return node}
    const heading=text=>draw('div','dl-label',text)
    const note=text=>draw('div','dl-note',text)
    function values(names){
      const grid=draw('div','dl-cells')
      return names.map(name=>{
        const c=e('div','dl-cell'),v=e('strong')
        c.append(e('small','',name),v)
        grid.append(c)
        return v
      })
    }
    function choices(arr,initial,render){
      const wrap=draw('div','dl-ops')
      const set=(k)=>{
        Array.from(wrap.children).forEach((btn,i)=>btn.setAttribute('aria-pressed',String(k===i)))
        render(k)
      }
      arr.forEach((t,i)=>wrap.append(b('',t,t,()=>set(i))))
      set(initial)
    }
    function slider(lo,hi,v,step,label,render){
      const inp=draw('input')
      Object.assign(inp,{type:'range',min:lo,max:hi,value:v,step})
      inp.setAttribute('aria-label',label)
      inp.oninput=()=>render(Number(inp.value))
      inp.oninput()
    }
    if(mode==='shift'||mode==='mod'){
      const modular=mode==='mod'
      let a=modular?[-1,0,0]:[2,5,8],up=false,anch=key==='dra-anchor',uneven=false
      heading(modular?'Shift integer inputs · compare gaps and total mod 3':'Three probes · ordinary numbers')
      const [raw,gaps,total]=values([modular?'Raw inputs':'Readings','Cyclic gaps',modular?'Sum mod 3':'Mean'])
      const status=note('')
      status.setAttribute('aria-live','polite')
      const ops=draw('div','dl-ops')
      const act=(name,t,click)=>{
        const bt=b('',t,t,()=>{click();render()})
        bt.dataset.do=name
        ops.append(bt)
        return bt
      }
      const shift=act('shift','Shift all +1',()=>{up=!up})
      const anchor=act('anchor','Keep c',()=>{anch=!anch})
      const change=act('uneven','Uneven example',()=>{uneven=!uneven;up=false;a=uneven?(modular?[-1,1,0]:[1,4,9]):modular?[-1,0,0]:[2,5,8]})
      function render() {
        const x=a.map(y=>y+Number(up))
        const [u,v,c]=x
        const d=[v-c,c-u,u-v]
        const s=u+v+c
        const view=arr=>modular?arr.map(mod):arr
        raw.textContent=list(x)
        gaps.textContent=list(view(d))
        total.textContent=f(modular?mod(s):s%3===0?s/3:s+'/3')
        status.textContent=anch?'Keep c = '+f(modular?mod(c):c)+'. Recovered'+(modular?' mod 3':'')+' '+list(view([c-d[1],c+d[0],c]))+' using c − d₂, c + d₁, c.':
          up?(modular?'The gaps and total repeat mod 3. Which probe moved? All three.':'The mean rose by one. Every gap stayed put.'):'Predict which values will change. Then shift all three probes.'
        ;[[shift,up?'Undo shift':'Shift all +1'],[anchor,anch?'Hide anchor':'Keep c'],[change,uneven?'First example':'Uneven example']].forEach(([btn,t])=>{
          btn.textContent=t;btn.title=t;btn.setAttribute('aria-label',t)
        })
      }
      render()
    } else if(mode==='poly'||mode==='sigmoid'){
      const poly=mode==='poly'
      heading(poly?'Try a polynomial · x² + 2x + 1':'Two S-curves · same input')
      let algebraic=false,last=0
      if(!poly){
        const ops=draw('div','dl-ops')
        const select=flag=>{
          algebraic=flag
          for(const btn of ops.children)
            btn.setAttribute('aria-pressed',String((btn.dataset.curve==='algebraic')===flag))
          plot(last)
        }
        for(const label of ['Logistic','Algebraic']){
          const btn=b('',label,label+' sigmoid',()=>select(label==='Algebraic'))
          btn.dataset.curve=label.toLowerCase()
          btn.setAttribute('aria-pressed',String(label==='Logistic'))
          ops.append(btn)
        }
      }
      const z=draw('canvas','dl-graph')
      z.width=840;z.height=152
      z.setAttribute('aria-hidden','true')
      const text=note('')
      text.setAttribute('aria-live','polite')
      const fn=x=>poly?(x+1)**2:algebraic?x/Math.sqrt(1+x*x):1/(1+Math.exp(-x))
      const X=x=>420+78*x,Y=y=>poly?136-120*y/36:76-60*y
      function plot(x){
        last=x
        const ctx=z.getContext('2d')
        ctx.clearRect(0,0,840,152)
        ctx.lineWidth=2;ctx.strokeStyle='#a2bab7'
        ctx.beginPath();ctx.moveTo(18,Y(0));ctx.lineTo(822,Y(0));ctx.moveTo(X(0),5);ctx.lineTo(X(0),146);ctx.stroke()
        ctx.beginPath();ctx.lineWidth=4;ctx.strokeStyle='#00766a'
        for(let i=-100;i<=100;i++)ctx.lineTo(X(i/20),Y(fn(i/20)))
        ctx.stroke();ctx.beginPath();ctx.arc(X(x),Y(fn(x)),8,0,Math.PI*2)
        ctx.fillStyle='#e26f2d';ctx.fill();ctx.strokeStyle='#693d25';ctx.lineWidth=2;ctx.stroke()
        text.textContent=poly?'x = '+f(x)+'     →     '+x*x+(x<0?' − ':' + ')+2*Math.abs(x)+' + 1 = '+fn(x):
        'x = '+f(x)+'     →     '+(algebraic?'x / √(1 + x²)':'1 / (1 + exp(−x))')+' ≈ '+f(fn(x).toFixed(3))
      }
      slider(-5,5,poly?3:0,poly?1:.25,'Input x',plot)
    } else if(mode==='sum'){
      heading('Read it aloud')
      const text=note('')
      choices(['Σ','∑','σ₁(6)'],0,i=>text.textContent=[
        'Capital sigma. Here Σ = J₁ + J₂. It names the sum of the two roots.',
        'Sum. For example, summing n from one to three gives 1 + 2 + 3 = 6.',
        'Sigma one of six. Add the positive divisors. 1 + 2 + 3 + 6 = 12.'][i])
    } else if(mode==='words'){
      heading('Build the seven-word witness')
      const [v,w]=values(['Direct word','Position of Z'])
      const ops=draw('div','dl-ops')
      const fill=(letter)=>{
        ops.replaceChildren()
        const words=['XXZZ','XZXZ','XZZX','ZXXZ','ZXZX','ZZXX','ZZZZ'].map(t=>t.replaceAll('X',letter))
        function pick(i){
          v.textContent=words[i]
          w.textContent=Array.from(words[i],(x,j)=>x==='Z'?j+1:null).filter(Boolean).join(', ')
          Array.from(ops.children).forEach((z,j)=>z.setAttribute('aria-pressed',String(j===i)))
        }
        words.forEach((m,j)=>ops.append(b('',m,'Choose '+m,()=>pick(j))))
        pick(0)
      }
      choices(['X schedule','Y schedule'],0,i=>fill(i?'Y':'X'))
    } else if(mode==='phase'){
      heading('Two ideal launches · coherent comparison')
      const [u,v]=values(['Forward only','Reverse only'])
      const text=note('')
      choices(['Same place','Quarter wave','Half wave'],1,i=>{
        u.textContent=['1','i','−1'][i];v.textContent=['1','−i','−1'][i]
        text.textContent=['Both start at one.','The field phases now disagree.','Both fields reverse.'][i]+' Both powers are still one.'
      })
    } else if(mode==='alias'){
      heading('Orders +7 and −2 · unit amplitudes')
      const [u,v]=values(['Angular samples','Phase agreement'])
      const text=note('')
      choices(['9 clock sites','18 sites'],0,i=>{
        const n=i?18:9
        const same=Array.from({length:n},(_,j)=>j).filter(j=>9*j%n===0).length
        u.textContent=n;v.textContent=same+' of '+n
        text.textContent=i?'At each added site the two phases differ by half a turn. Opposite coefficients now reinforce.':'The orders differ by nine. With opposite coefficients their sum vanishes at every site.'
      })
    } else if(mode==='scale'){
      heading('Change the calibration · existence of overlap')
      const [u,v,w]=values(['Scale β','Powers','Full tables'])
      const text=note('')
      slider(1,2,1.5,.01,'Calibration scale',x=>{
        u.textContent=x.toFixed(2);v.textContent=x*x>=2?'Overlap':'Apart';w.textContent=x*x>=3?'Overlap':'Apart'
        text.textContent='2 / β² ≈ '+(2/x**2).toFixed(3)+'      ·      3 / β² ≈ '+(3/x**2).toFixed(3)+'. Each overlap starts at a ratio of one or less.'
      })
    } else if(mode==='graph'){
      heading('Same calculation · two representations')
      const [u,v,w]=values(['Node values','Edge steps','Energy'])
      const text=note('')
      choices(['Edge sum','Matrix','Shift all +1'],0,i=>{
        const x=i===2?[2,-1,5]:[1,-2,4]
        const d=[x[1]-x[0],x[2]-x[1]]
        const y=[2*x[0]-2*x[1],-2*x[0]+5*x[1]-3*x[2],-3*x[1]+3*x[2]]
        const energy=i===1?x.reduce((a,b,j)=>a+b*y[j],0)/2:(2*d[0]**2+3*d[1]**2)/2
        u.textContent=list(x);v.textContent=list(d);w.textContent=energy
        text.textContent=['(2 × 9 + 3 × 36) / 2 = 63.','Lx = '+list(y)+'. Half the dot product with x is 63.','Translating every value together leaves both edge differences unchanged.'][i]
      })
    } else if(mode==='contract'){
      heading('What changed?')
      const text=note('')
      choices(['Redraw','New law','New sensor'],key==='dra-kinds'?2:0,i=>{
        text.textContent=['Reorder the three probes and their operator consistently. The specified energy should agree.','Increase the weight on one edge. Now the energy rule itself changes.','Show only the gaps. The state can stay the same while your view loses the common level.'][i]
      })
    } else {
      const panels={
        count:['Counting ordered words',['Channels','All words','Power words'],['1','2','3','4'],
          n=>[n+1,4**(n+1),3**(n+1),'Four letters per channel, three visible to power. '+(4**(n+1)-3**(n+1))+' words contain Z.']],
        maps:['Match the question to the count',['Ambient','Real fixed','Rational fixed'],['256 places','70 directions','4 directions'],
          i=>[256,70,4,['Dimension of the specified sector. A labelling alone leaves the map undetermined.','Fixed by the common real circle. This is also the largest weight block.','Under the stated assumptions for the pair of elliptic curves.'][i]]],
        cost:['After 81 power words · direct queries',['Task','Extra','Total'],['Separate','Project','Recover'],
          i=>[[ 'Separate','Project','Recover'][i],[7,43,175][i],[88,124,256][i],['Sharp worst case in the separated family.','Four summary coefficients for calibration B.','Unrestricted joint mixtures in the given model.'][i]]],
        proof:['Choose the evidence',['Theorems','Modules','False controls'],['Lean','Simulation','Instruments'],
          i=>[784,57,214,['Conditional proofs and deliberately false checks across the three preprints.','The 600 clean trials test numerical pickup recovery. The counts above describe the separate Lean inventory.','Zero independent wave and cycle pairs. The proof totals cannot supply them.'][i]]]
      }
      const [name,labs,items,content]=panels[mode]
      heading(name)
      const display=values(labs),text=note('')
      choices(items,mode==='count'?3:mode==='cost'&&key==='dra-projection'?1:mode==='proof'&&key==='dra-measured'?1:0,i=>{
        const state=content(i)
        display.forEach((z,k)=>z.textContent=state[k])
        text.textContent=state.at(-1)
      })
    }
  }
  globalThis.DraMini={mount}
})()
