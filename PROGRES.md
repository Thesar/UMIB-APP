# Progresi - Screamulus

## Mësimet dhe Studio

- Agjenti shtoi 18 ushtrime me zgjidhje në gjashtë mësime, sqarime në rrethin njësi, shënimin tg/ctg dhe udhëzime gjatë sfidës. Materialet orientuese janë [Matematika 11](https://edu.kren-ks.eu/local/krenhub/course.php?id=671) dhe [Analiza](https://edu.kren-ks.eu/local/krenhub/course.php?id=646).
- Kaluan 32 teste, lint, TypeScript dhe eksporti web. Në shfletues 360 px u provuan mësimi i amplitudës nga Supabase me riprovim, sfida manuale 3 s dhe pamja shqip.
- Vijon prova me zë dhe anim në Android dhe shqyrtimi i ushtrimeve nga dy mësues.

Perditesuar: 29.12.2026. Provat e meparshme mbeten prova te datave te tyre.

## Play Console dhe Demo Day - 29.12.2026

- Play Console: 11/12 hapa të konfigurimit të Screamulus janë plotësuar, përfshirë listing-un (ikonë, grafikë dhe 4 pamje të aplikacionit në shfletues), Data safety, privatësinë, kontaktin dhe vlerësimin PEGI 3/Everyone. Mbetet konfirmimi i statusit tregtar nga pronari.
- Closed testing - Alpha: versioni 1.0.0 (6) është ruajtur me shënime të release-it, 178 vende/rajone dhe email për feedback. Kontrolli i release-it pati vetëm paralajmërimin për mungesën e testuesve. Ende nuk është dërguar për shqyrtim; 0 testues janë opt-in. Duhen lista e testuesve dhe konfirmimi i statusit tregtar.
- [Videoja Remotion](demo-video/Screamulus-Demo.mp4) është 75 sekonda, me titra shqip dhe pamje nga aplikacioni në shfletues. [Pitch-i 4-minutësh](PITCH-DEMO.md) është përgatitur. Prova me kronometër, demonstrimi i sensorëve në telefon dhe testimi nga nxënësit/mësuesit mbeten për t'u bërë.

## Kontrolli i statusit - 28.12.2026

- Play Console konfirmon versionin 1.0.0 (6) aktiv në Internal testing, të disponueshëm për testuesit që nga 13.12.2026. Closed testing ka 0 testues të regjistruar dhe 12 hapa të konfigurimit të dyqanit për t'u plotësuar. Prova e versionit 6 në telefon mbetet e pakonfirmuar.
- StudentHub ka 4/4 dorëzime dhe asnjë detyrë të re për dorëzim. Kaluan lint, TypeScript dhe 30 teste. API-ja e AI-së dhe leximi i mësimeve u përgjigjën me sukses; leximi i shënimeve pa llogari u refuzua. Faqet publike u hapën.
- Më 30.12 kërkohet APK i instaluar në telefonin e një ekipi tjetër. Më 06.01.2027 kërkohet video 60–90 sekonda me Remotion dhe prova e pitch-it 4-minutësh. Demo Day është më 13.01.2027. [Plani](https://artifacts.agonbajgora.com/s/V5rlkg6yvdJqqCGJlpr-o1WZKnnPVvBHopCHDgpTh_Y/javet.html)

## Përditësimi Android 1.0.0 (6) - 13.12.2026

- Sipas raportimit të Thesarit, versioni në Play Internal testing është 1.0.0 (5). [Build-i i versionit 6](https://expo.dev/accounts/thesar/projects/UMIB-APP/builds/6487f6f2-30d8-4d3e-ae60-456b25733fa2) përmban rrethin trigonometrik dhe shpjegimin me AI me rikthim te udhëzuesi lokal. Kaluan lint, TypeScript dhe 30 teste.
- AAB i versionit 6 kaloi verifikimin e firmës, përputhjen e certifikatës me versionin 5 dhe gjenerimin e APK-ve për konfigurim ARM64/Android 12. U verifikuan URL-ja e AI-së, butoni dhe mesazhi i rikthimit te udhëzuesi lokal në paketë. Ngarkimi në Internal testing dhe prova në telefon presin konfirmim nga Play Console dhe testuesi.

## Shpjegimi me AI nga serveri - 13.12.2026

- Agjenti vendosi shpjegimin opsional në Cloudflare Workers Free me kufi prej 200 kërkesash në ditë. Në aplikacion dhe në Expo ruhet vetëm URL-ja publike. Kërkesa përmban funksionin, A dhe gjuhën; shënimet, llogaria dhe regjistrimet mbeten jashtë saj. Politika publike e privatësisë është përditësuar.
- API-ja dha shpjegim real në shqip dhe shfletuesi me gjerësi 320 px dha shpjegim real në anglisht. Në të njëjtën provë, përgjigjja 429 dhe ndërprerja e rrjetit shfaqën shpjegimin lokal. Kaluan 30 teste, lint, TypeScript dhe eksporti i paketave web/Android. Prova në aplikacionin e instaluar në telefon mbetet për t'u bërë.

## Kriteret e lëndës dhe afatet e dhjetorit

- **Deri më 16.12.** `eas.json`, paketa Android, Internal testing dhe prova e Studio-s në Galaxy A53 janë gati. [Faqja e produktit](https://screamulus-privacy.vercel.app/) shënon çmimin falas; [privatësia](https://screamulus-privacy.vercel.app/privacy) mbulon mikrofonin, shënimet dhe vizitorët. Mbetet të konfirmohet hyrja e 12 testuesve në Closed testing, përfshirë 2 mësues matematike dhe nxënës gjimnazi, për 14 ditë.
- **Deri më 23.12.** [Prova në orën e matematikës](TESTIMI.md) lidh rrethin njësi me Studio-n. Ora, 3 citatet e nxënësve në `BISEDAT.md`, 3 rregullimet nga prova dhe videoja 30-sekondëshe mbeten për t'u bërë.
- **Semestri.** Repo është publik. Supabase ktheu një mësim publik dhe refuzoi leximin e shënimeve pa llogari. Dëshmia e instalimit të APK-së së re në telefonin e një ekipi tjetër, 10 përdorues aktivë në secilën nga javët 10–12, videoja 60–90 sekonda me Remotion dhe pitch-i 4-minutësh mbeten për t'u konfirmuar ose përfunduar. Demo Day është më 13.01.2027. [Plani i projektit](https://artifacts.agonbajgora.com/s/V5rlkg6yvdJqqCGJlpr-o1WZKnnPVvBHopCHDgpTh_Y/projekti.html)
- **APK dhe çmimi.** Agjenti ndërtoi [APK-në me rrethin trigonometrik](https://expo.dev/accounts/thesar/projects/UMIB-APP/builds/4ed195fe-dd77-457c-9efb-8c58e7f0d05e) dhe verifikoi firmën. Lint, TypeScript dhe 27 teste kaluan. Të gjitha veçoritë e aplikacionit janë falas; çmimi në Play Console mbetet për t'u konfirmuar. Hapi i radhës është instalimi në telefonin e një ekipi tjetër.

## Rrethi trigonometrik - 12.12.2026

- Agjenti shtoi gjashtë hapa në shqip dhe anglisht me rreth të lëvizshëm, grafikë të lidhur dhe ushtrime me përgjigje. Përmbajtja origjinale mbështetet te [KREN Kosova · Matematika 11](https://edu.kren-ks.eu/local/krenhub/course.php?id=671) dhe [modelet e Maturës](https://masht.rks-gov.net/wp-content/uploads/2022/05/programi-orientues-dhe-modele-te-pyetje-per-provimin-e-matures-shteteror_1.pdf#page=178).
- Prova në Chrome me gjerësi 320 px dhe pa rrjet verifikoi lëvizjen e pikës, vlerat e sakta, ndërrimin e gjuhës dhe ushtrimet. Hapi tjetër është prova e prekjes në telefon.

## Mikrofoni dhe animi ne Android - 12.12.2026

- Ne Galaxy A53, build-i i instaluar e kthente kontrollin ne pauze gjate nisjes. Agjenti ndryshoi rrjedhen e lejes se mikrofonit, formatin e audios ne Android dhe leximin e animit nga akselerometri.
- [AAB 1.0.0 (5)](https://expo.dev/accounts/thesar/projects/UMIB-APP/builds/8ba0f826-e1ee-416d-a72b-4eff82f780e4) kaloi verifikimin e firmes, manifestit dhe gjenerimin e APK-ve per konfigurim ARM64/Android 12. Lint, TypeScript dhe 24 teste kaluan.
- Pas perditesimit, Thesar raportoi se mikrofoni dhe animi tani punojne ne Galaxy A53. Degjimi i klipit ne telefon mbetet per t'u konfirmuar vecmas.

## Regjistrimi ne tri nivele - 12.12.2026

- Agjenti e lidhi klipin me nivelin. Perputhja e vales e ndal regjistrimin. Klipi i nivelit te trete degjohet edhe ne rezultat.
- Chrome me audio sintetike verifikoi regjistrimin, ndaljen dhe degjimin ne te tri nivelet. Lint, TypeScript dhe 23 teste kaluan.
- Faqet e privatesise dhe fshirjes jane online. Supabase ktheu nje mesim publik. Prova e build-it ne Android, testuesit per Closed testing dhe puna me nxenes mbeten per t'u konfirmuar.
- [AAB 1.0.0 (4)](https://expo.dev/accounts/thesar/projects/UMIB-APP/builds/a61e5ea9-d274-44e5-a69a-f987fbfaa81d) u nenshkrua dhe kaloi verifikimin. Bundletool krijoi APK-te per nje konfigurim ARM64/Android 12. Expo Submit kerkoi nje kredencial per Play dhe ngarkimi nuk u krye. Ne Galaxy A53, testuesi arriti te butoni Install per versionin 3, por Google Play dha gabim.

## Regjistrimi i zerit ne Studio - 11.12.2026

- Agjenti shtoi regjistrimin, degjimin dhe fshirjen e nje klipi deri ne nje minute. Grafiku leviz gjate regjistrimit. Klipi mbetet ne pajisje dhe politika publike e privatesise u perditesua ne dy gjuhe.
- Chrome me audio sintetike verifikoi regjistrimin, degjimin pas ngrirjes se grafikut dhe pastrimin e klipit. Prova ne telefon mbetet hapi i radhes para nje build-i te ri ne Play.

## Pergatitja per Android dhe Play Store - 11.12.2026

- Thesar konfirmoi se punon vetem dhe mund te rekrutoje 12 persona. Rekrutimi, opt-in dhe prova ne klase ende nuk jane konfirmuar.
- U konfigurua paketa `com.thesar.screamulus` dhe projekti Expo `@thesar/UMIB-APP`. Profili `production` krijon AAB per Play, ndersa `preview` krijon APK per instalim direkt. Ne te dy mjediset u ngarkuan vetem dy vlerat publike te Supabase.
- U publikuan [privatesia](https://screamulus-privacy.vercel.app/privacy) dhe [kerkesat e fshirjes](https://screamulus-privacy.vercel.app/delete-account) ne shqip dhe anglisht. Te dy URL-te kthyen HTTP 200 pa hyrje ne llogari. Linket gjenden ne aplikacion dhe kerkesa e fshirjes eshte manuale me email te mbeshtetjes. Nuk u fshi asnje llogari apo shenim gjate proves.
- U pergatiten [hapat e Play Console](RELEASE.md) dhe [prova me nxenes](TESTIMI.md).
- U gjeneruan ikona 512 × 512 dhe feature graphic 1024 × 500 ne `release-assets/`. TypeScript, lint dhe 21 kontrolle kaluan.
- U bllokuan lejet e panevojshme Android per storage dhe overlay. Android Auto Backup u caktivizua per te dhenat lokale te aplikacionit, perfshire sesionet e vizitorit.
- Agjenti publikoi AAB 1.0.0 (3) me Target SDK 36 ne Internal testing. Play Console e shfaq testin aktiv me nje adrese te autorizuar. Hapi tjeter eshte [instalimi nga Google Play](https://play.google.com/apps/internaltest/4701318163724554020) ne nje Android real dhe mbledhja e 12 testuesve per Closed testing.

## Vazhdimi: ekrane te vogla dhe hyrja Explore - 08.12.2026

- Agjenti zevendesoi ekranin e vjeter te shembullit Expo te /explore me ridrejtim te /studio. Lidhjet e vjetra tani hapin eksperimentin e Screamulus ne gjuhen e zgjedhur.
- Header-i dhe filtrat ne faqen kryesore mund te kalojne ne rresht te ri. Teksti i butonave ne Studio, rezultat, trajner dhe hyrjen nga mesimi mund te mbeshtillet pa e shtyre ikonen jashte butonit.
- Ne shfletues 320 × 740, me shqipen e ruajtur: faqja kryesore, ridrejtimi Explore, te tri sfidat manuale me mbajtje 3-sekondeshe, rezultati, udhezuesi, mesimi Amplitude dhe hyrja ne llogari funksionuan. Matja e kufijve te butonave, lidhjeve dhe fushave nuk gjeti kontrolle jashte gjeresise se ekranit ne ekranet e kontrolluara. Butoni perfundimtar i sfides u shfaq ne dy rreshta. Console e fundit nuk kishte gabime ose paralajmerime.
- Preview fillimisht pati gabimin Metro "Requiring unknown module 939". U ndal vetem procesi i ketij projekti dhe u rinis me --clear; pas rindertimit serveri dha HTTP 200 dhe aplikacioni u hap. Nuk u ndryshuan versionet e paketave apo databaza.
- Typecheck, lint dhe 21 testet ekzistuese kaluan. Nuk u shtuan teste per CSS/stile te thjeshta. Prova fizike e teksteve ne Expo Go mbetet per ekipin; keto jane prova shfletuesi.

## Shqip/anglisht dhe feedback i pergjigjeve - 08.12.2026

- Agjenti ndau gjendjen e pergjigjeve nga teksti i perkthyer: pergjigjja e gabuar ne pyetjen e grafikut dhe ne parashikimin numerik tani shfaqet me te kuqe dhe ×; e sakta ka cyan dhe checkmark.
- U shtuan LanguageProvider, fjalori lokal shqip dhe butoni SQ/EN ne krye. Zgjedhja ruhet me AsyncStorage ekzistues, pa varesi te reja ose sherbim perkthimi. UI-ja e bibliotekes, gjashte mesimet ekzistuese, Studio, trajneri dhe ekranet e llogarise kane perkthim. Formulat, te dhenat e pronarit dhe filtrat e databazes nuk varen nga gjuha. Shenimet e studentit dhe metadata e ruajtur mbeten ne formatin origjinal. Tekst i ri i panjohur nga databaza mbetet siç merret; deshtimi i leximit mbetet gabim me riprovim.
- Ne shfletues me pamje 390 × 844: shqipja mbeti pas reload-it; filtri Analize matematike shfaqi tri mesime reale; u hap mesimi Amplitude me shpjegimin shqip. Ne cot me A = 1.50 u verifikuan pergjigjja e gabuar e kuqe, pergjigjja e sakte cyan, udhezimi shqip dhe parashikimi i gabuar/sakte (perfshire presjen dhjetore). Nderrimi SQ/EN ruajti zgjedhjen, reflektimin dhe vleren e parashikimit.
- Ruajtja e reflektimit shqip u konfirmua nga Supabase dhe teksti u rilexua i pandryshuar ne shenimet e Amplitude. U kontrolluan hyrja, regjistrimi, validimi i emailit te pavlefshem dhe ekrani i rikthimit te fjalekalimit ne shqip; nuk u dergua email prove dhe nuk u ndryshuan kredenciale. Console e shfletuesit nuk kishte gabime ose paralajmerime ne fund te proves.
- Kontrollet: typecheck dhe lint kaluan; 21 teste kaluan per matematiken, coach-in, pronarin, perkthimet dhe parashikimet ne te dy gjuhet. Eksporti iOS/Hermes kaloi (1762 module); ky eshte bundle, jo build i nenshkruar ose prove ne pajisje. Prova fizike e ketij ndryshimi ne Expo Go mbetet hapi tjeter; prova e shfletuesit nuk eshte prove telefoni.

## Trajneri udhezues pa kosto API - 08.12.2026

- Ekipi kerkoi trajnerin ne rezultat, pastaj zgjodhi te shmange kostot e API-se. U ndertua Your graph coach me etiketen GUIDED · WORKS OFFLINE: shpjegim i formules se ngrire, sugjerim per reflektimin dhe nje parashikim numerik me riprovim. Nuk u konfigurua ose thirr nje model AI dhe nuk ka API key/kosto API. Kerkesa e semestrit per AI nga serveri mbetet e planifikuar.
- Agjenti perdori te njejtin funksion dhe A qe shihen ne grafik, me trajtim te 0, 1, zvogelimit dhe zmadhimit. Per funksionet e pakufizuara ruhet dallimi mes shkallezimit vertikal dhe amplitudes. Sugjerimet njohin vetem tema te permendura dhe nuk e vleresojne prozen si te sakte. Kontrolli numerik ndjek formulen ne nje pike te percaktuar dhe pranon presjen dhjetore.
- Formulari lokal dhe trajneri nuk presin Supabase. Save nis ose rikthen guest-in nga auth queue dhe kontrollon pronarin; drafti ruhet gjate krijimit te pare te guest-it. Nderrimi ose dalja nga nje pronar ekzistues pastron formularin/trajnerin. Nuk ndryshuan RLS, skema e databazes, llogarite me email ose permbajtja e shenimeve te vjetra.
- Ne browser 390 px, me konfigurimin e backend-it perkohesisht bosh vetem ne procesin e proves, reflektimi dhe trajneri punuan; parashikimet e gabuara/sakta u trajtuan dhe deshtimi i Save e la tekstin e udhezimin te paprekur. Ndryshimi i reflektimit fshehu sugjerimin e vjeter. Kjo prove simuloi mungesen e backend-it, jo Airplane Mode ne telefon.
- Pas rikthimit te serverit normal, ne nje origin lokal te fresket u provua ruajtja nga guest-i i pare. Teksti dhe trajneri mbeten te hapur gjate krijimit te sesionit; u konfirmua INSERT dhe shenimi me y = 1.50 cot(x) u rilexua pas reload-it te plote. U korrigjua edhe formati i eksplorimit te lire qe te mos shpike nje cak A = 2 ose te nenkuptoje nje sfide te deshtuar. Me te njejtin guest u provua edhe A = 0 per cotangent: trajneri ruajti pikat e papercaktuara dhe kuptimin e periudhes baze; shenimi i ri u ruajt dhe u rilexua me etiketen Free exploration.
- Te 18 testet kaluan: matematika ekzistuese, gjashte funksionet, udhezimi, parashikimet, kufijte dhe kalimet e pronarit. Lint dhe typecheck kaluan. Eksporti i bundle-it iOS me Hermes kaloi ne .expo/verify-coach-ios; ky eshte kontroll paketimi, jo build i nenshkruar. Prova e re ne telefon ende nuk eshte konfirmuar.

## Gjashte funksionet trigonometrike - 06.12.2026

- Me kerkesen pasuese te ekipit u shtuan sin, cos, tan, cot (cotang/cotangent), sec dhe csc ne eksplorim. Zeri, animi i permiresuar dhe kontrollet manuale punojne mbi te njejtin A te funksionit te zgjedhur. Nderrimi i funksionit ndal input-et dhe pastron progresin e sfidave; sfidat perdorin te njejtin funksion.
- Sin/cos e emertojne A si amplitude. Per tan/cot/sec/csc perdoret shkallezim vertikal, pasi nuk kane amplitude te fundme. Tan/cot tregojne periudhen baze π, te tjerat 2π. Asimptotat shenohen dhe deget SVG nderpriten te polet ose jashte pamjes, pa lidhje te rreme permes pikave te papercaktuara, edhe ne A = 0 ose shume te vogel.
- Rezultati dhe teksti i ruajtur mbajne funksionin e zgjedhur, formulen, periudhen e sakte dhe numrin e sfidave. Shenimet perdorin te njejten tabele private study_notes ne bllokun Amplitude (s2); nuk u ndryshuan databaza, RLS ose shenimet e vjetra.
- Ne shfletues 390 px u hapen te gjashte funksionet. U provuan tri sfidat me cotangent, shpjegimi per shkallezimin vertikal dhe ruajtja. Pas reload-it te plote, Supabase ktheu shenimin me y = 1.50 cot(x), periudhe π dhe rezultat 3/3. Console mbeti pa gabime/paralajmerime.
- Te 11 testet kaluan: vlerat/periudhat e gjashte funksioneve, polet, deget pa kalime permes asimptotave, kufijte, formatimi i shenimit, mbajtja tresekondeshe dhe animi/filtri. Typecheck dhe lint kaluan; eksporti i bundle-it iOS me Hermes kaloi ne .expo/verify-trig-ios. Ky eshte kontroll paketimi dhe jo build i nenshkruar.
- Ekipi kishte konfirmuar ne telefon se animi i permiresuar ishte "much better" para shtimit te funksioneve te tjera. Gjashte funksionet dhe sfidat e tyre u provuan ketu ne shfletues dhe matematikisht; nuk pretendohet nje prove fizike e te gjithe funksioneve ne telefon.

## Eksplorimi, sfidat dhe animi - 06.12.2026

- Me kerkesen e ekipit Studio u nda ne eksplorim te lire, perputhje te tri valeve dhe reflektim. Eksplorimi krahason A te ndryshme me nje reference A = 1. Sfida tregon nje vale cak te nderprere me A = 0.75, 2.25 dhe 1.5; secila kerkon tre sekonda te vazhdueshme brenda ±0.20.
- U shtuan progresi i mbajtjes, reset-i kur vala largohet nga caku, kur input-i nderpritet/eshte i vjeter, kur nderrohet kontrolli ose kalibrimi dhe kur aplikacioni kalon ne background. Nje interval i vonuar mbi 350 ms nuk numeron kohe te munguar. Perfundohet me amplituden reale te fundit dhe ndalen sensoret; reflektimi ruan edhe numrin e valeve te perfunduara.
- U shtua expo-sensors sipas SDK 58. Phone tilt kerkon leje vetem nga Start, kalibron telefonin drejt ne A = 1.5, ndjek animin anash dhe ka rikalibrim, Pause, anulim dhe fallback manual. Matjet e sheshta/te pavlefshme nuk numerohen dhe subscription hiqet ne largim/background/nderrim input-i. Nuk ka upload te levizjes.
- Ne proven e pare ekipi raportoi se animi punonte, por levizja ishte e rende dhe me nderprerje, vecanerisht me Phone tilt. Agjenti e ndryshoi marrjen e matjeve ne 25 Hz ne refs, hoqi pershpejtimin linear te dores dhe shtoi filter sipas kohes. UI numerike perditesohet ne 10 Hz, ndersa vija SVG animohet me Reanimated ne UI thread. Pas reload-it, ekipi e pershkroi animin ne telefon si "much better". Ky eshte konfirmim i raportuar i rrjedhshmerise; nuk u raportua vecmas perfundimi i tri sfidave me sensor ne telefon.
- Ne shfletues me gjeresi 390 px u provuan eksplorimi, tri valet cak, reset-i pas largimit dhe perfundimi pas tre sekondave. U ruajt nje reflektim testues me y = 1.50 sin(x), cak A = 1.5 dhe rezultat 3/3; pas reload-it te plote u rilexua nga detaji i Amplitude ne Supabase. Pas ndryshimit te animacionit u provua perseri nje sfide dhe vlera e progresit per lexues ekrani. Console ishte pa gabime/paralajmerime.
- Te tete testet e matematikes, mbajtjes, kalibrimit, filtrit dhe kufirit te shenimit kaluan, bashke me lint dhe typecheck pas ndryshimeve perfundimtare. Eksporti i bundle-it iOS me Hermes perfundoi me sukses ne .expo/verify-tilt-ios; ky eshte kontroll paketimi, jo APK ose build i nenshkruar. Provat e shfletuesit dhe testet nuk jane zevendesim per provat e plota me sensor ne telefon ose check-off ne klase.

## Amplitude Studio - 06.12.2026

- Me kerkesen e ekipit u ndertua hyrja e re ne Scream Studio, grafiku y = A sin(x), input-i me mikrofon dhe butonat manuale. Grafiku perdor shkalle fikse, A nga 0 ne 3 dhe dy cikle ne domenin -2π deri 2π.
- U shtua sfida per A afersisht 2, ngrirja e grafikut, pyetja per lartesine/perseritjen dhe formulari per shpjegimin personal. Ruajtja perdor study_notes per s2 dhe kontrollin ekzistues te pronarit.
- Audio perpunohen vetem ne pajisje me PCM ne native dhe Web Audio ne shfletues. Nuk krijohen fajlla audio dhe nuk ka upload audio. Mikrofoni kerkohet vetem me veprim te studentit dhe ndalet kur largohet nga ekrani ose aplikacioni kalon ne background.
- U krijuan identiteti grafik Screamulus, shenja S, ikonat, splash-i dhe faqja e re me rrjete grafiku dhe ngjyra vjollce/cyan. Ne Expo Go, pamja e ikones/splash-it varet nga host-i; konfigurimi i plote perdoret ne nje build te aplikacionit.
- Ne shfletues me gjeresi telefoni u provuan kufijte 0/3, ndryshimi i A, sfida, rezultati i ngrire dhe pergjigjet e sakta/gabuara. Kater testet e matematikes dhe formatit te shenimit kaluan. Lint dhe typecheck kaluan pas ndryshimeve perfundimtare; pas restart-it te serverit nuk kishte gabime ose paralajmerime ne console.
- Ekipi raportoi nga telefoni se grafiku dhe A duket se reagojne ndaj zerit. Agjenti nuk kontrolloi fizikisht mikrofonin ose nderprerjet ne telefon.
- Gjate proves se ruajtjes u zbulua se projekti Supabase ishte i pauzuar (endpoint-i nuk zgjidhej ne DNS). Pas paralajmerimit te panelit, pronari miratoi shprehimisht rikthimin ne gjendjen kur projekti ishte pauzuar. Pas Resume, prova live e API-se kaloi me dy llogari guest: secila ruan/lexon vetem te vetat, INSERT me pronar te tjetrit refuzohet dhe sesioni i rikthyer e gjen shenimin.
- Ne UI te Studio-s u ruajt nje reflektim i shenuar Studio verification me formulen e ngrire y = 2.00 sin(x); u shfaq konfirmimi vetem pas pergjigjes se databazes. Pas restart-it te serverit dhe reload-it te plote, detaji i Amplitude e rilexoi nga Supabase te njejten formule, gjendjen e sfides dhe shpjegimin. Restart-i zgjidhi nje gabim cache te moduleve te serverit te zhvillimit ne web.
- Kontrolli me anim mbetet hapi pasues. Ky iteracion nuk shton kamere, njohje grafiku, gjenerim zeri ose AI.

## J6 - pergatitja me 11.11.2026

- U riprodhuan dy gabimet e raportuara nga profesori duke kontrolluar kodin pa expo-env.d.ts dhe pa types te gjeneruara ne .expo: TS2307 per animated-icon.module.css dhe TS2882 per global.css.
- U shtua src/types/expo.d.ts ne Git qe ngarkon deklarimet zyrtare expo/types edhe para nisjes se Expo-s. Kontrollet e TypeScript mbeten aktive. Kontrolli normal, kontrolli pa fajllat e gjeneruar dhe lint kaluan.
- Ne panelin real te Supabase u kontrollua study_notes: RLS eshte aktiv, ekzistojne vetem SELECT dhe INSERT per authenticated, te dyja me auth.uid() = user_id. Nuk kishte policy zhvillimi qe jep qasje ne te gjitha shenimet. Policy publike e lessons lejon vetem leximin e bibliotekes se perbashket.
- U shtua scripts/verify-note-privacy.mjs per prove API me dy llogari guest te izoluara, pa filtrin user_id te aplikacionit. Prova e pare e 11.11 u ndal me HTTP 522 dhe projekti raportonte Unhealthy. Me miratimin e pronarit u be Restart project; paneli pastaj tregoi Healthy.
- Pas restart-it prova live e API-se kaloi: mesimi publik lexohet; leximi i shenimeve pa autentikim refuzohet; secila llogari ruan dhe lexon vetem shenimin e vet edhe pa filter ne kerkese; kerkesa direkte per rreshtin e tjetrit nuk e kthen ate; INSERT me user_id te tjetrit refuzohet ne te dy drejtimet. Rikthimi i sesionit e gjen perseri shenimin. Dy shenimet e shenuara [J6 API check] mbeten vetem te llogarite testuese. Keto jane prova nga kompjuteri, jo nga dy telefona.
- CHECKOFF-J6.md ka hapat per dy telefona, shpjegimin e kolonave, screenshot-in dhe tekstin per Hub.
- Prova ne dy telefona dhe check-off-i ne klase ende nuk jane konfirmuar per J6. Nje prove API nuk i zevendeson keto.

## Cka punon

- Scream Studio: eksplorim i sin/cos/tan/cot/sec/csc me ze/anim/butona, tri grafe cak me mbajtje tresekondeshe, ngrirja e grafikut, pyetja shpjeguese dhe ruajtja/rileximi i reflektimit ne shenimet private te Amplitude. Statusi i proves ne telefon eshte ne seksionet me lart.
- Aplikacioni ne Expo SDK 58 ka listen e mesimeve, filtrin per Calculus dhe detajet e nje mesimi.
- M0: AGENTS.md permbledh ekipin, perdoruesin e pare, deshmite nga bisedat, punen e vetme dhe kufijte e MVP-se.
- M1/M3: lista dhe detajet lexojne nga tabela lessons ne Supabase. Leximi nga API-ja u verifikua: gjashte mesime, perfshire Amplitude me formulen y = A sin(x). Ne shfletues u provua edhe filtri, qe shfaq vetem tri mesimet Calculus. M3 ketu eshte ekrani i pare i HARTA-s, jo Studio e plote.
- M2: ne detajet e mesimit mund te shkruhet dhe te ruhet nje shenim personal ne study_notes. API-ja u verifikua me dy llogari guest: shenimi mbetet pas rikthimit te sesionit dhe llogaria tjeter nuk mund ta lexoje ose te shkruaje ne emer te pronarit.
- Prova ne telefon: me 04.11.2026, ekipi konfirmoi se hapi aplikacionin, ruajti nje shenim te Amplitude dhe e gjeti perseri pas mbylljes dhe rihapjes. Ky eshte konfirmim i raportuar nga ekipi; agjenti nuk kontrolloi fizikisht telefonin.
- Llogari opsionale: guest-i mund te vazhdoje pa email ose te lidhe email te verifikuar dhe fjalekalim me te njejtin user ID. Ekipi konfirmoi ne telefon regjistrimin, ruajtjen e shenimit guest, hyrjen perseri dhe rikthimin e fjalekalimit me email permes Brevo-s.

## Cka beri agjenti

- Lexoi EKIPI.md, BISEDAT.md dhe HARTA.md dhe ruajti dallimin mes funksioneve ekzistuese dhe Studio-s se planifikuar.
- Shtoi kontekstin e produktit dhe rregullat e detyres ne AGENTS.md, duke ruajtur udhezimet ekzistuese te Expo-s.
- Krijoi tabelen lessons me RLS dhe leje vetem per lexim nga aplikacioni, transferoi gjashte mesimet ekzistuese dhe lidhi listen/detajet me databazen. Shtoi ngarkimin, gjendjen bosh, gabimin dhe riprovimin.
- Ruajti lidhjen publike te projektit vetem ne .env.local te perjashtuar nga Git; .env.example ka vetem vende per vlerat.
- Me miratimin e ekipit aktivizoi llogarite guest, shtoi ruajtjen e sesionit, formularin e shenimit dhe RLS sipas user_id. Kerkesa e deshtuar nuk e fshin tekstin dhe suksesi kerkon pergjigje nga databaza.
- Provoi leximin publik te mesimeve, ruajtjen/rileximin e nje shenimi, rikthimin e sesionit, izolimin mes dy perdoruesve dhe refuzimin e shenimeve boshe, shume te gjata ose me lesson_id qe nuk ekziston. Perdoruesit e aplikacionit nuk mund ta ndryshojne biblioteken e mesimeve.
- Rishikoi diff-in dhe ruajti hapat me commit te vecante: M0 per kontekstin, M1/M3 per mesimet reale dhe M2 per shenimet private.
- Shtoi AuthProvider, ekranin e llogarise dhe rrjedhat me kod per email/verifikim dhe reset te fjalekalimit. Ruajti qasjen guest, shtoi paralajmerimin para hyrjes ne nje llogari tjeter dhe pastroi UI-ne private kur ndryshon pronari. Vendosi templates ne Supabase dhe zbuloi gabimin SMTP 535; pronari krijoi dhe ruajti SMTP key pa e vendosur ne aplikacion apo Git.

## Verifikimi

| Kufiri | Rezultati dhe deshmia |
| --- | --- |
| Lista > API > databaza | SELECT me publishable key kthen gjashte mesime; ne shfletues shfaqet Live library dhe filtri kthen tri tema Calculus. |
| Detaji > databaza | Amplitude hapet me formulen y = A sin(x) nga lessons. |
| Formulari > INSERT > rilexim | Ne shfletues u ruajt nje shenim me Save note dhe u shfaq ne listen personale. |
| Rihapja > sesioni > shenimi | Shenimi mbeti pas reload-it te plote ne shfletues. Ekipi konfirmoi te njejten sjellje pas mbylljes/rihapjes ne telefon. |
| Privatësia | Testi me dy llogari guest refuzoi leximin e shenimit te tjetrit dhe INSERT me user_id te tjetrit. Leximi pa autentikim i study_notes refuzohet. |
| Validimi ne databaze | Refuzohen tekst bosh, mbi 1000 karaktere dhe lesson_id qe nuk ekziston. Ndryshimi i lessons nga perdoruesi refuzohet. |
| Guest > email > llogari | Ekipi raportoi ne telefon se kodi erdhi, regjistrimi perfundoi dhe shenimi i vjeter guest mbeti. |
| Hyrja dhe rikthimi i fjalekalimit | Ekipi raportoi ne telefon se dalja/hyrja, kodi i reset-it dhe hyrja me fjalekalimin e ri punojne; shenimi mbetet. Agjenti nuk pa kodet apo fjalekalimet. |
| Kodi | npm run lint dhe npx tsc --noEmit kaluan. expo install --check nuk gjeti versione te papershtatshme ne harten lokale te SDK 58. Ne fund te proves se shfletuesit nuk kishte gabime ne console. |

## Email me Brevo

Jane ndertuar ekranet per krijimin e llogarise nga nje guest, verifikimin me kod, hyrjen/daljen dhe rikthimin e fjalekalimit. Biblioteka dhe shenimet guest mbeten te hapura. Brevo SMTP dhe dy templates me kod jane vendosur ne Supabase. Ekipi konfirmoi ne telefon se email-i erdhi, regjistrimi perfundoi dhe shenimi i vjeter guest mbeti ne llogari.

Prova e pare deshtoi me 535 Authentication failed ne Auth Logs. Pas krijimit te nje SMTP key ne Brevo dhe ruajtjes vetem ne panelin e Supabase, prova e regjistrimit kaloi sipas konfirmimit te ekipit. Ekipi provoi edhe daljen/hyrjen dhe resetimin me kod, pastaj hyrjen me fjalekalimin e ri: punojne dhe shenimi mbetet. Agjenti nuk pa fjalekalimet apo kodet e email-it. Pas ndryshimeve, ruajtja e nje shenimi guest ne shfletues kaloi perseri. Shih ACCOUNTS.md per rrjedhen dhe kufijte.

## Hapi tjeter

Per produktin: te provohen te tri sfidat me sensor ne telefon, refuzimi i lejeve, rikalibrimi, largimi nga ekrani dhe background; pastaj te provohet me studente nese eksperimenti e sqaron dallimin mes amplitudes dhe perseritjes.

Per trajnerin: te konfirmohen ne telefon udhezimi, parashikimi numerik dhe ruajtja/rileximi i reflektimit. Integrimi AI nga serveri mbetet per nje faze tjeter kur ekipi te zgjedhe nje sherbim dhe buxhet te pershtatshem; trajneri lokal nuk e ploteson ate kerkese.

Per detyrat historike: prova me dy llogari ne dy telefona dhe check-off-et J5/J6 me prezence ne klase mbeten te pakonfirmuara. Provat e API-se dhe te shfletuesit nuk i zevendesojne keto.
