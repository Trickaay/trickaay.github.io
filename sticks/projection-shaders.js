// Handwritten WebGL 2 portrait pass. No textures, full-screen triangle.
// pose = yaw radians, pitch radians, jaw [0..1], clock seconds.
export const vertex = `#version 300 es
void main(){
  vec2 p = vec2((gl_VertexID << 1) & 2, gl_VertexID & 2);
  gl_Position = vec4(2.*p-1., 0., 1.);
}
`
export const fragment = `#version 300 es
precision highp float;
uniform vec4 pose;
out vec4 color;
mat2 turn(float a){
  return mat2(cos(a),sin(a),-sin(a),cos(a));
}
float box(vec2 d,vec2 halfSize,float radius){
  vec2 q=abs(d)-halfSize+radius;
  return length(max(q,0.))+min(max(q.x,q.y),0.)-radius;
}
void main(){
  // Pixel centres on a 60-square grid. Y increases towards the crown.
  vec2 p=(floor(gl_FragCoord.xy/4.)+.5-30.)/27.;
  vec3 ink=vec3(.025,.075,.15), aqua=vec3(.30,1.,.94);
  float r=length(p);
  if(r>1.04) discard;
  vec3 n=vec3(p,sqrt(max(0.,1.-r*r)));
  vec3 f=n;
  f.xz=turn(pose.x)*f.xz;
  f.yz=turn(pose.y)*f.yz;
  float light=dot(n,normalize(vec3(-.65,.77,.55)));
  vec3 c=light>.12?vec3(.91,1.,1.):light>-.23?vec3(.58,.91,.98):vec3(.28,.58,.79);
  if(n.z<.35)c=mix(c,aqua,.59);
  if(r>.978)c=ink;
  vec2 g=f.xy-vec2(0.,.04);
  float lens=box(vec2(abs(g.x)-.445,g.y),vec2(.37,.27),.16);
  bool arm=abs(g.y-.14)<.062 && abs(g.x)>.73;
  if(f.z>-.07 && (lens<.06 || arm || (abs(g.x)<.13 && abs(g.y-.06)<.064) ||
     (abs(g.y-.24)<.05 && abs(g.x)<.87))){
    c=ink;
    if(lens<-.036 && g.y<.185){
      float gleam=fract((g.x-g.y*.63+.13*sin(pose.w*1.5))/.91);
      c=mix(vec3(.04,.10,.22),vec3(.09,.27,.37),.5+g.y);
      if(gleam>.27 && gleam<.46)c=vec3(.27,.52,.62);
      if(gleam>.5 && gleam<.55)c=aqua;
    }
  }
  float jaw=pose.z;
  vec2 m=vec2(f.x,f.y+.46-.9*f.x*f.x+.045*jaw);
  if(f.z>.35 && box(m, vec2(.16-.045*jaw,.028+.09*jaw),.026)<0.){
    c=ink;
    if(jaw>.5 && m.y<-.04)c=aqua;
  }
  if(r>1.007)c=aqua;
  color=vec4(c,1.);
}
`
