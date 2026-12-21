# MY_LEGO

## Live site

[Open the LEGO collection tracker](https://mylego-bice.vercel.app/)

## Cross-device accounts

Email/password accounts use Firebase Authentication and Firestore. Configure these environment variables in the Vercel project, then redeploy:

- `FIREBASE_API_KEY`
- `FIREBASE_AUTH_DOMAIN`
- `FIREBASE_PROJECT_ID`
- `FIREBASE_APP_ID`
- Optional: `FIREBASE_STORAGE_BUCKET`, `FIREBASE_MESSAGING_SENDER_ID`

In Firebase Console, enable **Authentication → Sign-in method → Email/Password**, create a Firestore database, and add `mylego-bice.vercel.app` under **Authentication → Settings → Authorized domains**. Deploy the checked-in security rules with the Firebase CLI from this repo using `firebase deploy --only firestore:rules --project YOUR_FIREBASE_PROJECT_ID`. The rules limit each signed-in user to their own collection.

When someone creates or signs into an account, sets saved locally in that browser are copied to the account if its cloud collection is empty. Afterward, the account collection syncs across devices. Local-only sets that were cleared before this update cannot be recovered unless they were exported as a backup.
