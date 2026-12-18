# AppointDesk

A lightweight, installable **Appointment Booking System (PWA)** built with vanilla JavaScript, Firebase Authentication, Cloud Firestore, and Firebase Hosting.

## Features
- **Google Sign-In:** Quick authentication for customers and staff.
- **Role-Based Access:** Staff/owner email allowlist via `config.js` and `firestore.rules`.
- **Double-Booking Prevention:** Atomic Firestore transactions using deterministic slot IDs (`YYYY-MM-DD_HHMM`).
- **Real-Time Slot Updates:** Live `onSnapshot()` listener keeps availability synced across clients.
- **Offline App Shell:** Service Worker (`sw.js`) and `manifest.webmanifest` for PWA installability.

## Project Structure
```text
├── index.html
├── styles.css
├── config.js
├── app.js
├── manifest.webmanifest
├── sw.js
└── firestore.rules
