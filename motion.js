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
  a1:[0,116,260,79,0],a2:[0,88,199,24,5],a3:[5,87,198,23,6],
  a4:[1,74,177,25,8],a5:[16,68,155,15,4],a6:[10,94,210,35,3],
  a7:[41,67,166,20,7],a8:[3,128,137,75,19],a9:[-5,76,170,11,4],
  a10:[-16,44,197,10,14],b1:[20,68,193,10,6],b3:[26,137,139,34,11],
  b4:[0,87,198,18,4],b5:[-15,87,198,22,4],split:[0,87,198,15,4],
  b6:[0,87,198,54,6],b7:[-7,87,200,12,4],b8:[0,90,200,42,6],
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
   line([56,1,-28],[56,153,-28],5);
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
     pole=[0,-1,.45*s];break;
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
     foot=[-60,10,s*10];toe=44;hand=plus(sh,10,0,-24*s);pole=[.3,-1,s*.4];break;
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
     foot=[h[0]+(frontFoot?39:-40)*span,8+16*sin(toe*rad)+10*lift,10*s];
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
     if(!near){foot=angle(hip,180+lean,86);toe=lean;hand=[56,124,-28];pole=[0,-1,-1]}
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
     if(key==='hip'){hand=plus(sh,8,9,-23*s);pole=[1,0,s*.3]}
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
 // Shaded, tapered segments keep the joints connected as the view changes.
 function draw(canvas,key,t){
  const c=canvas.getContext('2d'),[cx,cy,height,yaw,pitch]=views[key];
  const {h,shoulder,head,people,front,back,p}=pose(key,t);
  const a=yaw*rad,b=pitch*rad,k=canvas.height/height;
  const project=([x,y,z])=>[(x-cx)*cos(a)-z*sin(a),-(y-cy)*cos(b)+((x-cx)*sin(a)+z*cos(a))*sin(b)];
  const skin=['#a7522f','#ffca90','#d97945'],orange=['#ab300c','#ff8435','#ec480e'];
  const navy=['#191d25','#454a54','#282d36'],white=['#978f88','#fffefa','#d6d3ce'];
  const metal=['#151922','#585f69','#282d34'];
  c.setTransform(k,0,0,k,canvas.width/2,canvas.height/2);
  c.fillStyle='#fbf6ef';c.fillRect(-height,-height,height*2,height*2);
  c.lineCap=c.lineJoin='round';
  function paint(colors,x,y,x1,y1){
   if(typeof colors==='string')return colors;
   const g=c.createLinearGradient(x,y,x1,y1);
   g.addColorStop(0,colors[0]);g.addColorStop(.64,colors[1]);g.addColorStop(1,colors[2]);return g;
  }
  function dot(pos,r,color,ry=r){
   const [x,y]=project(pos);c.fillStyle=paint(color,x-r,y+r,x+r,y-ry);
   c.beginPath();c.ellipse(x,y,r,ry,0,0,2*pi);c.fill();
  }
  function segment(start,end,r,s,color,curve=0){
   const [x,y]=project(start),[dx,dy]=sub(project(end),[x,y]),l=hypot(dx,dy);
   if(l<.5){dot(start,Math.max(r,s),color);return}
   c.save();c.translate(x,y);c.rotate(Math.atan2(dy,dx));
   c.fillStyle=paint(color,0,r,0,-r);
   c.beginPath();c.moveTo(0,-r);
   c.quadraticCurveTo(l*.48,-(r+s)/2-curve,l,-s);
   c.bezierCurveTo(l+s*1.22,-s,l+s*1.22,s,l,s);
   c.quadraticCurveTo(l*.48,(r+s)/2+curve,0,r);
   c.bezierCurveTo(-r*1.22,r,-r*1.22,-r,0,-r);c.fill();c.restore();
  }
  function apparatus(list){
   for(const item of list){
    const {a,b,w,r,color}=item;
    if(r)dot(a,r,color);else segment(a,b,w/2,w/2,color);
   }
  }
  function dumbbell(pos,axis,size=1){
   const tip=scale(unit(axis),11*size);
   const from=sub(pos,tip),to=plus(pos,...tip);
   segment(from,to,1.9,1.9,'#92959a');
   for(const end of [from,to]){
    dot(end,6.6*size,metal);dot(end,4.2*size,'#343842');
   }
  }
  function leg({hip,knee,foot,toe}){
   const sock=mix(foot,knee,.23),hem=mix(hip,knee,.56);
   segment(knee,foot,5.4,3.3,skin,3);
   segment(foot,sock,3.7,4.5,white);
   segment(hip,knee,9,5.5,skin,3);
   segment(hip,hem,10.8,9,navy,1.5);
   segment(mix(hip,hem,.78),mix(hip,hem,.94),.9,.9,'#9296a0');
   const heel=angle(foot,222+toe,6),tip=angle(foot,102+toe,16);
   segment(plus(heel,0,-1),plus(tip,0,-1),4.4,3.5,'#625f5c');
   segment(heel,tip,4.5,3.5,white);
   segment(foot,mix(heel,tip,.6),5,3.9,white);
   segment(mix(heel,tip,.34),mix(foot,tip,.58),1,.8,'#e26023');
  }
  function arm({sh,elbow,hand,weight}){
   segment(sh,elbow,5.6,4.3,skin,2.4);
   segment(sh,mix(sh,elbow,.41),7.4,6.5,orange,1.5);
   segment(elbow,mix(elbow,hand,.93),4.6,2.9,skin,2.1);
   if(weight==='grip')dot(hand,4.8,metal);
   if(weight==='side')dumbbell(hand,[1,0,0],key==='rotate' ? .69 : 1);
   if(weight==='press')dumbbell(hand,[.25,0,-1]);
   if(weight==='upright')dumbbell(hand,[0,1,0]);
   if(weight==='curl'){
    const theta=p*pi/2;dumbbell(hand,[cos(theta),sin(theta),0]);
   }
   dot(hand,4.6,skin);
  }
  function torso(){
   const middle=mix(h,shoulder,.35);
   const size=11+6*sin(a);
   segment(h,middle,size+1,size-1,navy);
   segment(people[0].hip,people[1].hip,10.6,10.6,navy);
   segment(mix(h,shoulder,.15),middle,size+1,size,orange);
   segment(middle,shoulder,size,size+2,orange,-1.7);
   segment(people[0].sh,people[1].sh,8,8,orange);
   const chin=angle(shoulder,head,17.4);
   segment(shoulder,angle(shoulder,head,2),7.8,7.2,'#b5380e');
   segment(shoulder,chin,6,5.6,skin);
   const [x,y]=project(chin);
   c.save();c.translate(x,y);
   const axis=sub(project(angle(chin,head,12)),[x,y]);
   c.rotate(Math.atan2(axis[0],-axis[1]));
   function face(color,path){
    c.fillStyle=color;c.fill(new Path2D(path));
   }
   const side=key==='rotate'?0:cos(a);
   c.scale(.95,1);
   face(paint(skin,-9,4,9,-7),'M-8 -3 Q-8 -11 1 -11 Q9 -10 9 -3 L8 8 Q7 13 1 11 Q-7 9 -8 3Z');
   if(side<.52)face('#38231e','M-8 -8 L-6 -5 L-7 0 L-8 3 L-9 -4 M7 -8 L9 -5 L8 3 L6 -5');
   if(side>.52)face('#efaa70','M8 -2 L11 4 L7 5Z');
   face('#38231e','M-8 5 Q-11 0 -10 -6 Q-9 -13 -3 -12 Q2 -15 9 -11 L8 -13 Q13 -7 7 -6 Q2 -5 -1 -6 L-4 0 L-5 5Z');
   face('#6a3925','M-5 3 Q0 9 8 7 L8 10 Q5 14 0 11 Q-5 9 -5 3');
   c.fillStyle='#422b23';
   if(side<.52){
    c.fillRect(-3,-3.6,3,.6);c.fillRect(3,-3.6,3,.6);
    face('#bc6a3d','M1 0 L2.8 3.8 L.6 3.8Z');
   }else c.fillRect(4,-3.6,3.8,.65);
   c.fillRect(side>.52?5:3,-1.8,2.6,1.35);
   if(side<=.52)c.fillRect(-3,-1.8,2.5,1.35);
   c.fillStyle='#e99a61';c.beginPath();c.ellipse(side>.52?-4.4:-7.9,1,1.6,2.6,0,0,pi*2);c.fill();
   c.fillStyle='#893f29';c.fillRect(side>.52?5:0,6,3.5,.7);
   c.restore();
  }
  dot([cx,0,0],height*.37,'#543c2310',height*.025);
  dot([cx,0,0],height*.25,'#543c2313',height*.013);
  apparatus(back);
  leg(people[0]);arm(people[0]);torso();leg(people[1]);arm(people[1]);
  if(key==='a2')dumbbell(mix(people[0].hand,people[1].hand,.5),[0,1,0],1.12);
  if(key==='pullover')dumbbell(mix(people[0].hand,people[1].hand,.5),[0,1,0]);
  if(key==='bridge')dumbbell(plus(h,0,17),[0,0,1],1.1);
  apparatus(front);
  if(['a1','a3','a6','b1','a7','b3','a8','a2','pullover','bridge'].includes(key)){
   for(const person of people)dot(person.hand,4.3,skin);
  }
 }
 return {draw,notes,seconds};
})();
