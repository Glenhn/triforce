// Koordinater i hver halvdel er skulder, hofte, knæ, ankel, albue og hånd.
function pose(key,end){
 const orange='#ff7438',skin='#eeb48c',shadow='#ac735e',dark='#505a65',steel='#8c969e';
 const line=(a,b,w=2,c=steel)=>'<line x1="'+a[0]+'" y1="'+a[1]+'" x2="'+b[0]+'" y2="'+b[1]+'" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round"/>';
 const dot=([x,y],r,c)=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'"/>';
 const rect=(x,y,w,h,c=dark,r=2)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+c+'"/>';
 const path=(p,c)=>'<path d="'+p+'" fill="'+c+'"/>';
 const bench=(x,y,w)=>rect(x,y,w,6,steel)+rect(x+5,y+5,4,144-y)+rect(x+w-9,y+5,4,144-y);
 const bell=p=>dot(p,8,'#121518')+dot(p,6,steel)+dot(p,4,'#363d46')+dot(p,1.8,orange);
 const cable=(p,h)=>rect(145,9,6,139)+rect(131,105,14,42)+dot([145,h],5,steel)+line([145,h],p,1.6,'#a4a8ae')+line([p[0],p[1]-5],[p[0],p[1]+5],3,orange);
 let S=[74,48],H=[73,89],K=[75,117],F=[72,145],E=[76,69],P=[76,89],K2,F2,E2,P2;
 let back='',front='',weight=false,lying=false,head,shoe=true;
 const set=(s,h,k,f,e,p)=>{S=s;H=h;K=k;F=f;E=e;P=p};
 switch(key){
 case 'a1':case 'b2':
  set([70,72],[70,111],[76,136],[53,146],[74,50],[81,29]);
  if(end)set([75,33],[74,75],[80,102],[57,117],[91,49],[81,29]);
  back=rect(46,26,68,5,steel)+line([67,29],K,2.4,'#73bcab')+line([85,29],K,2.4,'#73bcab');
  E2=[E[0]-13,E[1]];P2=[66,29];break;
 case 'a2':
  E=[89,65];P=[90,45];
  if(end)set([72,76],[53,106],[85,109],[74,145],[91,88],[90,69]);
  front=bell(P);break;
 case 'a3':
  P=[83,89];E=[82,68];
  if(end)set([94,77],[55,94],[79,117],[74,145],[96,98],[94,119]);
  front=dot(P,13,'#121519')+dot(P,10,dark)+dot(P,7,'#252830')+dot(P,3,steel);break;
 case 'a4':case 'b9':case 'pullover':{
  const y=key==='b9'?135:104;
  lying=true;
  set([55,y],[96,y],[119,y-18],[133,145],[45,y-12],[49,y-33]);
  if(end){E=[55,y-22];P=[55,y-44]}
  if(key==='pullover'){
   E=end?[33,y-8]:[55,y-22];P=end?[13,y-8]:[55,y-44];
  }
  if(key!=='b9')back=bench(22,114,86);
  weight=true;break;
 }
 case 'a5':
  set([54,69],[55,110],[88,110],[88,145],[75,82],[85,99]);
  back=bench(33,119,38);
  if(end){K=[88,104];F=[89,137];P=[85,94];shoe=false;front=line(F,[101,149],5,'#dee2e6')}
  front+=bell(P);break;
 case 'a6':
  set([67,66],[70,109],[101,109],[103,145],[75,45],[84,24]);
  if(end){E=[75,85];P=[86,65]}
  back=bench(48,118,41)+line([145,12],[84,12],4)+line([84,12],P,1.5)+rect(143,10,5,140);
  front=line([P[0]-11,P[1]],[P[0]+11,P[1]],3,orange);break;
 case 'a7':
  set([64,70],[62,112],[94,115],[127,125],[86,85],[107,92]);
  if(end){E=[48,91];P=[70,96]}
  back=bench(36,121,45)+cable(P,108)+line([122,113],[132,137],5);break;
 case 'a8':case 'rotate':{
  // Albuen ligger stille tæt ved kroppen. Se ned langs overarmen.
  let p=end?[122,64]:[55,55];
  return '<g>'+rect(17,105,126,5)+line([59,91],[96,91],23,orange)+dot([71,88],13,skin)+dot([70,91],12,'#442e29')+
   line([97,90],[97,71],10,shadow)+line([97,71],p,8,skin)+dot(p,5,skin)+
   (key==='a8'?line([10,42],p,1.6,steel)+rect(7,22,4,50):bell(p))+
   '<text x="80" y="132" text-anchor="middle" fill="#bac0c8" font-size="9">'+(key==='a8'?'Set ovenfra':'Arm set fra siden')+'</text></g>';
 }
 case 'a9':
  set(end?[97,78]:[111,122],[75,110],[55,127],[34,145],end?[109,98]:[93,137],end?[105,81]:[109,125]);
  back=line([30,148],[83,106],6)+line([57,130],[89,147],5)+line([21,148],[110,148],4)+rect(67,113,19,10);break;
 case 'a10':case 'b10':
  lying=true;shoe=false;
  set([59,137],[98,137],[98,105],[129,105],[59,116],[59,95]);
  E2=[59,116];P2=[59,95];K2=end?[123,131]:[98,105];F2=end?[151,134]:[129,105];
  if(end){E=[37,130];P=[16,127]}
  break;
 case 'b1':
  set([96,71],[81,111],[112,93],[126,128],[115,81],[136,91]);
  if(end)set([25,73],[41,111],[83,116],[126,128],[12,94],[35,96]);
  back=rect(15,129,130,6)+rect(22,134,6,15)+rect(130,134,6,15)+rect(H[0]-12,120,24,7,steel)+dot([147,112],15,dark)+dot([147,112],10,'#25272c')+line([147,95],P,2);
  break;
 case 'b3':
  E=[95,47];P=[116,45];if(end){E=[60,54];P=[84,42]}
  back=cable(P,43);break;
 case 'b4':case 'b5':case 'split':
  weight=true;
  if(end)set([74,73],[73,110],[106,111],[106,145],[76,93],[76,113]);
  if(key==='split'&&!end){F=[102,145];K=[94,115]}
  if(end||key==='split'){K2=end?[65,144]:[54,115];F2=[29,142]}
  break;
 case 'b6':
  weight=true;K2=end?[57,119]:[97,110];F2=end?[44,140]:[95,142];
  if(end){K=[95,114];F=[100,144]}
  break;
 case 'b7':
  if(end)set([107,83],[68,90],[77,117],[69,145],[108,103],[108,124]);
  K2=end?[37,89]:[61,116];F2=end?[9,92]:[51,140];
  E2=end?[111,100]:[93,56];P2=[112,79];back=rect(111,72,5,77);break;
 case 'b8':
  weight=true;if(end)P=[91,51];break;
 case 'step':
  if(end)set([108,34],[108,72],[108,97],[108,123],[108,55],[108,74]);
  else set([62,48],[63,89],[95,94],[108,123],[67,69],[66,90]);
  back=rect(91,129,50,21,dark)+rect(91,127,50,3,steel);
  K2=end?[119,96]:[62,117];F2=end?[98,123]:[60,145];break;
 case 'hip':case 'bridge':
  lying=true;
  set([45,key==='hip'?98:135],end?[84,99]:[80,134],[112,105],[113,145],[62,key==='hip'?98:132],[81,end?90:121]);
  if(key==='hip')back=bench(12,107,42);
  break;
 case 'one':
  set([95,68],[55,82],[60,114],[46,145],end?[76,85]:[95,90],end?[86,104]:[95,112]);
  E2=[108,86];P2=[115,103];weight=true;back=bench(104,107,47);break;
 case 'fly':
  set([87,79],[50,93],[72,117],[67,145],end?[77,60]:[87,100],end?[63,47]:[87,121]);
  E2=end?[99,60]:[91,99];P2=end?[113,47]:[92,121];weight=true;front=bell(P2);break;
 case 'bike':
  set([91,57],[59,87],end?[89,84]:[84,110],end?[86,105]:[77,139],[103,75],[121,82]);
  K2=end?[84,110]:[89,84];F2=end?[77,139]:[86,105];
  back=line([16,149],[145,149],5)+line([61,91],[40,149],6)+line([56,94],[85,131],6)+rect(45,93,26,4,steel)+line([89,131],[121,82],7)+dot([83,124],21,dark)+dot([83,124],16,'#28292c')+line([83,124],F,3)+line([124,86],[135,147],4);break;
 }

 const move=(p,dx,dy)=>[p[0]+dx,p[1]+dy];
 const between=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
 function leg(k,f,far){
  const thigh=between(H,k,.59);
  return line(H,k,12,far?shadow:skin)+line(k,f,8,far?shadow:skin)+line(H,thigh,17,far?'#2a3039':'#404956')+
    line(between(H,k,.5),thigh,16,far?'#2e353c':'#526172')+
    (shoe?line(move(f,-1,1),move(f,10,3),5,far?'#75808a':'#e0e4e6')+line(move(f,-2,4),move(f,12,5),2,far?'#9ca1aa':orange):dot(f,3,skin));
 }
 function arm(e,p,far){
  return line(S,e,9,far?shadow:skin)+line(S,between(S,e,.38),11,far?'#cc4b16':orange)+
   line(e,p,7,far?shadow:skin)+dot(p,4,far?shadow:skin);
 }
 head=between(H,S,1.37);
 const dx=S[0]-H[0],dy=S[1]-H[1],len=Math.hypot(dx,dy),u=-dy/len,v=dx/len;
 head=lying?[S[0]-15,S[1]-1]:move(head,u*2,v*2);
 return back+leg(K2||move(K,-6,0),F2||move(F,-6,0),true)+arm(E2||move(E,-4,-1),P2||move(P,-4,-1),true)+
  line(S,head,9,shadow)+line(S,H,20,'#ca4915')+line(move(S,u*3,v*3),move(H,u*3,v*3),15,orange)+line(between(S,H,.87),H,20,'#343c46')+
  leg(K,F,false)+dot(head,9.3,skin)+dot(move(head,u*9,v*9),2.1,skin)+
  dot(move(head,-u*3+dx/len*3,-v*3+dy/len*3),7.4,'#392c2b')+dot(move(head,u*2,v*2),2.3,skin)+
  arm(E,P,false)+(weight?bell(P):'')+front;
}
function illustrations(k,home,level){
 const local={a1:'one',a6:'one',a7:'pullover',a8:'rotate',b1:'bike',b2:'one',b3:'fly',step:'split',hip:'bridge'};
 const key=(home&&local[k])||k;
 let pair=pose(key,false)+ '<path d="M155 78h12m-5-5 5 5-5 5" stroke="#ff7738" stroke-width="2.4" fill="none"/><g transform="translate(162,0)">'+pose(key,true)+'</g>';
 if(level>1&&['a1','b2'].includes(key))pair=pair.replace(/<line [^>]+stroke="#73bcab"[^>]+\/>/g,'');
 return '<figure class="demo"><svg viewBox="0 0 322 160" role="img" aria-label="Start og slut for '+(home&&exercises[k].local?exercises[k].local[0]:exercises[k].name)+'"><path d="M9 151H151 M171 151H313" stroke="#62696d" stroke-width="1"/>'+pair+'</svg><figcaption><span>Start</span><span>Slut</span></figcaption></figure>';
}
