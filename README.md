# Varun Raj — Software Engineer Portfolio

A responsive, dark-theme React portfolio built with Vite and plain CSS.

## 1. Requirements
- Node.js 18+ (Node.js 20 LTS recommended)
- npm

## 2. Run locally
Open a terminal in this project folder and run:

```bash
npm install
npm run dev
```

Vite will print a local URL, usually `http://localhost:5173`. Open it in your browser.

## 3. Personalize before publishing
Search the project for `TODO` and update:
- `src/App.jsx`: email, GitHub URL and LinkedIn URL in the `profile` object.
- `src/App.jsx`: project GitHub and demo URLs in the `projects` array.
- Add your real job titles, dates and exact employment type to the experience section.
- Verify every project description and technology against the work you actually completed.
- Add a PDF resume in `public/` and add a resume button/link if desired. Do not publish a resume containing private information.

The displayed name is currently `Varun Raj`; change it in `src/App.jsx` and `index.html` if you prefer a different professional name.

## 4. Build for production
```bash
npm run build
npm run preview
```
The production site is generated in the `dist/` folder.

## 5. Deploy to Vercel
1. Create a GitHub repository and push this project.
2. Sign in to Vercel and choose **Add New → Project**.
3. Import the GitHub repository.
4. Framework preset: **Vite**.
5. Build command: `npm run build`.
6. Output directory: `dist`.
7. Click **Deploy**.

## 6. Suggested next improvements
- Add real project screenshots and GitHub repository links.
- Add a downloadable PDF resume.
- Add a working contact form using a form service or your own backend.
- Add a custom domain.

## Notes
This is a frontend-only portfolio. The email link opens the visitor's email application; no messages are stored or sent by a backend. Placeholder social/project links must be replaced before launch.
