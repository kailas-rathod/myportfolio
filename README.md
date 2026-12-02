# Kailas Rathod — Portfolio

Personal portfolio built with React and hosted on GitHub Pages.

## Local development

```bash
npm install
cp .env.example .env.local
npm start
```

## Contact form

The public contact form uses EmailJS. Configure these build variables in your local `.env.local` file and in your GitHub Pages build environment:

- `REACT_APP_EMAILJS_SERVICE_ID`
- `REACT_APP_EMAILJS_TEMPLATE_ID`
- `REACT_APP_EMAILJS_PUBLIC_KEY`

Set EmailJS allowed origins to your portfolio domain and enable provider-side abuse controls. The form includes basic validation and a honeypot field; the honeypot is only a lightweight spam deterrent.

## Deployment

The site is configured for `https://kailas-rathod.github.io/myportfolio`. Build with `npm run build` and deploy the generated `build/` directory using your GitHub Pages publishing workflow.
