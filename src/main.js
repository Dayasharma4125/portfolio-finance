import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';
import { ThreeScene } from './three-scene.js';

gsap.registerPlugin(ScrollTrigger);

// Initialize Lenis smooth scroll
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Integrate Lenis with GSAP ScrollTrigger
lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// Initialize Three.js scene
const threeScene = new ThreeScene();

// Update Three.js scene on scroll
lenis.on('scroll', ({ scroll, limit }) => {
  const scrollProgress = scroll / limit;
  threeScene.updateOnScroll(scrollProgress);
});

// Hero animations
gsap.from('.hero-line', {
  x: -200,
  opacity: 0,
  duration: 1,
  stagger: 0.2,
  ease: 'power3.out',
});

gsap.from('.hero-subtitle', {
  y: 50,
  opacity: 0,
  duration: 1,
  delay: 0.6,
  ease: 'power3.out',
});

gsap.from('.tagline', {
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  delay: 0.8,
  ease: 'power3.out',
});

gsap.from('.stat', {
  scale: 0.8,
  opacity: 0,
  duration: 0.6,
  stagger: 0.1,
  delay: 1,
  ease: 'back.out(1.7)',
});

// Number rail animation
const numberRail = document.getElementById('numberRail');
for (let i = 100; i >= 0; i--) {
  const span = document.createElement('span');
  span.textContent = String(i).padStart(3, '0');
  span.classList.add('transition-all', 'duration-300');
  numberRail.appendChild(span);
}

// Update active number on scroll
lenis.on('scroll', ({ scroll, limit }) => {
  const scrollPercent = (scroll / limit) * 100;
  const activeNumber = Math.floor(scrollPercent);
  
  const numbers = numberRail.querySelectorAll('span');
  numbers.forEach((num, index) => {
    if (100 - index === activeNumber) {
      num.classList.add('text-neon-green', 'opacity-100', 'scale-110');
      num.classList.remove('opacity-30');
    } else {
      num.classList.remove('text-neon-green', 'opacity-100', 'scale-110');
      num.classList.add('opacity-30');
    }
  });
});

// Section animations
const sections = document.querySelectorAll('.scroll-section');

sections.forEach((section, index) => {
  // Section title animation
  gsap.from(section.querySelector('.section-title'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      end: 'top 50%',
      scrub: 1,
    },
    x: -100,
    opacity: 0,
  });

  // Section number animation
  gsap.from(section.querySelector('.section-number'), {
    scrollTrigger: {
      trigger: section,
      start: 'top 80%',
      end: 'top 30%',
      scrub: 1,
    },
    scale: 0.5,
    opacity: 0,
  });
});

// About section animations
gsap.from('.about-image', {
  scrollTrigger: {
    trigger: '.about-image',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  scale: 0.8,
  opacity: 0,
  rotation: 5,
});

gsap.from('.about-text p', {
  scrollTrigger: {
    trigger: '.about-text',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  y: 50,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: 'power3.out',
});

// Skills animation
gsap.from('.skill-column', {
  scrollTrigger: {
    trigger: '.skills-columns',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  y: 100,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: 'power3.out',
});

// Experience timeline animation
gsap.from('.experience-item', {
  scrollTrigger: {
    trigger: '.experience-section',
    start: 'top 70%',
    toggleActions: 'play none none reverse',
  },
  x: -100,
  opacity: 0,
  duration: 1,
  stagger: 0.3,
  ease: 'power3.out',
});

// Projects grid animation
gsap.from('.project-card', {
  scrollTrigger: {
    trigger: '.projects-grid',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  scale: 0.8,
  opacity: 0,
  duration: 0.8,
  stagger: 0.15,
  ease: 'back.out(1.5)',
});

// Project card hover effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card) => {
  card.addEventListener('mouseenter', () => {
    gsap.to(card, {
      y: -20,
      duration: 0.3,
      ease: 'power2.out',
    });
  });

  card.addEventListener('mouseleave', () => {
    gsap.to(card, {
      y: 0,
      duration: 0.3,
      ease: 'power2.out',
    });
  });
});

// Education cards animation
gsap.from('.education-card', {
  scrollTrigger: {
    trigger: '.education-cards',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  y: 100,
  opacity: 0,
  duration: 0.8,
  stagger: 0.2,
  ease: 'power3.out',
});

// Contact section animation
gsap.from('.contact-title', {
  scrollTrigger: {
    trigger: '.contact-section',
    start: 'top 80%',
    end: 'top 30%',
    scrub: 1,
  },
  scale: 0.5,
  opacity: 0,
});

gsap.from('.contact-item', {
  scrollTrigger: {
    trigger: '.contact-grid',
    start: 'top 80%',
    toggleActions: 'play none none reverse',
  },
  y: 50,
  opacity: 0,
  duration: 0.6,
  stagger: 0.15,
  ease: 'power3.out',
});

// Repeating text scroll animation
const repeatingTexts = document.querySelectorAll('.repeating-text span');
repeatingTexts.forEach((text) => {
  gsap.to(text, {
    x: '-50%',
    duration: 20,
    ease: 'none',
    repeat: -1,
  });
});

// Parallax effect for section numbers
gsap.utils.toArray('.section-number').forEach((number) => {
  gsap.to(number, {
    scrollTrigger: {
      trigger: number,
      start: 'top bottom',
      end: 'bottom top',
      scrub: 1,
    },
    y: 200,
  });
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      lenis.scrollTo(target, {
        offset: 0,
        duration: 2,
      });
    }
  });
});

// Add glitch effect to hero title on load
const heroLines = document.querySelectorAll('.hero-line');
heroLines.forEach((line) => {
  line.setAttribute('data-text', line.textContent);
});

console.log('🚀 Portfolio loaded with GSAP, Lenis, and Three.js!');
