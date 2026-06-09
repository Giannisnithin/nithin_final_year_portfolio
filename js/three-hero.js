/* Three.js hero — floating chip + particle network */
(function () {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
  camera.position.set(3.5, 2.5, 5);

  function resize() {
    const w = canvas.clientWidth || window.innerWidth;
    const h = canvas.clientHeight || window.innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  window.addEventListener('resize', resize);
  resize();

  // Lights
  scene.add(new THREE.AmbientLight(0xffffff, 0.4));
  const p1 = new THREE.PointLight(0x5a8cff, 3, 50); p1.position.set(5, 5, 5); scene.add(p1);
  const p2 = new THREE.PointLight(0xb87bff, 2.5, 50); p2.position.set(-5, -3, -5); scene.add(p2);
  const p3 = new THREE.PointLight(0x5ad3ff, 1.5, 50); p3.position.set(0, 6, 0); scene.add(p3);

  // Chip group
  const chip = new THREE.Group();

  const base = new THREE.Mesh(
    new THREE.BoxGeometry(2, 0.2, 2),
    new THREE.MeshStandardMaterial({ color: 0x0b0f1a, metalness: 0.85, roughness: 0.25 })
  );
  chip.add(base);

  const core = new THREE.Mesh(
    new THREE.BoxGeometry(1.2, 0.16, 1.2),
    new THREE.MeshStandardMaterial({ color: 0x1a1f3a, emissive: 0x5a8cff, emissiveIntensity: 0.7, metalness: 0.7, roughness: 0.3 })
  );
  core.position.y = 0.18;
  chip.add(core);

  const logoPlane = new THREE.Mesh(
    new THREE.PlaneGeometry(0.7, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xb87bff, emissiveIntensity: 1.6 })
  );
  logoPlane.rotation.x = -Math.PI / 2;
  logoPlane.position.y = 0.27;
  chip.add(logoPlane);

  // Pins
  const pinGeo = new THREE.BoxGeometry(0.12, 0.08, 0.25);
  const pinMat = new THREE.MeshStandardMaterial({ color: 0xc9d6ff, metalness: 1, roughness: 0.2 });
  const N = 8;
  for (let i = 0; i < N; i++) {
    const u = -1 + (2 * i) / (N - 1);
    [[u * 0.9, 0, 1.1], [u * 0.9, 0, -1.1], [1.1, 0, u * 0.9], [-1.1, 0, u * 0.9]].forEach(p => {
      const m = new THREE.Mesh(pinGeo, pinMat);
      m.position.set(p[0], p[1], p[2]);
      chip.add(m);
    });
  }

  // Glowing rings
  const ring1 = new THREE.Mesh(
    new THREE.RingGeometry(0.78, 0.82, 64),
    new THREE.MeshBasicMaterial({ color: 0x5ad3ff, side: THREE.DoubleSide })
  );
  ring1.rotation.x = -Math.PI / 2; ring1.position.y = 0.105; chip.add(ring1);
  const ring2 = new THREE.Mesh(
    new THREE.RingGeometry(0.5, 0.52, 64),
    new THREE.MeshBasicMaterial({ color: 0xb87bff, side: THREE.DoubleSide })
  );
  ring2.rotation.x = -Math.PI / 2; ring2.position.y = 0.105; chip.add(ring2);

  scene.add(chip);

  // Particle field
  const particleCount = 250;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 14;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 14;
  }
  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particles = new THREE.Points(
    pGeo,
    new THREE.PointsMaterial({ size: 0.05, color: 0x9bb8ff, transparent: true, opacity: 0.7 })
  );
  scene.add(particles);

  // Mouse parallax
  const mouse = { x: 0, y: 0 };
  window.addEventListener('mousemove', (e) => {
    mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.y = (e.clientY / window.innerHeight) * 2 - 1;
  });

  const clock = new THREE.Clock();
  function animate() {
    const t = clock.getElapsedTime();
    chip.rotation.y = t * 0.35;
    chip.rotation.x = Math.sin(t * 0.4) * 0.2;
    chip.position.y = Math.sin(t * 1.2) * 0.15;
    particles.rotation.y = t * 0.04;

    // Parallax
    camera.position.x += (3.5 + mouse.x * 0.8 - camera.position.x) * 0.04;
    camera.position.y += (2.5 - mouse.y * 0.6 - camera.position.y) * 0.04;
    camera.lookAt(0, 0, 0);

    renderer.render(scene, camera);
    requestAnimationFrame(animate);
  }
  animate();
})();
