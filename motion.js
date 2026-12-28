// Coordinates in centimetres: forward, up, athlete's right.
// The camera is fixed for the full loop. Two-link joints bend toward a pole.
const exerciseMotion=(()=>{
 const pi=Math.PI,rad=pi/180,{sin,cos,sqrt,hypot}=Math;
 const plus=([x,y,z],a=0,b=0,c=0)=>[x+a,y+b,z+c];
 const scale=(v,s)=>v.map(x=>x*s);
 const sub=(a,b)=>a.map((v,i)=>v-b[i]);
 const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 const unit=v=>scale(v,1/(hypot(...v)||1));
 const angle=(origin,degrees,length)=>plus(origin,length*sin(degrees*rad),length*cos(degrees*rad));
 const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x);
 function joint(a,b,pole,l=30,r=33){
  const d=sub(b,a),axis=unit(d),dist=hypot(...d)||1;
  const along=(l*l-r*r+dist*dist)/(2*dist);
  const projection=pole.reduce((sum,v,i)=>sum+axis[i]*v,0);
  const bend=unit(sub(pole,scale(axis,projection)));
  return plus(mix(a,b,along/dist),...scale(bend,sqrt(Math.max(0,l*l-along*along))));
 }
 const views={ // centre x, centre height, visible height, camera yaw, pitch
  a1:[0,116,260,82,0],a2:[0,88,199,24,5],a3:[5,87,198,23,6],
  a4:[1,74,177,25,8],a5:[16,68,155,15,4],a6:[10,94,210,35,3],
  a7:[41,67,166,20,7],a8:[3,130,142,75,19],a9:[-5,73,178,11,4],
  a10:[-20,44,207,10,14],b1:[20,68,193,10,6],b3:[26,141,148,34,11],
  b4:[0,87,198,18,4],b5:[-15,87,198,22,4],split:[0,87,198,15,4],
  b6:[0,87,198,54,6],b7:[-7,87,206,16,4],b8:[0,90,200,42,6],
  b9:[2,48,153,19,10],hip:[-11,43,146,10,7],bridge:[-10,38,141,16,10],
  step:[-6,104,235,17,5],one:[-4,69,159,18,12],pullover:[-26,76,210,9,7],
  fly:[9,71,170,60,15],bike:[12,82,189,13,5],rotate:[-24,26,124,5,28]
 };
 const seconds={bike:2.2,b1:4.6,b4:7.6,b5:8,a10:8,b6:2.8};
 const notes={
  a1:'Hold overhåndsgrebet. Træk albuerne ned, og sænk dig roligt uden sving.',
  a2:'Bøj knæ og hofter sammen. Hold vægten tæt ved brystet og hele foden i gulvet.',
  a3:'Før hoften bagud. Hold stangen tæt ved benene hele vejen.',
  a4:'Pres op over brystet, og sænk med albuerne skråt ud til siden.',
  a5:'Hold forfoden i gulvet. Løft begge hæle, hold kort, og sænk langsomt.',
  a6:'Træk albuerne ned mod siden, og lad stangen komme op igen med kontrol.',
  a7:'Hold overkroppen i ro. Træk mod de nederste ribben, og stræk armene igen.',
  a8:'Drej underarmen udad uden at flytte albuen eller dreje kroppen.',
  a9:'Bøj i hoften. Ret dig op, til overkrop og ben danner en lige linje.',
  a10:'Stræk modsatte arm og ben samtidig. Hold lænden i ro, og skift side.',
  b1:'Pres med benene, åbn hoften, og træk med armene. Vend rækkefølgen på vej frem.',
  b3:'Træk rebet mod ansigtet. Lad hænderne ende på hver sin side af hovedet.',
  b4:'Træd frem, sænk bageste knæ, og stræk helt op. Fortsæt med det andet ben.',
  b5:'Træd tilbage, sænk dig, og pres op gennem forreste fod. Skift ben.',
  b6:'Bær vægten i én hånd. Gå med skuldrene i samme højde, og skift hånd efter turen.',
  b7:'Før hoften bagud, og lad overkroppen og det frie ben følges ad. Brug støtten.',
  b8:'Hold overarmene i ro. Før vægtene op med tommelfingrene først.',
  b9:'Lad overarmene røre gulvet let, og pres op over brystet.',
  hip:'Lad skuldrene hvile på bænken. Løft hoften, indtil kroppen er lige fra knæ til skuldre.',
  bridge:'Hold vægten over hoften. Pres gennem fødderne, og sænk roligt igen.',
  step:'Pres op med foden på trinnet. Træd ned med den anden fod først.',
  one:'Støt på bænken. Før albuen mod hoften uden at dreje overkroppen.',
  pullover:'Før vægten i en bue bag hovedet med let bøjede albuer. Hold ribbenene nede.',
  fly:'Hold ryggen i ro. Løft vægtene ud til siden med let bøjede albuer.',
  bike:'Træd jævnt rundt med rolige hofter. Hold albuerne let bøjede.',
  split:'Hold fødderne på samme sted. Sænk hoften lodret, og pres op gennem forreste fod.',
  rotate:'Lad albuen hvile mod siden, og drej underarmen opad. Hold overkroppen i ro.'
 };

 // Build a pose and the equipment that moves with it. Positive side is nearest.
 function pose(key,t){
  const double=['a10','b4','b5'].includes(key);
  const u=double?(2*t)%1:t,lead=double&&t>=.5?-1:1;
  const p=smooth((1-Math.abs(2*u-1)-.06)/.87);
  const back=[],front=[],people=[];
  const line=(a,b,w=4,color='#464c54',layer=back)=>layer.push({a,b,w,color});
  const disc=(a,r,color,layer=back)=>layer.push({a,r,color});
  const cable=(a,b,layer)=>line(a,b,1.3,'#45403d',layer);
  const cross=(a,w,layer=front)=>line(plus(a,0,0,-w),plus(a,0,0,w),3,'#585f68',layer);
  const bench=(x,y,len)=>{
   for(const i of [1,-1]){
    const a=[x+i*(len/2-7),y-6,0];line(a,[a[0],3,0],6);
    cross([a[0],2,0],20,back);
   }
   line([x-len/2,y-4,0],[x+len/2,y-4,0],9,'#292d34');
  };
  let h=[0,94,0],lean=0,neck,roll=0,bar;
  let travel=0,down=0,finish=0;
  if(key==='a1'){
   h=[-4,101+57*p,0];lean=-4*p;
   bar=[3,213,0];cross(bar,58);
  }else if(key==='a2'){
   h=[-21*p,93-49*p,0];lean=32*p;
  }else if(key==='a3'){
   h=[-23*p,92-11*p,0];lean=68*p;neck=56*p;
  }else if(key==='a4'||key==='b9'||key==='pullover'){
   const y=key==='b9'?0:41;
   h=[0,y+11,0];lean=-90;
   if(y)bench(-34,y,107);
  }else if(key==='a5'||key==='a6'||key==='a7'){
   h=[0,key==='a7'?35:52,0];bench(-3,h[1]-10,38);
   if(key==='a6'){
    lean=-8*p;
    line([64,1,-17],[64,184,-17],6);
    line([64,184,-17],[14,184,0]);disc([14,184,0],5,'#50545d');
    line([23,62,-15],[23,62,15],10,'#30333a',front);
    bar=[14,162-56*p,0];cable([14,184,0],bar);cross(bar,41);
   }
   if(key==='a7'){
    line([116,2,0],[116,73,0],7);line([74,2,0],[84,27,0],5);
    line([0,4,0],[116,4,0],5);
   }
  }else if(key==='a8'){
   line([0,46,-74],[0,184,-74],6);
  }else if(key==='a9'){
   h=[0,71,0];lean=112-67*p;
   line([46,2,0],[-65,2,0],6);line([0,57,0],[-27,4,0],7);
   line([-8,51,0],[4,63,0],15,'#2d3237',front);
   disc([-61,17,0],7,'#2b2e34',front);
  }else if(key==='a10'){
   h=[-5,11,0];lean=-90;
  }else if(key==='b1'){
   // Outbound and recovery have different timing. The handle clears the knees first.
   const drive=t<.43?t/.43:(1-t)/.57;
   travel=smooth(drive/.68);
   h=[5-50*travel,32,0];lean=19-32*smooth((drive-.34)/.5);
   neck=lean*.45;
   line([-78,16,0],[57,16,0],6);line([-75,2,0],[-75,16,0],6);
   line([43,18,0],[98,40,0],8);line([98,3,0],[98,38,0],6);
   cross([98,3,0],21,back);cross([-75,2,0],21,back);
   line([97,49,0],[99,90,0],3);line([97,86,0],[86,88,0],3);
   line([86,83,0],[89,95,0],6,'#242834');
   const fan=[98,40,0];
   disc(fan,22,'#30363b');disc(fan,18,'#61666b');disc(fan,16,'#272c33');
   for(let i=0;i<16;i++)line(fan,angle(fan,i*22.5,15),1,'#515963');
   disc(fan,6,'#24272c');disc(fan,2,'#84868d');
   line([33,7,0],[50,35,0],5);
   line([h[0]-10,22,0],[h[0]+10,22,0],7);
   down=smooth((drive-.63)/.37);
  }else if(key==='bike'){
   h=[-12,96,0];lean=44;neck=21;
   const crank=[3,37,0];line([-40,3,0],[57,3,0],6);
   line([-31,4,0],crank,7);line(crank,[50,4,0],8);
   line(crank,h,6);line([-24,86,0],[-1,86,0],6);
   line(crank,[53,89,0],7);line([-8,77,0],[44,77,0],5);
   line([53,89,0],[64,89,0],4);disc(crank,14,'#32383e');
   disc(crank,9,'#686d72');
  }else if(key==='step'){
   travel=smooth(u<.5?u*2:2-2*u);
   h=[-28+46*travel,86+37*travel,0];
   bench(27,30,44);
  }else if(['b4','b5','split'].includes(key)){
   const fixed=key==='split',walking=key==='b4';
   finish=walking?smooth((u-.74)/.26):0;
   travel=fixed?1:smooth(u/.26)-(walking?0:smooth((u-.74)/.26));
   down=fixed?p:smooth((u-.18)/.32)-smooth((u-.5)/.32);
   h=[walking?0:(fixed?0:-39*travel),93-10*(travel-finish)-32*down,0];lean=7*down;
  }else if(key==='b6'){
   h=[0,89+1.6*cos(t*4*pi+pi),0];
  }else if(key==='b7'){
   h=[-12*p,93-10*p,0];lean=80*p;neck=68*p;
   line([61,1,-26],[61,153,-26],5);
  }else if(key==='bridge'||key==='hip'){
   const benchTop=key==='hip';
   const pivot=benchTop?[-49,52,0]:[-49,11,0];
   if(benchTop)bench(-66,41,38);
   lean=benchTop?-48-42*p:-90-24*p;
   h=angle(pivot,lean+180,51);neck=benchTop?-56-15*p:-90;
  }else if(key==='one'||key==='fly'){
   h=[-15,83,0];lean=key==='one'?76:63;neck=lean-9;
   if(key==='one')bench(-6,41,110);
  }else if(key==='rotate'){
   h=[0,15,0];lean=-90;roll=1;
  }
  const shoulder=angle(h,lean,51),head=neck??(lean>.1?lean*.87:lean);
  for(const s of [-1,1]){
   const near=s===1,active=s===lead;
   const hip=plus(h,0,roll*8*s,roll?0:9*s);
   const sh=plus(shoulder,0,roll*17*s,roll?0:18*s);
   let foot=[0,8,11*s],toe=0,knee,legPole=[1,1,0];
   let hand=plus(sh,0,-63,3*s),elbow,weight='',pole=[-1,-1,0];
   switch(key){
    case 'a1':
     foot=plus(hip,1,-86);hand=plus(bar,0,0,30*s);pole=[-.55,-.7,s];break;
    case 'a2':
     foot=[0,8,19*s];legPole=[1,1,.4*s];
     hand=plus(angle(h,lean,47),19*cos(lean*rad),-19*sin(lean*rad),6*s);
     pole=[0,-1,.55*s];break;
    case 'a3':
     hand=[11+3*p,shoulder[1]-62,22*s];break;
    case 'a4':case 'b9':{
     foot=[key==='b9'?60:44,8,s*17];
     const theta=(1-p)*pi/2;
     elbow=plus(sh,17*sin(theta),30*cos(theta),25*s*sin(theta));
     hand=plus(elbow,-6*sin(theta),32,-6*s*sin(theta));weight='press';break;
    }
    case 'a5':
     toe=32*p;foot=[43+18*(1-cos(toe*rad)),8+18*sin(toe*rad),12*s];
     knee=joint(hip,foot,legPole,43,43);
     hand=plus(knee,-9,16);weight='upright';break;
    case 'a6':foot=[43,8,s*13];hand=plus(bar,0,0,30*s);pole=[-.5,-.6,s];break;
    case 'a7':
     foot=[78,14,s*11];toe=-34;hand=[60-43*p,81-13*p,s*6];
     if(near)cable([116,65,0],plus(hand,0,0,-6),front);
     if(near)cross([hand[0],hand[1],0],9);
     pole=[-1,-.8,.12*s];break;
    case 'a8':if(near){
     elbow=plus(sh,0,-30,1);
     hand=plus(elbow,33*cos(-1.22+2.25*p),0,33*sin(-1.22+2.25*p));
     cable([0,115,-74],hand,front);weight='grip';
    }break;
    case 'a9':
     foot=[-60,10,s*10];toe=44;hand=plus(angle(h,lean,40),13*cos(lean*rad),-13*sin(lean*rad),-8*s);pole=[.85,-.65,s*.4];break;
    case 'a10':{
     const extend=active?p:0;
     knee=angle(hip,84*extend,43);foot=angle(knee,90+9*extend,43);toe=-74;
     hand=angle(sh,active?0:-88*p,63);break;
    }
    case 'b1':
     foot=[37,15,s*10];toe=-53;
     hand=plus(sh,61-43*down,-14-2*down,-6*s);
     pole=[-1,-.8,.2*s];
     if(near){cable([95,60,0],plus(hand,0,0,-12),front);cross([hand[0],hand[1],0],17)}
     break;
    case 'bike':{
     foot=angle([3,37,10*s],360*t+(near?0:180),17);
     line([3,37,s*10],foot,3,'#777b82',near?front:back);
     foot=plus(foot,-7,7);hand=[62,90,17*s];break;
    }
    case 'b3':
     hand=plus(sh,62-53*p,9+7*p,2*s);
     pole=[0,0,s];
     if(near)cable([111,153,0],[hand[0]+20,hand[1],0],front);
     line([hand[0]+20,hand[1],0],hand,2.4,'#36383e',near?front:back);
     weight='grip';break;
    case 'b4':case 'b5':case 'split':{
     const walk=key==='b4';
     const span=travel-finish,frontFoot=active;
     const lift=walk?(active?sin(pi*travel):sin(pi*finish)):(!active?sin(pi*travel):0);
     toe=frontFoot?0:span*(28+35*down);
     foot=[h[0]+(frontFoot?39:-40)*span,8+12.6*sin(toe*rad)+10*lift,10*s];
     legPole=[hip[1]-foot[1],foot[0]-hip[0],0];
     if(key==='b5'){hand=plus(hip,5,7,s*7);pole=[-1,0,.4*s]}
     else weight='side';
     break;
    }
    case 'b6':{
     const f=(t+(near?0:.5))%1;
     foot=[22*cos(2*pi*f),8+(f>.5?9*sin(2*pi*(f-.5)):0),11*s];
     hand=angle(sh,180+(near?3:18)*cos(2*pi*f),62);
     if(near)weight='side';
     break;
    }
    case 'b7':
     if(!near){foot=angle(hip,180+lean,86);toe=lean;hand=[61,132,-26];pole=[0,-1,-1]}
     break;
    case 'b8':
     elbow=plus(sh,0,-30);hand=angle(elbow,176-141*p,33);weight='curl';break;
    case 'step':{
     const lift=smooth(travel);
     foot=near?[18,38,10]:[-40+60*lift,8+30*travel+12*sin(travel*pi),-10];
     hand=angle(sh,180+12*s*(1-travel),62);break;
    }
    case 'hip':case 'bridge':
     foot=[key==='hip'?45:30,8,11*s];
     if(key==='hip'){hand=plus(sh,12,12,-27*s);pole=[1,0,s*.3]}
     else{hand=plus(h,0,17,11*s);pole=[0,-1,0]}
     break;
    case 'one':
     if(near){hand=plus(sh,-27*p,-62+43*p);pole=[-1,1,0];weight='side'}
     else{knee=[-14,48,-10];foot=[-55,48,-10];toe=90;hand=[43,45,-15]}
     break;
    case 'pullover':foot=[44,8,s*16];hand=plus(angle(sh,-87*p,62),0,0,-12*s);pole=[0,-1,s];break;
    case 'fly':{
     const v=1.42*p;
     elbow=plus(sh,-6*sin(v),-30*cos(v),29*s*sin(v));
     hand=plus(elbow,5,-32*cos(v-.13),31*s*sin(v-.13));weight='side';break;
    }
    case 'rotate':
     foot=[84,10,s*9];knee=[42,14,s*8];
     if(near){elbow=plus(sh,30,0,0);hand=plus(elbow,0,33*sin(-.67+1.68*p),33*cos(-.67+1.68*p));weight='side'}
     else{elbow=[-41,5,19];hand=[-69,6,3]}
     break;
   }
   people.push({hip,knee:knee||joint(hip,foot,legPole,43,43),foot,toe,sh,elbow:elbow||joint(sh,hand,pole),hand,weight});
  }
  if(key==='a3'){
   const a=people[1].hand;
   line([a[0],a[1],-54],[a[0],a[1],54],3,'#747980',front);
   for(const s of [-1,1]){
    const pos=[a[0],a[1],s*40],layer=s===1?front:back;
    disc(pos,13,'#2c3037',layer);disc(pos,9,'#484e56',layer);disc(pos,3,'#9b9d9f',layer);
   }
  }
  if(key==='bridge')cross(plus(h,0,17),16);
  if(['a10','b9','bridge','rotate'].includes(key))line([-97,1,0],[94,1,0],2,'#ac9f92');
  return {h,shoulder,head,lean,people,front,back,p};
 }
 // Skin and clothing follow the projected bones. The head has one fixed
 // camera angle per exercise so the athlete's face stays stable during a rep.
 const portraits=new Image();
 portraits.src='assets/athlete.png';
 let available=false;
 const ready=portraits.decode().then(()=>{available=true;return true},()=>false);
 const paths=new Map();
 function outline(d){
  if(!paths.has(d))paths.set(d,new Path2D(d));
  return paths.get(d);
 }
 function draw(canvas,key,t){
  const c=canvas.getContext('2d'),[cx,cy,height,yaw,pitch]=views[key];
  const {h,shoulder,head,people,front,back,p}=pose(key,t);
  const a=yaw*rad,b=pitch*rad,k=canvas.height/height;
  const project=([x,y,z])=>[(x-cx)*cos(a)-z*sin(a),-(y-cy)*cos(b)+((x-cx)*sin(a)+z*cos(a))*sin(b)];
  c.setTransform(k,0,0,k,canvas.width/2,canvas.height/2);
  c.fillStyle='#fbf6ef';c.fillRect(-height,-height,height*2,height*2);
  c.lineCap=c.lineJoin='round';
  c.imageSmoothingQuality='high';
  const skin=['#804328','#ae623c','#d28657','#e4a775','#f0b987','#ce8959','#934b2d'];
  const shirt=['#812a09','#b13607','#d94805','#ee5a07','#fa7319','#eb5405','#ae3506'];
  const shorts=['#171619','#252428','#343338','#414044','#38373c','#302e31','#1c191a'];
  const shoe=['#a3978d','#d5d0ca','#fffefc','#f9f8f6','#eae6e1','#d4cbc3'];
  const chrome=['#24252a','#65666b','#e2ded6','#9a9b9e','#505155','#17181b'];
  const iron=['#19191c','#434246','#5c5b5e','#3d3c3f','#2b292a','#1c1c1e'];
  const shade='#50210642',glow='#fff3cc46';
  let far=false;
  function gradient(x,y,x1,y1,colors){
   const g=c.createLinearGradient(x,y,x1,y1);
   colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));
   return g;
  }
  const tone=(r,colors)=>gradient(-r,0,r,0,colors);
  function fill(d,color,edge,width=.23){
   const path=typeof d==='string'?outline(d):d;
   c.fillStyle=color;c.fill(path);
   if(edge){c.lineWidth=width;c.strokeStyle=edge;c.stroke(path)}
   if(far&&edge){c.fillStyle='#431f102c';c.fill(path)}
  }
  function seam(d,color,width=.3){
   c.lineWidth=width;c.strokeStyle=color;c.stroke(outline(d));
  }
  function oval(x,y,r,w,color,edge){
   c.beginPath();c.ellipse(x,y,r,w,0,0,2*pi);c.fillStyle=color;c.fill();
   if(edge){c.lineWidth=.25;c.strokeStyle=edge;c.stroke()}
  }
  function shadow(x,y,rx,ry,opacity){
   c.save();c.translate(x,y);c.scale(rx,ry);
   const g=c.createRadialGradient(0,0,0,0,0,1);
   g.addColorStop(0,'rgba(61,36,19,'+opacity+')');g.addColorStop(1,'#56321800');
   c.fillStyle=g;c.fillRect(-1,-1,2,2);c.restore();
  }
  function dot(pos,r,color,ry=r){
   const [x,y]=project(pos);oval(x,y,r,ry,color);
  }
  // Local longitudinal axis runs down the projected bone, width is independent of foreshortening.
  function along(start,end,fn){
   const [x,y]=project(start),[dx,dy]=sub(project(end),[x,y]);
   c.save();c.translate(x,y);c.rotate(Math.atan2(-dx,dy));fn(hypot(dx,dy));c.restore();
  }
  function rod(start,end,r,colors){
   along(start,end,l=>{
    const col=typeof colors==='string'?colors:tone(r,colors);
    c.beginPath();c.moveTo(0,0);c.lineTo(0,l);c.lineWidth=2*r;c.strokeStyle=col;c.stroke();
   });
  }
  function apparatus(list){
   for(const {a,b,w,r,color} of list){
    if(r){
     dot(a,r,color);
     if(r>=5){const [x,y]=project(a);oval(x,y,r*.95,r*.95,'#00000000','#ebe5dc56')}
    }else if(w<2)rod(a,b,w/2,color);
    else if(color==='#585f68'||color==='#747980')rod(a,b,w/2,chrome);
    else rod(a,b,w/2,['#171619',color,'#646362',color,'#242227']);
   }
  }
  function dumbbell(pos,axis,size=1){
   const tip=scale(unit(axis),11.5*size);
   const from=sub(pos,tip),to=plus(pos,...tip);
   rod(from,to,1.52,chrome);
   along(from,to,l=>{
    for(const y of [0,l]){
     c.save();c.translate(0,y);c.scale(size,size);
     fill('M-7 -3L-4.4 -6H4.4L7 -3V3L4.4 6H-4.4L-7 3Z',tone(7,iron),'#111114',.4);
     fill('M-7 -3L-4.4 -6H4.4L7 -3Z','#676567');
     fill('M-7 3H7L4.4 6H-4.4Z','#201e20');
     seam('M-4.4 -5.7V5.6M4.4 -5.7V5.6M-6.8 -3H6.7','#aba7a44d',.38);
     c.restore();
    }
   });
  }
  function trainer({foot,toe}){
   const [x,y]=project(foot);
   const [dx,dy]=sub(project(angle(foot,90+toe,20)),[x,y]);
   c.save();c.translate(x,y);
   if(yaw>68){
    c.scale(foot[2]>0?-1:1,1);
    fill('M-4 -1 Q0 -5 5 -2 L6 5 Q6 10 1 10 Q-6 10 -5 6Z',tone(5.5,shoe),'#918476',.4);
    fill('M-5 6 Q1 8 6 6 L6 8 Q4 11 -3 10 L-5 9Z','#eee9e4','#918476',.4);
    seam('M-2 -1L3 0 M-2 1L3 2 M-2 3L3 4','#908780',.5);
    c.restore();return;
   }
   c.rotate(Math.atan2(dy,Math.max(1,dx)));
   c.scale(.55+.45*cos(a),1);
   fill('M-6 -1 Q-6 -6 -3 -4 Q1 -1 4 -5 L6 -5 Q9 -.6 13 1 L17 2 Q20 3 19 6 Q17 8 8 8 H-5 Q-8 7 -6 -1Z',gradient(1,-4,-1,8,shoe),'#796d62',.44);
   fill('M-6 4 Q-2 4 5 5 Q15 6 19 4 L19 6 Q17 8 10 8 L-5 8 Q-7 7 -6 4Z','#eeeae6','#8c8177',.3);
   seam('M-5 7.6H12 Q17 7.6 18 6','#635d57',.66);
   seam('M-5 -2L-3 2L5 4L9 1L12 3L17 2M0 1L2 2L5 0','#a29b95',.5);
   seam('M3 -2L6 -3M4 -.6L7 -1.6M5 1L8 -.3','#90867b',.72);
   seam('M3 -2.4L6 -3.4M4 -1L7 -2M5 .5L8 -.8','#fff',.46);
   c.restore();
  }
  function leg(person){
   const {hip,knee,foot}=person;
   along(knee,foot,l=>{
    c.scale(1,Math.max(.32,l/43));
    fill('M-5 -3 Q-7 -1 -5 5 C-5 9 -9 12 -6.5 21 Q-3.6 32 -3.5 42 Q-1 45 3.2 43 C4 35 4 26 5 17 L5.3 7 Q7 1 4 -3Z',tone(6.7,skin),'#63341482');
    fill('M-4 5 Q-3 11 -4 15 Q-6 22 -2 28 Q-1 16 -1 13 Q-1 8 -4 5',shade);
    fill('M2 5 Q4 8 3 21 L2 31 Q1 21 2 5',glow);
    seam('M-4.5 6 Q-2 4 1 6 M-4 8 Q-1 6 0 7',shade,.5);
    fill('M-4.4 31 Q0 32 4.4 31 L4.2 43 Q0 45 -4.1 43Z',tone(4.5,shoe),'#93867a');
    seam('M-4.3 32 Q0 33 4.3 32 M-4 33 Q0 34 4 33 M-3.7 39 L1 40','#998a7b80',.36);
   });
   trainer(person);
   along(hip,knee,l=>{
    c.scale(1,Math.max(.23,l/43));
    fill('M-9 12 L-8.3 26 Q-8 32 -5.5 38 Q-6 44 -3 46 Q1 48 4.4 46 C6.3 44 6 40 6.7 38 Q10.8 31 9 14Z',tone(9,skin),'#6b3a2680');
    fill('M-8 19 Q-4 31 -6 36 Q-5 40 -1 42 Q-1 37 2 32 Q3 30 3 25 Q0 32 -2 35 Q-5 26 -3 21Z',shade);
    fill('M2 39 Q6 40 5 43 Q3 46 1 44 Q3 42 2 39',glow);
    fill('M-10 -1 Q-12 -7 -5 -10 Q3 -12 9 -6 C12 2 10 9 11 15 L11.4 24.5 Q4 27 -3 26 L-10.5 25 L-9.5 21 Q-11 13 -10 8Z',tone(11.5,shorts),'#231f21');
    fill('M-10 -1 Q-8 10 5 19 L-4 14 L-9 19 Q-6 13 -10 8 M10 1 Q8 5 -1 9 Q6 9 10 6Z','#05050751');
    seam('M-4 0 Q-3 13 -3 25M-3.5 3Q-7 6 -8 12M-10 24 Q0 26 11 23.5','#acacac55',.42);
    seam('M-7 10Q-3 13 5 15M-4 6L5 4M-2 19 L7 22','#cfcfd228',.75);
   });
  }
  function fingers(person,closed=true){
   const {elbow,hand}=person;
   const [x,y]=project(hand),[vx,vy]=sub([x,y],project(elbow));
   c.save();c.translate(x,y);
   if(closed){
    if(!['a1','a3','a6','b1','a7'].includes(key))c.rotate(Math.atan2(-vx,vy));
    fill('M-4 -1 Q-5 -5 -1 -5 L3 -4 Q5 -2 4 2 L3 4 L-2 4 Q-4 3 -4 -1Z',tone(5,skin),'#653516');
    for(let i=0;i<4;i++){
     c.save();c.translate(i*2-3,Math.abs(i-1.6)*.52);
     fill('M-.98 -1.5Q-1.1 -3.4 .2 -3.3Q1 -3.2 1 -2L.96 1.8Q.7 3 -.6 2.4L-1 1Z',gradient(0,-3,0,2,['#bf7848','#f1b987','#d88c5c','#9c532d']),'#6b361b98',.23);
     c.restore();
    }
    if(!['a1','a6'].includes(key))fill('M-4.1 -2Q-4 -5 0 -3L1 -1Q1 1 -1.6 0L-4 .2Z',tone(4,skin),'#82462798');
   }else{
    c.rotate(Math.atan2(-vx,vy));
    fill('M-3 -5L-4 0L-3.5 4Q-2 8 2 7L4 1 L3 -4Z',tone(4,skin),'#75402488');
    for(let i=0;i<4;i++){
     c.save();c.translate(i*1.72-2.7,1-Math.abs(i-2));
     fill('M-.9 1L.85 1L.6 7Q0 9 -.8 7Z',tone(1.2,skin),'#83492277');c.restore();
    }
    fill('M2 -2Q5 -1 5 4 L4 4L2 1Z',tone(4,skin),'#82462798');
   }
   c.restore();
  }
  function arm(person){
   const {sh,elbow,hand,weight}=person;
   along(sh,elbow,l=>{
    const f=Math.max(.31,l/30);
    c.scale(1,f);
    fill('M-6 7 Q-7.5 14 -6.4 19 Q-4 26 -4.5 30 Q-2 35 3.4 31 Q5 29 4.7 26 Q8.7 17 6.4 11 L5 7Z',tone(7,skin),'#69361e98');
    fill('M-4 10Q-3 15 0 16 Q-1 21 -3 25 Q2 21 3 19 Q2 25 0 28 L3 24 Q6 21 6 13Z',gradient(-2,20,6,16,['#51230d32','#fbe0ad47','#ad673536']));
    seam('M-5 15Q-2 23 -4 26 M-2 27 Q1 21 3 20',shade,.45);
    seam('M5 15 Q5 19 3 21',glow,.68);
    fill('M-8.3 13Q-7.2 9 -8.6 3 Q-8 -6 -3 -7.5 Q4 -9 7 0 Q7.7 2 7.6 7 L8.6 13 Q2 11 -3 13Z',tone(8.7,shirt),'#9d400640');
    fill('M-8 9Q-3 9 2 6 Q-2 11 -8 11 M8 8L2 11L7 6','#7f23053d');
    seam('M-8 11.6 Q-3 11 2 11 Q6 10.7 8 12','#8d2a0799',.48);
    seam('M-7 11Q-2 11 1 10 M-5 8 Q0 7 4 4','#ffcb807d',.5);
   });
   along(elbow,hand,l=>{
    c.scale(1,Math.max(.35,l/33));
    fill('M-4.2 -1Q-2 -3 2 -2 Q6 0 5.3 7Q5 11 4 15L2.8 29L-3 29L-4.2 16 Q-6.7 8 -4.2 -1',tone(5.2,skin),'#56271373');
    fill('M-4 3 Q-1 5 -1.3 10 L-2 22 Q-2 12 -4 9Z',shade);
    fill('M.5 2Q5 6 2 14L.6 22Q1 14 .5 11Z',glow);
    seam('M-3 6Q-1 8 -1 12L-.5 23 M2 13Q1 20 1 26','#94532f59',.42);
    seam('M1 4Q3 6 2.6 12M-1 18L0 23',glow,.47);
   });
   if(weight==='grip')dot(hand,4.9,'#29282c');
   if(weight==='side')dumbbell(hand,[1,0,0],key==='rotate' ? .69 : 1);
   if(weight==='press')dumbbell(hand,[.25,0,-1]);
   if(weight==='upright')dumbbell(hand,[0,1,0]);
   if(weight==='curl')dumbbell(hand,[cos(p*pi/2),sin(p*pi/2),0]);
   const open=['a10','step','hip','a9','b5'].includes(key)||(key==='b6'&&!weight)||(key==='one'&&!weight)||(key==='b7'&&person===people[1])||(key==='a8'&&!weight);
   fingers(person,!open);
  }
  function torso(){
   // The shirt has a fitted chest, tapered waist, curved hem and stitched sleeves.
   const breadth=key==='rotate'?1.44:1+.55*sin(a);
   along(shoulder,h,l=>{
    c.scale(breadth,Math.max(.55,l/51));
    fill('M-11 38 L10 38 L11 52 Q9 59 0 61 Q-11 62 -11 54Z',tone(11,shorts),'#231f21');
    fill('M-12 47 L-11 42 Q-12 40 -10.6 38 L-10 34 L-10.5 32 Q-9 28 -11 21 Q-14 8 -12 1 Q-11 -4 -5 -4.5 L2 -5 Q10 -5 12 .5 Q15 9 13 14 Q11 22 10 29 Q10 32 11 36 Q12 38 11 40 L12 46 Q6 48 1 47.7 Q-6 47 -12 47Z',tone(13,shirt),'#7a2d0b93');
    fill('M-12 1 Q-10 -5 -3 -5 L5 -3 Q-4 2 -6 11 Q-6 22 -2 27 Q-8 21 -11 24 Q-14 9 -12 1',gradient(-11,5,0,22,['#72240528','#68190470','#6f160600']));
    fill('M-1 13 Q7 16 13 12 Q11 16 6 16.3 Q1 16 -1 14Z','#7e1b0424');
    if(yaw>50)fill('M0 13 Q-7 16 -12 12 Q-10 16 -6 16.3 Q-1 16 0 14Z','#7e1b0424');
    fill('M-10 23Q-6 27 4 25 Q-1 28 -9 27 M-10 33Q-6 37 10 32 Q6 36 -7 38 L-11 40 Q-8 37 -10 33 M-11 43Q-6 40 4 41 L-9 45Z','#83260058');
    fill('M10 19 Q6 24 6 30 Q4 27 5 23 M-9 29Q-3 30 6 28Q-4 33 -9 29Z','#ffba603d');
    seam('M-10 37 Q-8 37 1 36 M-9 41 Q0 38 7 39 M1 44L10 41 M-9 26 Q-4 27 0 26','#ffb2547a',.43);
    seam('M-9 16 Q-6 28 -8 43 M-11 45 Q-3 46 11 44.6M-11 46 Q4 47.4 11 45','#8e27077d',.33);
    seam('M-7 34Q-3 36 7 34M-10 42Q-3 40 3 40 M-3 44 Q3 44 10 39','#98250280',.46);
    fill('M-6 -4 Q-1 -1 5 -4 Q1 .5 -2 -.4 Q-5 -1 -6 -4Z','#ad3309');
   });
   const pivot=angle(shoulder,head,18.3);
   along(pivot,shoulder,l=>{
    c.scale(1,l/18);
    fill('M-5 3 L6 3 Q4 10 7 14 Q3 18 -6 15 Q-5 12 -7 8Z',tone(7,skin),'#7b321539');
    fill('M-5 3L6 3L5 12Q0 9 -4 13Z','#65260855');
    seam('M-2 8Q1 13 4 15','#f4ac7959',.7);
   });
   const [x,y]=project(pivot);
   const axis=sub(project(angle(pivot,head,12)),[x,y]);
   c.save();c.translate(x,y);c.rotate(Math.atan2(axis[0],-axis[1]));
   const view=key==='rotate'?3:yaw<17?0:yaw<35?1:yaw<66?2:3;
   // Portraits use a rigid transformation. Keep the original aspect ratio.
   const size=[30.4,30.4,29.3,29][view];
   const offset=[2.1,2.2,1.65,0][view];
   const half=portraits.naturalWidth/2;
   if(half)c.drawImage(portraits,(view%2)*half,view>1?half:0,half,half,offset-size/2,-size/2,size,size);
   c.restore();
  }
  const ground=project([cx,0,0]);
  shadow(...ground,height*.46,height*.041,.12);
  for(const person of people){
   const [x,y,z]=person.foot;
   if(y<29)shadow(...project([x+4,.3,z]),20,3.8,.31*(1-Math.max(0,y-8)/21));
  }
  if(h[1]<40)shadow(...project([h[0],1,0]),56,4.2,.22);
  apparatus(back);
  far=true;leg(people[0]);arm(people[0]);far=false;
  torso();leg(people[1]);arm(people[1]);
  if(key==='a2')dumbbell(plus(mix(people[0].hand,people[1].hand,.5),0,-9),[0,1,0],1.03);
  if(key==='pullover')dumbbell(mix(people[0].hand,people[1].hand,.5),[0,1,0]);
  if(key==='bridge')dumbbell(plus(h,0,17),[0,0,1],1.1);
  apparatus(front);
  if(['a1','a3','a6','b1','a7','b3','a8','a2','pullover','bridge'].includes(key)){
   for(const person of people)if(key!=='a8'||person.weight)fingers(person);
  }
 }
 return {draw,notes,seconds,ready,get available(){return available}};
})();
