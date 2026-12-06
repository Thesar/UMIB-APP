# Scream Studio - Trigonometry

Perditesuar: 06.12.2026. Eksplorim i lire > tri vale cak > reflektim. Ideja dhe kufijte jane ne HARTA.md; deshmite e provave jane ne PROGRES.md.

## Si provohet

1. Nis `npx.cmd expo start` dhe hape aplikacionin ne Expo Go me SDK 58. Nga faqja kryesore zgjidh Enter Scream Studio, ose nga mesimi Amplitude zgjidh Try it in Scream Studio.
   Zgjidh sin, cos, tan, cot (cotangent/cotang), sec ose csc. Nderrimi i funksionit ndal input-et dhe pastron progresin e sfidave. Ne sfide mbetet funksioni i zgjedhur; per ta nderruar kthehu ne eksplorim.
2. Prek mikrofonin. Leja kerkohet vetem tani. Fol me ze normal, pastaj ndrysho pak nivelin e zerit: A dhe lartesia e grafikut duhet te ndryshojne. Perseritja mbetet e njejte.
3. Provo Phone tilt: mbaje telefonin drejt, prek Start dhe anoje anash. Pozicioni fillestar eshte A = 1.5; rreth 35 grade ne secilen ane mbulojne kufijte 0-3. Use this position as center e kalibron perseri. Ne Manual ka preset 0.75, 1.5, 2.25 dhe +/− me hap 0.25.
4. Ready? Match a wave nis tri sfida: A = 0.75, 2.25, pastaj 1.5. Vija e nderprere lime eshte caku; vija e plote eshte vala e studentit. A duhet te qendroje brenda ±0.20 per 3000 ms pa nderprerje. Shfaqet progresi 0-3 sekonda dhe Wave matched vetem pas mbajtjes se plote. Next target wave nis sfiden tjeter.
5. Largimi nga caku, Pause, input i vjeter/munguar, nderrimi i kontrollit, rikalibrimi, blur/background ose vonesa e kohesit mbi 350 ms e nisin mbajtjen nga zero. Ne perfundim ndalen sensoret dhe ngrihet amplituda reale e mostrimit te fundit. All 3 waves matched e hap reflektimin; nga eksplorimi mund te ruhet edhe nje prove e lire pa sfida. Zgjidh cfare ndryshon kur A rritet dhe shiko shpjegimin per lartesine dhe perseritjen.
6. Shkruaj shpjegimin tend dhe ruaje. Vetem pergjigjja e suksesshme nga Supabase shfaq Saved to your Amplitude notes. Nese kerkesa deshton, fjalet mbeten ne formular dhe mund te provohet perseri.
7. Hap Back to Amplitude & my notes dhe kontrollo formulen e ngrire dhe shpjegimin. Provo edhe pas rihapjes se aplikacionit.

Studio mbetet e hapur per guest. Biblioteka reale dhe ruajtja ne cloud kane nevoje per Supabase ne pune. Kontrollet manuale dhe pyetja funksionojne edhe pa mikrofon.

## Cfare eshte grafiku

Grafiku eshte y = A f(x), ku f eshte funksioni trigonometrik i zgjedhur; nuk eshte forma e regjistrimit te zerit. Niveli relativ i mikrofonit sherben si kontroll per A. Nuk matet pitch-i dhe nuk pretendohet nje matje e kalibruar e nivelit te zerit.

- A kufizohet ne 0-3. Ne 0 grafiku eshte i sheshte vetem aty ku funksioni eshte i percaktuar.
- Intervali i paraqitur ne x eshte gjithmone -2π deri 2π, me te njejten shkalle ne y. Sin/cos kane amplitude A dhe periudhe baze 2π. Tan/cot kane periudhe π; sec/csc kane periudhe 2π. Per kater funksionet e pakufizuara, A quhet shkallezim vertikal, jo amplitude.
- Tan/sec jane te papercaktuara ku cos(x) = 0; cot/csc ku sin(x) = 0. Vijat vertikale me pika tregojne asimptotat. Rruget SVG priten jashte pamjes dhe ndahen mes degeve: nuk vizatohet nje vije permes nje pike te papercaktuar, edhe me A shume te vogel.
- Ne eksplorim, vija e nderprere me A = 1 mbetet si reference. Ne sfide, ajo zevendesohet nga vala cak. Formula dhe vala aktuale ndryshojne bashke; caku mbetet i palevizshem.
- Kodi llogarit energjine RMS te mostrave PCM, e kthen ne nje vlere relative te kufizuar dhe e zbut per nje levizje te qete. UI perditesohet cdo 80 ms, jo per cdo moster audio.

## Mikrofoni dhe privatesia

- Ne iOS/Android perdoret useAudioStream nga expo-audio. Nuk thirren API-te e regjistrimit ne fajll.
- Ne web perdoren getUserMedia dhe nje AudioContext analyser. Hook-u useAudioStream.web i versionit te instaluar kthen stream null, prandaj nuk perdoret per browser.
- Ne web duhet HTTPS ose localhost per lejen e mikrofonit. Nuk lidhet audio me altoparlantin.
- Mostrat perpunohen ne memorie dhe nuk dergohen ne Supabase. Ruhen vetem formula e ngrire, menyra e kontrollit, statusi i sfides dhe shpjegimi i shkruar.
- Pause, largimi nga route, background dhe nderprerjet e input-it i lirojne burimet. Kerkesa e vonuar per leje nuk mund ta rifilloje mikrofonin pasi studenti e ka anuluar. Pas nje minute mikrofoni ndalet dhe mund te niset perseri.
- Per prove ne telefon kontrollo edhe refuzimin e lejes, kthimin ne Home, bllokimin e telefonit dhe kthimin ne aplikacion. Mos e sheno proven si te kryer pa e provuar vertet.

## Ruajtja dhe pronari

Reflektimi ruhet si nje study_notes ne bllokun Amplitude (lesson_id s2), edhe per funksionet e tjera. Teksti ruan emrin e funksionit te zgjedhur, formulen e ngrire, periudhen e tij dhe rezultatin e sfidave. Nuk kerkohet nje tabele ose policy e re; shenimet e vjetra nuk ndryshohen. Gjatesia e shpjegimit kufizohet ne 800 karaktere qe metadata e eksperimentit dhe shpjegimi te futen brenda kufirit 1000.

Formulari perdor ID-ne e pronarit qe nisi ruajtjen. Nderrimi i llogarise pastron gjendjen e formularit. RLS ne databaze mbetet kufiri i sigurise. Formula dhe rezultati i pyetjes nuk japin leje mbi te dhenat.

## Animi i telefonit

expo-sensors DeviceMotion kontrollohet vetem pasi studenti prek Start phone tilt. Leja kerkohet para kontrollit te disponueshmerise, edhe ne web. Nga pershpejtimi total hiqet pershpejtimi linear kur platforma e jep, qe graviteti te mos ngaterrohet me levizjen e dores. Graviteti ne boshtet x/y jep kendin e animit anash; pozicioni fillestar kalibrohet dhe diferenca e kendit normalizohet edhe rreth kufirit -π/π. Matjet merren cdo 40 ms ne refs dhe filtrohen sipas kohes, me nje zone te vogel kunder dridhjeve. Numri A publikohet cdo 100 ms; Reanimated e leviz vijen SVG ne UI thread mes ketyre leximeve. Telefoni i sheshte dhe matjet e pavlefshme nuk kualifikohen per sfide.

Ne mungese te event-eve per pese sekonda, input-i ndalet me nje mesazh. Kur zgjidhet nje kontroll tjeter, Pause, largimi nga route ose background, subscription hiqet. Leja e vonuar nuk mund ta rifilloje pas anulimit. Ne web sensori kerkon nje pajisje me motion API dhe zakonisht HTTPS; ne desktop mund te jete i padisponueshem. Kontrollet manuale mbeten alternative.

Ne telefon duhen provuar: leja e pare dhe refuzimi, animi ne te dy anet, rikalibrimi, telefoni i sheshte, nderrimi tilt/voice, background dhe nje mbajtje reale tresekondeshe. Mos i sheno keto si te verifikuara vetem nga nje test matematikor.

## Fajllat kryesore

- src/app/studio.tsx: hapat explore/match/result dhe fotografimi i gjendjes perfundimtare.
- src/components/studio/StudioControls.tsx: zgjedhja voice/tilt/manual dhe butonat perkates.
- src/components/studio/FunctionPicker.tsx: gjashte funksionet dhe shpjegimi i shkurter.
- src/hooks/use-phone-tilt.ts dhe src/lib/tilt-math.ts: leja, kalibrimi, sensori dhe matematika e animit.
- src/hooks/use-wave-challenge.ts dhe src/lib/studio-challenge.ts: mbajtja e vazhdueshme tresekondeshe dhe reset-et.
- src/hooks/use-voice-session.ts: gjendja e mikrofonit, anulimi, intervali dhe ndalja.
- src/hooks/use-microphone.ts dhe use-microphone.web.ts: lidhja e input-it ne secilen platforme.
- src/lib/wave-math.ts: matematika e grafikut dhe formati i shenimit.
- src/components/studio/StudioResult.tsx: pyetja, shpjegimi dhe ruajtja private.
- assets/branding dhe scripts/generate-brand-assets.mjs: ikona dhe asetet origjinale Screamulus. Asetet mund te rigjenerohen pa sherbim te jashtem. Ikona/splash-i i plote perdoret ne build te aplikacionit; Expo Go kontrollon disa pjese te nisjes.

## Kontrollet

```powershell
node --test scripts/wave-math.test.mjs
npx.cmd tsc --noEmit
npm.cmd run lint
```

Testet kontrollojne lartesine, periudhen, heshtjen, kufijte, kalibrimin e animit, refuzimin e matjeve te pavlefshme, mbajtjen prej tre sekondash dhe reset-et, si dhe formatin/gjatesine e shenimit. Ato nuk zevendesojne sensoret ne nje telefon real ose proven e ruajtjes ne databazen reale.

## Burime zyrtare

- [Expo Audio SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/audio/)
- [SVG ne SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/svg/)
- [Expo Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/)
- [Expo DeviceMotion SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/devicemotion/)
- [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

Zeri dhe animi jane kontrolle alternative per te njejten amplitude, qe studenti te krahasoje te njejtin koncept. AI, kamera, gjenerimi i zerit dhe galeria e performancave nuk jane pjese e ketij iteracioni.
