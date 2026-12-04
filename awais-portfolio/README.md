# Awais Afridi | Machine Learning Engineer Portfolio

A responsive personal portfolio built with React and Vite to showcase professional experience, technical skills, projects, certifications, and contact information.

## Features

- Responsive layout for desktop, tablet, and mobile
- Light and dark theme support
- About, skills, experience, projects, certificates, and contact sections
- Project search and category filters
- Certificate cards with PDF/image links
- Contact form integration using FormSubmit
- Smooth navigation and interface animations

## Tech stack

- React
- Vite
- JavaScript
- CSS
- Lucide React icons

## Getting started

### Requirements

Install Node.js (LTS recommended). npm is included with Node.js.

### 1. Install dependencies

Run this command in the project root, where `package.json` is located:

```bash
npm install
```

### 2. Start the development server

```bash
npm run dev
```

Open the local URL printed in your terminal. Vite commonly uses `http://localhost:5173`.

### 3. Build for production

```bash
npm run build
```

### 4. Preview the production build

```bash
npm run preview
```

## Project structure

```text
awais-react-portfolio/
├── public/
│   ├── images/
│   │   └── awais.png
│   ├── pro_imgs/
│   │   ├── movies.jpg
│   │   ├── heart.jpg
│   │   ├── digit.webp
│   │   ├── house.jpg
│   │   ├── facial.webp
│   │   └── autoguardi.jpg
│   └── certificates/
│       ├── machine-learning.pdf
│       └── ...
├── src/
│   ├── components/
│   │   └── Certificate.jsx
│   ├── App.jsx
│   ├── data.js
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
├── .gitignore
└── README.md
```

Your actual component folders may differ. Keep import paths consistent with your project.

## Add images

Put your profile photo in `public/images/` and project screenshots in `public/pro_imgs/`. Use the filenames referenced in your project data, or update the paths in `src/data.js`.

## Add certificates

1. Create `public/certificates/` if it does not exist.
2. Copy your certificate PDFs or images into that folder.
3. Add the path to the corresponding certificate object in `src/data.js`.

Example:

```js
{
  id: 1,
  title: "Machine Learning Certification",
  issuer: "Certificate Issuer",
  category: "Machine Learning",
  date: "2026",
  credentialId: "ML-001",
  summary: "Completed training in machine learning.",
  skills: ["Python", "Scikit-learn", "Machine Learning"],
  file: "/certificates/machine-learning.pdf"
}
```

A file at `public/certificates/course.pdf` is referenced in React as `/certificates/course.pdf`.

Only publish certificates you are comfortable making publicly accessible. Remove private information before uploading them.

## Contact form

If you use FormSubmit, verify the recipient email address in your form code and complete its email activation process if requested. Never put passwords, API keys, or other secrets in frontend source code.

## Deployment

This is a frontend React/Vite application. For static hosting, use:

- Build command: `npm run build`
- Output/publish directory: `dist`

If you add a separate backend, deploy it separately and configure the frontend to use its deployed API URL. Deploying this frontend does not automatically deploy a backend.

## Before publishing

- Replace placeholder images with your own assets.
- Check all project, GitHub, LinkedIn, and contact links.
- Verify certificate details and file paths.
- Test on mobile and desktop.
- Run `npm run build` and fix any errors.
- Keep private credentials and `.env` files out of Git.

## License

Portfolio content, personal information, project descriptions, and certificate files belong to their respective owners. Add a license if you intend to grant reuse rights.
