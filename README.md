# Portfolio Website

A modern, responsive one-page portfolio website built with React and Tailwind CSS.

## Features

✨ **Modern Design** - Clean, minimalist UI with gradient accents  
📱 **Fully Responsive** - Perfect on mobile, tablet, and desktop  
⚡ **Smooth Animations** - Fade-in effects and hover interactions  
🎨 **Tailwind CSS** - Utility-first styling with custom animations  
⚙️ **React Components** - Reusable, modular component structure  
🎯 **Complete Sections**:
- Hero/Intro with profile image
- Core Strengths (4 highlighted areas)
- Technical Skills with progress bars
- Achievements with metrics
- Contact form
- Footer with social links

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```
   The site opens at `http://localhost:3000`

3. **Build for production:**
   ```bash
   npm run build
   ```

## Customization

### Edit Personal Information
Open `src/App.jsx` and update:
- Name and title in the Hero section
- Profile image URL
- All text content
- Contact information

### Modify Colors
Edit `tailwind.config.js` to customize the purple/pink gradient scheme

### Add Social Links
Update the Footer component with your actual social media URLs

## File Structure

```
Portfolio/
├── src/
│   ├── App.jsx          # Main component with all sections
│   ├── main.jsx         # React entry point
│   └── index.css        # Tailwind & custom animations
├── index.html           # HTML template
├── package.json         # Dependencies
├── tailwind.config.js   # Tailwind customization
└── vite.config.js       # Vite configuration
```

## Tech Stack

- **React 18** - UI library
- **Tailwind CSS** - Styling framework
- **Vite** - Build tool & dev server
- **PostCSS** - CSS processing

## Production Deploy

Ready to deploy on Vercel, Netlify, or GitHub Pages. The `npm run build` command generates optimized static files in the `dist` folder.

---

**Customize with your own content and deploy!**
