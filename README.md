# Atlas

Atlas is a mobile-first browser prototype for household requests, realistic capacity planning, protected personal investments, focused work, and safe stopping and resuming. Russ is the planner; Andrea is the requester.

## Run locally

```bash
npm install
npm run dev
```

Open the local URL shown in the terminal. With no Supabase settings, the development server opens the device-local demo. Use `npm.cmd` on Windows if PowerShell blocks the npm script.

## Validate

```bash
npm run build
npm run lint
```

## Demo scenarios

1. **Household request:** switch to Andrea · Requester, capture “Pick up dog food.” as On the way home, then switch to Russ · Planner and add it from Inbox.
2. **Protected investment:** open Plan, add a nonurgent household task, and move it to tomorrow when Atlas warns that it would replace App Development.
3. **Stop and resume:** open the drywall project, start the task, and park it with a next action, Future Me note, and resume date. Resume from the project to read the note and continue that task. Use **Simulate planned stopping time** to exercise the timer warning without waiting.
4. **Urgent interruption:** start Build Atlas, choose **Inspect day**, and use Andrea · Requester to submit an urgent request. Switch back to Russ · Planner and select **Return to focus**. Choose **Park this and handle it**, then save a note before switching.

Prototype data persists in `localStorage`. Use Demo settings → Reset Demo Data to restore the seeded state.

## Shared household

The shared app uses Supabase for sign-in, household membership, and sync. Apply [atlas_setup.sql](supabase/atlas_setup.sql) to a Supabase project and set the URL and publishable key from [.env.example](.env.example) in the build environment. The planner creates the household from the sign-in flow and shares its invite code with the requester. Push also requires the [notifications migration](supabase/migrations/20260806000000_atlas_notifications.sql), the Atlas notification Edge Function, and VAPID configuration.

## GitHub Pages

The static build is published from the `gh-pages` branch at `https://rdripley.github.io/Atlas/`.
