# Screamulus · Pitch 4 minuta

## 0:00–0:40 · Problemi

Përshëndetje, jam Thesari. Kur mësojmë matematikë, shpesh e dimë formulën përmendësh, por nuk e kuptojmë çka ndodh me grafikun e saj. Për shembull, çfarë ndryshon kur nga sinusi kalojmë te dyfishi i sinusit? Një student mund të mendojë se vala përsëritet më shpesh, edhe pse në këtë rast ajo vetëm rritet në lartësi. Këtë problem e kam hasur vetë gjatë mësimit. Me Screamulus dua ta bëj këtë lidhje të dukshme dhe të lehtë për t'u provuar.

## 0:40–1:20 · Zgjidhja

[Hape faqen kryesore dhe rrethin trigonometrik.]

Screamulus është aplikacion falas për nxënës dhe studentë që duan ta kuptojnë trigonometrinë. Ka gjashtë hapa interaktivë për rrethin njësi, radianët, sinusin, kosinusin dhe funksionet e tjera trigonometrike. Këtu mund ta lëviz pikën në rreth. Për shembull, te 90 gradë, sinusi është 1 dhe kosinusi është 0. Te 270 gradë, sinusi bëhet minus 1. Grafiku e lidh këtë pikë me valën. Mësimet janë në shqip dhe anglisht.

## 1:20–2:30 · Demonstrimi live

[Hape Studio, zgjidh sin dhe nis mikrofonin ose animin. Ndrysho A, pastaj ngrije grafikun.]

Në Scream Studio kemi formulën y = A sin(x). Tani unë mund ta ndryshoj A duke folur, duke anuar telefonin ose duke përdorur butonat. Kur A kalon nga 1 në 2, kulmi i valës bëhet dy herë më i lartë. Largësia mes kulmeve mbetet e njëjtë, prandaj perioda bazë është 2π. Mund ta provoj edhe me kosinusin ose tangjenten. Për tangjenten A është shkallëzim vertikal, sepse funksioni nuk ka amplitudë të fundme.

[Ngrije grafikun, zgjidh përgjigjen e pyetjes dhe shkruaj një reflektim të shkurtër. Shtyp Explain with AI.]

Pas eksperimentit, aplikacioni më kërkon ta shpjegoj vëzhgimin tim dhe të bëj një parashikim numerik. Mund të kërkoj një shpjegim nga AI. Nëse interneti nuk punon ose kufiri falas është arritur, udhëzuesi lokal më jep shpjegimin matematikor. Reflektimin mund ta ruaj si shënim privat.

## 2:30–3:20 · Si është ndërtuar

Aplikacioni është ndërtuar me React Native, Expo dhe TypeScript. Supabase ruan mësimet, llogaritë dhe shënimet private. Çdo përdorues ka qasje vetëm në shënimet e veta, me rregulla RLS në databazë. Zëri dhe animi përpunohen në telefon. Cloudflare Workers AI merr vetëm funksionin, vlerën e A dhe gjuhën; çelësi i shërbimit nuk gjendet në aplikacion. Kontrolli numerik bëhet lokalisht. Versioni 6 është publikuar në Internal testing dhe 30 testet automatike kanë kaluar.

## 3:20–4:00 · Përdorimi dhe hapi tjetër

Screamulus mund të përdoret pa pagesë dhe pa email. Synimi është të ndihmojë nxënësit të kuptojnë një koncept përmes eksperimentit. Tani hapi im kryesor është testimi me nxënës dhe mësues të matematikës, për të parë ku ngecin dhe nëse pas provës mund ta shpjegojnë lidhjen mes formulës dhe grafikut me fjalët e veta. Nga këto prova do të përmirësoj mësimet dhe mënyrën e përdorimit. Faleminderit!

## Para prezantimit

- Provoje në telefonin tënd dhe në telefonin e një kolegu. Mbaje kontrollin manual në dispozicion për demonstrimin.
- Trego vetëm numrat, citatet dhe përmirësimet nga provat reale. Përditëso pjesën e fundit me dëshminë e mbledhur para Demo Day.
- Provoje me kronometër dhe lëre demonstrimin të zërë rreth 70 sekonda.
