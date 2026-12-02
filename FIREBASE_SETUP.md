# Firebase administrator sign-in setup

The portfolio is a static React site hosted on GitHub Pages. Firebase Authentication handles sign-in; the admin page also requires a server-issued Firebase custom claim named `admin: true`. An email check in browser code is not a security boundary, and no service-account credential belongs in this repository.

## 1. Create the Firebase project

1. Open https://console.firebase.google.com/ and create a project.
2. Add a **Web app** and copy its Firebase web configuration.
3. In **Authentication → Sign-in method**, enable **Email/Password**.
4. In **Authentication → Users**, add `kailas.rathod@yahoo.com` as a user and set a strong password. Do not commit or share that password.
5. In **Authentication → Settings → Authorized domains**, add your GitHub Pages hostname: `kailas-rathod.github.io`.

## 2. Configure the portfolio build

Set these variables in the GitHub repository's **Settings → Secrets and variables → Actions → Variables** (or your build environment):

- `REACT_APP_FIREBASE_API_KEY`
- `REACT_APP_FIREBASE_AUTH_DOMAIN`
- `REACT_APP_FIREBASE_PROJECT_ID`
- `REACT_APP_FIREBASE_APP_ID`
- `REACT_APP_ADMIN_EMAIL` = `kailas.rathod@yahoo.com`

Firebase web configuration values identify the project and are intended to be used by browser apps; they are not server credentials. Restrict the API key to the required Firebase APIs and your website referrers where supported.

For a local build, put the same variables in an untracked `.env.local` file at the project root. Never add passwords, service-account JSON, private keys, or Admin SDK credentials to a `REACT_APP_*` variable.

## 3. Grant the administrator claim securely

A successful email/password login alone does **not** grant admin access. The user must also have the Firebase custom claim `admin: true`.

Use a trusted, private environment with the Firebase Admin SDK and Application Default Credentials (or another secure credential provider) to set the claim for the Firebase Auth UID belonging to `kailas.rathod@yahoo.com`:

```js
const admin = require("firebase-admin");
admin.initializeApp();
const user = await admin.auth().getUserByEmail("kailas.rathod@yahoo.com");
await admin.auth().setCustomUserClaims(user.uid, { admin: true });
console.log("Administrator claim assigned.");
```

Run this only in a secured admin environment after installing `firebase-admin` and authenticating with Google Cloud Application Default Credentials for the correct project. Do not run this in the browser or commit credentials. If the user was already signed in, sign out and back in (or refresh the ID token) after assigning the claim.

## 4. Deploy and verify

1. Configure your GitHub Pages deployment workflow to pass the variables above to `npm run build`.
2. Deploy the updated site.
3. Open `https://kailas-rathod.github.io/myportfolio/admin/login`.
4. Sign in with the administrator email and the password created in Firebase Authentication.
5. Confirm that an account without the `admin` custom claim is denied access.

## Important security boundary

Do not store private portfolio content or accept privileged writes merely because the UI route is protected. If you later add Firestore, Storage, or other backend data, enforce authorization in Firebase Security Rules using `request.auth.token.admin == true`. The client-side route guard is only a user-interface layer.
