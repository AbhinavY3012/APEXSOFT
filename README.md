# APEXSOFT TECHNOLOGY - React Application

A modern, professional React.js application for APEXSOFT TECHNOLOGY PVT LTD. featuring a complete website with light/dark mode functionality, responsive design, and multiple pages.

## Features

- ✨ **Modern React 18** with functional components and hooks
- 🌓 **Light/Dark Mode** with system preference detection
- 📱 **Fully Responsive** design for all devices
- 🎨 **Tailwind CSS** for styling
- 🧭 **React Router** for navigation
- 🎯 **Professional UI/UX** with smooth animations
- 📄 **Multiple Pages**: Home, Services, About, Portfolio, Blog, Careers, Contact
- 🔧 **Reusable Components** for maintainable code
- 💾 **Local Storage** for theme persistence

## Pages Included

1. **Home** - Hero section, services overview, testimonials, company intro
2. **Services** - Detailed service offerings (Mobile & Web Development)
3. **About** - Company mission, values, timeline, leadership team
4. **Portfolio** - Showcase of completed projects with case studies
5. **Blog** - Blog posts with search and category filtering
6. **Careers** - Job openings, company culture, benefits
7. **Contact** - Contact form and company information

## Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or navigate to the project directory:**
   ```bash
   cd "c:\Users\Palash Borgave\Documents\Apexsoft"
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and visit:**
   ```
   http://localhost:3000
   ```

### Build for Production

To create a production build:

```bash
npm run build
```

The build folder will contain the optimized production files.

## Project Structure

```
src/
├── components/          # Reusable components
│   ├── Header.js       # Navigation header with theme toggle
│   ├── Footer.js       # Site footer
│   └── Layout.js       # Main layout wrapper
├── contexts/           # React contexts
│   └── ThemeContext.js # Theme management (light/dark mode)
├── pages/              # Page components
│   ├── Home.js         # Homepage
│   ├── Services.js     # Services page
│   ├── About.js        # About page
│   ├── Portfolio.js    # Portfolio page
│   ├── Blog.js         # Blog page
│   ├── Careers.js      # Careers page
│   └── Contact.js      # Contact page
├── App.js              # Main app component with routing
├── index.js            # React entry point
└── index.css           # Global styles and Tailwind imports
```

## Key Features Explained

### Theme System
- Automatic detection of system preference (light/dark)
- Manual toggle with persistent storage
- Smooth transitions between themes
- Tailwind CSS dark mode classes

### Responsive Design
- Mobile-first approach
- Breakpoint-based layouts
- Touch-friendly navigation
- Optimized images and content

### Navigation
- React Router for client-side routing
- Active link highlighting
- Mobile hamburger menu
- Smooth page transitions

### Components
- Modular and reusable
- Consistent styling with Tailwind classes
- Professional animations and hover effects
- Accessible design patterns

## Customization

### Colors
The primary color scheme can be modified in `tailwind.config.js`:

```javascript
colors: {
  primary: "#1173d4",           // Main brand color
  "background-light": "#f6f7f8", // Light theme background
  "background-dark": "#101922",   // Dark theme background
}
```

### Content
- Update company information in the respective page components
- Replace placeholder images with actual company photos
- Modify contact information in `Contact.js`
- Update social links and company details

### Styling
- Global styles are in `src/index.css`
- Component-specific styles use Tailwind classes
- Custom CSS classes are defined in the `@layer components` section

## Technologies Used

- **React 18** - Frontend framework
- **React Router DOM** - Client-side routing
- **Tailwind CSS** - Utility-first CSS framework
- **Material Symbols** - Icon library
- **Inter Font** - Typography

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is proprietary to APEXSOFT TECHNOLOGY PVT LTD.

---

**APEXSOFT TECHNOLOGY PVT LTD.**  
Leading IT solutions provider specializing in Android, web, and iOS development.
