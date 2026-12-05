# Modern Animated Developer Portfolio

A premium, fully responsive personal portfolio website for a Full Stack Web Developer.

## Tech Stack

- **React 19** + **Vite**
- **Tailwind CSS v4**
- **Framer Motion** (animations)
- **Lucide React** + **React Icons**
- Semantic HTML, accessibility-aware, reduced-motion support

## Features

- Dark modern theme with neon cyan / violet accents
- Glassmorphism cards & gradient text
- Animated hero with typing effect and floating particles
- Sticky glass navbar with active section indicator + mobile menu
- Skills grid with hover effects (no fake percentages)
- Project cards with 3D tilt and image zoom
- Animated timeline for experience & education
- Contact form with client-side validation (ready for Formspree / EmailJS)
- Smooth scroll, scroll-reveal, staggered animations
- Fully responsive (mobile → desktop)
- SEO meta tags & performance-minded structure

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Customization

1. **Personal info** – Update name, bio, email, social links in:
   - `src/sections/Hero.jsx`
   - `src/sections/About.jsx`
   - `src/sections/Contact.jsx`
   - `src/components/Footer.jsx`
   - `src/components/Navbar.jsx`

2. **Projects** – Edit the `projects` array in `src/sections/Projects.jsx`. Add real image paths under `src/assets/images/`.

3. **Experience / Education** – Edit the `timeline` array in `src/sections/Experience.jsx`.

4. **Skills** – Update `skillGroups` in `src/sections/Skills.jsx`.

5. **Resume** – Place your resume as `public/resume.pdf`.

6. **Contact form** – In `src/sections/Contact.jsx`, replace the placeholder submit logic with Formspree, EmailJS, or your own backend endpoint.

## Folder Structure

```
src/
├── assets/
│   ├── images/
│   └── icons/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── AnimatedText.jsx
│   ├── SectionHeading.jsx
│   ├── ProjectCard.jsx
│   └── SkillCard.jsx
├── sections/
│   ├── Hero.jsx
│   ├── About.jsx
│   ├── Skills.jsx
│   ├── Projects.jsx
│   ├── Experience.jsx
│   └── Contact.jsx
├── hooks/
├── utils/
├── App.jsx
├── main.jsx
└── index.css
```

## License

MIT – feel free to use and adapt for your own portfolio.
