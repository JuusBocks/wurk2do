# wurk2do

A weekly planner that turns a task list into a schedule and a focus session. Set a start time and duration once, then see the task on the weekly board, in the hourly calendar and in the progress summary.

![Week view with task cards, priority markers, start times and estimates](docs/screenshots/week.jpg)

## Try it without an account

Use Node.js 22 and npm. From the repository root:

```sh
npm ci
npm run dev -- --host 127.0.0.1
```

Open [the sample week](http://127.0.0.1:3000/?demo=1). If Vite selects another port, append `?demo=1` to the URL it prints.

**Demo mode is temporary.** It starts with nine fictional tasks, skips Google sign-in and does not upload anything. Reloading restores the sample week. The app also opens in demo mode automatically if either Google setting is missing.

## A one-minute tour

1. In **Week**, scroll sideways to look through the days. Select a star to change priority or a time badge to change a task’s schedule.
2. In **Calendar**, scroll to Monday at 11 AM. “Review project brief” spans 90 minutes. Choose an empty time slot to add a task.
3. In **Week**, hover over a card and choose **Add to timer focus list**. Select **Focus** beside the countdown. Use the suggested session or set your own duration.
4. Mark the task complete. In **Summary**, the completed count and remaining priorities reflect the change.

| Calendar | Focus session | Week summary |
| --- | --- | --- |
| [![Sample appointments in the hourly grid](docs/screenshots/calendar.jpg)](docs/screenshots/calendar.jpg) | [![Selected tasks, session estimate and countdown](docs/screenshots/focus.jpg)](docs/screenshots/focus.jpg) | [![Two of nine sample tasks complete](docs/screenshots/summary.jpg)](docs/screenshots/summary.jpg) |

[View the mobile board](docs/screenshots/planner-mobile.jpg)

## Optional Google Drive sync

For your own tasks, enable the Drive API for a Google Cloud project and configure a web OAuth client for the exact origin you use. Copy [.env.example](.env.example) to `.env.local`, set `VITE_GOOGLE_CLIENT_ID` and `VITE_GOOGLE_API_KEY`, restart Vite and open the app **without** `?demo=1`. Choose **Connect**. Restrict the browser API key to the intended origin and API. Vite exposes both values in the browser; never put an OAuth client secret there.

The [Drive hook](src/hooks/useGoogleDriveSync.js) requests the `drive.file` scope. It syncs at sign-in, on manual sync and on an eight-hour interval while connected. Use manual sync before closing the tab; edits are not saved on every change.

**Storage:** The current uploader writes plain JSON to `wurk2do-tasks/my_weektodo_data.json`. It can also find an older file at the root of Drive. Older documentation about encryption and compression describes legacy formats. New uploads are not end-to-end encrypted by the app. Live OAuth and Drive sync were not tested for this demo.

## Development

| Command | Purpose |
| --- | --- |
| `npm test` | Check sample isolation, time prefixes, identifiers and completion counts. |
| `npm run build` | Build the production bundle in `dist/`. |
| `npm run preview -- --host 127.0.0.1` | Serve the built bundle locally. Append `?demo=1` to test the demo. |

React renders the views, Zustand holds the shared task data, and Vite builds the app. Start with [App.jsx](src/App.jsx) for mode selection and [demoData.js](src/demoData.js) for the sample week. The [task store](src/store/useTaskStore.js) owns task changes.
