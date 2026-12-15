import{readdirSync as R,readFileSync as F,writeFileSync as W,mkdirSync as M}from'fs'
M('/output',{recursive:!0})
for(const f of R('/input'))if(f.endsWith('.in'))
W('/output/'+f.slice(0,-3)+'.out',F('/input/'+f,'utf8').trim().split(/\s+/).slice(1).map(s=>s.replace(/(.)\1*/g,(m,c)=>m.length+c)).join('\n')+'\n')
