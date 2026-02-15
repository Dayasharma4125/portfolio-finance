import * as THREE from 'three';

export class ThreeScene {
  constructor() {
    this.container = document.getElementById('canvas-container');
    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
    });
    
    this.init();
    this.createLights();
    this.createGeometry();
    this.animate();
    this.handleResize();
  }

  init() {
    this.renderer.setSize(window.innerWidth, window.innerHeight);
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    this.container.appendChild(this.renderer.domElement);
    this.camera.position.z = 5;
    
    // Set scene background
    this.scene.fog = new THREE.Fog(0x0a0a0a, 5, 15);
  }

  createLights() {
    // Ambient light
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    this.scene.add(ambientLight);

    // Point light (green accent)
    this.pointLight = new THREE.PointLight(0x00ff00, 2, 100);
    this.pointLight.position.set(5, 5, 5);
    this.scene.add(this.pointLight);

    // Spot light
    const spotLight = new THREE.SpotLight(0xffffff, 1);
    spotLight.position.set(0, 10, 10);
    spotLight.angle = Math.PI / 6;
    spotLight.penumbra = 0.5;
    this.scene.add(spotLight);
  }

  createGeometry() {
    // Create multiple geometric shapes
    this.shapes = [];

    // Torus Knot (Financial complexity visualization)
    const torusKnotGeometry = new THREE.TorusKnotGeometry(0.8, 0.3, 100, 16);
    const torusKnotMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ff00,
      wireframe: true,
      transparent: true,
      opacity: 0.6,
    });
    this.torusKnot = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
    this.torusKnot.position.set(-3, 2, 0);
    this.scene.add(this.torusKnot);
    this.shapes.push(this.torusKnot);

    // Icosahedron (Data points)
    const icosahedronGeometry = new THREE.IcosahedronGeometry(1, 0);
    const icosahedronMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ffff,
      wireframe: true,
      transparent: true,
      opacity: 0.5,
    });
    this.icosahedron = new THREE.Mesh(icosahedronGeometry, icosahedronMaterial);
    this.icosahedron.position.set(3, -2, 0);
    this.scene.add(this.icosahedron);
    this.shapes.push(this.icosahedron);

    // Octahedron (Analytics)
    const octahedronGeometry = new THREE.OctahedronGeometry(1.2);
    const octahedronMaterial = new THREE.MeshPhongMaterial({
      color: 0x00ff00,
      wireframe: false,
      transparent: true,
      opacity: 0.3,
    });
    this.octahedron = new THREE.Mesh(octahedronGeometry, octahedronMaterial);
    this.octahedron.position.set(0, 0, -2);
    this.scene.add(this.octahedron);
    this.shapes.push(this.octahedron);

    // Particle system (Data visualization)
    this.createParticles();
  }

  createParticles() {
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 10;
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.02,
      color: 0x00ff00,
      transparent: true,
      opacity: 0.8,
    });

    this.particles = new THREE.Points(particlesGeometry, particlesMaterial);
    this.scene.add(this.particles);
  }

  animate() {
    requestAnimationFrame(() => this.animate());

    // Rotate shapes
    if (this.torusKnot) {
      this.torusKnot.rotation.x += 0.005;
      this.torusKnot.rotation.y += 0.01;
    }

    if (this.icosahedron) {
      this.icosahedron.rotation.x += 0.01;
      this.icosahedron.rotation.y += 0.005;
    }

    if (this.octahedron) {
      this.octahedron.rotation.x += 0.003;
      this.octahedron.rotation.y += 0.007;
    }

    if (this.particles) {
      this.particles.rotation.y += 0.001;
    }

    // Animate point light
    if (this.pointLight) {
      this.pointLight.position.x = Math.sin(Date.now() * 0.001) * 5;
      this.pointLight.position.z = Math.cos(Date.now() * 0.001) * 5;
    }

    this.renderer.render(this.scene, this.camera);
  }

  handleResize() {
    window.addEventListener('resize', () => {
      this.camera.aspect = window.innerWidth / window.innerHeight;
      this.camera.updateProjectionMatrix();
      this.renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }

  // Update scene based on scroll
  updateOnScroll(scrollProgress) {
    if (this.shapes) {
      this.shapes.forEach((shape, index) => {
        shape.rotation.y = scrollProgress * Math.PI * (index + 1) * 0.5;
      });
    }

    if (this.camera) {
      this.camera.position.z = 5 - scrollProgress * 2;
    }
  }
}
