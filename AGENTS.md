# Screamulus: project context

Source documents: `EKIPI.md`, `BISEDAT.md`, and `HARTA.md`. Read them before changing the product scope.

- Developer: Thesar, working alone as confirmed on 11.12.2026. Amra was previously listed; this is historical context, not the current team. Route 1, "Per veten".
- First user: a student who struggles to connect a mathematical formula with its graph.
- One job: help the student understand that connection by changing a simple graph with voice and phone tilt and explaining what changed.
- Research: the first student confused amplitude with repetition and used AI for a quick answer. Other notes concern memorization and time spent preparing for October math tests. The third note lacks a specific exercise; do not invent missing evidence or interview details.
- Flow: lesson list > lesson details > Scream Studio > result. Studio now has free exploration with voice, phone tilt, or manual amplitude; three target waves held for three seconds each; a frozen graph; and private written reflections. Physical tilt verification is recorded separately in PROGRES.md.
- The user expanded Studio on 06.12.2026 to sin, cos, tan, cot, sec, and csc. A is amplitude only for bounded sin/cos; call it vertical scale for the other functions, which are unbounded. Camera graph recognition, generated sound, social features, payments, and interactive calculus are outside the MVP.
- On 08.12.2026 the user chose to avoid AI API costs. The result now has an offline guided graph coach: exact math, reflection hints, and one numeric prediction. It is deterministic, not generative AI; the semester's server-side AI feature remains planned.
- English/Albanian UI uses LanguageProvider and src/i18n/messages.ts. The SQ/EN header switch persists locally; translate product copy at render time, including coach guidance and friendly errors. Keep quiz IDs, math, database category comparisons, and owner identity independent of language. Never translate a student's own note text; saved experiment metadata retains its original format. Unknown remote lesson text stays as received, and a failed read must still show failure/retry. Incorrect quiz/prediction feedback is red with an ×; correct feedback uses cyan and a checkmark.
- The legacy /explore route redirects to /studio. Keep translated controls usable on narrow phones: allow navigation rows and long button labels to wrap without clipping icons.

## Current Supabase assignment

- M0: keep this product summary aligned with the source documents.
- M1/M3: load the existing lesson list and details from Supabase, with loading, empty, failure, and retry states. Never silently replace a failed database read with hard-coded lessons.
- M2: let a student save a personal study note linked to a lesson and read it after reopening. Use Supabase Auth and owner-based row level security for personal data.
- Accounts are optional: keep public lesson browsing and guest trial notes. Guest registration links a verified email to the existing user before setting a password, preserving the user ID and notes.
- Use the shared auth queue and AuthProvider. Clear private note UI when the owner changes, and check the initiating owner ID before note requests. Never use editable user metadata for authorization.
- Email verification and password recovery use codes from the Supabase templates in supabase/templates, delivered through Brevo SMTP. SMTP credentials stay only in Supabase settings. See ACCOUNTS.md.
- Keep backend queries outside `src/app/`. Only route components belong there. The original database assignment covered the library/notes; the user separately authorized the Amplitude Studio on 06.12.2026.
- Commit after each completed step and review the diff. Update `PROGRES.md` with what is implemented, what is verified, what the agent did, and the next step. Do not claim phone verification without a real phone test.
- Public project URL and publishable key belong in ignored `.env.local`. Database passwords, access tokens, service-role keys, and secret keys must never enter app code, commits, screenshots, or logs.

## Amplitude Studio

- Voice energy controls A in y = A f(x), with A bounded to 0-3 and a fixed x/y scale. Studio selects sin/cos/tan/cot/sec/csc; switching functions stops inputs and resets challenge progress. Use the selected function's base period (π for tan/cot, 2π for the others), draw separate clipped branches at poles, and keep undefined points undefined even at A = 0. This is a generated math graph, not the captured audio waveform. Do not connect loudness to pitch or repetition.
- Native uses expo-audio useAudioStream. Web uses getUserMedia and an AudioContext analyser because the installed SDK 58 web stream hook is a stub. Process samples locally; never start file recording, upload audio, or request permission before the microphone button is pressed.
- Stop microphone resources on pause, navigation blur, backgrounding, interruption, and after one minute. Ignore late permission results after cancellation. Keep the manual controls usable when microphone access fails.
- Tilt uses expo-sensors DeviceMotion at 40 ms intervals, subtracting linear acceleration from total acceleration for a stable gravity reading. Keep high-rate samples in refs; publish the numeric readout at 10 Hz and animate the SVG curve with Reanimated on the UI thread. Request access only from Start, calibrate an upright phone to A = 1.5, and map sideways lean to bounded A. Stop subscriptions on pause, blur, backgrounding, and switching inputs. Reject flat/invalid readings; never save motion data.
- Target waves are A = 0.75, 2.25, and 1.5 with tolerance ±0.20. Require three continuous seconds of fresh input; reset on drift, input changes, recalibration, backgrounding, or a delayed timer. Only the final matching observation is frozen; a completed challenge is not a database save.
- Results freeze the selected function, A, and input source. The student writes the reflection; saving uses the existing owner-protected study_notes table in the Amplitude notebook (s2), with the initiating owner ID checked. Do not silently save another function or assume all periods are 2π. A quiz answer or graph change is not a successful database save.
- Brand assets are original vector curves rasterized by scripts/generate-brand-assets.mjs. The graph stays functional without brand assets or backend access; the remote lesson library and saved notes must show real failure/retry states.
- Run node --test scripts/wave-math.test.mjs as well as lint and typecheck when changing the graph math or experiment note format. Report actual browser and phone evidence separately.

## Guided graph coach

- Explain the frozen function and A, comparing against A = 1 with a defined sample point. Handle A = 0, compression, unchanged A = 1, and stretching; distinguish a base function's period from the flat parts at A = 0.
- Reflection hints acknowledge topics the student mentioned. Never infer understanding or mark prose correct from keywords. Check only the explicit numeric prediction against the formula; allow decimal commas and retry.
- Coach computations stay on the device. No API key, model call, added AI dependency, or backend deployment is part of this no-cost version. Keep the guided label visible and do not count it as the server-side AI requirement.
- Editing the reflection hides previous guidance. A saved reflection contains the student's own words, not generated coach text. Cloud save stays explicit and must be confirmed by Supabase.
- Local drafts and coaching remain usable without Supabase. Create a guest only on Save through the shared auth queue; only a verified first anonymous session may adopt an unowned draft. Changing or signing out of an existing owner clears the reflection/coach UI, and saving checks the initiating owner again. Cancel pending UI work on unmount.
- Run node --test scripts/wave-math.test.mjs scripts/graph-coach.test.mjs for changes to the coach, prediction checks, reflection ownership, or note format, plus lint and typecheck.
- Include scripts/language.test.mjs when changing translations or bilingual coach explanations.

This is an Expo/React Native mobile application. Prioritize mobile-first patterns, performance, and cross-platform compatibility.

## Expo has changed — do not trust your training data

Expo ships breaking changes every SDK release. APIs you remember are likely renamed, moved, or removed. Before writing any code that touches an Expo, EAS, or React Native API:

1. Read the major version of the `expo` package in `package.json`.
2. Fetch the matching versioned docs: `https://docs.expo.dev/versions/v<major>.0.0/`
3. For anything else, fetch https://docs.expo.dev/llms.txt — an index of all Expo docs with corrections to common LLM misconceptions. Follow its links to the specific page you need; never answer from memory.

## Commands

Use `bunx` instead of `npx` if the project uses bun (`bun.lock` present).

```bash
npx expo install <package>  # ALWAYS use instead of npm/yarn/pnpm/bun add — resolves SDK-compatible versions
npx expo start              # start the dev server
npx expo lint               # lint
npx tsc --noEmit            # typecheck
npx expo-doctor             # diagnose dependency and config issues
npx expo install --fix      # fix incompatible package versions
```

Run lint and typecheck before declaring any task done.

## Navigation & Routing

- Use **Expo Router** for all navigation. Routes live in `src/app/` — every file there is a screen, `_layout.tsx` files define navigators. Keep non-route code (components, hooks, utils) outside `src/app/`.
- Import `Link`, `router`, and `useLocalSearchParams` from `expo-router`.
- Docs: https://docs.expo.dev/router/introduction.md

## Building with EAS

Use EAS to build, sign, and submit the app in the cloud (`eas build`, `eas submit`) and to ship over-the-air updates (`eas update`) — no local Xcode or Android Studio required. Run EAS CLI as `bunx eas-cli <command>` in Bun projects, or `npx eas-cli@latest <command>` otherwise; substitute that for bare `eas` in docs examples.
Docs: https://docs.expo.dev/eas/index.md

## Rules

- If `ios/` and `android/` directories do not exist, they are generated (Continuous Native Generation). Never create or edit them by hand — configure native behavior in `app.json` and config plugins.
- Expo Go only includes its bundled native modules. After adding a library with native code, the app needs a development build: `npx expo run:ios|android` locally, or `eas build --profile development`.
- Prefer recommended Expo modules over third-party libraries, and check your available skills before adding dependencies. Docs: https://docs.expo.dev/versions/latest/index.md
