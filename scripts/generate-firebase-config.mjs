import { writeFile } from 'node:fs/promises';

const required = ['FIREBASE_API_KEY', 'FIREBASE_AUTH_DOMAIN', 'FIREBASE_PROJECT_ID', 'FIREBASE_APP_ID'];
const missing = required.filter((name) => !process.env[name]);

if (missing.length) {
  console.warn(`Firebase config is incomplete (${missing.join(', ')}). The site will use local-only storage.`);
  await writeFile('firebase-config.js', 'window.BRICKVAULT_FIREBASE_CONFIG = null;\n');
} else {
  const config = {
    apiKey: process.env.FIREBASE_API_KEY,
    authDomain: process.env.FIREBASE_AUTH_DOMAIN,
    projectId: process.env.FIREBASE_PROJECT_ID,
    appId: process.env.FIREBASE_APP_ID,
    ...(process.env.FIREBASE_STORAGE_BUCKET ? { storageBucket: process.env.FIREBASE_STORAGE_BUCKET } : {}),
    ...(process.env.FIREBASE_MESSAGING_SENDER_ID ? { messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID } : {})
  };
  await writeFile('firebase-config.js', `window.BRICKVAULT_FIREBASE_CONFIG = ${JSON.stringify(config)};\n`);
}
