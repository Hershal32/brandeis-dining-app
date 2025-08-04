
# Brandeis Dining App

## Features
- Google login with Firebase Auth
- Menu pulled from Firebase Firestore
- User reviews stored by meal & date
- Dark/light mode toggle
- Modular screen navigation

## Setup

1. Run `npm install`
2. Configure Firebase in `/src/firebase/firebaseConfig.js`
3. Run `expo start`

## Firebase Setup
- Enable Firestore and Firebase Auth (Google sign-in)
- Create collections: `menuItems`, `reviews`, `users`
