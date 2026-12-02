# Kailas Rathod — Portfolio

Personal portfolio built with React and hosted on GitHub Pages.

## Local development

```bash
npm ci
npm start
```

## Contact form

The contact form always has a no-setup fallback: if EmailJS is not configured, submitting the form opens the visitor's default email app with the message addressed to the portfolio contact email.

For direct in-page delivery through EmailJS, configure these build variables in a local `.env.local` file and in the deployment environment:

- `REACT_APP_EMAILJS_SERVICE_ID`
- `REACT_APP_EMAILJS_TEMPLATE_ID`
- `REACT_APP_EMAILJS_PUBLIC_KEY`

These are browser-side EmailJS identifiers, not private server credentials. Restrict the EmailJS service to the portfolio domain and enable provider-side abuse controls. The form includes basic validation and a honeypot field; the honeypot is only a lightweight spam deterrent.

## Deployment

The site is configured for `https://kailas-rathod.github.io/myportfolio`. Build with `npm run build` and deploy the generated `build/` directory using GitHub Pages.

A GitHub Actions build check runs on pull requests targeting `main` and pushes to `main` or the maintenance branch.
