SMART BOOKING CALENDAR 3.0 — INSTALLABLE PWA

1. Extract this ZIP. Upload all the app files at the ROOT of a new public GitHub repository (for example smart-booking-calendar). Do not upload any personal booking backups.
2. In the repository, open Settings > Pages. Under Build and deployment, choose Deploy from a branch, then main and / (root), and Save. Once published, copy the HTTPS site URL displayed in Settings > Pages.
3. On Android, open that URL in Chrome. Tap Install app in the calendar, or Chrome menu > Add to home screen > Install app. On iPhone, open in Safari and use Share > Add to Home Screen (Open as Web App if shown).
4. Keep the first visit online until the status says Offline access ready. Test by switching on airplane mode, closing and reopening the installed app.
5. To transfer old bookings, export a JSON backup from the old calendar's Settings and import it in this app's Settings. Import replaces existing bookings. Do not upload this backup to the public repository.

Free hosting: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
Android install: https://support.google.com/chrome/answer/9658361

No account or server is used for bookings. Data is stored in localStorage, not synced. Clearing site data, changing hosting URLs, or browser storage eviction may remove or hide bookings. Keep JSON backups. Duplicate detection matches normalized names. All times are local wall-clock times, not automatically converted across zones. Updates: replace app files at the same URL and increase the cache version in sw.js for each release.
