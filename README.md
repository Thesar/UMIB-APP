# Screamulus

Screamulus is an educational mathematics mobile application developed using React Native, Expo, and TypeScript.

## Project Idea

Screamulus aims to make mathematics interactive, creative, and entertaining by using smartphone hardware.

Future features will include:

- Creating mathematical functions using microphone input and phone movement.
- Understanding trigonometry, derivatives, and integrals through interactive challenges.
- Photographing hand-drawn curves and approximating their equations.
- Replaying mathematical performances with synchronized audio.
- Saving mathematical creations in a gallery.

## Current Version

See [RELEASE.md](RELEASE.md) for Android builds, Play testing and privacy links. [TESTIMI.md](TESTIMI.md) has the classroom test and listing material.

Use the SQ/EN button in the header to switch between English and Albanian. The choice is saved on the device. Lessons, Studio controls, the offline coach, account screens, and friendly messages are translated. Student-written notes retain their original text. Incorrect quiz answers and predictions now show red feedback with an ×; correct answers keep cyan feedback and a checkmark.

Scream Studio explores sin, cos, tan, cot, sec, and csc using voice, phone tilt, or manual controls. A changes amplitude for sin/cos and vertical scale for the unbounded functions, with correct periods and broken branches at asymptotes. Students then match three dashed targets by holding A for three continuous seconds each. The timer resets on drift, paused/stale input, a change of control, or backgrounding. They can save their own explanation with the selected function, frozen formula, and completed-target count. Sound and motion are processed locally without recordings or uploads. See STUDIO.md for controls and device checks.

See [STUDIO.md](STUDIO.md) for the experiment, platform input behavior, privacy, and verification steps.

The result screen also includes **Your graph coach**, an offline guided explanation of the frozen formula, topic-based suggestions for the student's reflection, and a numeric prediction with retry. This version uses deterministic math and rules, with no AI API calls or API charges. It does not grade free-text understanding or fulfill the planned server-side AI feature. Reflections remain editable locally when Supabase is unavailable; saving online is a separate, explicit action.

The lesson library and private notes use Supabase. Students can explore as guests or create an email account to keep notes across devices. Account screens include email-code verification, sign-in, sign-out, and password recovery through Brevo SMTP.

## Run on a Phone

This project uses Expo SDK 58 and is intended to open in Expo Go for SDK 58.

```sh
npm ci
# Configure .env.local as described in SUPABASE.md before starting.
npx expo start --clear
```

On Windows PowerShell, use `npm.cmd` and `npx.cmd` if script execution is blocked. Keep the terminal running, connect the phone and laptop to the same Wi-Fi, and scan the QR code with the phone. On a physical iPhone, sign in to the same Expo account in Expo Go and Expo CLI.

## Technologies

- React Native
- Expo
- TypeScript
- Expo Router
- Supabase database and guest authentication

See [SUPABASE.md](SUPABASE.md) for setup, data flow, privacy rules, and the phone screenshot steps. [PROGRES.md](PROGRES.md) records the current coursework missions and their verification status.

See [ACCOUNTS.md](ACCOUNTS.md) for guest upgrades, email templates, account privacy, and the account test steps.

See [CHECKOFF-J6.md](CHECKOFF-J6.md) for the two-phone privacy demonstration, the live API check, and the submission screenshot. Current service and test status is recorded in [PROGRES.md](PROGRES.md).

## Developer

University coursework project by Thesar and Amra. See [EKIPI.md](EKIPI.md) for team details.

## Product Planning

- [EKIPI.md](EKIPI.md): team, project idea, and first user role.
- [BISEDAT.md](BISEDAT.md): interview questions and three sets of student notes, including the October test dates and any unreported details.
- [HARTA.md](HARTA.md): proposed MVP, four-screen flow, and scope.
- [PITCH.md](PITCH.md): five-part pitch, rehearsal log, and phone demo guide.
- [DOREZIM.md](DOREZIM.md): submission text and the required phone screenshot attachment.
- [SHEMBUJ.md](SHEMBUJ.md): example interview notes, sample product decisions, and a matching demonstration pitch.

The team has selected **Route 1 - For ourselves**, matching the study-app track in the [official project plan](https://artifacts.agonbajgora.com/s/V5rlkg6yvdJqqCGJlpr-o1WZKnnPVvBHopCHDgpTh_Y/projekti.html). This track requires at least 10 real users each week during weeks 10-12.

The repository is public, and Amruke1 has been invited as a collaborator. Three sets of student notes are recorded, and the product map and pitch reflect them. The team reported two pitch rehearsals of approximately one minute each. Invitation acceptance, the phone demonstration, and the Student Hub submission are still pending.

## AI Assistance

ChatGPT/Codex assisted with initial lesson content and components, planning documents, example interview notes, the web theme fix, the SDK 58 upgrade, and the Supabase integration. The team is responsible for reviewing the work and explaining it during check-offs.
