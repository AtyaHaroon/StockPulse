// Three.js Background Animation
function initBackground() {
  const canvas = document.getElementById("bg3d");
  if (!canvas) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
  );
  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
  });

  // Set renderer to full window size
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setClearColor(0x000000, 0); // Transparent background

  // Create particles
  const particleCount = 2000;
  const particles = new THREE.BufferGeometry();
  const posArray = new Float32Array(particleCount * 3);
  const colorArray = new Float32Array(particleCount * 3);

  // Fill position and color arrays
  for (let i = 0; i < particleCount * 3; i += 3) {
    // Position particles in a larger volume to cover full screen
    posArray[i] = (Math.random() - 0.5) * 100;
    posArray[i + 1] = (Math.random() - 0.5) * 100;
    posArray[i + 2] = (Math.random() - 0.5) * 50;

    // Colors with blue/green theme
    colorArray[i] = Math.random() * 0.2 + 0.2; // R
    colorArray[i + 1] = Math.random() * 0.5 + 0.5; // G
    colorArray[i + 2] = Math.random() * 0.5 + 0.5; // B
  }

  particles.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
  particles.setAttribute("color", new THREE.BufferAttribute(colorArray, 3));

  // Particle material
  const particleMaterial = new THREE.PointsMaterial({
    size: 0.1,
    vertexColors: true,
    transparent: true,
    opacity: 0.8,
  });

  // Create particle system
  const particleSystem = new THREE.Points(particles, particleMaterial);
  scene.add(particleSystem);

  // Create a larger wave plane
  const planeGeometry = new THREE.PlaneGeometry(40, 40, 20, 20);
  const planeMaterial = new THREE.MeshBasicMaterial({
    color: 0x0a254f,
    wireframe: true,
    transparent: true,
    opacity: 0.2,
  });
  const plane = new THREE.Mesh(planeGeometry, planeMaterial);
  plane.rotation.x = -Math.PI / 2;
  plane.position.y = -15;
  plane.position.z = -10;
  scene.add(plane);

  // Position camera
  camera.position.z = 5;

  // Animation
  function animate() {
    requestAnimationFrame(animate);

    // Animate particles
    const positions = particleSystem.geometry.attributes.position.array;
    for (let i = 0; i < positions.length; i += 3) {
      positions[i + 1] += 0.01;
      if (positions[i + 1] > 25) positions[i + 1] = -25;
    }
    particleSystem.geometry.attributes.position.needsUpdate = true;

    // Animate plane
    plane.rotation.z += 0.001;

    renderer.render(scene, camera);
  }

  animate();

  // Handle window resize
  window.addEventListener("resize", () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });
}
// Add floating data points to the background
      function addDataPoints() {
        const container = document.querySelector("body");
        const numPoints = 50;
        
        for (let i = 0; i < numPoints; i++) {
          const point = document.createElement("div");
          point.className = "data-point";
          
          // Random position
          point.style.left = `${Math.random() * 100}vw`;
          point.style.top = `${Math.random() * 100}vh`;
          
          // Random size
          const size = Math.random() * 6 + 2;
          point.style.width = `${size}px`;
          point.style.height = `${size}px`;
          
          // Random opacity
          point.style.opacity = Math.random() * 0.5 + 0.1;
          
          container.appendChild(point);
          
          // Animate the point
          animatePoint(point);
        }
      }

      // Animate floating data points
      function animatePoint(point) {
        const duration = Math.random() * 10 + 10;
        
        // Initial position
        let x = parseFloat(point.style.left);
        let y = parseFloat(point.style.top);
        
        // Movement direction
        const dx = (Math.random() - 0.5) * 0.2;
        const dy = (Math.random() - 0.5) * 0.2;
        
        function move() {
          x += dx;
          y += dy;
          
          // Wrap around edges
          if (x > 100) x = 0;
          if (x < 0) x = 100;
          if (y > 100) y = 0;
          if (y < 0) y = 100;
          
          point.style.left = `${x}vw`;
          point.style.top = `${y}vh`;
          
          requestAnimationFrame(move);
        }
        
        move();
      }

// Initialize the background when the page loads
window.addEventListener("load", initBackground);
