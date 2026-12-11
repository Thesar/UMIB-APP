# Screamulus · Android dhe Play Store

Zhvilluesi: Thesar. Paketa: `com.thesar.screamulus`. Projekti i ndërtimit: [Expo @thesar/UMIB-APP](https://expo.dev/accounts/thesar/projects/UMIB-APP).

- [Politika publike e privatësisë](https://screamulus-privacy.vercel.app/privacy)
- [Faqja publike për kërkesa fshirjeje](https://screamulus-privacy.vercel.app/delete-account)
- Mbështetja: `thesarforgesupport@gmail.com`
- Asetet për Play: [ikona 512 × 512](release-assets/play-icon.png) dhe [feature graphic 1024 × 500](release-assets/play-feature-graphic.png). Merr të paktën dy pamje të pastra nga aplikacioni i instaluar në Android, p.sh. Studio me grafik dhe rezultati i ngrirë. [Specifikimet e aseteve](https://support.google.com/googleplay/android-developer/answer/9866151)
- Kategoria: Education. Emri: Screamulus. Lloji: App. Çmimi i propozuar për testim dhe publikim: falas.

## Deri më 16 dhjetor

1. Kontrollo që Play Console të mos ketë verifikim të papërfunduar për llogarinë. Krijo aplikacionin Screamulus me paketën e mësipërme dhe plotëso deklaratat që kërkon Console. Emri i paketës bëhet i përhershëm për këtë aplikacion në Play.
2. Ngarko `.aab` e profilit `production` te **Testing → Internal testing**. Për ngarkimin e parë përdor Play Console dhe ndiq ekranin e Play App Signing. Fto fillimisht një ose dy testues të brendshëm. Nga linku i testit, instalo aplikacionin në një Android real dhe kryej kontrollet më poshtë. [Ngarkimi i parë i AAB](https://docs.expo.dev/submit/android-manual/)
3. Plotëso seksionet që shfaq Play Console te App content dhe Store listing. Vendos URL-në e privatësisë dhe URL-në e fshirjes. Deklaro grupmoshat reale, duke dalluar nxënësit nën 18 vjeç nga të rriturit. Kategoria, pyetësori i përmbajtjes, reklamat dhe Data safety duhet të pasqyrojnë versionin që po ngarkohet. Kontrollo shënimet e privatësisë më poshtë.
4. Te **Closed testing**, shto adresat e Google Play të 2 mësuesve të matematikës dhe të paktën 10 nxënësve me Android, me lejet që kërkon shkolla. Fto edhe 2–3 rezervë që në fillim. Përdor listën private të Play Console për adresat. Mbaj në repo vetëm numrat, rolet, datat dhe problemet anonime. Testuesit duhet të hapin linkun me llogarinë e shtuar, të zgjedhin **Become a tester**, ta instalojnë dhe ta provojnë. Testuesit që kalojnë nga internal në closed duhet të dalin nga internal para se të hyjnë në closed. [Udhëzimi për test tracks](https://support.google.com/googleplay/android-developer/answer/9845334)
5. Kontrollo datën reale të opt-in dhe numrin në Console. Për llogaritë personale të reja që e kanë këtë kusht, të paktën 12 persona duhet të qëndrojnë të regjistruar 14 ditë pa ndërprerje para kërkesës për qasje në production. Nëse 12 testuesit hyjnë më 16.12, kontrollo kushtin më 30.12, në të njëjtën orë ose më vonë. Planifiko kohë për shqyrtimin e track-ut dhe për qasjen në production. [Kërkesa për closed test](https://support.google.com/googleplay/android-developer/answer/14151465)

## Ndërtimet

```powershell
npx.cmd --yes eas-cli@latest build --platform android --profile production
npx.cmd --yes eas-cli@latest build --platform android --profile preview
```

`production` krijon AAB për ngarkim në Play Console dhe rrit versionCode. `preview` krijon APK për instalim direkt, p.sh. për demonstrim para se të dalë linku nga Google Play. Që Play të instalojë versionin e vet, hiq APK-në e instaluar direkt nëse firmat nuk përputhen. Ruaj qasjen te llogaria dhe shënimet para çinstalimit, sidomos me një llogari vizitori. [Dallimi AAB / APK](https://docs.expo.dev/build-reference/apk/)

EAS përdor `EXPO_PUBLIC_SUPABASE_URL` dhe `EXPO_PUBLIC_SUPABASE_PUBLISHABLE_KEY` nga mjedisi i profilit. Vlerat publike lokale mbeten në `.env.local`. Mbaj çelësat e firmosjes te EAS dhe kredencialet e databazës/SMTP te ofruesit përkatës.

Para ngarkimit kontrollo target API të AAB-së në Play Console. Për një aplikacion të ri në dhjetor 2026 duhet Android 16, API 36 ose më lart. [Kërkesat për target API](https://support.google.com/googleplay/android-developer/answer/11926878)

## Prova në Android

- Instalo me linkun e Play Internal dhe hape pa Expo Go. Shëno versionCode, pajisjen dhe versionin Android në `PROGRES.md`.
- Nga faqja kryesore hap Amplitude dhe shiko formulën dhe shpjegimin. Provo Studio me mikrofon, anim dhe manual. Fol butë, pastaj pak më fort. Shiko ndryshimin e lartësisë dhe periodën bazë që mbetet e njëjtë. Provo një herë edhe me lejen e mikrofonit të refuzuar.
- Ngrije grafikun, provo një përgjigje të gabuar dhe një të saktë, shkruaj një reflektim pa të dhëna personale, ruaje dhe rihape aplikacionin. Kontrollo se shënimi shfaqet te Amplituda.
- Kryej provën me dy llogari sipas `CHECKOFF-J6.md`. Hape privatësinë në fund të faqes kryesore dhe fshirjen te **Llogaria → Privatësia dhe të dhënat**. Kontrollo që faqet punojnë pa hyrje në llogari. Me një llogari prove të autorizuar, verifiko rrjedhën manuale të fshirjes dhe kontrollo që shënimet e saj u hoqën.

## Privatësia dhe kërkesat e fshirjes

App-i përpunon zërin dhe lëvizjen në pajisje pa i ruajtur ose ngarkuar. Në Supabase ruhen emaili kur lidhet llogaria, identifikuesi i llogarisë dhe shënimet/reflektimet që përdoruesi zgjedh të ruajë. Brevo përdoret për dorëzimin e verifikimit dhe rikthimit të fjalëkalimit. Për Data safety kontrollo emailin, user ID, tekstin e krijuar nga përdoruesi dhe të dhënat teknike që mbledhin shërbimet. Rishiko përjashtimet për përpunuesit e shërbimit sipas përkufizimit të Play Console. Faqja e politikës shpjegon edhe përpunimin lokal. [Politika User Data](https://support.google.com/googleplay/android-developer/answer/10144311) · [Fshirja e llogarisë](https://support.google.com/googleplay/android-developer/answer/13327111)

Thesar kontrollon kutinë e mbështetjes dhe verifikon pronësinë para çdo fshirjeje. Për llogari me email, verifiko që përdoruesi kontrollon adresën e lidhur me llogarinë. Për vizitor, thjesht ID-ja nuk mjafton. Ktheji privatisht një frazë prove të rastësishme dhe kërko ta ruajë përkohësisht si shënim nga sesioni i tij. Në Supabase kontrollo që fraza të jetë te i njëjti `user_id` si referenca. Mos kërko token, fjalëkalim ose kod të hyrjes. Nëse prova mungon, kërko një metodë tjetër të sigurt ose shpjego pse kërkesa nuk mund të përpunohet.

Pas verifikimit dhe konfirmimit të objektit të kërkesës, fshi vetëm llogarinë e kërkuar nga Supabase Auth ose vetëm shënimet e saj. Fshirja e llogarisë nga Auth largon shënimet e atij `user_id` përmes lidhjes `ON DELETE CASCADE`. Kontrollo rezultatin në databazë dhe konfirmoje me përgjigje. Synimi i publikuar është 30 ditë nga verifikimi. Mbaj gjurmë minimale të kërkesës dhe shpjego çdo mbajtje specifike të nevojshme.

## Beta për 23 dhjetor

Organizo një orë me njërin mësues. Përdor provën në [TESTIMI.md](TESTIMI.md). Regjistro tre citate të vërteta anonime dhe tri pengesa të vërejtura në `BISEDAT.md`. Shëno nga një riprodhim, rregullim dhe provë pas rregullimit. Ngarko beta-n e përditësuar në të njëjtin closed track dhe kontrollo që testuesit të mbeten të regjistruar. Përdor skenarin 30-sekondësh në `TESTIMI.md` për të filmuar Studio-n real me një Android testi.
