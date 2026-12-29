// Integer-grid scenery and a miniature roof collector for the sample board.
function brush(canvas,w,h){
 canvas.width=w;canvas.height=h
 const c=canvas.getContext('2d')
 return (col,x,y,width,height)=>{c.fillStyle=col;c.fillRect(x,y,width,height)}
}
export function roomArt(canvas){
 const w=Math.round(canvas.clientWidth/3),h=Math.round(canvas.clientHeight/3)
 if(!w||!h)return
 const r=brush(canvas,w,h)
 let seed=814
 const random=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)}
 for(let i=0;i<w;i+=58){
   r('#111e35',i,0,4,h);r('#33405d',i+4,0,1,h)
 }
 for(let i=0;i<65;i++)r('#8196d8',random(w),random(h*.65),1,1)
 for(let i=0;i<w;){
   const width=7+random(16),y=h-16-random(42)
   r('#172642',i,y,width,80)
   for(let j=y+2;j<h-10;j+=4)for(let x=i+2;x<i+width-1;x+=4)
     if(!random(5))r(random(3)?'#42547a':'#987658',x,j,2,2)
   i+=width+1
 }
 r('#081427',0,h-14,w,14);r('#7f544f',0,h-13,w,2)
 r('#af7762',0,h-11,w,1);r('#4d383e',0,h-10,w,5);r('#281f2e',0,h-5,w,4)
 for(let i=0;i<w;i+=17)r('#614349',i,h-9,5+random(7),1)
 for(const x of [Math.round(.18*w),Math.round(.82*w)]){
   r('#0b1320',x,0,2,4)
   for(let j=0;j<6;j++)r(j<4?'#795144':'#b8784d',x-3-j,4+j,8+j*2,1)
   r('#f5b76c',x-8,10,18,1);r('#ffe69d',x-6,11,14,1)
   for(let j=0;j<16;j++)r('rgba(248,172,98,'+(.15-.009*j)+')',x-9-j,12+j,20+j*2,1)
 }
 const x=w-11,y=h-21
 for(let j=0;j<18;j++){
   const a=random(15)-7,b=random(12)+3
   r('#225b53',x+a,y-b,2,b);r(j%2?'#3b8471':'#53a37d',x+a-1,y-b,4,3)
 }
 r('#a4634b',x-5,y,11,8);r('#d99166',x-6,y,13,2);r('#6a4146',x+2,y+2,4,6)
 for(let i=0;i<4;i++){
   const t=9+random(10)
   r(['#ae6c57','#6f9ca6','#876699','#b79068'][i],1+i*4,h-13-t,3,t)
   r('#e7bf83',1+i*4,h-11-t,3,1)
 }
}
export function waterArt(canvas){
 const r=brush(canvas,92,58)
 r('#cde0d9',5,52,82,2)
 r('#c6e6ed',20,8,44,6);r('#c6e6ed',26,5,30,7);r('#c6e6ed',32,2,17,6)
 for(let i=0;i<8;i++)r('#68b2d6',23+5*i,15+(i%2)*3,1,4)
 r('#ffc980',16,34,31,18)
 r('#d99264',39,34,8,18)
 for(let i=0;i<12;i++){
   r('#375376',23-i,21+i,18+i*2,3)
   r('#5986ac',26-i,21+i,12+i*2,1)
 }
 r('#f6faf3',21,39,9,9);r('#779ab5',22,40,7,7)
 r('#f6faf3',25,40,1,7);r('#f6faf3',22,43,7,1)
 r('#344766',34,39,6,13)
 r('#65778a',49,33,14,2);r('#65778a',61,33,2,5)
 r('#28525f',54,38,18,14);r('#49b49d',56,38,14,13)
 r('#89e1bf',57,39,3,11);r('#265c69',53,38,20,2)
 r('#367a77',55,45,16,2)
 for(const x of [9,80]){
   r('#529377',x,41,2,11);r('#68b78d',x-4,42,5,4);r('#368669',x+1,39,5,4)
   r('#51946f',x-3,49,9,3)
 }
}
