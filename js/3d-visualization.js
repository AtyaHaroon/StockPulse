function initCandlestick3D() {
  const container = document.getElementById("candlestick3d");
  if (!container) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    container.clientWidth / container.clientHeight,
    0.1,
    1000
  );
  const renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true,
  });

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setClearColor(0x061226, 1); // Dark blue background
  container.appendChild(renderer.domElement);

  // Add lights
  const ambientLight = new THREE.AmbientLight(0x404040);
  scene.add(ambientLight);
  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(1, 1, 1);
  scene.add(directionalLight);

  // Create candlesticks
  const candlestickGroup = new THREE.Group();
  scene.add(candlestickGroup);

  // Generate sample candlestick data
  const candlestickData = [];
  for (let i = 0; i < 26; i++) {
    candlestickData.push({
      open: 170 + Math.random() * 10,
      high: 175 + Math.random() * 8,
      low: 168 + Math.random() * 5,
      close: 172 + Math.random() * 12,
    });
  }

  // Calculate spacing to use full width with proper gaps
  const totalWidth = container.clientWidth / 30;
  const spacing = totalWidth / (candlestickData.length + 1);
  const startX = -totalWidth / 2 + spacing;

  // Create candlesticks
  candlestickData.forEach((data, i) => {
    const height = Math.abs(data.close - data.open);
    const isGreen = data.close >= data.open;
    const color = isGreen ? 0x00ff00 : 0xff0000;

    // Candlestick body - properly sized with gaps
    // REDUCED WIDTH: Changed from spacing * 0.8 to spacing * 0.6 to make candles narrower
    const bodyWidth = spacing * 0.25;
    const bodyGeometry = new THREE.BoxGeometry(bodyWidth, height, 0.8);
    const bodyMaterial = new THREE.MeshBasicMaterial({ color });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);

    // Position the body - lowered to be closer to the grid
    const bodyYPosition = (data.open + data.close) / 2 - 170 - 5; // Lowered by 5 units
    body.position.y = bodyYPosition;
    body.position.x = startX + i * spacing;

    // High wick
    // REDUCED WIDTH: Changed from bodyWidth * 0.3 to bodyWidth * 0.2 to make wicks narrower
    const highWickGeometry = new THREE.BoxGeometry(
      bodyWidth * 0.3,
      data.high - Math.max(data.open, data.close),
      0.2
    );
    const highWickMaterial = new THREE.MeshBasicMaterial({ color });
    const highWick = new THREE.Mesh(highWickGeometry, highWickMaterial);
    highWick.position.y =
      (data.high + Math.max(data.open, data.close)) / 2 - 170 - 5; // Lowered by 5 units
    highWick.position.x = startX + i * spacing;

    // Low wick
    // REDUCED WIDTH: Changed from bodyWidth * 0.3 to bodyWidth * 0.2 to make wicks narrower
    const lowWickGeometry = new THREE.BoxGeometry(
      bodyWidth * 0.3,
      Math.min(data.open, data.close) - data.low,
      0.2
    );
    const lowWickMaterial = new THREE.MeshBasicMaterial({ color });
    const lowWick = new THREE.Mesh(lowWickGeometry, lowWickMaterial);
    lowWick.position.y =
      (data.low + Math.min(data.open, data.close)) / 2 - 170 - 5; // Lowered by 5 units
    lowWick.position.x = startX + i * spacing;

    candlestickGroup.add(body);
    candlestickGroup.add(highWick);
    candlestickGroup.add(lowWick);
  });

  // Add grid - position it lower to match the candlesticks
  const gridHelper = new THREE.GridHelper(20, 20, 0x64ffda, 0x64ffda);
  gridHelper.material.opacity = 0.2;
  gridHelper.material.transparent = true;
  gridHelper.position.y = -5; // Move grid down to center with candlesticks
  scene.add(gridHelper);

  // Set camera position to focus on the candlesticks
  camera.position.set(0, 0, 13); // Lowered camera height
  camera.lookAt(0, -5, 0); // Look at lower point

  // Add orbit controls
  const controls = new THREE.OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.05;

  // Animation
  function animate() {
    requestAnimationFrame(animate);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  // Handle window resize
  window.addEventListener("resize", () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });

  // Add control buttons functionality
  document.getElementById("rotateView").addEventListener("click", () => {
    controls.autoRotate = !controls.autoRotate;
  });

  document.getElementById("zoomIn").addEventListener("click", () => {
    camera.position.z -= 2;
  });

  document.getElementById("zoomOut").addEventListener("click", () => {
    camera.position.z += 2;
  });

  document.getElementById("resetView").addEventListener("click", () => {
    controls.reset();
    camera.position.set(0, 0, 12);
    camera.lookAt(0, -5, 0);
    controls.autoRotate = false;
  });
}
