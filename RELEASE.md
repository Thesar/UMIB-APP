# Screamulus · Android dhe Play Store

Zhvilluesi: Thesar. Paketa: `com.thesar.screamulus`. Projekti i ndërtimit: [Expo @thesar/UMIB-APP](https://expo.dev/accounts/thesar/projects/UMIB-APP).

- [Politika publike e privatësisë](https://screamulus-privacy.vercel.app/privacy)
- [Faqja e produktit dhe çmimi](https://screamulus-privacy.vercel.app/)
- [Faqja publike për kërkesa fshirjeje](https://screamulus-privacy.vercel.app/delete-account)
- Mbështetja: `thesarforgesupport@gmail.com`
- Asetet për Play: [ikona 512 × 512](release-assets/play-icon.png) dhe [feature graphic 1024 × 500](release-assets/play-feature-graphic.png). Merr të paktën dy pamje të pastra nga aplikacioni i instaluar në Android, p.sh. Studio me grafik dhe rezultati i ngrirë. [Specifikimet e aseteve](https://support.google.com/googleplay/android-developer/answer/9866151)
- Kategoria: Education. Emri: Screamulus. Lloji: App. Çmimi për testim dhe publikim: **falas**. Mësimet, Studio, regjistrimet dhe shënimet janë falas për vizitorët dhe për llogaritë me email.

## Deri më 16 dhjetor

1. Screamulus është krijuar në Play Console me paketën `com.thesar.screamulus`. Konfirmo **Free** te **Monetize with Play → Products → App pricing** dhe kontrollo statusin e deklaratave para Closed testing. [Çmimi në Play Console](https://support.google.com/googleplay/android-developer/answer/6334373)
2. Internal testing është hapur. Studio me zë dhe anim është provuar në Galaxy A53. Për ta testuar rrethin trigonometrik në Play, duhet një AAB i ri i profilit `production`. Për provën e APK-së së lëndës përdor profilin `preview` dhe kërkoji një testuesi nga një ekip tjetër ta instalojë në telefon. [Linku i Internal testing](https://play.google.com/apps/internaltest/4701318163724554020)
3. Plotëso seksionet që shfaq Play Console te App content dhe Store listing. Vendos URL-në e privatësisë dhe URL-në e fshirjes. Deklaro grupmoshat reale, duke dalluar nxënësit nën 18 vjeç nga të rriturit. Kategoria, pyetësori i përmbajtjes, reklamat dhe Data safety duhet të pasqyrojnë versionin që po ngarkohet. Kontrollo shënimet e privatësisë më poshtë.
4. Te **Closed testing**, shto adresat e Google Play të 2 mësuesve të matematikës dhe të paktën 10 nxënësve me Android, me lejet që kërkon shkolla. Fto edhe 2–3 rezervë që në fillim. Përdor listën private të Play Console për adresat. Mbaj në repo vetëm numrat, rolet, datat dhe problemet anonime. Testuesit duhet të hapin linkun me llogarinë e shtuar, të zgjedhin **Become a tester**, ta instalojnë dhe ta provojnë. Testuesit që kalojnë nga internal në closed duhet të dalin nga internal para se të hyjnë në closed. [Udhëzimi për test tracks](https://support.google.com/googleplay/android-developer/answer/9845334)
5. Kontrollo datën reale të opt-in dhe numrin në Console. Për llogaritë personale të reja që e kanë këtë kusht, të paktën 12 persona duhet të qëndrojnë të regjistruar 14 ditë pa ndërprerje para kërkesës për qasje në production. Nëse 12 testuesit hyjnë më 16.12, kontrollo kushtin më 30.12, në të njëjtën orë ose më vonë. Planifiko kohë për shqyrtimin e track-ut dhe për qasjen në production. [Kërkesa për closed test](https://support.google.com/googleplay/android-developer/answer/14151465)

## Ndërtimet

[APK-ja e Screamulus me rrethin trigonometrik](https://expo.dev/accounts/thesar/projects/UMIB-APP/builds/4ed195fe-dd77-457c-9efb-8c58e7f0d05e) është gati për provën e lëndës. Përdor një telefon tjetër Android për instalimin.

```powershell
npx.cmd --yes eas-cli@latest build --platform android --profile production
npx.cmd --yes eas-cli@latest build --platform android --profile preview
```

`production` krijon AAB për ngarkim në Play Console dhe rrit versionCode. `preview` krijon APK për instalim direkt, p.sh. për demonstrim para se të dalë linku nga Google Play. Që Play të instalojë versionin e vet, hiq APK-në e instaluar direkt nëse firmat nuk përputhen. Ruaj qasjen te llogaria dhe shënimet para çinstalimit, sidomos me një llogari vizitori. [Dallimi AAB / APK](https://docs.expo.dev/build-reference/apk/)

EAS përdor `EXPO_PUBLIC_SUPABASE_URL` dhe `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` nga mjedisi i profilit. Vlerat publike lokale mbeten në `.env.local`. Mbaj çelësat e firmosjes te EAS dhe kredencialet e databazës/SMTP te ofruesit përkatës.

Para ngarkimit kontrollo target API të AAB-së në Play Console. Për një aplikacion të ri në dhjetor 2026 duhet Android 16, API 36 ose më lart. [Kërkesat për target API](https://support.google.com/googleplay/android-developer/answer/11926878)

## Prova në Android

- Instalo APK-në e profilit `preview` për provën e lëndës ose versionin nga Play Internal për provën e track-ut. Hape pa Expo Go dhe shëno burimin e instalimit, versionCode, pajisjen dhe versionin Android në `PROGRES.md`.
- Hap **Rrethi trigonometrik** nga faqja kryesore. Zvarrite pikën te 90°, krahaso me 270° dhe kontrollo shenjën e sinusit. Nga hapi i fundit hap Studio. Provo zërin, animin dhe butonat. Krahaso lartësinë e valës dhe largësinë mes kulmeve kur ndryshon A. Provo edhe me lejen e mikrofonit të refuzuar.
- Ngrije grafikun, provo një përgjigje të gabuar dhe një të saktë, shkruaj një reflektim pa të dhëna personale, ruaje dhe rihape aplikacionin. Kontrollo se shënimi shfaqet te Amplituda.
- Kryej provën me dy llogari sipas `CHECKOFF-J6.md`. Hape privatësinë në fund të faqes kryesore dhe fshirjen te **Llogaria → Privatësia dhe të dhënat**. Kontrollo që faqet punojnë pa hyrje në llogari. Me një llogari prove të autorizuar, verifiko rrjedhën manuale të fshirjes dhe kontrollo që shënimet e saj u hoqën.

## Privatësia dhe kërkesat e fshirjes

Zëri, klipet e përkohshme dhe lëvizja mbeten në pajisje. Në Supabase ruhen emaili kur lidhet llogaria, identifikuesi i llogarisë dhe shënimet/reflektimet që përdoruesi zgjedh të ruajë. Brevo përdoret për dorëzimin e verifikimit dhe rikthimit të fjalëkalimit. Për Data safety kontrollo emailin, user ID, tekstin e krijuar nga përdoruesi dhe të dhënat teknike që mbledhin shërbimet. [Politika User Data](https://support.google.com/googleplay/android-developer/answer/10144311) · [Fshirja e llogarisë](https://support.google.com/googleplay/android-developer/answer/13327111)

Thesar kontrollon kutinë e mbështetjes dhe verifikon pronësinë para çdo fshirjeje. Për llogari me email, verifiko që përdoruesi kontrollon adresën e lidhur me llogarinë. Për vizitor, thjesht ID-ja nuk mjafton. Ktheji privatisht një frazë prove të rastësishme dhe kërko ta ruajë përkohësisht si shënim nga sesioni i tij. Në Supabase kontrollo që fraza të jetë te i njëjti `user_id` si referenca. Mos kërko token, fjalëkalim ose kod të hyrjes. Nëse prova mungon, kërko një metodë tjetër të sigurt ose shpjego pse kërkesa nuk mund të përpunohet.

Pas verifikimit dhe konfirmimit të objektit të kërkesës, fshi vetëm llogarinë e kërkuar nga Supabase Auth ose vetëm shënimet e saj. Fshirja e llogarisë nga Auth largon shënimet e atij `user_id` përmes lidhjes `ON DELETE CASCADE`. Kontrollo rezultatin në databazë dhe konfirmoje me përgjigje. Synimi i publikuar është 30 ditë nga verifikimi. Mbaj gjurmë minimale të kërkesës dhe shpjego çdo mbajtje specifike të nevojshme.

## Beta për 23 dhjetor

Organizo një orë me njërin mësues. Përdor provën në [TESTIMI.md](TESTIMI.md). Regjistro tre citate të vërteta anonime dhe tri pengesa të vërejtura në `BISEDAT.md`. Shëno nga një riprodhim, rregullim dhe provë pas rregullimit. Ngarko beta-n e përditësuar në të njëjtin closed track dhe kontrollo që testuesit të mbeten të regjistruar. Përdor skenarin 30-sekondësh në `TESTIMI.md` për të filmuar Studio-n real me një Android testi.
