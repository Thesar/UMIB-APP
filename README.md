# Screamulus

Screamulus is an educational mathematics mobile app built with React Native, Expo, and TypeScript.

All lessons, Studio controls and challenges, voice recording, and private study notes are free. You can use them as a guest or sign in with an email account.

## What you can do

- Explore six trigonometric functions with your voice, phone tilt, or manual controls. Match target waves and freeze your graph for a prediction and reflection. [Scream Studio](STUDIO.md)
- Move a point around the unit circle, see its coordinates on sine and cosine graphs, and practice with six short quizzes.
- Browse lessons and save private study notes as a guest or with an email account. [Accounts](ACCOUNTS.md)
- Switch between English and Albanian with the SQ/EN button.

## Run on a Phone

This project uses Expo SDK 58 and is intended to open in Expo Go for SDK 58.

```sh
npm ci
# Configure .env.local as described in SUPABASE.md before starting.
npx expo start --clear
```

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution is blocked. Keep the terminal running, connect the phone and laptop to the same Wi-Fi, and scan the QR code with the phone. On a physical iPhone, sign in to the same Expo account in Expo Go and Expo CLI.

## Project docs

- Android builds and Play testing. [RELEASE.md](RELEASE.md)
- Supabase setup and database rules. [SUPABASE.md](SUPABASE.md)
- Project overview, scope, and progress. [EKIPI.md](EKIPI.md) · [HARTA.md](HARTA.md) · [PROGRES.md](PROGRES.md)
- Classroom work. [BISEDAT.md](BISEDAT.md) · [PITCH.md](PITCH.md) · [DOREZIM.md](DOREZIM.md) · [CHECKOFF-J6.md](CHECKOFF-J6.md) · [TESTIMI.md](TESTIMI.md)

Screamulus follows **Route 1 - For ourselves**, the study-app track in the [official project plan](https://artifacts.agonbajgora.com/s/V5rlkg6yvdJqqCGJlpr-o1WZKnnPVvBHopCHDgpTh_Y/projekti.html).

## AI Assistance

ChatGPT and Codex assisted with planning, lesson content, and implementation. In Studio, **Explain with AI** sends graph parameters to a free Cloudflare Worker. The offline coach remains available. [Scream Studio](STUDIO.md)
