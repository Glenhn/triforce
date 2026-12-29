// Programuger tælles i lokale kalenderdage uafhængigt af sommertid.
const DAY = 86400000, START = Date.UTC(2026,11,28);
const dateAt = (week, offset=0) => new Date(START + (7*(week-1)+offset)*DAY);
const today = () => {
  const d = new Date();
  return Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
};
const currentWeek = (day=today()) => Math.min(34,Math.max(1,1+Math.floor((day-START)/(7*DAY))));
const inSeason = day => day>=START && day<START+34*7*DAY;
// Planen indekseres fra 1. ISO-ugen følger årets torsdage, også hen over nytår.
function calendarWeek(w){
 const thursday=dateAt(w,3);
 return 1+Math.floor((thursday-Date.UTC(thursday.getUTCFullYear(),0,1))/(7*DAY));
}
const phases = [
  [1,4,'Grundstyrke','Lær bevægelserne, og hold teknikken stabil.'],
  [5,8,'Styrke og progression','Løft lidt tungere, når benene også er klar dagen efter.'],
  [9,13,'Klar til HYROX','Længere sammenhængende intervaller og lettere styrkepas frem mod stafetten.'],
  [14,26,'Triatlonstyrke','Skift fra roning og udfald til opstigning og hofteløft.'],
  [27,34,'Vedligeholdelse','Kortere pas og nedtrapning frem mod IRONMAN.']
];
const phase = w=>phases.findIndex(([a,b])=>a<=w && b>=w);
const light = w=>[4,8,12,18,22,26].includes(w);
const isSpecial = (w,d)=>[13,14,33,34].includes(w)||(d==='b'&&[31,32].includes(w));
const races = [[Date.UTC(2027,2,26),'HYROX Copenhagen'],[Date.UTC(2027,7,22),'IRONMAN Copenhagen']];
const formatDate = d=>d.toLocaleDateString('da-DK',{timeZone:'UTC',day:'numeric',month:'short'});
const weekDates = w=>formatDate(dateAt(w))+' – '+formatDate(dateAt(w,6));
const pad = n=>String(n).padStart(2,'0');
const strength = [
  ['2×8','2×8'],['2×8','2×8'],['2×8','2×8'],['1×8','1×8'],
  ['3×6','2×6'],['3×6','2×6'],['3×6','2×6'],['2×5','1×6'],
  ['2×5','2×6'],['2×5','2×6'],['2×5','1×6'],['1×5','1×5']
];
// Roning, Zwift, indsats, gående udfald
const hyrox = [
 ['3 × 250 m','3 × 1 min.','roligt','3 × 20 m'],
 ['4 × 250 m','4 × 1 min.','roligt','3 × 20 m'],
 ['2 × 500 m','2 × 2 min.','jævnt','2 × 30 m'],
 ['2 × 250 m','2 × 1 min.','let','2 × 15 m'],
 ['2 × 500 m','2 × 2 min.','jævnt','2 × 30 m'],
 ['3 × 500 m','3 × 2 min.','jævnt','30 + 30 + 10 m'],
 ['750 + 250 m','3 + 1 min.','jævnt','2 × 40 m'],
 ['2 × 250 m','2 × 1 min.','let','2 × 20 m'],
 ['1.000 m','4 min.','kontrolleret','50 + 30 m'],
 ['2 × 500 m','2 × 2 min.','kontrolleret','60 + 30 m'],
 ['1.000 m','4 min.','jævnt','60 + 40 m'],
 ['2 × 250 m','2 × 1 min.','jævnt','2 × 15 m']
];
const purpose={
 a1:'Svømning · Trækstyrke og pull-ups',a2:'Cykling og løb · Benstyrke',a3:'Cykling og løb · Baglår og baller',
 a4:'Svømning · Presstyrke i overkroppen',a5:'Løb · Lægstyrke med bøjet knæ',a6:'Svømning · Trækstyrke',
 a7:'Svømning · Ryg og skulderblade',a8:'Svømning · Skulderkontrol',a9:'Cykling · Hofte og ryg',
 a10:'Triatlon · Stabilitet i kropsstammen',b1:'HYROX · 1.000 m roning',b2:'Svømning · Trækstyrke og pull-ups',
 b3:'Svømning · Øvre ryg og skuldre',b4:'HYROX · 100 m lunges',b5:'Løb og HYROX · Styrke på ét ben',
 b6:'Triatlon · Greb og stabilitet',b7:'Løb · Balance og hoftekontrol',b8:'Pull-ups · Trækstyrke i armene',
 b9:'Svømning · Presstyrke i overkroppen',b10:'Triatlon · Stabilitet i kropsstammen',
 step:'Løb og cykling · Benstyrke og balance',hip:'Løb og cykling · Hoftestræk'
};
const levels=['1','2–3','4–6','7–9','10+'];
const pulls = [
 ['3 × 3–5 med hjælp','2 × 4–6 med hjælp'],
 ['2 × 1 fri + 1 × 4–6 med hjælp','2 × 4–6 med hjælp'],
 ['3 × 2–4 frie','2 × 2–3 frie'],
 ['3 × 4–6 frie','2 × 3–5 frie'],
 ['3 × 4–6 frie','2 × 3–5 frie']
];
const pullUpNotes = [
 'Vælg en elastik eller modvægt, så du har mindst to gode gentagelser i reserve. Når du rammer toppen af intervallet i to centerpas, så brug lidt mindre hjælp.',
 'Brug hjælp fra start, hvis første gentagelse er langsom. I et kort pas kan du tage én fri og ét sæt med hjælp.',
 'Behold to gode gentagelser i reserve. Brug hjælp, hvis du begynder at svinge.',
 'Tilføj én gentagelse til ét sæt ad gangen. Hold teknikken ens fra første til sidste træk.',
 'Hold styrken ved lige og prioritér kvaliteten i din svømning.'
];
function guidance(w){
 if(w===13)return 'HYROX fredag 26. marts. Kun let aktivering mandag. Onsdag fri eller 10 min. meget let cykling.';
 if(w===14)return 'Restitution efter HYROX. Mandag fri. Onsdag er frivillig og kun for friske ben.';
 if(w===34)return 'Fri fra styrke hele ugen. Følg din træners plan frem mod søndag 22. august.';
 if(w===33)return 'Kort og let mandag. Hold fri onsdag, eller vælg 10 min. let bevægelighed og cykling.';
 if(light(w))return 'Let uge. Sættene er allerede reduceret. Behold 3–4 gode gentagelser i reserve, og spring tilvalg over.';
 if(w>=27)return '30 minutter er standard. Skær benøvelserne væk onsdag før krævende cykelpas.'+(w>=31?' Hold tre gentagelser i reserve.':'');
 if(w<=2)return 'To sæt pr. styrkeøvelse. Stop med 3–4 gode gentagelser i reserve.';
 return 'Hold 2–3 gentagelser i reserve. Skær et bensæt væk, hvis løb eller cykling føles tungere dagen efter.';
}
function presets({w,d,min}){
 if(w===34||w===14&&d==='a'||[13,33].includes(w)&&d==='b')return [];
 if(w===14)return [1,4];
 if([13,33].includes(w))return [1,2,10];
 if(w>=31)return d==='a'?[1,2,3,10]:[2,10];
 if(min===30)return d==='a'?[1,2,3,10]:[1,2,4];
 const basic=d==='a'?[1,2,3,4,7,10]:[1,2,3,4,10];
 if(light(w))return basic;
 return basic.concat(d==='a'?(min===45?[5]:[5,8]):(min===45?[6]:[6,7,8,9]));
}
const pairs = (w,d)=>d==='a'?[[1,6],[3,9]]:[[w>=14?1:4,5]];
const other = (s,n)=>pairs(s.w,s.d).find(p=>p.includes(n))?.find(k=>k!==n);
const routes={
 a:[['Pull-up-stang',1],['Stang eller håndvægte',2,3],['Bænk og håndvægte',4,5],['Kabelstation',6,7,8],['Lændebænk',9],['Gulv',10]],
 ah:[['Rack og OL-stang',2,3],['Lændebænk',9],['Bænk og håndvægte',1,6,4,5,7],['Gulv',8,10]],
 b:[['Romaskine',1],['Pull-up-stang',2],['Kabelstation',3],['Håndvægte · gangareal',4,5,6],['Håndvægte · stående',7,8],['Gulv',9,10]],
 bh:[['Zwift',1],['Bænk og håndvægt',2],['Håndvægte · gangareal',4,5,6],['Håndvægte · stående',7,3,8],['Gulv',9,10]],
 bs:[['Pull-up-stang',2],['Kabelstation',3],['Kasse og bænk',1,5,4],['Håndvægte',6,7,8],['Gulv',9,10]],
 bsh:[['Bænk og håndvægt',2],['Håndvægte · gangareal',1,5,6],['Håndvægte · stående',7,3,8],['Gulv',4,9,10]]
};
function itinerary(s){
 return routes[s.d+(s.d==='b'&&s.w>=14?'s':'')+(s.home?'h':'')];
}
function keyFor({w,d},n){
 if(w>=14&&d==='b'&&(n===1||n===4))return n===1?'step':'hip';
 return d+n;
}
function doseFor(s,n){
 const {w,d,home,min,level}=s,k=keyFor(s,n),c=exercises[k];
 let [qty,rest]=c.dose.split(' · '),note='';
 if(home&&c.local?.[2])qty=c.local[2];
 if(k==='b1'||k==='b4'){
  const [meters,zwift,pace,distance]=hyrox[w-1];
  if(k==='b1'){
   qty=home?zwift:meters;
   rest=/×|\+/.test(qty)?'60 sek.':'Sammenhængende';
   note=({roligt:'Roligt · 3–4 af 10',let:'Let · 3–4 af 10',jævnt:'Jævnt · 5–6 af 10',kontrolleret:'Kontrolleret · 7 af 10'})[pace];
   if(!home&&['jævnt','kontrolleret'].includes(pace))note+=pace==='jævnt'?' · ca. 2:12–2:18 / 500 m':' · ca. 2:05–2:12 / 500 m';
  } else {
   qty=distance;
   note=w===12?'Lettere håndvægte eller kropsvægt.':'2 × 10 kg, hvis teknikken holder. Plus betyder pause mellem delene.';
   if(w===11)note+=' Kun hvis du har helt styr på teknikken, kan du fortsætte op mod 100 m uden pause.';
   if([6,9].includes(w))note+=' Kan du låne en sandsæk, så prøv den på de første 10–20 m.';
  }
  if(min!==30&&((w===9&&k==='b1')||(w===10&&k==='b4')))note+=' Efter aftale med din træner kan du øve skiftet med 3–4 min. løb lige inden. Drop et tilvalg.';
  return {qty,rest,note};
 }
 if(k==='a2'||k==='a3'){
  let sets=w<=12?strength[w-1]:w<=17?['2×8','2×8']:w<=22?['3×6','2×6']:w<=26?['3×5','2×6']:w<=30?['2×5','1×6']:['2×4','1×5'];
  qty=sets[n-2].replace('×',' × ');
 }
 if(k==='step'||k==='hip'||(k==='b5'&&w>=14)){
  const heavy=w>=23&&w<=26;
  qty=(w>=27?1:2)+' × '+(k==='hip'?(heavy?6:8):(heavy?5:6)+' pr. ben');
 }
 if(k==='a1'||k==='b2'){
  if(!home)qty=pulls[level][d==='a'?0:1];
  if(!home&&level===1&&d==='a'&&(min===30||w<=2||[18,22,26].includes(w)))qty='1 fri + 1 × 4–6 med hjælp';
  if(!home)note=pullUpNotes[level];
 }
 if((min===30||w<=2)&&!qty.includes('+'))qty=qty.replace(/^3 ×/,'2 ×');
 if(w<=12&&light(w)&&!['a2','a3'].includes(k)){
  qty=qty.includes('+')?'1 × 4 med hjælp':qty.replace(/^\d ×/,'1 ×');
 }
 if([18,22,26].includes(w)&&!qty.includes('+'))qty=qty.replace(/^([23]) ×/,(_,i)=>(i-1)+' ×');
 if(w>=27&&w<=30&&!presets({...s,min:30}).includes(n))qty=qty.replace(/^\d ×/,'1 ×');
 if(w===13||w===33){
  if(k==='a1')qty=home?'1 × 6 lette pr. side':'1 × 3 med hjælp';
  if(k==='a2')qty=w===13?'1 × 6 uden vægt':'1 × 5 let';
  if(k==='a10')qty='1 × 5 pr. side';
  note=w===13?'Let aktivering. Afslut eventuelt med 2 × 20 sek. let roning eller Zwift med 60 sek. pause.':'Kun let arbejde.';
 }
 if(w===14){qty='1 let sæt uden vægt';note='Kun hvis benene føles friske. Ellers fri.'}
 if([31,32].includes(w)&&d==='b'){qty=n===2?'2 lette sæt':'1 × 5 pr. side';note='Ingen tunge ben.'}
 if(/^1 (×|let)/.test(qty)&&!qty.includes('+'))rest='Ét sæt';
 return {qty,rest,note};
}
function workout(s){
 const selected=s.selected||presets(s);
 return itinerary(s).flatMap(([station,...nums])=>nums.filter(n=>!isSpecial(s.w,s.d)||selected.includes(n)).map(n=>{
  const k=keyFor(s,n),e=exercises[k],local=s.home&&e.local;
  return {...e,...doseFor(s,n),n,k,station,name:local?local[0]:e.name,en:local?local[1]:e.en,active:selected.includes(n)};
 }));
}
