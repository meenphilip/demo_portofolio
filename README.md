# ✨ Modern Morphic Portfolio Website

A stunning, modern portfolio website featuring glassmorphism design, smooth animations, and an immersive user experience. Built with React, Framer Motion, and Tailwind CSS.

![Modern Portfolio](https://img.shields.io/badge/React-18.2.0-blue?logo=react)
![Tailwind CSS](https://img.shields.io/badge/TailwindCSS-3.3.6-06B6D4?logo=tailwindcss)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-10.16.4-FF0080?logo=framer)
![Vite](https://img.shields.io/badge/Vite-7.3.1-646CFF?logo=vite)

---

## 📸 Screenshots

<div align="center">

### Light & Dark Mode
<table>
  <tr>
    <td width="50%">
      <img src="screenshots/home-light-mode.png" alt="Light Mode" />
      <p align="center"><em>Light Mode</em></p>
    </td>
    <td width="50%">
      <img src="screenshots/home-darkmode.png" alt="Dark Mode" />
      <p align="center"><em>Dark Mode</em></p>
    </td>
  </tr>
</table>

### Features & Sections
<table>
  <tr>
    <td width="50%">
      <img src="screenshots/features.png" alt="Features Section" />
      <p align="center"><em>Features Section</em></p>
    </td>
    <td width="50%">
      <img src="screenshots/techStack.png" alt="Tech Stack" />
      <p align="center"><em>Tech Stack Display</em></p>
    </td>
  </tr>
  <tr>
    <td width="50%">
      <img src="screenshots/Expreince.png" alt="Experience Timeline" />
      <p align="center"><em>Experience Timeline</em></p>
    </td>
    <td width="50%">
      <img src="screenshots/details.png" alt="Project Details" />
      <p align="center"><em>Project Details</em></p>
    </td>
  </tr>
</table>

</div>

---

## 🎯 Features

### 🎨 Design & UI
- **Glassmorphism Design** - Modern glass-effect components with backdrop blur
- **Dark/Light Theme Toggle** - Seamless theme switching with persistent storage
- **Responsive Layout** - Fully optimized for mobile, tablet, and desktop
- **Smooth Animations** - Powered by Framer Motion for fluid interactions
- **Gradient Accents** - Dynamic neon and pastel color schemes

### 💫 Interactive Elements
- **Morphing Blob Animation** - Mesmerizing shape-shifting blob with orbiting particles
- **Typing Effect** - Character-by-character text animation in hero section
- **3D Card Tilt Effects** - Interactive project cards that respond to mouse movement
- **Infinite Tech Stack Marquee** - Smooth scrolling technology showcase
- **Floating Gradient Orbs** - Animated background elements
- **Hover Glow Effects** - Interactive button and card highlights

### 🧩 Components
- **Sticky Navigation Bar** - Glass-effect navbar with smooth scroll navigation
- **Animated Hero Section** - Eye-catching landing with dynamic visuals
- **Experience Timeline** - Professional work history display
- **Project Showcase** - Grid layout with detailed project cards
- **Tech Stack Display** - Technologies organized by category
- **Contact Form** - Functional contact section with validation
- **Stats Counter** - Animated statistics and achievements
- **Testimonials Section** - Social proof and reviews
- **Scroll Progress Indicator** - Visual reading progress tracker

### ⚡ Performance & Accessibility
- **Fast Load Times** - Optimized build with Vite
- **Hot Module Replacement (HMR)** - Instant updates during development
- **Keyboard Accessible** - Full keyboard navigation support
- **SEO Friendly** - Semantic HTML structure
- **Cross-Browser Compatible** - Works on all modern browsers

---

##  Installation

### Prerequisites
- **Node.js** (v16 or higher)
- **npm** or **yarn** package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd portofolio_demo
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```
   Or with yarn:
   ```bash
   yarn install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```
   The application will open automatically at `http://localhost:5173/`

4. **Build for production**
   ```bash
   npm run build
   ```
   Production files will be generated in the `dist/` folder.

5. **Preview production build**
   ```bash
   npm run preview
   ```

---

## 📜 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build optimized production bundle |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |

---

## 🛠️ Tech Stack

### Core Technologies
- **[React 18.2.0](https://react.dev/)** - UI library
- **[Vite 7.3.1](https://vitejs.dev/)** - Build tool & dev server
- **[Tailwind CSS 3.3.6](https://tailwindcss.com/)** - Utility-first CSS framework
- **[Framer Motion 10.16.4](https://www.framer.com/motion/)** - Animation library

### Additional Libraries
- **[Lucide React](https://lucide.dev/)** - Icon library
- **PostCSS** - CSS transformations
- **Autoprefixer** - CSS vendor prefixes

### Development Tools
- **ESLint** - Code linting
- **Vite Plugin React** - Fast refresh support

---

## 📁 Project Structure

```
portfolio-website/
├── public/                      # Static assets
├── screenshots/                 # Project screenshots
├── src/
│   ├── assets/                 # Images, fonts, etc.
│   ├── components/
│   │   ├── AnimatedParticles.jsx
│   │   ├── Contact.jsx
│   │   ├── ExperienceTimeline.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Projects.jsx
│   │   ├── ScrollProgress.jsx
│   │   ├── StatsCounter.jsx
│   │   ├── TechStackMarquee.jsx
│   │   └── Testimonials.jsx
│   ├── context/
│   │   └── ThemeContext.jsx    # Theme provider
│   ├── App.jsx                 # Main app component
│   ├── App.css                 # App styles
│   ├── main.jsx                # Entry point
│   └── index.css               # Global styles
├── .gitignore
├── eslint.config.js            # ESLint configuration
├── index.html                  # HTML template
├── package.json                # Dependencies
├── postcss.config.js           # PostCSS config
├── tailwind.config.js          # Tailwind configuration
├── vite.config.js              # Vite configuration
├── CUSTOMIZATION_GUIDE.md      # Customization docs
├── PROJECT_SUMMARY.md          # Project overview
└── README.md                   # This file
```

---

## 🎨 Customization

### Quick Edits

| What to Customize | File Location |
|-------------------|---------------|
| **Colors & Theme** | `tailwind.config.js` |
| **Hero Section Text** | `src/components/Hero.jsx` |
| **Projects Portfolio** | `src/components/Projects.jsx` |
| **Tech Stack** | `src/components/TechStackMarquee.jsx` |
| **Contact Information** | `src/components/Contact.jsx` |
| **Navigation Links** | `src/components/Navbar.jsx` |
| **Social Media Links** | `src/components/Footer.jsx` |
| **Experience Timeline** | `src/components/ExperienceTimeline.jsx` |

### Theme Colors

The project includes a comprehensive color system:
- **Dark Mode**: Deep navy/charcoal with neon accents (cyan, purple, pink, lime)
- **Light Mode**: Soft gray/white with pastel accents

Customize colors in [`tailwind.config.js`](tailwind.config.js).

For detailed customization instructions, check out the [CUSTOMIZATION_GUIDE.md](CUSTOMIZATION_GUIDE.md).

---

## 🌐 Deployment

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
```bash
npm run build
# Drag & drop 'dist' folder to Netlify
```

### Deploy to GitHub Pages
1. Build the project: `npm run build`
2. Deploy the `dist` folder to `gh-pages` branch

---

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 💬 Support

If you have any questions or need help, feel free to open an issue or reach out!

---

## ⭐ Show Your Support

If you like this project, please give it a ⭐️ on GitHub!

---

<div align="center">

**Made with ❤️ using React, Tailwind CSS, and Framer Motion**

</div>
