# Yean Seakhong: Portfolio Website

A bilingual (English / Khmer) personal portfolio built with **React + Vite**, **Framer Motion**, and **Lucide icons**.
Sections: Home, About, Education, Skills, Certificates, My CV, Contact. (Projects will be added later.)

---

## 1. Install and run (VS Code)

1. Install **Node.js (LTS)** from https://nodejs.org and **VS Code**.
2. Unzip this folder, then in VS Code choose **File → Open Folder** and pick `YeanSeakhong-Portfolio`.
3. Open the terminal (**Terminal → New Terminal**) and run:

```bash
npm install      # downloads the libraries (once)
npm run dev      # starts the website
```

4. Open the address shown (usually http://localhost:5173).

## 2. Test checklist

- Click **EN / ខ្មែរ**: all text changes without a refresh; reload the page and the choice is remembered.
- Click every menu link; shrink the browser (or press F12 → phone icon) and test the mobile ☰ menu.
- **View CV** opens the PDF; **Download CV** saves it.
- Submit the empty contact form: you should see red messages. Try a bad email like `abc`.
- Open the Certificates section: an empty-state card shows until you add real certificates.

## 3. Things you MUST edit

| What | Where |
|---|---|
| GitHub and Facebook links | `src/data/links.js` (replace `YOUR-USERNAME` and `YOUR-PROFILE`) |
| Skill levels (1 Learning, 2 Familiar, 3 Comfortable) | `src/data/skills.js` |
| Any text (English or Khmer) | `src/translations/en.js` and `km.js` |
| Profile photo | replace `public/images/profile.jpg` (keep the same name) |
| CV PDF | replace `public/documents/Yean-Seakhong-CV.pdf` (keep the same name) |

## 4. Add certificates (real ones only)

1. Copy the image into `public/certificates/` (example: `python-course.jpg`).
2. Open `src/data/certificates.js` and add:

```js
{ id: 1, name: "Course Name", organization: "Organization", date: "June 2026", image: "/certificates/python-course.jpg" },
```

## 5. Contact form (real email delivery)

The form works in two modes:

- **Without setup:** it opens the visitor's email app with the message filled in (a `mailto:` link).
- **With Formspree (recommended):** messages arrive in your inbox, and the visitor stays on your site.

Setup (free):
1. Create an account at https://formspree.io and click **New Form**. Use your email `seakhongyean096t@gmail.com`.
2. Copy the form URL (looks like `https://formspree.io/f/abcdwxyz`).
3. In the project folder, copy `.env.example` to a new file named `.env` and paste the URL:
   `VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/abcdwxyz`
4. Restart `npm run dev`. On Vercel, add the same variable (see section 7).
5. Send a test message and confirm it in your inbox. Formspree may ask you to verify your email the first time.

## 6. Build and upload to GitHub

```bash
npm run build      # creates the "dist" folder (the production website)
npm run preview    # optional: test the production build locally
```

1. Create a GitHub account, then click **New repository**. Name it `yeanseakhong-portfolio` (leave it empty, no README).
2. In the VS Code terminal:

```bash
git init
git add .
git commit -m "Initial portfolio"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/yeanseakhong-portfolio.git
git push -u origin main
```

(`.env` is ignored by Git, so your private form URL is not uploaded.)

## 7. Deploy with Vercel (free) and get a public URL

1. Go to https://vercel.com and sign up with **Continue with GitHub**.
2. Click **Add New → Project** and import `yeanseakhong-portfolio`.
3. Vercel detects **Vite** automatically (Build: `npm run build`, Output: `dist`).
4. Open **Environment Variables**, add `VITE_FORMSPREE_ENDPOINT` with your Formspree URL.
5. Click **Deploy**. After about a minute you get a public link like `https://yeanseakhong-portfolio.vercel.app`.
6. Every time you push to GitHub, Vercel updates the site automatically.

## 8. Project structure

```
public/images, certificates, documents   <- your files
src/components   <- small reusable pieces (Navbar, Button, cards...)
src/sections     <- one file per section of the page
src/data         <- content you edit (links, skills, certificates)
src/translations <- en.js, km.js, LanguageContext.jsx (language system)
src/App.css      <- colors (top of file) and all styles
```

## 9. How the language switch works (simple version)

`LanguageContext.jsx` stores the current language (`en` or `km`) and saves it in the browser.
Every component calls `const { t } = useLang()` and shows text like `t.about.title`.
When you click the switch, `t` changes to the other file, and React redraws the text.

## 10. Adding Projects later

Create `src/data/projects.js` and `src/sections/Projects.jsx`, add `<Projects />` in `App.jsx`, and add `"projects"`
to the `SECTION_IDS` list in `Navbar.jsx` plus a `projects` label in both translation files.
