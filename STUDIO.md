# Scream Studio - Amplitude

Iteracioni i pare: 06.12.2026. Ideja dhe kufijte jane ne HARTA.md; deshmite e provave jane ne PROGRES.md.

## Si provohet

1. Nis `npx.cmd expo start` dhe hape aplikacionin ne Expo Go me SDK 58. Nga faqja kryesore zgjidh Enter Scream Studio, ose nga mesimi Amplitude zgjidh Try it in Scream Studio.
2. Prek mikrofonin. Leja kerkohet vetem tani. Fol me ze normal, pastaj ndrysho pak nivelin e zerit: A dhe lartesia e grafikut duhet te ndryshojne. Perseritja mbetet e njejte.
3. Ne vend te mikrofonit mund te perdoresh butonat A = 1, A = 2, A = 3 dhe +/−. Provo kufijte 0 dhe 3.
4. Sfida kerkon A afer 2 (brenda 0.2) per 700 ms. Kjo eshte afersisht dyfishi i lartesise se grafikut fillestar me A = 1.
5. Freeze & reflect e ndal mikrofonin dhe ngrin vleren aktuale. Zgjidh cfare ndryshon kur A rritet; shiko shpjegimin per lartesine dhe perseritjen.
6. Shkruaj shpjegimin tend dhe ruaje. Vetem pergjigjja e suksesshme nga Supabase shfaq Saved to your Amplitude notes. Nese kerkesa deshton, fjalet mbeten ne formular dhe mund te provohet perseri.
7. Hap Back to Amplitude & my notes dhe kontrollo formulen e ngrire dhe shpjegimin. Provo edhe pas rihapjes se aplikacionit.

Studio mbetet e hapur per guest. Biblioteka reale dhe ruajtja ne cloud kane nevoje per Supabase ne pune. Kontrollet manuale dhe pyetja funksionojne edhe pa mikrofon.

## Cfare eshte grafiku

Grafiku eshte y = A sin(x), jo forma e regjistrimit te zerit. Niveli relativ i mikrofonit sherben si kontroll per A. Nuk matet pitch-i dhe nuk pretendohet nje matje e kalibruar e nivelit te zerit.

- A kufizohet ne 0-3. Ne 0 grafiku eshte i sheshte.
- Domeni eshte gjithmone -2π deri 2π, me te njejten shkalle ne y. Dy ciklet e termit sin(x) nuk ndryshojne kur ndryshon A.
- Vija e nderprere me A = 1 mbetet si reference. Ngjyrat dhe formula ndryshojne bashke me grafikun aktual.
- Kodi llogarit energjine RMS te mostrave PCM, e kthen ne nje vlere relative te kufizuar dhe e zbut per nje levizje te qete. UI perditesohet cdo 80 ms, jo per cdo moster audio.

## Mikrofoni dhe privatesia

- Ne iOS/Android perdoret useAudioStream nga expo-audio. Nuk thirren API-te e regjistrimit ne fajll.
- Ne web perdoren getUserMedia dhe nje AudioContext analyser. Hook-u useAudioStream.web i versionit te instaluar kthen stream null, prandaj nuk perdoret per browser.
- Ne web duhet HTTPS ose localhost per lejen e mikrofonit. Nuk lidhet audio me altoparlantin.
- Mostrat perpunohen ne memorie dhe nuk dergohen ne Supabase. Ruhen vetem formula e ngrire, menyra e kontrollit, statusi i sfides dhe shpjegimi i shkruar.
- Pause, largimi nga route, background dhe nderprerjet e input-it i lirojne burimet. Kerkesa e vonuar per leje nuk mund ta rifilloje mikrofonin pasi studenti e ka anuluar. Pas nje minute mikrofoni ndalet dhe mund te niset perseri.
- Per prove ne telefon kontrollo edhe refuzimin e lejes, kthimin ne Home, bllokimin e telefonit dhe kthimin ne aplikacion. Mos e sheno proven si te kryer pa e provuar vertet.

## Ruajtja dhe pronari

Reflektimi ruhet si nje study_notes per mesimin Amplitude (lesson_id s2). Nuk kerkohet nje tabele ose policy e re. Gjatesia e shpjegimit kufizohet ne 800 karaktere qe metadata e eksperimentit dhe shpjegimi te futen brenda kufirit 1000.

Formulari perdor ID-ne e pronarit qe nisi ruajtjen. Nderrimi i llogarise pastron gjendjen e formularit. RLS ne databaze mbetet kufiri i sigurise. Formula dhe rezultati i pyetjes nuk japin leje mbi te dhenat.

## Fajllat kryesore

- src/app/studio.tsx: hapat explore/result, kontrolli manual dhe sfida.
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

Testet e matematikes kontrollojne lartesine, periudhen, heshtjen, kufijte, vlerat jo te fundme dhe formatin/gjatesine e shenimit. Ato nuk zevendesojne mikrofonin ne nje telefon real ose proven e ruajtjes ne databazen reale.

## Burime zyrtare

- [Expo Audio SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/audio/)
- [SVG ne SDK 58](https://docs.expo.dev/versions/v58.0.0/sdk/svg/)
- [Expo Router](https://docs.expo.dev/versions/v58.0.0/sdk/router/)
- [getUserMedia](https://developer.mozilla.org/en-US/docs/Web/API/MediaDevices/getUserMedia)

Kontrolli me anim i telefonit eshte hapi pasues, me nje parameter te vecante dhe shpjegim te qarte. AI, kamera, gjenerimi i zerit dhe galeria e performancave nuk jane pjese e ketij iteracioni.
