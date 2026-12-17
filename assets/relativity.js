(() => {
  const $=id=>document.getElementById(id), tau=2*Math.PI, ticks=1460, dt=1/ticks;
  let samples=[],factor=1,cx=0,cy=0,frame=null,started,offset;
  const attrs=(id,fields)=>Object.entries(fields).forEach(([k,v])=>$(id).setAttribute(k,v));
  // Fixed central body, positions in AU, time in model years.
  function orbit(m){
    let x=1,y=0,u=0,v=tau;
    const mu=tau*tau*m,points=[[x,y]];
    function kick(){
      const k=-mu*dt/2/Math.hypot(x,y)**3;
      u+=k*x; v+=k*y;
    }
    for(let i=1;i<=ticks;i++){
      kick(); x+=u*dt; y+=v*dt; kick();
      points.push([x,y]);
    }
    return points;
  }
  const pixel=([x,y])=>[cx+factor*x,cy-factor*y];
  function dot(id,point){
    const [x,y]=pixel(point);
    attrs(id,{cx:x,cy:y});
  }
  function draw(){
    const t=+$('day').value, theta=t*tau/ticks, d=Math.hypot(...samples[t]);
    $('t').textContent=t/4+' d';
    $('day').setAttribute('aria-valuetext',t/4+' days');
    $('radius').textContent=d.toFixed(3)+' AU';
    const path=[];
    for(let i=0;i<=t;i+=2)path.push(pixel(samples[i]));
    if(t%2)path.push(pixel(samples[t]));
    attrs('track',{d:'M'+path.map(pair=>pair.map(v=>v.toFixed(2)).join(' ')).join(' L')});
    dot('original',[Math.cos(theta),Math.sin(theta)]);
    dot('planet',samples[t]);
    $('orbit-desc').textContent='Day '+t/4+'. The original planet is 1 AU from its star. At '+$('m').textContent+' the original mass, the new distance is '+d.toFixed(3)+' AU.';
  }
  function compute(){
    const m=+$('mass').value/100;
    samples=orbit(m);
    const xs=samples.map(q=>q[0]),ys=samples.map(q=>q[1]);
    const l=Math.min(-1,...xs),r=Math.max(1,...xs),lo=Math.min(-1,...ys),hi=Math.max(1,...ys);
    factor=Math.min(562/(r-l),346/(hi-lo));
    cx=320-(r+l)*factor/2;
    cy=204+(hi+lo)*factor/2;
    dot('star',[0,0]);dot('start',[1,0]);
    attrs('guide',{d:'M'+(cx+factor)+' '+cy+'a'+factor+' '+factor+' 0 1 0 '+(-2*factor)+' 0a'+factor+' '+factor+' 0 1 0 '+(2*factor)+' 0'});
    attrs('scale',{d:'M27 421v10m0 -5h'+factor+'m0 -5v10'});
    $('m').textContent=m.toFixed(2)+'×';
    $('mass').setAttribute('aria-valuetext',m+' times original mass');
    $('outcome').textContent=m===.5?'Escape boundary. The starting speed now equals escape speed.':m===1?'Circular orbit. The two paths coincide at this scale.':m<1?'Wider ellipse. The planet starts at its closest point.':'Tighter ellipse. The planet starts at its farthest point.';
    for(const b of $('presets').children)b.setAttribute('aria-pressed',b.value===$('mass').value);
    draw();
  }
  function stop(){
    if(frame!==null)cancelAnimationFrame(frame);
    frame=null;
    $('play').textContent=+$('day').value===ticks?'Replay':'Play';
  }
  function advance(now){
    const i=Math.min(ticks,offset+Math.floor((now-started)*ticks/12000));
    if(i!==+$('day').value){$('day').value=i;draw();}
    if(i===ticks)stop();else frame=requestAnimationFrame(advance);
  }
  $('play').onclick=()=>{
    if(frame!==null){stop();return;}
    if(+$('day').value===ticks)$('day').value=0;
    started=performance.now();offset=+$('day').value;
    $('play').textContent='Pause';frame=requestAnimationFrame(advance);
  };
  $('day').oninput=()=>{stop();draw();};
  $('mass').oninput=()=>{stop();compute();};
  for(const b of $('presets').children)b.onclick=()=>{$('mass').value=b.value;stop();compute();};
  $('reset').onclick=()=>{$('day').value=0;$('mass').value=100;stop();compute();};
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
  compute();
})();

for(const link of document.querySelectorAll('a[target="flight"]')){
 link.addEventListener('click',event=>{
  if(event.ctrlKey||event.shiftKey||event.metaKey||event.altKey)return;
  event.preventDefault();
  const flight=document.getElementById('flight');
  flight.src=link.href;
  document.getElementById('simulator').scrollIntoView({behavior:'instant'});
  flight.focus({preventScroll:true});
 });
}
