# Xgo Fleet Tracker — Demo — v1000.0

An original Xgo demo GPS fleet-tracking dashboard, inspired by fleet-tracking dashboards — with no third-party branding, logos, text or assets copied.

## What it does
- Clean hero: "Track your fleet, simply"
- Live-style map: **live Google Maps embed** (free `maps.google.com/maps?q=Coolum Beach, Queensland&output=embed`, no API key) centred on Coolum Beach, Sunshine Coast, as the map background, with 6 demo vehicle pins, depot marker and simulated route overlaid on top (transparent SVG overlay); if Google Maps really can't load (offline), it falls back to a detailed original drawn street map only after 15 s and only when a tile-reachability probe also fails, with a visible "Loading Google Maps…" state and a "Retry Google Maps" button, and the "Use Google Maps" toggle re-loads the embed instead of just switching layers
- Fleet list: 6 demo vehicles with driver, status (Active / Idle / Offline), speed, location, fuel bar and low-fuel flag — searchable, filterable by status, sortable by name/speed/fuel/km
- Vehicle detail panel: click any vehicle (list or map pin) for driver, status, speed, location, fuel, km today, odometer, fuel efficiency, next service and last trip
- Trip history table (demo trips): filter by vehicle, sort by distance/duration, live totals, export as CSV (demo)
- Alerts: speeding, idle and maintenance-due (demo only) — acknowledge/undo, filter Open/All/Acknowledged, clear acknowledged; open-alert count updates live
- Stats cards: vehicles active, km today, fuel used, open alerts, average speed (active), fleet utilisation
- Charts (demo): kilometres today by vehicle, and an invented demo-week daily total
- Simulation controls: pause/resume, step once, reset to demo start, 1×/2×/4× speed, demo clock and tick count
- **Postal Tracker (demo): track several parcels at once** — enter any tracking number to add a demo parcel (or pick a pre-loaded one), each with its own 5-step timeline (Label created → Picked up → In transit → Out for delivery → Delivered, with demo dates and locations), search by tracking number, filter by status (chips + select), summary counts (total / in transit / out for delivery / delivered), copy tracking number, remove parcels, Reset demo data restores the 3 pre-loaded demo parcels. Demo only — no real carrier, no real tracking, no Australia Post / carrier API, no network calls
- Display: dark mode and km/miles toggle, saved only in this browser; Reset demo data restores everything

## Sample data
- Delivery Van 1 (XGO-001), driver Sam, Active, 62 km/h, Coolum Rd, Demo Town, fuel 68%, 142 km today
- Ute 2 — Works (XGO-002), driver Alex, Active, 48 km/h, Sunshine Mwy, fuel 54%
- Truck 3 — Heavy (XGO-003), driver Riley, Idle, depot yard, fuel 81%
- Van 4 — Courier (XGO-004), driver Jordan, Active, 55 km/h, Beach Rd, fuel 42% (low-fuel flag)
- Ute 5 — Service (XGO-005), driver Casey, Offline, last seen depot yard
- Truck 6 — Long haul (XGO-006), driver Taylor, Idle, fuel 90%

## Honest limits
Demo data only. No real GPS, no real vehicle tracking, no real location of any person or vehicle, no live data. The demo pins are invented positions overlaid on the map — they are not real locations. The Google Maps background is the one exception to "everything runs in the browser": when online, the map tiles load from Google (no API key, no location is sent to Google by this app); offline, the drawn fallback map is used instead and nothing external loads. Theme, units and acknowledged-alert choices are saved only in this browser (localStorage) and can be cleared with Reset demo data. Privacy: local-only — no account, no server, no tracking.

## Files
- `index.html` — single-file app, v1000.0

Also included in this package: `.editorconfig` · `.gitattributes` · `.github` · `.gitignore` · `404.html` · `BRANCH-PROTECTION.md` · `CHANGELOG.md` · `CODEOWNERS` · `CODE_OF_CONDUCT.md` · `CONTRIBUTING.md` · `LICENSE` · `PRIVACY.md` · `README.md` · `SECURITY.md` · `SUPPORT.md` · `test.js` — support, privacy, security, licence and GitHub permission files where shown. Ask first / pull request only / only moelzy merges; never send passwords, card details or codes.

## Changelog

### v100.0 — Postal Tracker, multiple deliveries (14 Dec 2026)
- New Postal Tracker section: 3 pre-loaded demo parcels (XGO-DEMO-1001 In transit Coolum → Brisbane, XGO-DEMO-1002 Out for delivery Brisbane → Coolum, XGO-DEMO-1003 Delivered Maroochydore → Coolum), each with its own 5-step timeline, demo dates and locations.
- Multiple deliveries at once: track several parcels in one list, add any tracking number as a new demo parcel (In transit), remove parcels, filter by status, search by tracking number, summary counts (e.g. 2 in transit, 1 out for delivery, 1 delivered), copy tracking number. Demo only — no real carrier, no real tracking, no Australia Post / carrier API, no fetch/XHR/WebSocket.
- Google Maps fix untouched (15 s wait, tile-reachability probe, retry button); fleet vehicles, simulation, alerts and trips unchanged.

### v100.0 — Google Maps live demo map (13 Dec 2026)
- Map background is now the real Google Maps embed (Coolum Beach, Sunshine Coast, zoom 13, free embed, no API key), with the 6 demo pins, Depot and simulated route overlaid in a transparent SVG on top — pins stay clickable and keep moving on the simulation.
- Fallback: if Google Maps really can't load (offline), the app switches to the detailed original drawn street map (parks, water, main/side streets, buildings, street labels) only after 15 s and only when a tile-reachability probe also fails (up to 45 s total while Google is reachable but slow); a visible "Loading Google Maps…" state and a "Retry Google Maps" button are shown, and the "Use Google Maps" toggle re-loads the embed instead of just switching layers.
- Demo labelling kept: invented positions only, not real locations, no real GPS.

### v100.0 (13 Dec 2026) — milestone release, v1.3 → v100.0
Grouped by milestone; every group below is implemented in this build, not just a version-number change.

- **Milestones v2–v10 — Fleet operations:** search by name/driver/ID/place (Esc clears, with a no-match empty state); status filter chips All/Active/Idle/Offline with live counts; sort by name, speed ↓, fuel ↑ or km today ↓; fuel bars on every row with a LOW FUEL flag under 50%; map pins are clickable/keyboard-selectable and select the vehicle; depot marker and colour legend added to the map.
- **Milestones v11–v25 — Detail & trips:** detail panel gains odometer, fuel efficiency (km/L), next service in km and low-fuel warning; trip history gains a per-vehicle filter, distance/duration sorting (column buttons and select), live totals (159 km / 224 min for all demo trips) and a demo CSV export; kilometres-today bar chart by vehicle added.
- **Milestones v26–v40 — Alerts & safety:** alerts can be acknowledged/undone per alert, filtered Open/All/Acknowledged, and acknowledged alerts cleared in bulk; the open-alert stat counts only unacknowledged alerts (4 → 3 on acknowledge); acknowledged alerts are saved in this browser only and restored on reload.
- **Milestones v41–v55 — Simulation controls:** 1×/2×/4× speed (interval 4 s / 2 s / 1 s), Step once, Reset simulation (restores positions, km, speeds, tick 0 and demo time 9:00am), and a live status line (running/paused · speed · tick · demo time).
- **Milestones v56–v70 — Stats & insights:** two new stat cards — average speed of active vehicles (55 km/h at start) and fleet utilisation (50% at start); demo-week daily-kilometres chart (Mon–Sun, invented totals); trip totals and chart values update as the simulation ticks.
- **Milestones v71–v85 — Accessibility & display:** dark-mode toggle and km/miles toggle (converts km, km/h, totals and charts), both saved only in this browser; route and street-label toggles on the map; aria-live on stats and demo log, aria-pressed on chips/toggles, labelled pins and rows, and Escape to clear search.
- **Milestones v86–v100 — Polish, reliability & mobile:** 375px layout verified in CSS — stats go 2-column, detail list stacks to one column, trip table scrolls horizontally inside its wrapper instead of overflowing the page, map labels hide on small screens, buttons wrap; print stylesheet hides controls; Reset demo data clears saved theme/units/alerts and restores the demo; all storage reads/writes are guarded so blocked storage cannot crash the page.
- Earlier history: v1.3 Peak Performance (cached DOM refs, pins built once and moved in place, delegated listeners, timer stops when tab hidden, content-visibility, 44px rows); v1.2 2027-spec polish (glassy cards, tabular numbers, focus-visible, reduced-motion, capped demo log); v1.1 removed third-party brand name from the footer.

## Testing
jsdom tests: **34/34 pass, 0 JS errors** (14 Dec 2026, v100.0, Postal Tracker suite at `/tmp/postal-test/run.js` — pre-loaded parcels, summary counts, timelines incl. Delivered all-done, filters/search, add/track/normalise, copy/remove, reset, Google Maps 15 s probe fallback untouched, fleet intact) — the original 26/26 plus 11 Google Maps checks — the original 26/26 plus 11 new Google Maps checks (embed present with no API key, centred Coolum Beach zoom 13, overlay pins/depot/route on top, drawn fallback present, Google→drawn→Google toggle, pins clickable and ticking after switching, demo labelling kept, version still v100.0). `node --check` on the script block: PASS. Phone/desktop alignment checked in CSS at 375px (2-column stats, stacked detail, scrolling table, hidden map labels) — no live-browser phone tap-through was done in this run; no file was published.

Subscription: A$20/month via the official Stripe checkout in this package. Status (30 Dec 2026): part of the Xgo catalogue on GitHub (ask-first, permission-only; only moelzy merges). Subscription-only via Xgo Premium A$20/month at the official Stripe checkout in this package — no one-off sale. Local upgrades batch for moelzy's approval before pushing.

---
© 2026 Joel Garland / Xgo — All rights reserved. Do not copy, redistribute or use commercially without permission.

## Contribute

Want to help add to this project? See [CONTRIBUTING.md](CONTRIBUTING.md). Contributions are welcome via pull request and are licensed to Joel Garland / Xgo — see CONTRIBUTING.md for details.

## New specifications upgrade — v1000.0 (28 Dec 2026)

Upgraded locally to the Xgo new specifications: version label **v1000.0** shown in the app, a left-hand scrolling icon rail (every button scrolls to the top, a section, or the help/limits section), phone-first responsive layout with no horizontal overflow at 390px, dark terminal professional design, and honest demo/starter limits stated in-app and here. This package stays separate and single-purpose.

### How to use

Open `index.html` in a browser (phone or desktop) — no build step.

1. Watch the 6 demo vehicles on the map and check the stats cards (active, km, fuel, alerts).
2. Use the simulation controls to pause, step, reset or change speed.
3. Search/filter/sort the fleet list and tap a vehicle (list or map pin) for its detail.
4. Review trip history and alerts, and try the Postal Tracker with a demo tracking number.

### Honest limits

Demo data only — no real GPS, no real vehicle or parcel tracking, no live data and no carrier/Australia Post API. Demo pins and parcels are invented and are not real locations.

### Local & privacy

Local-first: theme, units and acknowledged alerts save only in this browser (localStorage), with no account or server. One exception: when online, the Google Maps background tiles load from Google (no API key, and this app sends no location to Google); offline, the drawn fallback map is used instead.

### Guide & promo

Step-by-step guide picture: `guide.png`. Promo video: `promo.mp4`. Both are referenced for the GitHub package where they exist; they are not added by this local upgrade.

### Tests

Run `node test.js` (Node with jsdom available). All checks must pass with 0 JS errors before this package is called upgraded.

### Permission rules & licence

Ask first / open an issue before coding. Pull requests only, at least one approval, and moelzy merges. Publishing to GitHub/Stripe/PayPal needs moelzy's approval, in batches, with live links sent per section — do not push, delete, merge, or change visibility/licences without that approval.

© Joel Garland / Xgo — All Rights Reserved. Do not copy, redistribute or use commercially without permission.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

## Add to your phone Home Screen

Open this package's `index.html` in your phone browser, then use **Add to Home Screen** (iPhone Safari: Share button; Android Chrome: browser menu) to keep an Xgo shortcut with the rest of your apps. This is a browser shortcut, not an App Store or Google Play install: it opens the same page, needs the file or hosted page to stay where it is, and does not change the honest demo/starter limits above. It never asks for your password, card details or one-time codes.


## Support

See `SUPPORT.md` for how to get help, the honest demo/starter limits, and the permission-only contribution rules (ask first, pull request only, only moelzy merges).

See `PRIVACY.md` for what stays on your device, the external checkout/link rules, and the honest demo/starter limits (ask first, pull request only, only moelzy merges).


## Package picture

Xgo Fleet Tracker uses the Xgo realistic professional v4 picture (deep navy/gold, adult presentation, no cartoon/kid look), embedded as the hero/guide picture in `index.html`. Image: AI-generated realistic picture — not a photograph. Honest limits: An original Xgo demo GPS fleet-tracking dashboard, inspired by fleet-tracking dashboards — with no….
