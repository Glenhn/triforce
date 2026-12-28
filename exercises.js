const exercises = {
  "a1": {
    "name": "Pull-ups",
    "en": "Pull-up",
    "time": "3–6 min.",
    "dose": "3 × 3–5 · 90–120 sek.",
    "cue": "Tag overhåndsgreb lidt bredere end skuldrene med håndfladerne væk fra dig. Brug elastik eller maskine efter behov. Start med strakte albuer, træk hagen over stangen uden kip og sænk kontrolleret.",
    "alt": "Brug nedtræk med overhåndsgreb, eller lav enarmsroning, hvis begge stationer er optaget.",
    "home": "Enarmsroning med håndvægt. Støt hånden på bænken og træk albuen mod hoften. Hold 1 sek. i toppen.",
    "local": [
      "Enarmsroning",
      "One-arm dumbbell row",
      "3 × 6–10 pr. side"
    ]
  },
  "a2": {
    "name": "Squat",
    "en": "Goblet squat / Back squat",
    "time": "4–8 min.",
    "dose": "2 × 8 · 2 min.",
    "cue": "Brug en håndvægt foran brystet eller stangen i racket, hvis du er fortrolig med den. Hold hele foden i gulvet, lad knæene følge tæerne og vælg en kontrolleret dybde.",
    "alt": "Brug en håndvægt foran brystet, hvis racket er optaget. Er håndvægtene optaget, kan du holde en vægtskive.",
    "home": "Samme øvelse. Når håndvægten er for let, kan du bruge stang i rack med sikkerhedsarme, hvis du er fortrolig med den."
  },
  "a3": {
    "name": "Rumænsk dødløft",
    "en": "Romanian deadlift",
    "time": "3–5 min.",
    "dose": "2 × 8 · 90–120 sek.",
    "cue": "Hold stangen eller håndvægtene tæt ved benene. Skub hoften bagud med let bøjede knæ, og stop før ryggen begynder at runde.",
    "alt": "Brug to håndvægte, hvis stangen er optaget, eller vælg rygstræk.",
    "home": "Brug OL-stangen eller to håndvægte. Hold samme bevægebane."
  },
  "a4": {
    "name": "Bænkpres",
    "en": "Dumbbell bench press",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 75 sek.",
    "cue": "Plant fødderne og hold skulderbladene stabile. Sænk vægtene kontrolleret med albuerne skråt ud fra kroppen.",
    "alt": "Brug gulvpres eller 2 × 6–12 armbøjninger med 75 sek. pause.",
    "home": "Samme øvelse på bænk, eller pres fra gulvet med håndvægte."
  },
  "a5": {
    "name": "Siddende hælløft",
    "en": "Seated calf raise",
    "time": "3–4 min.",
    "dose": "2 × 12 · 45 sek.",
    "cue": "Sid med bøjede knæ og en håndvægt på hvert lår lige bag knæet. Løft hælene kontrolleret, hold kort i toppen og sænk igen.",
    "alt": "Brug en stabil siddeplads og vægtskiver på lårene.",
    "home": "Brug en bænk og en håndvægt på hvert lår lige bag knæet."
  },
  "a6": {
    "name": "Nedtræk",
    "en": "Overhand lat pulldown",
    "time": "3–5 min.",
    "dose": "2 × 6–10 · 75 sek.",
    "cue": "Tag overhåndsgreb. Træk stangen mod øverste del af brystet, og lad armene strække roligt ud.",
    "alt": "Tag nedtræk som første øvelse ved kablet. Er den optaget, kan du lave enarmsroning ved bænken i stedet.",
    "home": "Enarmsroning med håndvægt og støtte på bænk. Træk kontrolleret uden at rotere overkroppen.",
    "local": [
      "Enarmsroning",
      "One-arm dumbbell row",
      "2 × 8–10 pr. side"
    ]
  },
  "a7": {
    "name": "Siddende kabelroning",
    "en": "Seated cable row",
    "time": "3–4 min.",
    "dose": "2 × 8–12 · 75 sek.",
    "cue": "Sid roligt, og før albuerne bagud mod de nederste ribben. Undgå at læne dig bagud for at flytte vægten.",
    "alt": "Lav enarmsroning med håndvægt, 2 × 8–12 pr. side. Har du allerede lavet enarmsroning, så brug pullover som beskrevet nedenfor.",
    "home": "Brug én let håndvægt. Lig på bænken og før vægten i en bue fra over brystet mod gulvet bag hovedet og tilbage. Hold ribbenene nede og stop før ubehag i skuldrene.",
    "local": [
      "Pullover",
      "Dumbbell pullover",
      "2 × 8–10"
    ]
  },
  "a8": {
    "name": "Udadrotation",
    "en": "Cable external rotation",
    "time": "3–5 min.",
    "dose": "2 × 10 pr. side · 30 sek.",
    "cue": "Hold albuen tæt ved siden i en ret vinkel. Før underarmen udad med let modstand uden at dreje kroppen.",
    "alt": "Tag den sideliggende variant på bænken med én let håndvægt efter de øvrige bænkøvelser.",
    "home": "Lig på siden. Hold en let håndvægt i øverste hånd, og løft underarmen med albuen ind til kroppen.",
    "local": [
      "Liggende udadrotation",
      "Side-lying external rotation"
    ]
  },
  "a9": {
    "name": "Rygstræk",
    "en": "Back extension",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 60 sek.",
    "cue": "Brug denne i stedet for rumænsk dødløft. Placér puden lige under hoftefolden. Bøj i hoften, og ret dig op til kroppen er lige.",
    "alt": "Lav rumænsk dødløft med to håndvægte.",
    "home": "Brug din lændebænk med kropsvægt. Stop i en lige linje uden at svaje bagud."
  },
  "a10": {
    "name": "Dead bug",
    "en": "Dead bug",
    "time": "3–4 min.",
    "dose": "2 × 6–8 pr. side · 45 sek.",
    "cue": "Lig på ryggen med knæene løftet. Pust ud, og stræk langsomt modsatte arm og ben, mens lænden bliver i ro.",
    "alt": "Lav øvelsen på et frit stykke gulv. Du behøver ingen maskine.",
    "home": "Samme øvelse på gulvet. Forkort bevægelsen, hvis lænden løfter sig."
  },
  "b1": {
    "name": "Roning",
    "en": "RowErg",
    "time": "3–10 min.",
    "dose": "Følg ugeplanen · 60 sek. mellem intervaller",
    "cue": "Pres først med benene, åbn hoften og træk til sidst med armene. På vej frem kommer hænderne forbi knæene, før du bøjer benene. Bliv siddende til dommerens godkendelse ved konkurrencen.",
    "alt": "Brug en motionscykel med samme intervaller som hjemme. Cykelintervaller erstatter kun konditionsdelen.",
    "home": "Kør Zwift i samme arbejdstid og ved samme oplevede indsats. Brug ca. 1 / 2 / 3 / 4 min. for 250 / 500 / 750 / 1.000 m og tril let i pauserne. Det træner konditionen. Du skal på romaskine for at øve rotaget.",
    "local": [
      "Zwift",
      "Bike intervals"
    ]
  },
  "b2": {
    "name": "Pull-ups",
    "en": "Pull-up",
    "time": "3–5 min.",
    "dose": "2 × 4–6 · 90 sek.",
    "cue": "Brug overhåndsgreb med håndfladerne væk fra dig. Tilpas hjælpen, så du har 2–3 gentagelser i reserve. Sænk dig på cirka 2 sek. Hold skuldrene væk fra ørerne under trækket.",
    "alt": "Lav nedtræk med overhåndsgreb sammen med face pulls eller enarmsroning, når du tager håndvægtene frem.",
    "home": "Enarmsroning med håndvægt og støtte på bænk. Træk kontrolleret uden at rotere overkroppen.",
    "local": [
      "Enarmsroning",
      "One-arm dumbbell row",
      "2 × 8–10 pr. side"
    ]
  },
  "b3": {
    "name": "Face pulls",
    "en": "Cable face pull",
    "time": "3–4 min.",
    "dose": "2 × 10–12 · 60 sek.",
    "cue": "Brug en let vægt og et reb i ansigtshøjde. Før hænderne mod tindingerne. Hold nakken afslappet og kroppen i ro.",
    "alt": "Lav omvendt fly som hjemme, når du når til håndvægtene. Tag den inden hammer curls.",
    "home": "Foroverbøjet omvendt fly med lette håndvægte. Før armene skråt ud til siden med bløde albuer og stabil ryg.",
    "local": [
      "Omvendt fly",
      "Reverse fly"
    ]
  },
  "b4": {
    "name": "Walking lunges",
    "en": "Walking lunges",
    "time": "3–7 min.",
    "dose": "Følg ugeplanen · 75–90 sek. mellem sæt",
    "cue": "Hold 10 kg i hver hånd, hvis teknikken holder. Skift ben, sænk bagerste knæ roligt til gulvet og stræk helt op. Brug kortere sæt eller mindre vægt ved behov.",
    "alt": "Mangler du plads, så vælg baglæns udfald. Er håndvægtene optaget, så hold en passende vægtskive tæt ved brystet.",
    "home": "Brug håndvægtene. Mål fx en sikker strækning på 5 m. Fire længder giver 20 m. Vend roligt oprejst, og tæl kun udfald med. Brug 8 m, når det passer med distancen."
  },
  "b5": {
    "name": "Baglæns udfald",
    "en": "Reverse lunge",
    "time": "4–6 min.",
    "dose": "2 × 6–8 pr. ben · 75 sek.",
    "cue": "Træd tilbage, sænk bagerste knæ roligt og pres op gennem forreste fod. Skift ben.",
    "alt": "Lav stationær split squat med samme antal pr. ben. Lad begge fødder blive i gulvet.",
    "home": "Brug håndvægte langs siden, eller brug kropsvægt. Gentagelserne er et alternativ til distancen, så du skal ikke også gå ugens meter."
  },
  "b6": {
    "name": "Gang med vægt",
    "en": "Suitcase carry",
    "time": "3–5 min.",
    "dose": "2 × 20–30 sek. pr. side · 45 sek.",
    "cue": "Gå med en håndvægt i den ene hånd. Hold skuldrene i samme højde og gå med rolige skridt. Skift hånd efter hver tur.",
    "alt": "Brug en kettlebell, eller hold en vægtskive med håndtag og marchér på stedet.",
    "home": "Gå frem og tilbage i kælderen, eller marchér på stedet i samme tidsrum."
  },
  "b7": {
    "name": "Etbensdødløft",
    "en": "Supported single-leg deadlift",
    "time": "3–5 min.",
    "dose": "2 × 5 pr. ben · 45 sek.",
    "cue": "Støt med en hånd, skub hoften bagud, og før det frie ben bagud. Hold bækkenet lige. Start uden vægt.",
    "alt": "Støt med en hånd mod væggen, og brug kropsvægt.",
    "home": "Støt med en hånd på racket. Brug eventuelt en let håndvægt i den anden hånd."
  },
  "b8": {
    "name": "Hammer curls",
    "en": "Dumbbell hammer curl",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 60 sek.",
    "cue": "Hold tommelfingrene opad og albuerne ved kroppen. Bøj og stræk albuerne uden at svinge. Placér øvelsen efter pull-ups.",
    "alt": "Vil du bruge reb til curls, så tag dem ved kablet lige efter face pulls. Ellers kan du bruge én håndvægt og skifte arm.",
    "home": "Brug to håndvægte, eller træn én arm ad gangen, hvis du kun har én ledig."
  },
  "b9": {
    "name": "Gulvpres",
    "en": "Dumbbell floor press",
    "time": "3–4 min.",
    "dose": "2 × 8–10 · 60 sek.",
    "cue": "Lig på ryggen med bøjede knæ. Sænk vægtene, til overarmene rører gulvet let, og pres op over brystet.",
    "alt": "Lav 2 × 6–12 armbøjninger med 60 sek. pause.",
    "home": "Samme øvelse med dine justerbare håndvægte."
  },
  "b10": {
    "name": "Dead bug",
    "en": "Dead bug",
    "time": "3–4 min.",
    "dose": "2 × 6–8 pr. side · 45 sek.",
    "cue": "Lig på ryggen med knæene løftet. Stræk modsatte arm og ben langsomt, mens du puster ud og holder lænden i ro.",
    "alt": "Find et frit stykke gulv, eller vælg gang med vægt som anden øvelse for kropsstammen.",
    "home": "Samme øvelse på gulvet. Forkort bevægelsen, hvis lænden løfter sig."
  },
  "step": {
    "name": "Opstigning",
    "en": "Step-up",
    "dose": "2 × 6 pr. ben · 90 sek.",
    "cue": "Sæt hele foden på et stabilt trin. Pres dig op med forreste ben, hold bækkenet lige og sænk kontrolleret. Begynd uden vægt, og tilføj så håndvægte.",
    "home": "Stationær split squat med håndvægte. Stå i skridtstilling og sænk kroppen lodret. Begge fødder bliver i gulvet. Samme antal pr. ben.",
    "time": "4–6 min.",
    "alt": "Brug baglæns udfald i samme antal pr. ben, eller prøv split squat på gulvet.",
    "local": [
      "Split squat",
      "Stationary split squat"
    ]
  },
  "hip": {
    "name": "Hofteløft",
    "en": "Hip thrust",
    "dose": "2 × 8 · 90 sek.",
    "cue": "Støt øverste ryg på en fast bænk. Pres gennem fødderne og løft til en lige linje fra knæ til skuldre. Hold et sekund uden at svaje i lænden.",
    "home": "Glute bridge på gulvet med en håndvægt over hoften. Samme antal og pause.",
    "time": "3–5 min.",
    "alt": "Vælg glute bridge på gulvet.",
    "local": [
      "Glute bridge",
      "Glute bridge"
    ]
  }
};
