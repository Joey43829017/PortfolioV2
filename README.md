# Joseph Kozlowski - Mechanical Engineering Portfolio

Undergraduate Teaching Assistant & Mechanical Engineering Student at Ohio State University

## 🚀 Quick Start

This is a static portfolio website hosted on GitHub Pages with **zero build steps**. All CSS/JS load via CDN for instant deployment.

### Local Preview

```bash
cd "C:\Users\joeyk\OneDrive\Documents\Assets\portfolio"
# Just open index.html in your browser
start index.html
```

### Deploy to GitHub Pages

1. Push all files to your repository: `https://github.com/Joey43829017/portfolio`
2. Go to repo **Settings → Pages**
3. Select **Branch: main**, **Folder: / (root)**
4. Click **Save** - site goes live at `https://joey43829017.github.io/portfolio/`

---

## 📄 Project List

| Project | Description | Documentation |
|---------|-------------|---------------|
| **Zero Torque Golf Putter** ⭐ | Production-ready putter with CNC machining and Onshape drawings | [`Putter Report.pdf`](assets/pdfs/Putter Report.pdf) |
| Vibration Isolation System | MATLAB analysis with curve fitting | [`Numerical Methods Final Project Report.pdf`](assets/pdfs/Numerical Methods Final Project Report.pdf) |
| Air Motor Piston Lab | Machine shop hands-on experience | No PDF (description only) |
| Arduino Mechatronics | Embedded systems project | [`ME 2900 Arduino Poster.pdf`](assets/pdfs/ME 2900 Arduino Poster.pdf) |
| Computer on Wheels | Cost optimization for hospitals | [`Technical Design Review 1182.pdf`](assets/pdfs/Technical Design Review 1182.pdf) |

---

## 📁 PDF Upload Guide

Upload project documentation to the `/assets/pdfs/` folder:

```bash
# Copy PDFs from your local folder
xcopy "C:\Users\joeyk\OneDrive\Documents\Assets\pdfs\*" "C:\Users\joeyk\OneDrive\Documents\Assets\portfolio\assets\pdfs\" /Y
```

**Required PDF Files:**
- `Putter Report.pdf` → Zero Torque Golf Putter
- `Numerical Methods Final Project Report.pdf` → Vibration Isolation System
- `ME 2900 Arduino Poster.pdf` → Arduino Mechatronics Project
- `Technical Design Review 1182.pdf` → Computer on Wheels Design

**Air Motor Piston**: No PDF needed (description-only card)

---

## 🎨 Color Scheme Guide (Ohio State Theme)

```css
Primary Red:    #BB0000  /* Ohio State cardinal */
Dark Grey:      #2D2D2D  /* Text and backgrounds */
Light Grey:     #F5F5F5  /* Sections and cards */
White:          #FFFFFF  /* Primary background */
```

Use these colors for branding consistency. All pages already implement Ohio State red/grey theme.

---

## 📖 Pages Overview

### Homepage (`index.html`)
- Hero section with introduction
- Featured projects grid (Zero Torque Putter first and largest)
- Skills overview
- Contact form

### Projects Page (`projects.html`)
- Detailed project cards with PDF iframes
- Zero Torque Putter full-page case study
- All 5 projects with tech stack badges

### About Page (`about.html`)
- Professional bio
- Education & experience
- Technical skills breakdown
- GitHub link

### Contact Page (`contact.html`)
- Contact form with validation
- Alternative contact methods (email, GitHub, LinkedIn)
- Ohio State footer

---

## 🔧 File Structure

```
portfolio/
├── index.html              ← Homepage
├── projects.html           ← All projects with PDFs
├── about.html              ← Bio & skills
├── contact.html            ← Contact form
├── assets/
│   ├── pdfs/               ← Upload 4 PDF docs here
│   │   ├── Putter Report.pdf
│   │   ├── Numerical Methods Final Project Report.pdf
│   │   ├── ME 2900 Arduino Poster.pdf
│   │   └── Technical Design Review 1182.pdf
│   └── images/             ← Optional: profile photos
├── styles/
│   ├── main.css            ← Ohio State theme CSS
│   └── responsive.css      ← Responsive styles (optional)
├── scripts/
│   ├── main.js             ← Form validation & interactivity
│   └── contact-form.js     ← Contact form logic
├── CNAME                   ← Custom domain (GitHub Pages)
├── .nojekyll              ← GitHub Pages cache control
├── robots.txt              ← SEO optimization
├── favicon.ico             ← Browser tab icon
└── README.md               ← This file
```

---

## 🌐 GitHub Profile Links

### Primary Portfolio
- **Code**: [`github.com/Joey43829017`](https://github.com/Joey43829017)

### V2 Options (Future Consideration)
- Create separate repos: `portfolio-v2`, `engineering-portfolio`
- Use GitHub Pages subdirectories for project-specific pages

---

## 📱 Responsive Design

The site is fully responsive with mobile-first approach:
- ✅ Desktop (1200px+)
- ✅ Tablet (768px - 1200px)
- ✅ Mobile (< 768px)

Test on all device sizes in your browser's Developer Tools.

---

## 📄 License

This portfolio is my personal work and not affiliated with Ohio State University. All project documentation PDFs belong to their respective owners.

---

## 🎯 Next Steps

1. ✅ Push files to GitHub repository
2. ✅ Upload 4 PDF files to `/assets/pdfs/` on GitHub
3. ✅ Go to repo Settings → Pages
4. ✅ Enable GitHub Pages (Branch: main, Folder: /)
5. ✅ Visit `https://joey43829017.github.io/portfolio/`

---

**Questions?** Contact: kozlowski.109@osu.edu
