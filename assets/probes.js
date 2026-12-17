// Adapted from Richard Cross, Domain Representation Algebra, docs/index.html at 7e6c0fdc4189. Apache-2.0.
window.Probes=(()=>{
const mod=n=>((n%3)+3)%3;
const diff=([a,b,c])=>[b-c,c-a,a-b];
function key(x,m){
 const d=diff(x),s=x[0]+x[1]+x[2];
 if(m==='exact')return d;
 if(m==='sign_only')return d.map(Math.sign);
 if(m==='exact_plus_total')return [...d,s];
 if(m==='modulo_three_with_total')return [...d,s].map(mod);
 if(m==='modulo_three_with_lane')return [...d,x[2]].map(mod);
 throw Error('Unknown mode');
}

return {mod,diff,key};})();
