# Portfolio Website

A modern, responsive portfolio website built with React, Vite, and Tailwind CSS.

## Features

- **Responsive Design**: Fully responsive layout that works on all devices
- **Smooth Navigation**: Smooth scrolling navigation with mobile menu
- **Sections**:
  - Hero/About Me - Introduction and overview
  - Projects - Showcase of your work with project cards
  - Skills - Visual representation of your technical skills
  - Education - Academic background and certifications
  - Contact - Contact form and social media links
- **Modern UI**: Clean, professional design with Tailwind CSS
- **Fast Performance**: Built with Vite for lightning-fast development and builds

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Customization

### Personalizing Your Portfolio

1. **Update Personal Information**:
   - Edit `src/components/Hero.jsx` - Change your name, title, and bio
   - Edit `src/components/Contact.jsx` - Update social media links and contact information
   - Edit `src/components/Footer.jsx` - Update copyright information

2. **Add Your Projects**:
   - Edit `src/components/Projects.jsx`
   - Update the `projects` array with your actual projects
   - Include title, description, technologies, GitHub links, and live demo URLs

3. **Update Your Skills**:
   - Edit `src/components/Skills.jsx`
   - Modify the `skillCategories` array with your actual skills and proficiency levels

4. **Add Your Education**:
   - Edit `src/components/Education.jsx`
   - Update the `education` array with your degrees and institutions
   - Update the `certifications` array with your certifications

5. **Customize Colors**:
   - Edit `tailwind.config.js` to customize the color scheme
   - Or directly modify the Tailwind classes in the components

## Tech Stack

- **React 19** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **ESLint** - Code linting

## Project Structure

```
portfolio/
├── public/           # Static assets
├── src/
│   ├── components/   # React components
│   │   ├── Navbar.jsx
│   │   ├── Hero.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   ├── Education.jsx
│   │   ├── Contact.jsx
│   │   └── Footer.jsx
│   ├── App.jsx       # Main app component
│   ├── main.jsx      # App entry point
│   └── index.css     # Global styles
├── index.html        # HTML template
├── package.json      # Dependencies
└── vite.config.js    # Vite configuration
```

## Deployment

You can deploy this portfolio to various platforms:

- **Vercel**: `npm install -g vercel && vercel`
- **Netlify**: Drag and drop the `dist` folder or connect your Git repository
- **GitHub Pages**: Use `gh-pages` package
- **Any static hosting**: Upload the `dist` folder

## License

Feel free to use this template for your own portfolio!
