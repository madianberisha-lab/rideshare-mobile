\# RideShare — Java 10



\## Çfarë ndërtova

\[Ne Java 10 implementova sinkronizimin e kerkesave per udhetim. Udhetari mund te dergoje kerkese, ndersa shoferi e sheh kerkesen automatikisht ne panel pa pasur nevoje te beje Refresh.



Paneli i shoferit kontrollon kerkesat çdo 5 sekonda. Kur shoferi pranon kerkesen, statusi ndryshon ne "pranuar" dhe numri i vendeve te lira zvogelohet. Edhe udhetari e sheh statusin dhe numrin e ri te vendeve.



Ndryshe nga Java 9, ku fokusi ishte ruajtja e udhetimeve ne preferime, ne Java 10 shtova sinkronizimin e kerkesave dhe perditesimin e gjendjes ne te dy ekranet.] Përshkruaj sinkronizimin në projektin tënd dhe një ndryshim ndaj javës 9.



Plotëso fushat e modelit me vëzhgimet e tua para dorëzimit. Pjesa e përgjigjes së GitHub-it përditësohet pas dorëzimit të parë.



\## Përgatitja e provës

\[Per prove perdora udhetimin me ID 1, Prishtine - AAB, me 2 vende te lira ne fillim.



Perdorja dy llogari te ndara:



Udhetari: llogaria e dyte GitHub.



Shoferi: llogaria pronare e udhetimit.



I hapa sesionet ne dritare te ndara te shfletuesit, ne menyre qe te kontrolloja te dy rolet.] ID-ja e udhëtimit fiktiv, vendet fillestare, dy rolet dhe si i ndave sesionet. Mos publiko të dhëna reale ose kredenciale.



\## Provat që bëra

\### Prova 1: Rasti 1 · Kërkesa mbërrin te shoferi

\- Hapat: \[U kyca si udhetar, hapa udhetimin me ID 1 dhe dergova kerkese per vend. Pastaj kontrollova panelin e shoferit.]

\- Çfarë prisja: \[Kerkesa te ruhej ne Neon dhe te shfaqej automatikisht te shoferi pa Refresh.]

\- Çfarë pa realisht shoferi dhe udhëtari, pa Refresh: \[Udhetari pa mesazhin "Kerkesa u dergua me sukses". Ne panelin e shoferit u shfaq kerkesa me statusin "ne\_pritje", pa pasur nevoje per Refresh.]

\- Ku e verifikova ruajtjen: \[Ne tabelen kerkesat ne Neon.]



\### Prova 2: Rasti 2 · Pranimi përditëson të dy ekranet

\- Hapat dhe vendet para/pas: \[Udhetimi kishte 2 vende te lira. Shoferi pranoi kerkesen dhe numri i vendeve u zvogelua ne 1.]

\- Përsëritja e pranimit dhe prova me 0 vende: \[Pas pranimit, butoni per pranim nuk shfaqej me dhe pas Refresh statusi vazhdoi te ishte "pranuar", me 1 vend te lire. Prova e vecante me 0 vende nuk eshte realizuar ende. Kodi lejon pranimin vetem kur kerkesa eshte ne pritje dhe ka vende te lira.]

\- Çfarë pashë realisht te të dy përdoruesit: \[Shoferi pa statusin "pranuar" dhe 1 vend te lire. Udhetari gjithashtu pa statusin "Pranuar" dhe 1 vend te lire ne faqen e udhetimit. Pas rifreskimit, te dhenat mbeten te njejta.]



\### Prova 3: Rasti 3 · Ndërprerja dhe rilidhja

\- ID-ja e udhëtimit të ri të provës, cila dritare ishte offline dhe si e provova: \[Perdora udhetimin me ID 1. Aktivizova Offline ne DevTools te shfletuesit dhe testova panelin e shoferit dhe faqen e udhetarit.]

\- Pamja e fundit gjatë ndërprerjes: \[ U shfaq mesazhi "Po rilidhemi. Po shfaqet gjendja e fundit e ruajtur." Ne faqen e udhetarit vazhduan te shfaqeshin 1 vend i lire dhe statusi "Pranuar".]

\- Çfarë ndryshoi pas rilidhjes: \[ Ne panelin e shoferit, pas rikthimit te lidhjes, mesazhi u zhduk dhe te dhenat u rifreskuan automatikisht. Ne faqen e udhetarit e verifikova shfaqjen e gjendjes se fundit gjate Offline.]



\## Ku gjendet puna

\[Skedaret kryesore te implementimit:



src/app/actions/kerkesat.ts – dergimi dhe pranimi i kerkesave.



src/app/api/kerkesat/route.ts – leximi i kerkesave per shoferin.



src/app/api/kerkesat/status/route.ts – leximi i statusit te kerkeses per udhetarin.



src/components/DergoKerkesen.tsx – forma per dergimin e kerkeses.



src/components/KerkesatShoferit.tsx – shfaqja dhe sinkronizimi i kerkesave te shoferi.



src/components/DetajetAutomatike.tsx – perditesimi automatik i vendeve dhe statusit te udhetarit.



src/lib/kerkesat.ts – leximi i te dhenave te kerkesave.



src/app/panel/page.tsx – paneli i shoferit.



src/app/udhetimi/\[id]/page.tsx – detajet e udhetimit.



src/app/udhetimi/\[id]/kerkesa/page.tsx – faqja per dergimin e kerkeses.



Tabela kerkesat eshte krijuar ne Neon me lidhje me tabelat udhetimet dhe profilet. Per te parandaluar kerkesa te dyfishta perdoret kufizimi unik per udhetarin dhe udhetimin.



npm run build perfundoi me sukses.] Skedarët kryesorë, rruga e leximit të gjendjes, veprimi i pranimit dhe migrimi/skema. Linku i demonstrimit nëse është publikuar.



\## Prova me kolegun

\[Kete prove nuk e kam realizuar ende me nje koleg dhe nuk kam rezultat per te raportuar. Duhet te testohet me nje llogari tjeter dhe nje veprim te ri ne aplikacion.] Një hyrje tjetër që zgjodhi kolegu, parashikimi im para veprimit, vëzhgimi dhe funksioni që e shpjegon.



\## Çfarë mbetet për përmirësim

\[Mbetet te realizoj proven me 0 vende te lira dhe proven me kolegun. Gjithashtu, duhet te testohet veçmas sjellja e faqes se udhetarit pas rikthimit te lidhjes. Si hap tjeter do te kontrolloj qe te gjitha ekranet te rifreskohen sakte pas çdo ndryshimi te statusit.] Një kufizim real ose rast që nuk punoi dhe hapi i ardhshëm.



\## Ndihma nga AI (Artificial Intelligence – inteligjencë artificiale)

\[AI u perdor per ndihme ne identifikimin dhe rregullimin e gabimeve teknike gjate lidhjes se funksionalitetit me Neon, sinkronizimit te kerkesave dhe testimit te ekranit te shoferit dhe udhetarit. Funksionalitetet i testova vete ne aplikacion me dy llogari te ndara dhe verifikova rezultatet ne Neon.] Çfarë ndihme more dhe si e provove vetë, ose shkruaj: Nuk përdora AI.



\## Pas dorëzimit të parë — përditëso më vonë
Rezultati i kontrollit automatik: 2/2 kontrolle teknike kaluan.

Commit-i i kontrolluar: c7feecf5080d576ac7ff75ab7a9d50bef8e550ad.

Raporti java-10.md u gjet dhe projekti Next.js u kontrollua per pranine e package.json dhe komandave dev dhe build.

Kontrolli automatik nuk e ekzekutoi aplikacionin. Funksionalitetet u testuan manualisht ne shfletues.

Ky seksion mund të mbetet kështu në dorëzimin e parë. Pasi të marrësh përgjigjen, shto linkun e Issue-t, commit-in e kontrolluar dhe çfarë kaloi ose duhet korrigjuar. 2/2 teknikisht nuk provon funksionimin e aplikacionit.