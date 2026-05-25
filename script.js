// THREE.js Scene Setup
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('hero-canvas'), antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);

// Lighting
const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
scene.add(ambientLight);
const spotLight = new THREE.SpotLight(0xff0000, 1);
spotLight.position.set(10, 20, 10);
scene.add(spotLight);

// Load F1 Car Model
const loader = new THREE.GLTFLoader();
loader.load('assets/models/f1_car.glb', function(gltf) {
  const car = gltf.scene;
  car.scale.set(2,2,2);
  scene.add(car);

  // Mouse interaction
  document.addEventListener('mousemove', (e) => {
    car.rotation.y = (e.clientX / window.innerWidth - 0.5) * 0.5;
  });

  // Animation loop
  function animate() {
    requestAnimationFrame(animate);
    car.rotation.y += 0.001; // slow rotation
    renderer.render(scene, camera);
  }
  animate();
});

// GSAP Scroll Animations
gsap.registerPlugin(ScrollTrigger);

// Counter Animation
document.querySelectorAll('.counter').forEach(counter => {
  gsap.fromTo(counter, { innerText: 0 }, {
    innerText: counter.dataset.target,
    duration: 2,
    scrollTrigger: {
      trigger: counter,
      start: "top 80%",
    },
    snap: { innerText: 1 }
  });
});
