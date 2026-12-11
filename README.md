# Abhijit Wanare – Next.js Portfolio

Converted from the supplied `index(2).html` into a Next.js 14 App Router project.

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## CV download

The hero's **Download CV** link is configured for:

`public/Abhijit_Wanare_CV.pdf`

The CV itself was not included with the HTML upload. Add your latest CV PDF to the `public` folder using that exact filename. Once you upload your CV here, I can place it in the project for you.

## Contact form

The contact form submits to FormSubmit's AJAX endpoint for `abhijitwanare01@gmail.com`. FormSubmit may require email activation/verification the first time it is used. If sending fails, the form now shows a clear failure message instead of incorrectly reporting success.

## Project structure

- `app/page.jsx` – Next.js homepage
- `app/layout.jsx` – Root layout and metadata
- `app/PortfolioContent.jsx` – Interactive portfolio and contact form
- `app/portfolio-content.js` – Original portfolio page markup
- `app/globals.css` – Original design styles plus responsive refinements
- `public/` – Static assets and CV file
