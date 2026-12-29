import {vertex,fragment} from './projection-shaders.js'
import {pilot,halo} from './pilot19.js'
import {HughLivingOrb} from './hugh-orb.js?v=20261229c'

function sheet(size){
 const c=document.createElement('canvas')
 c.width=c.height=size
 return c
}

function projection(shader=fragment){
 const head=sheet(240)
 const gl=head.getContext('webgl2',{alpha:true,antialias:false,preserveDrawingBuffer:true})
 if(!gl)return null
 const program=gl.createProgram()
 for(const [type,source] of [[gl.VERTEX_SHADER,vertex],[gl.FRAGMENT_SHADER,shader]]){
   const s=gl.createShader(type)
   gl.shaderSource(s,source);gl.compileShader(s)
   if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s))
   gl.attachShader(program,s);gl.deleteShader(s)
 }
 gl.linkProgram(program)
 if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program))
 gl.useProgram(program)
 const pose=gl.getUniformLocation(program,'pose')
 return (yaw,pitch,jaw,t)=>{
   if(gl.isContextLost())return null
   gl.uniform4f(pose,yaw,pitch,jaw,t)
   gl.clear(gl.COLOR_BUFFER_BIT)
   gl.drawArrays(gl.TRIANGLES,0,3)
   return head
 }
}

function suit(c){
 const shape=(col,...pts)=>{
   c.fillStyle=col;c.beginPath()
   for(let i=0;i<pts.length;i+=2)c.lineTo(pts[i],pts[i+1])
   c.closePath();c.fill()
 }
 shape('#72fff1',35,206,40,165,53,151,91,136,150,136,188,150,201,165,206,206)
 shape('#0b243b',40,206,45,166,57,154,91,140,150,140,186,154,196,166,201,206)
 shape('#adeaf7',85,145,108,200,143,145)
 shape('#102742',97,148,112,166,105,171,100,205,127,205,116,171,123,163,134,148)
 shape('#427990',75,149,92,142,110,205,75,177,84,167,70,165)
 shape('#427990',145,142,161,150,163,165,148,168,157,178,119,205)
 shape('#81f9f1',152,186,179,184,179,188,152,190)
}

function advisor(c,head,t,jaw,attention){
 c.clearRect(0,0,240,240)
 const pulse=.5+.5*Math.sin(t*2.6)
 const ring=(rx,ry,col)=>{
   c.strokeStyle=col;c.lineWidth=2
   c.beginPath();c.ellipse(120,214,rx,ry,0,0,Math.PI*2);c.stroke()
 }
 c.save()
 c.shadowColor='#47fff0';c.shadowBlur=13
 ring(104,16,'#44adbe');ring(83,11,'#88fff5')
 c.restore()
 const beam=c.createLinearGradient(0,50,0,217)
 beam.addColorStop(0,'#5dfdf900');beam.addColorStop(.87,'#54e9f62c');beam.addColorStop(1,'#91ffffbe')
 c.fillStyle=beam;c.beginPath();c.moveTo(16,50);c.lineTo(224,50);c.lineTo(174,214);c.lineTo(66,214);c.fill()
 c.save()
 c.translate(0,-5+3*pulse)
 suit(c)
 const dx=5*Math.sin(.93*t)-4*attention
 const dy=2.5*Math.sin(t*1.73)+jaw*4-3*attention
 c.translate(117+dx,83+dy);c.rotate(.045*Math.sin(t*1.17)+.025*jaw)
 c.drawImage(head,-78,-78,156,156)
 c.restore()
 if(attention){
   c.save()
   c.translate(48,175)
   const angle=.09*Math.sin(t*3.6)
   c.rotate(angle)
   c.lineCap='round'
   for(const [width,color] of [[22,'#65eadf'],[17,'#123551']]){
     c.lineWidth=width;c.strokeStyle=color
     c.beginPath();c.moveTo(10,-10);c.lineTo(-7,13);c.lineTo(-24,-15);c.stroke()
   }
   c.fillStyle='#aef6fa';c.fillRect(-34,-29,18,16)
   c.fillStyle='#e9fffe';c.fillRect(-33,-43,7,20)
   c.fillStyle='#5dffe0';c.shadowColor='#63ffe1';c.shadowBlur=12;c.fillRect(-35,-50,10,8)
   c.restore()
 }
 c.save();c.globalCompositeOperation='source-atop'
 c.fillStyle='rgba(3,43,83,.18)'
 for(let i=0;i<215;i+=4)c.fillRect(0,i,240,1)
 c.fillStyle='#abfff73a';c.fillRect(0,t*51%240,240,4)
 c.restore()
 const a=.09*Math.sin(t*3.6)
 return {x:48-30*Math.cos(a)+46*Math.sin(a),y:175-30*Math.sin(a)-46*Math.cos(a)}
}

// Sample Sticks portrait silhouette points once so glyphs coalesce directly to/from current Sticks
function sampleCanvasTargets(srcCanvas,cx,cy){
 const w=srcCanvas.width,h=srcCanvas.height
 const data=srcCanvas.getContext('2d').getImageData(0,0,w,h).data
 const pts=[]
 for(let y=12;y<212;y+=4){
   for(let x=20;x<220;x+=4){
     if(data[(y*w+x)*4+3]>130)pts.push([x-cx,y-cy])
   }
 }
 if(!pts.length)return null
 return Array.from({length:180},(_,i)=>pts[Math.floor((i*pts.length)/180)])
}

// Text timing is the silent fallback. During recorded audio playback, sample live RMS.
function beat(text,age){
 const index=Math.floor(age*19)
 if(index<0||index>=text.length||age>7||/\s|[.,!?]/.test(text[index]))return 0
 return .27+.73*Math.abs(Math.sin(index*.88))
}

export function mount(canvas,visitor,onTip=null){
 const u=visitor.getContext('2d')
 let light=null,question='',wait=0,typing=false
 try{light=projection(halo)}catch{}
 const c=canvas.getContext('2d')
 c.imageSmoothingEnabled=false
 const sticksBuf=sheet(240)
 const sb=sticksBuf.getContext('2d')
 sb.imageSmoothingEnabled=false

 const orb=new HughLivingOrb({compact:false})
 let form='sticks',portraitTargets=null
 let project
 try{project=projection()}catch{project=null}
 let line='',since=0,frame=0,prev=-1000,lastDraw=0,paused=false
 let audioSpeaker=null,audioMeter=null
 const sprite=new Image()

 function draw(ms){
   const t=paused?0:ms/1000,age=(ms-since)/1000
   const dt=lastDraw?Math.min(.05,(ms-lastDraw)/1000):.016
   lastDraw=ms

   let voice='idle',jaw=0,mouth=0
   if(!paused&&audioSpeaker&&audioMeter){
     voice=audioSpeaker
     const level=Math.max(0,Math.min(1,audioMeter()))
     if(audioSpeaker==='sticks')jaw=level
     else if(audioSpeaker==='user')mouth=level
   }else if(!paused){
     const answering=age>=wait
     voice=!answering?'user':age-wait<Math.min(7,line.length/19)?'sticks':'idle'
     jaw=voice==='sticks'?beat(line,age-wait):0
     mouth=voice==='user'?beat(question,age):0
   }

   pilot(u,light,t,mouth,typing&&!paused)
   if(document.body.dataset.voice!==voice)document.body.dataset.voice=voice
   visitor.dataset.jaw=String(mouth)
   canvas.dataset.jaw=String(jaw)

   orb.update(dt,jaw,{moving:false,reduced:paused})
   const blend=orb.morphTimer/orb.morphDuration
   const orbWeight=form==='orb'?1-blend:blend

   canvas.dataset.form=form
   canvas.dataset.morph=String(orb.isMorphing)
   canvas.dataset.orbStyle='hugh-living'
   canvas.dataset.arcs=String(orb.arcs.length)
   c.clearRect(0,0,240,240)

   let handTip=null
   if(orbWeight<1){
     const head=project?.(-.31+.1*Math.sin(t*.92),.05+.05*Math.sin(t*1.7),jaw,t)
     if(head){
       sb.save()
       handTip=advisor(sb,head,t,jaw,true)
       sb.restore()
       canvas.dataset.pass='webgl2'
       if(!portraitTargets)portraitTargets=sampleCanvasTargets(sticksBuf,120,112)
     }else{
       sb.clearRect(0,0,240,240)
       if(sprite.naturalWidth)sb.drawImage(sprite,12,0,40,40,10,12,216,216)
       canvas.dataset.pass='sprite'
     }
     c.save()
     c.globalAlpha=1-orbWeight
     c.drawImage(sticksBuf,0,0)
     c.restore()
   }else{
     canvas.dataset.pass=project?'webgl2':'orb'
   }

   if(orbWeight>0){
     orb.render(c,120,112,80,{opacity:orbWeight,reduced:paused,showMeter:true})
   }

   if(orb.isMorphing){
     orb.renderMorphSwirl(c,120,112,80,portraitTargets,{facing:1})
   }

   const orbBob=paused?0:Math.sin(orb.time*2.1)*3.1
   const orbTip={x:38,y:112+orbBob}
   const activeTip=orbWeight>=.5?orbTip:(handTip||orbTip)
   onTip?.(activeTip)
 }

 function tick(ms){
   if(ms-prev>1000/30){draw(ms);prev=ms}
   if(!paused)frame=requestAnimationFrame(tick)
 }

 sprite.onload=()=>draw(performance.now())
 sprite.src='point.png'

 return {
   getForm(){return form},
   setForm(next,{instant=false}={}){
     const target=next==='orb'?'orb':'sticks'
     if(target===form)return form
     form=target
     orb.triggerMorph(form==='orb')
     if(paused||instant)orb.morphTimer=0
     draw(performance.now())
     return form
   },
   pause(on){
     cancelAnimationFrame(frame);paused=on
     if(on)draw(performance.now())
     else frame=requestAnimationFrame(tick)
   },
   typing(value){typing=value},
   audio(speaker,meterFn){
     audioSpeaker=speaker||null
     audioMeter=meterFn||null
     draw(performance.now())
   },
   say(text,words=''){
     question=words
     wait=words&&!paused?Math.min(1.5,Math.max(.4,words.length/20)):0
     line=text;since=performance.now();draw(since)
   }
 }
}
