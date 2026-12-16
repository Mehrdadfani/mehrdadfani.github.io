(()=>{
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),base=document.createElement('canvas');
base.width=1360;base.height=1140;
const g=base.getContext('2d'),pi=Math.PI,rad=pi/180,R=222;
g.scale(2,2);ctx.scale(2,2);
const land=[
[[-17,15],[-10,29],[0,36],[11,37],[17,32],[32,31],[44,12],[51,12],[48,5],[42,-2],[40,-14],[34,-24],[27,-34],[18,-35],[11,-17],[9,-1],[9,4],[0,5],[-10,4],[-17,13]],
[[34,31],[47,30],[54,25],[60,23],[52,16],[44,12]],
[[-9,36],[-9,44],[-1,44],[-5,49],[7,54],[12,58],[17,54],[26,59],[35,66],[48,69],[55,66],[68,72],[78,70],[96,77],[124,73],[139,70],[170,68],[179,62],[162,57],[139,48],[129,42],[122,39],[121,30],[109,20],[105,9],[99,16],[103,2],[96,9],[94,20],[87,22],[79,7],[73,17],[66,25],[58,25],[48,31],[38,36],[29,36],[26,42],[34,46],[29,47],[23,40],[23,36],[15,45],[11,45],[17,38],[14,37],[8,43],[3,42],[-1,37]],
[[5,58],[5,62],[16,69],[29,71],[32,65],[24,60],[19,60],[14,55],[11,59]],
[[-6,50],[-3,55],[-7,58],[-3,59],[2,52]], [[-11,51],[-10,55],[-6,55],[-6,52]],
[[-25,64],[-20,67],[-13,65],[-18,63]], [[43,-25],[43,-17],[50,-12],[49,-23]],
[[-74,11],[-52,5],[-35,-7],[-42,-23],[-57,-33],[-68,-55],[-75,-40],[-81,-4]],
[[-73,79],[-40,83],[-15,78],[-22,70],[-46,60],[-57,70]],
[[114,-22],[128,-13],[134,-12],[139,-17],[144,-11],[154,-26],[147,-39],[132,-31],[115,-35]],
[[95,5],[106,-5],[114,-8],[104,-7]],[[109,1],[118,7],[118,-4],[111,-4]],[[131,32],[141,42],[145,44],[139,34]]
];
function inside(x,y,poly){
 let hit=false;
 for(let i=0,j=poly.length-1;i<poly.length;j=i++){
 const [a,b]=poly[i],[c,d]=poly[j];
 if((b>y)!=(d>y)&&x<(c-a)*(y-b)/(d-b)+a)hit=!hit;
 }return hit;
}
function dot(c,x,y,r,color){c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
const tilt=24*rad;
function project(lon,lat){
 let a=(lon-35)*rad,b=lat*rad,h=Math.cos(b)*Math.cos(a);
 return [343+R*Math.cos(b)*Math.sin(a),282-R*(Math.sin(b)*Math.cos(tilt)-h*Math.sin(tilt)),h*Math.cos(tilt)+Math.sin(b)*Math.sin(tilt)]
}
let shade=g.createRadialGradient(265,177,6,365,301,245);shade.addColorStop(0,'#fff');shade.addColorStop(.7,'#f6f5ee');shade.addColorStop(1,'#d7d9d4');
g.shadowColor='#20272030';g.shadowBlur=65;g.shadowOffsetY=35;dot(g,343,282,R,shade);g.shadowColor='transparent';
for(let y=-89;y<90;y+=1.38){
 let count=Math.round(260*Math.cos(y*rad));
 for(let k=0;k<count;k++){
 let x=k*360/count-180,[u,v,z]=project(x,y);if(z<=0)continue;
 let solid=land.some(p=>inside(x,y,p));
 dot(g,u,v,(solid?2.12:1.04)*(.48+.52*Math.sqrt(z)),solid?'#252d30':'#b8bdb8');
 }}
const routes=[[[138,197],[58,14],[294,76],[344,191]],[[344,191],[482,10],[622,45],[553,231]],[[344,191],[392,107],[520,171],[496,284]],[[344,191],[155,155],[147,377],[335,418]],[[335,418],[495,560],[678,360],[553,231]],[[496,284],[538,388],[448,432],[335,418]],[[138,197],[58,293],[168,412],[335,418]]];
for(let [a,b,c,d] of routes){
 g.beginPath();g.moveTo(...a);g.bezierCurveTo(...b,...c,...d);g.strokeStyle='#ef4c1c';g.lineWidth=1.6;g.stroke();
}
for(let [x,y] of [routes[0][0],...routes.map(r=>r[3])]){
 dot(g,x,y,15,'#fe542638');dot(g,x,y,8,'white');dot(g,x,y,6,'#ed481b');
}
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
function paint(ms){
 ctx.clearRect(0,0,680,570);ctx.drawImage(base,0,0,680,570);
 routes.forEach((route,i)=>{
 let t=(ms/4800+i*.26)%1,u=1-t,w=[u**3,3*t*u*u,3*t*t*u,t**3],coord=j=>route.reduce((s,p,k)=>s+w[k]*p[j],0);
 dot(ctx,coord(0),coord(1),5,'white');dot(ctx,coord(0),coord(1),3.7,'#ef4818');
 });
 if(!reduce.matches)requestAnimationFrame(paint);
}
paint(0);
})();
