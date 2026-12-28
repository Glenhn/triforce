// Each sheet contains three pairs. Keep the two positions and their cues together.
const movements={
 a2:[1,0,'Hold håndvægten tæt foran brystet. Fordel vægten på hele foden.','Sæt dig ned mellem knæene. Lad knæene følge tæerne, og pres op igen.'],
 a3:[1,1,'Stå med stangen tæt ved lårene og et lille knæk i knæene.','Skub hoften bagud. Lad stangen følge benene, og vend før ryggen runder.'],
 a4:[1,2,'Plant begge fødder. Hold vægtene ud for brystet med underarmene lodrette.','Pres vægtene op over brystet. Hold skulderbladene stabile mod bænken.'],
 a1:[2,0,'Tag fat lidt bredere end skuldrene med håndfladerne væk fra dig. Stræk albuerne. Brug den hjælp, dit niveau kræver.','Træk albuerne ned, til hagen er over stangen. Sænk dig roligt uden at svinge.'],
 a6:[2,1,'Sæt lårene under puden. Tag overhåndsgreb, og stræk armene op mod stangen.','Før albuerne ned langs kroppen, til stangen er ved øverste del af brystet.'],
 a7:[2,2,'Sid med let bøjede knæ. Ræk armene frem, og hold overkroppen oprejst.','Træk grebet mod de nederste ribben. Før albuerne bagud uden at læne dig tilbage.'],
 a8:[3,0,'Stå med siden til kablet. Hold albuen ind til kroppen, bøjet 90 grader.','Drej underarmen udad. Lad albuen blive ved siden, og hold brystet i ro.'],
 rotate:[3,1,'Lig på siden med en let vægt i øverste hånd. Hold albuen ind til siden.','Drej underarmen opad, mens albuen bliver ved kroppen. Undgå at rulle bagud.'],
 b3:[3,2,'Indstil rebet i ansigtshøjde. Hold armene strakt frem og kroppen i ro.','Træk rebets ender ud mod tindingerne med albuerne ud til siden.'],
 b4:[4,0,'Stå oprejst med en vægt i hver hånd. Tag et langt skridt frem.','Sænk det bageste knæ roligt til gulvet. Rejs dig helt op, og fortsæt frem med det andet ben.'],
 split:[4,1,'Stå i skridtstilling med bageste hæl løftet. Hold håndvægtene langs siden, når du bruger vægt.','Sænk dig lodret. Pres op gennem forreste fod uden at flytte fødderne.'],
 b6:[4,2,'Tag én vægt i den ene hånd. Ret dig op med skuldrene i samme højde.','Gå uden at læne dig mod vægten. Skift hånd efter hver tur.'],
 a10:[5,0,'Lig på ryggen med hænderne over skuldrene. Bøj hofter og knæ 90 grader.','Pust ud, og stræk modsatte arm og ben. Stop før lænden løfter sig, og skift side.'],
 hip:[5,1,'Støt øverste del af ryggen på en fast bænk. Hold fødderne i gulvet.','Pres hoften op, til knæ, hofter og skuldre er på linje. Hold et sekund.'],
 bridge:[5,2,'Lig på ryggen med bøjede knæ og fødderne i gulvet. Hold håndvægten stabilt over hoften.','Løft hoften, til kroppen er lige fra skuldre til knæ. Undgå at svaje.'],
 b1:[6,0,'Kom frem med strakte arme og næsten lodrette skinneben. Pres med benene først.','Åbn hoften, og træk så til ribbenene. Før hænderne forbi knæene, før du bøjer benene.'],
 bike:[6,1,'Sid stabilt i sadlen med afslappede skuldre og let bøjede albuer.','Træd jævnt rundt. Hold hoften rolig, også når du øger tempoet.'],
 step:[6,2,'Sæt hele foden på trinnet. Fordel vægten over den forreste fod.','Pres dig op med benet på trinnet. Ret dig op, og træd roligt ned igen.'],
 one:[7,0,'Støt på bænken med den ene hånd. Lad vægten hænge under modsatte skulder.','Træk albuen mod hoften. Hold ryggen i ro uden at dreje overkroppen.'],
 pullover:[7,1,'Hold én let håndvægt med begge hænder over brystet. Bøj albuerne en anelse.','Før vægten i en bue bag hovedet. Hold ribbenene nede, og vend før det strammer ubehageligt.'],
 fly:[7,2,'Bøj i hoften med stabil ryg. Lad vægtene hænge under skuldrene.','Løft armene ud til siderne med let bøjede albuer. Hold nakken afslappet.'],
 a5:[8,0,'Sid med begge fødder i gulvet. Placér en håndvægt på hvert lår lige bag knæet.','Løft hælene, mens forfødderne bliver i gulvet. Hold kort, og sænk langsomt.'],
 a9:[8,1,'Placér puden lige under hoftefolden. Bøj frem i hoften med rolig ryg.','Stræk hoften, til kroppen er på linje med benene. Stop her uden at svaje bagud.'],
 b7:[8,2,'Stå på ét ben med let bøjet knæ. Brug den ene hånd som støtte.','Skub hoften bagud, mens det frie ben føres bagud. Hold hofterne i samme højde.'],
 b8:[9,0,'Hold vægtene langs siden med håndfladerne ind mod lårene.','Bøj albuerne med tommelfingrene opad. Hold overarmene i ro.'],
 b9:[9,1,'Lig med bøjede knæ. Lad overarmene røre gulvet let med underarmene lodrette.','Pres vægtene lige op over brystet, og sænk dem roligt igen.'],
 b5:[9,2,'Stå oprejst med fødderne i hoftebredde. Tag et skridt bagud med én fod.','Sænk bageste knæ. Pres op gennem forreste fod, og træd frem til udgangspunktet.']
};

// The row boundaries are measured on the 1024 × 1536 sheets.
// Keep the original proportions, including for the wider floor exercises.
const frames={
 1:[[0,512],[512,1024],[1024,1536]],
 2:[[0,507],[510,1050],[1070,1536]],
 3:[[0,590],[659,1000],[1000,1536]],
 4:[[0,500],[500,1009],[1009,1536]],
 5:[[70,459,484],[590,982],[1140,1460]],
 6:[[60,486],[510,1012],[1012,1536]],
 7:[[0,515],[515,980],[1006,1536,470]],
 8:[[0,529],[529,1012],[1012,1536,500]],
 9:[[0,526],[573,975],[1012,1536]]
};
const localMovement={a1:'one',a6:'one',a7:'pullover',a8:'rotate',b1:'bike',b2:'one',b3:'fly',step:'split',hip:'bridge'};
function movementFrame(key,phase){
 const [id,row]=movements[key], [y,end,split=512]=frames[id][row],h=end-y;
 const width=phase?1024-split:split;
 const style='aspect-ratio:'+width+'/'+h+';background-size:'+(102400/width)+'% auto;background-position:'+phase*100+'% '+(100*y/(1536-h))+'%';
 return '<span class="pose plate'+id+'" style="'+style+'" aria-hidden="true"></span>';
}
function illustrations(k,home){
 const key=(home&&localMovement[k])||({b2:'a1',b10:'a10'})[k]||k;
 const title=home&&exercises[k].local?exercises[k].local[0]:exercises[k].name;
 const labels=key==='bike'?['Op','Ned']:key==='b1'?['Indsats','Afslutning']:['Start','Slut'];
 const playMark='<svg aria-hidden="true" width="15" height="15" viewBox="0 0 24 24" fill="currentColor"><path d="M5 4Q5 2 7 3L21 11Q23 12 21 13L7 21Q5 22 5 20Z"/></svg>';
 return '<figure class="demo" data-move="'+key+'" aria-label="'+title+'">'+labels.map((label,i)=>
  '<button type="button" data-act="enlarge:'+i+'" aria-haspopup="dialog" aria-label="Vis bevægelsen for '+title+' · '+label+'. '+movements[key][2+i]+'">'+
  movementFrame(key,i)+'<span class="caption">'+label+playMark+'</span></button>').join('')+'</figure>';
}
function enlarge(figure,phase){
 const key=figure.dataset.move;
 const labels=['Animation',...Array.from(figure.querySelectorAll('.caption'),el=>el.textContent)];
 const dialog=document.createElement('dialog');
 dialog.className='movement';
 dialog.setAttribute('aria-labelledby','move-title');
 dialog.innerHTML='<div class="row"><h2 id="move-title">'+figure.getAttribute('aria-label')+'</h2><form method="dialog"><button class="icon" aria-label="Luk">'+ico('close')+'</button></form></div>'+
  '<div class="largePose"><canvas width="720" height="608" role="img" aria-labelledby="move-title" aria-describedby="instruction"></canvas><div class="still"></div>'+
  '<div class="playback"><button type="button" class="playSwitch"></button><input type="range" min="0" max="1000" value="0" aria-label="Position i bevægelsen"><button type="button" class="speed" aria-label="Halv hastighed" aria-pressed="false">1×</button></div></div>'+
  '<div class="tabs">'+labels.map(label=>'<button type="button">'+label+'</button>').join('')+'</div><p id="instruction" aria-live="polite"></p>';
 const buttons=dialog.querySelectorAll('.tabs button'),canvas=dialog.querySelector('canvas');
 const player=dialog.querySelector('.playback'),toggle=player.querySelector('.playSwitch');
 const still=dialog.querySelector('.still'),slider=player.querySelector('input'),speed=player.querySelector('.speed');
 const duration=(exerciseMotion.seconds[key]||4.4)*1000;
 let frame=0,position=0,last=0,playing=false,rate=1;
 function paint(){
  exerciseMotion.draw(canvas,key,position);
  slider.value=Math.round(position*1000);
  slider.setAttribute('aria-valuetext',Math.round(position*100)+' %');
 }
 function tick(now){
  if(!dialog.open||!playing)return;
  if(last)position=(position+Math.min(now-last,80)*rate/duration)%1;
  last=now;paint();
  frame=requestAnimationFrame(tick);
 }
 function play(enabled){
  cancelAnimationFrame(frame);
  playing=enabled;
  toggle.setAttribute('aria-label',enabled?'Pause':'Afspil');
  toggle.innerHTML=enabled?'<svg width="20" height="20" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><rect x="4" y="3" width="4" height="14" rx="1"/><rect x="12" y="3" width="4" height="14" rx="1"/></svg>':ico('play');
  if(enabled){last=0;frame=requestAnimationFrame(tick)}
 }
 let requested;
 function show(i){
  requested=i;
  // Keep the illustration visible until the character asset has decoded.
  if(i===0&&!exerciseMotion.available)i=phase+1;
  canvas.hidden=player.hidden=i!==0;
  still.hidden=i===0;
  still.innerHTML=i?movementFrame(key,i-1):'';
  dialog.querySelector('p').textContent=i?movements[key][1+i]:exerciseMotion.notes[key];
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
  if(!i)paint();
  play(!i);
 }
 buttons.forEach((b,i)=>b.onclick=()=>show(i));
 toggle.onclick=()=>play(!playing);
 speed.onclick=()=>{
  rate=rate===1 ? .5 : 1;
  speed.textContent=rate===1?'1×':'0,5×';
  speed.setAttribute('aria-pressed',rate!==1);
 };
 slider.onpointerdown=()=>play(false);
 slider.oninput=()=>{play(false);position=Number(slider.value)/1000;paint()};
 dialog.onclose=()=>{cancelAnimationFrame(frame);dialog.remove()};
 dialog.onclick=e=>{
  if(e.target!==dialog)return;
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
 };
 document.body.append(dialog);
 show(matchMedia('(prefers-reduced-motion: reduce)').matches?phase+1:0);
 dialog.showModal();
 if(!exerciseMotion.available)exerciseMotion.ready.then(ok=>{
  if(!dialog.open)return;
  if(!ok){buttons[0].disabled=true;buttons[0].textContent='Utilgængelig';return}
  if(requested===0)show(0);
 });
}
