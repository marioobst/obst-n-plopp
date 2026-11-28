// Original, deterministic hex-grid rules. No browser, rendering or storage dependencies.
export const W=440,H=650,R=19,DX=38,DY=Math.sqrt(3)*R,TOP=38,LAUNCH={x:220,y:589},DANGER=506;
export const columns=row=>row%2?9:10;
export const key=(r,c)=>r+','+c;
export const center=(r,c)=>({x:49+c*DX+(r%2?R:0),y:TOP+r*DY});
export function neighbors(r,c){const shift=r%2?1:-1;return [[r,c-1],[r,c+1],[r-1,c],[r-1,c+shift],[r+1,c],[r+1,c+shift]].filter(([rr,cc])=>rr>=0&&rr<15&&cc>=0&&cc<columns(rr));}
export function connected(board,start,predicate=()=>true){const found=new Set(),todo=[start];while(todo.length){const id=todo.pop();if(found.has(id)||!Object.hasOwn(board,id)||!predicate(board[id]))continue;found.add(id);const [r,c]=id.split(',').map(Number);for(const [nr,nc]of neighbors(r,c))todo.push(key(nr,nc));}return found;}
export function anchored(board){const found=new Set();for(let c=0;c<columns(0);c++)for(const id of connected(board,key(0,c)))found.add(id);return found;}
export function colors(board){return [...new Set(Object.values(board))].sort((a,b)=>a-b);}
export function clampAngle(angle){return Math.max(-Math.PI+.12,Math.min(-.12,angle));}
export function trace(board,angle){
 const points=[{...LAUNCH}];let p={...LAUNCH},vx=Math.cos(clampAngle(angle)),vy=Math.sin(clampAngle(angle));
 for(let bounce=0;bounce<12;bounce++){
  const wallTime=Math.abs(vx)<1e-9?Infinity:((vx>0?W-R:R)-p.x)/vx;
  let time=(TOP-p.y)/vy,hit=null,type='ceiling';if(wallTime<time){time=wallTime;type='wall';}
  for(const [id,color]of Object.entries(board)){const [r,c]=id.split(',').map(Number),q=center(r,c),ax=p.x-q.x,ay=p.y-q.y,b=ax*vx+ay*vy,disc=b*b-(ax*ax+ay*ay-(2*R-.05)**2);if(disc<0)continue;const t=-b-Math.sqrt(disc);if(t>1e-5&&t<time){time=t;hit=id;type='fruit';}}
  const end={x:p.x+vx*time,y:p.y+vy*time};points.push(end);
  if(type==='wall'){vx=-vx;p={x:end.x+vx*.001,y:end.y+vy*.001};continue;}
  const candidates=hit?neighbors(...hit.split(',').map(Number)):Array.from({length:columns(0)},(_,c)=>[0,c]);
  const available=candidates.filter(([r,c])=>!Object.hasOwn(board,key(r,c))).map(([r,c])=>({r,c,...center(r,c)})).sort((a,b)=>(a.x-end.x)**2+(a.y-end.y)**2-((b.x-end.x)**2+(b.y-end.y)**2));
  const slot=available[0];return {points,slot:slot?{r:slot.r,c:slot.c}:null,hit};
 }
 return {points,slot:null,hit:null};
}
export function fire(board,color,angle){
 const path=trace(board,angle),next={...board};if(!path.slot)return {board:next,path,popped:[],fallen:[],score:0,blocked:true,won:false,lost:true};
 const {r,c}=path.slot,id=key(r,c);next[id]=color;let popped=[],fallen=[];const group=connected(next,id,v=>v===color);
 if(group.size>=3){popped=[...group].map(id=>({id,color:next[id]}));for(const p of popped)delete next[p.id];const held=anchored(next);fallen=Object.keys(next).filter(id=>!held.has(id)).map(id=>({id,color:next[id]}));for(const p of fallen)delete next[p.id];}
 return {board:next,path,popped,fallen,score:popped.length*10+fallen.length*20,blocked:false,won:!Object.keys(next).length,lost:Object.keys(next).some(id=>center(...id.split(',').map(Number)).y+R>DANGER)};
}
export function rng(seed){let n=seed>>>0;return()=>{n=(Math.imul(1664525,n)+1013904223)>>>0;return n/4294967296;};}
export function nextColor(board,random){const palette=colors(board);return palette.length?palette[Math.floor(random()*palette.length)]:0;}
export function stars(shotsLeft,budget){return shotsLeft/budget>=.4?3:shotsLeft/budget>=.15?2:1;}
