// Using global THREE from CDN

// -----------------------------------------
// 1. Loader & Initialization
// -----------------------------------------
window.addEventListener('load', () => {
    const loader = document.getElementById('loader');
    setTimeout(() => {
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
            initAnimations(); // Fire GSAP once loaded
        }, 800);
    }, 1500); // Artificial delay to show the nice loader
});

// -----------------------------------------
// 2. Custom Cursor
// -----------------------------------------
const cursor = document.querySelector('.cursor-glow');
window.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
});
// Add hover effects for cursor
const iteractives = document.querySelectorAll('a, .interactive, .btn-glow, .sdg-card');
iteractives.forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.width = '100px';
        cursor.style.height = '100px';
        cursor.style.background = 'radial-gradient(circle, var(--neon-green-glow) 0%, rgba(0,0,0,0) 70%)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.width = '300px';
        cursor.style.height = '300px';
        cursor.style.background = 'radial-gradient(circle, var(--neon-blue-glow) 0%, rgba(0,0,0,0) 70%)';
    });
});

// -----------------------------------------
// 3. Three.js Setup (Cyber-Bridge)
// -----------------------------------------
const canvas = document.getElementById('bg-canvas');
const scene = new THREE.Scene();

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 20);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// Window Resize Handling
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Bridge Group
const bridgeGroup = new THREE.Group();
scene.add(bridgeGroup);

// Materials (Glowing Wireframe & Solid)
const neonBlueMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff, wireframe: true, transparent: true, opacity: 0.3 });
const neonGreenMat = new THREE.MeshBasicMaterial({ color: 0x00ff66, wireframe: true, transparent: true, opacity: 0.5 });
const solidDarkMat = new THREE.MeshStandardMaterial({ color: 0x10101a, roughness: 0.8, metalness: 0.2 });

// Pillars
const pillarGeom = new THREE.BoxGeometry(2, 10, 2);
const p1 = new THREE.Mesh(pillarGeom, neonBlueMat);
p1.position.set(-8, 0, 0);
const p2 = new THREE.Mesh(pillarGeom, neonBlueMat);
p2.position.set(8, 0, 0);
bridgeGroup.add(p1, p2);

// Road/Deck
const deckGeom = new THREE.BoxGeometry(25, 0.5, 4);
const deck = new THREE.Mesh(deckGeom, solidDarkMat);
deck.position.set(0, 5, 0);
bridgeGroup.add(deck);

// Wireframe Overlays for Deck
const deckWire = new THREE.Mesh(deckGeom, neonGreenMat);
deckWire.position.set(0, 5, 0);
deckWire.scale.set(1.01, 1.01, 1.01);
bridgeGroup.add(deckWire);

// Add Floating Particles
const particlesGeom = new THREE.BufferGeometry();
const particlesCount = 500;
const posArray = new Float32Array(particlesCount * 3);
for(let i=0; i<particlesCount*3; i++) {
    posArray[i] = (Math.random() - 0.5) * 50;
}
particlesGeom.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
const particlesMat = new THREE.PointsMaterial({
    size: 0.05,
    color: 0x00f3ff,
    transparent: true,
    opacity: 0.6
});
const particlesMesh = new THREE.Points(particlesGeom, particlesMat);
scene.add(particlesMesh);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0x00f3ff, 2, 50);
pointLight.position.set(0, 10, 5);
scene.add(pointLight);

// Animation Loop
const clock = new THREE.Clock();
function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Subtle drift for particles
    particlesMesh.rotation.y = elapsedTime * 0.05;
    
    // Subtle float for bridge
    bridgeGroup.position.y = Math.sin(elapsedTime * 0.5) * 0.5;
    
    // Parallax mouse effect
    const mouseX = (cursor.offsetLeft / window.innerWidth) * 2 - 1;
    const mouseY = -(cursor.offsetTop / window.innerHeight) * 2 + 1;
    
    camera.position.x += (mouseX * 2 - camera.position.x) * 0.02;
    camera.position.y += (mouseY * 2 + 5 - camera.position.y) * 0.02;
    camera.lookAt(0, 5, 0);

    renderer.render(scene, camera);
}
animate();

// -----------------------------------------
// 4. GSAP Scroll Animations
// -----------------------------------------
function initAnimations() {
    gsap.registerPlugin(ScrollTrigger);

    // Hero Reveal
    gsap.from(".hero-title", { opacity: 0, y: 50, duration: 1, delay: 0.2 });
    gsap.from(".hero-subtitle", { opacity: 0, y: 30, duration: 1, delay: 0.4 });
    gsap.from(".btn-glow", { opacity: 0, scale: 0.8, duration: 0.5, delay: 0.6 });

    // Animate every section title
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
            },
            opacity: 0,
            y: 30,
            duration: 0.8
        });
    });

    // Glass Panels fade and stagger
    gsap.utils.toArray('.glass-section .glass-panel').forEach(panel => {
        gsap.from(panel, {
            scrollTrigger: {
                trigger: panel,
                start: "top 85%",
            },
            opacity: 0,
            y: 50,
            duration: 0.8,
            stagger: 0.2
        });
    });

    // Component Cards Stagger
    gsap.from(".component-card", {
        scrollTrigger: {
            trigger: ".components-grid",
            start: "top 80%",
        },
        opacity: 0,
        y: 40,
        duration: 0.6,
        stagger: 0.15
    });

    // SDG animation removed to guarantee visibility since it's at the very bottom of the page

    // Tie 3D Model rotation to Scroll
    ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
            // Rotate the bridge along Y axis based on scroll progress
            gsap.to(bridgeGroup.rotation, {
                y: self.progress * Math.PI * 2, // 1 full rotation across the page
                duration: 0.5,
                ease: "power1.out"
            });
            // Bring bridge closer dynamically
            gsap.to(bridgeGroup.position, {
                z: self.progress * 10,
                duration: 0.5
            });
        }
    });
}
