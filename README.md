# Portfolio 3D - Dayanand Sharma

A brutalist, 3D-enhanced portfolio website with smooth scroll animations using GSAP, Lenis, Three.js, Vite, and Tailwind CSS.

## Features

- 🎨 **Brutalist Design** - Bold typography, minimal aesthetics
- 🌟 **3D Graphics** - Three.js geometric shapes and particle systems
- 🎬 **GSAP Animations** - ScrollTrigger-based reveal animations
- 📜 **Lenis Smooth Scroll** - Buttery smooth scrolling experience
- ⚡ **Vite** - Lightning-fast development and build
- 🎨 **Tailwind CSS** - Utility-first styling
- 📱 **Responsive** - Works on all devices

## Tech Stack

- **Vite** - Build tool
- **Three.js** - 3D graphics
- **GSAP** - Animation library
- **Lenis** - Smooth scroll
- **Tailwind CSS** - Styling
- **Vanilla JS** - No framework overhead

## Installation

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

## Project Structure

```
portfolio-3d/
├── public/           # Static assets
├── src/
│   ├── main.js      # Main JavaScript + GSAP animations
│   ├── three-scene.js # Three.js 3D setup
│   └── style.css    # Tailwind + custom styles
├── index.html       # Main HTML file
├── package.json     # Dependencies
├── tailwind.config.js
├── postcss.config.js
└── vite.config.js
```

## Key Libraries

- **@studio-freight/lenis** - Smooth scroll
- **gsap** - Animation framework
- **three** - 3D graphics

## Customization

### Colors
Edit `tailwind.config.js` to change the neon-green accent color:
```js
colors: {
  'neon-green': '#00ff00', // Change this
}
```

### 3D Models
Modify `src/three-scene.js` to add/change 3D shapes

### Animations
Adjust GSAP animations in `src/main.js`

## Performance

- Optimized Three.js rendering
- Efficient GSAP ScrollTriggers
- Tailwind CSS purging in production
- Vite code splitting

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

MIT
