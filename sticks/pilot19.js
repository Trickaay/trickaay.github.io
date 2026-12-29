// A full-screen triangle behind the articulated pilot, in a 240 px portrait.
// pose = gaze, tilt, speech envelope, seconds. No textures or external state.
export const halo = `#version 300 es
precision highp float;
uniform vec4 pose;
out vec4 color;
void main(){
  vec2 p=gl_FragCoord.xy-vec2(120.,26.);
  float r=length(p/vec2(1.,.145));
  float arc=exp(-abs(r-99.)*.49)+.7*exp(-abs(r-82.)*.5);
  float radius=length(p-vec2(pose.x,118.+pose.y));
  float glint=.5+.5*cos(atan(p.y,p.x)*8.+pose.w*2.);
  float rim=exp(-abs(radius-89.)*.55)*(.12+.23*glint);
  float beam=clamp((97.-abs(p.x)+p.y*.09)*.16,0.,1.)*step(0.,p.y)*exp(-p.y*.024);
  float alpha=clamp(arc+rim+beam*(.36+.25*pose.z+.18*sin(p.x*.22+pose.w)),0.,1.);
  color=vec4(mix(vec3(.24,.56,1.),vec3(.83,.98,1.),clamp(arc+pose.z*.3,0.,1.))*alpha,alpha);
}`
export function pilot(c,project,t,jaw,typing){
 const s=Math.sin, nod=2*s(t*2.4)+(typing?5:0)+3*jaw, dx=3*s(t*.9)+(typing?4:0)
 const ink='#091931',ice='#c5f5ff',sky='#6cb9ff',gold='#ffb054'
 const path=(d,fill,line=ink,width=4)=>{
   const p=new Path2D(d)
   if(fill){c.fillStyle=fill;c.fill(p)}
   if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke(p)}
 }
 const oval=(x,y,w,h,fill,line,width=3)=>{
   c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2)
   if(fill){c.fillStyle=fill;c.fill()}
   if(line){c.strokeStyle=line;c.lineWidth=width;c.stroke()}
 }
 c.clearRect(0,0,240,240);c.save()
 c.lineJoin=c.lineCap='round'
 const light=project?.(dx,nod,jaw,t)
 if(light)c.drawImage(light,0,0)
 else {oval(120,214,98,15,'#447fff33',sky);oval(120,214,78,10,null,ice,2)}
 c.canvas.dataset.renderer=light?'webgl2':'canvas2d'
 c.translate(0,1.5*s(t*2.4))
 path('M34 204L41 172Q43 160 65 154L98 142H150L184 157Q199 162 202 178L208 204Z','#22467c',sky,3)
 path('M42 197L49 172L80 162L64 176L58 197M168 162L193 172L199 196L183 183Z','#437bd0',null)
 path('M42 188L46 173L67 164M177 160L191 166L198 179',null,ice,3)
 path('M69 202L75 180L105 172L128 204M151 202L160 169L182 186L183 202','#132847',null)
 path('M83 134Q121 153 157 135L173 149L154 175L141 205H116Q113 179 73 164L66 144Z','#cd552d')
 path('M69 146Q117 161 165 147Q138 168 138 201H128Q126 174 79 158Z',gold,null)
 path('M76 150Q104 161 125 173M160 151L148 163',null,'#ffe0a1',4)
 path('M78 188L94 191M76 194L86 196M163 189L170 184L177 189L170 194Z',null,ice,3)
 c.translate(115+dx,87+nod);c.rotate(.035*s(1.4*t)+(typing?.07:0));c.translate(-115,-87)
 path('M67 112Q41 66 68 40Q88 11 152 26L183 52L177 88L187 103L174 108Q170 149 145 151L104 146L69 131Z','#ce755a')
 path('M91 52Q137 32 170 53L177 88L184 102L171 104L166 127L153 141L130 140L98 119Z','#ffbe86',null)
 path('M157 77L162 99L174 97L170 77M116 81L126 74L142 75L136 82Z','#ffdda1',null)
 path('M151 101L160 104L165 102M112 110L119 110M124 110L127 110',null,'#cb7255',3)
 path('M61 118L47 100L53 73L45 78L53 48L79 26L70 19L101 19L127 8L123 18Q162 9 190 43L180 42L190 65L163 53L139 60L150 45L112 69L106 59L93 94L99 131L77 122L77 139Z','#192d53')
 path('M56 63L81 33L116 24L107 34L151 23L175 35L150 32L113 48L117 38L90 58L90 48Z','#43649a',null)
 path('M79 28L111 19M141 20Q168 20 182 39M182 49L187 61',null,'#8dcfff',3)
 path('M116 73Q127 66 140 69M162 68Q169 66 174 71',null,ink,4)
 for(const [x,w] of [[132,10],[167,6]]){
   const blink=(t+1.1)%4.13<.14
   if(blink)path('M'+(x-w)+' 90q'+w+' 4 '+(2*w)+' 0',null,ink,4)
   else {
     oval(x,88,w+1,10,'#fffaea')
     oval(x+2,87,w*.73,10,ink);oval(x+3,91,w*.43,4,'#288197')
     oval(x+4,84,2.3,2.5,'white')
     path('M'+(x-w-1)+' 83q'+w+' -9 '+(2*w+1)+' -2',null,ink,3)
   }
 }
 if(jaw>.2){
   oval(147,119,10,3+5*jaw,ink)
   oval(147,121+3*jaw,5,1.9,'#ff9776')
 }else path('M137 116Q145 123 157 115',null,ink,3.5)
 for(const [w,col] of [[16,ink],[10,'#5198ed'],[3,ice]])path('M66 84Q60 11 122 17',null,col,w)
 oval(74,94,26,32,'#1e3963',ink,5)
 oval(70,93,19,25,'#11213e',sky,5)
 oval(70,93,11,16,'#2b5681',typing?gold:ice,2)
 path('M64 94L69 87L69 99L75 92',null,ice,3)
 for(const [w,col] of [[9,ink],[3,sky]])path('M73 116Q83 137 120 127',null,col,w)
 oval(121,127,9,6,ink)
 c.shadowBlur=typing||jaw?12:4;c.shadowColor=sky
 oval(123,126,5,3,typing||jaw?gold:ice)
 c.restore()
 c.save();c.globalCompositeOperation='source-atop'
 c.fillStyle='rgba(11,33,74,.16)'
 for(let y=0;y<211;y+=4)c.fillRect(0,y,240,1)
 c.fillStyle='#c9f7ff24';c.fillRect(0,(t*47)%242,240,4);c.restore()
}
