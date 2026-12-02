# Kailas Rathod — Portfolio

Personal portfolio built with React and hosted on GitHub Pages.

## Local development

```bash
npm install
cp .env.example .env.local
npm start
```

Fill in Firebase and EmailJS values in `.env.local` before using admin sign-in or the contact form. The public portfolio can still be viewed without those integrations.

## Administrator sign-in

See [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) for Firebase project setup, enabling Email/Password authentication, configuring GitHub Pages build variables, and securely granting the Firebase custom `admin` claim to `kailas.rathod@yahoo.com`.

Admin sign-in URL: `/admin/login`.

## Contact form

The contact form reads its EmailJS service ID, template ID, and public key from `REACT_APP_EMAILJS_SERVICE_ID`, `REACT_APP_EMAILJS_TEMPLATE_ID`, and `REACT_APP_EMAILJS_PUBLIC_KEY`. Configure these in the build environment. Set EmailJS allowed origins and enable provider-side abuse controls; the browser honeypot is only a lightweight spam deterrent, not a substitute for server-side rate limiting.

## Deployment

The site is configured for `https://kailas-rathod.github.io/myportfolio`. Build with `npm run build`; deploy the generated `build/` directory using your GitHub Pages publishing workflow.
