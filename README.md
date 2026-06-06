# Parvathi N — Portfolio (React)

A professional portfolio website built with React JS.

---

## 🚀 Quick Start

### 1. Install Node.js
Download from https://nodejs.org (version 16 or above)

### 2. Install dependencies
Open terminal in this folder and run:
```
npm install
```

### 3. Start the development server
```
npm start
```
Your portfolio opens at **http://localhost:3000** 🎉

### 4. Build for production
```
npm run build
```
This creates a `build/` folder you can upload to Netlify, Vercel, or any web host.

---

## 📁 Project Structure

```
parvathi-portfolio/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── photo.jpeg         
│   ├── components/
│   │   ├── Nav.jsx / Nav.css
│   │   ├── Hero.jsx / Hero.css
│   │   ├── About.jsx / About.css
│   │   ├── Skills.jsx / Skills.css
│   │   ├── Certifications.jsx / Certifications.css
│   │   ├── Experience.jsx / Experience.css
│   │   ├── Projects.jsx / Projects.css
│   │   ├── Achievements.jsx / Achievements.css
│   │   ├── Contact.jsx / Contact.css
│   │   ├── Footer.jsx / Footer.css
│   │   └── ScrollProgress.jsx
│   ├── hooks/
│   │   └── useFadeIn.js        ← Scroll animation hook
│   ├── data.js                 ← All your content (edit here!)
│   ├── App.js
│   ├── index.js
│   └── index.css               ← Global styles
└── package.json
```

---

## ✏️ How to Update Content

All your portfolio data lives in **`src/data.js`** — just edit that file:

- **Certifications** → add/remove items in the `certifications` array
- **Experience** → edit the `experiences` array
- **Projects** → edit the `projects` array
- **Achievements** → edit the `achievements` array

---

## 🌐 Free Hosting Options

| Platform | Steps |
|----------|-------|
| **Netlify** | Drag & drop the `build/` folder at netlify.com |
| **Vercel** | `npm i -g vercel` then `vercel` in project folder |
| **GitHub Pages** | Push to GitHub, enable Pages in repo settings |

---

## 📬 Contact
- Email: Parvathi2042006@gmail.com
- GitHub: https://github.com/Parvathi204
- LinkedIn: https://www.linkedin.com/in/parvathi-n-2a3931275/
