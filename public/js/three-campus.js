/**
 * 3D Scroll-Driven Interactive Stylized Isometric Campus Scene
 * Built with Three.js using the Warm Campus Commons Color Palette:
 * - Berry Crush (#AA4465)
 * - Beige (#EDF0DA)
 * - Khaki Beige (#A89B8C)
 * - Vanilla Custard (#F0DFAD)
 * - Toffee Brown (#8F5C38)
 */

function initCampus3D(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  if (typeof THREE === 'undefined') {
    console.warn('Three.js library not loaded yet');
    return;
  }

  // Clear previous canvas if re-initializing
  container.innerHTML = '';

  const width = container.clientWidth || 800;
  const height = container.clientHeight || 520;

  const scene = new THREE.Scene();
  scene.background = null; // transparent to blend with #EDF0DA background

  // Isometric Orthographic Camera for stylized campus look
  const aspect = width / height;
  const d = 14;
  const camera = new THREE.OrthographicCamera(
    -d * aspect,
    d * aspect,
    d,
    -d,
    1,
    1000
  );
  camera.position.set(20, 22, 20);
  camera.lookAt(0, 0, 0);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance',
  });
  renderer.setSize(width, height);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  // Lighting
  const ambientLight = new THREE.AmbientLight(0xf0dfad, 0.9); // Vanilla Custard soft ambient
  scene.add(ambientLight);

  const dirLight = new THREE.DirectionalLight(0xffffff, 0.95);
  dirLight.position.set(16, 26, 12);
  dirLight.castShadow = true;
  dirLight.shadow.mapSize.width = 1024;
  dirLight.shadow.mapSize.height = 1024;
  scene.add(dirLight);

  const warmFill = new THREE.PointLight(0xaa4465, 0.45, 50); // Subtle Berry warmth
  warmFill.position.set(-10, 8, -5);
  scene.add(warmFill);

  // Materials strictly matching the design palette
  const matGround = new THREE.MeshLambertMaterial({ color: 0xedf0da });
  const matGrass = new THREE.MeshLambertMaterial({ color: 0xe2e7ca });
  const matPave = new THREE.MeshLambertMaterial({ color: 0xf0dfad });
  const matWallBeige = new THREE.MeshLambertMaterial({ color: 0xfbf8f2 });
  const matWallKhaki = new THREE.MeshLambertMaterial({ color: 0xa89b8c });
  const matRoofBerry = new THREE.MeshLambertMaterial({ color: 0xaa4465 });
  const matWoodBrown = new THREE.MeshLambertMaterial({ color: 0x8f5c38 });
  const matGlass = new THREE.MeshLambertMaterial({ color: 0xdce6ce });
  const matHighlight = new THREE.MeshLambertMaterial({ color: 0xf0dfad });

  const campusGroup = new THREE.Group();
  scene.add(campusGroup);

  // 1. Campus Ground Base Plinth
  const groundGeo = new THREE.CylinderGeometry(18, 19, 0.8, 36);
  const groundMesh = new THREE.Mesh(groundGeo, matGround);
  groundMesh.position.y = -0.4;
  groundMesh.receiveShadow = true;
  campusGroup.add(groundMesh);

  // Pathways
  const pathGeo = new THREE.BoxGeometry(26, 0.05, 3.2);
  const pathMesh = new THREE.Mesh(pathGeo, matPave);
  pathMesh.position.set(0, 0.03, 0);
  pathMesh.rotation.y = 0.35;
  campusGroup.add(pathMesh);

  const pathGeo2 = new THREE.BoxGeometry(3, 0.05, 22);
  const pathMesh2 = new THREE.Mesh(pathGeo2, matPave);
  pathMesh2.position.set(1.5, 0.03, 0);
  pathMesh2.rotation.y = -0.4;
  campusGroup.add(pathMesh2);

  // 2. Central Library Building (Step 1 anchor)
  const libraryGroup = new THREE.Group();
  libraryGroup.position.set(-6, 0, -3.5);

  const libBase = new THREE.Mesh(new THREE.BoxGeometry(7, 0.6, 6), matWallKhaki);
  libBase.position.y = 0.3;
  libraryGroup.add(libBase);

  const libBody = new THREE.Mesh(
    new THREE.BoxGeometry(6, 3.2, 5.2),
    matWallBeige
  );
  libBody.position.y = 2.2;
  libBody.castShadow = true;
  libraryGroup.add(libBody);

  // Library Classical Columns
  for (let i = -2; i <= 2; i += 1.3) {
    const col = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.22, 2.8, 12),
      matPave
    );
    col.position.set(i, 2, 2.7);
    col.castShadow = true;
    libraryGroup.add(col);
  }

  // Gable Roof (Berry Crush)
  const roofGeo = new THREE.ConeGeometry(4.4, 1.8, 4);
  const libRoof = new THREE.Mesh(roofGeo, matRoofBerry);
  libRoof.position.set(0, 4.4, 0);
  libRoof.rotation.y = Math.PI / 4;
  libRoof.castShadow = true;
  libraryGroup.add(libRoof);

  // Crest / Clock
  const clock = new THREE.Mesh(
    new THREE.CylinderGeometry(0.4, 0.4, 0.1, 16),
    matHighlight
  );
  clock.position.set(0, 4, 2.65);
  clock.rotation.x = Math.PI / 2;
  libraryGroup.add(clock);

  campusGroup.add(libraryGroup);

  // 3. Science & CS Lab 2 (Step 2 anchor)
  const labGroup = new THREE.Group();
  labGroup.position.set(5.5, 0, -4.5);

  const labBase = new THREE.Mesh(
    new THREE.BoxGeometry(6.5, 4.5, 5),
    matWallBeige
  );
  labBase.position.y = 2.25;
  labBase.castShadow = true;
  labGroup.add(labBase);

  // Modern Glass Ribbon Facade
  const glassBand = new THREE.Mesh(
    new THREE.BoxGeometry(6.6, 0.8, 5.1),
    matGlass
  );
  glassBand.position.y = 2.8;
  labGroup.add(glassBand);

  // Modern Flat Overhang Roof with Berry Trim
  const labRoof = new THREE.Mesh(
    new THREE.BoxGeometry(7.2, 0.4, 5.6),
    matRoofBerry
  );
  labRoof.position.y = 4.6;
  labGroup.add(labRoof);

  campusGroup.add(labGroup);

  // 4. Campus Canteen & Commons (Step 3 anchor)
  const canteenGroup = new THREE.Group();
  canteenGroup.position.set(1.5, 0, 6);

  const canBase = new THREE.Mesh(
    new THREE.BoxGeometry(6, 2.2, 4.5),
    matWallKhaki
  );
  canBase.position.y = 1.1;
  canteenGroup.add(canBase);

  const canRoof = new THREE.Mesh(
    new THREE.CylinderGeometry(3.6, 3.6, 0.3, 16),
    matPave
  );
  canRoof.position.y = 2.3;
  canteenGroup.add(canRoof);

  // Outdoor cafe umbrella
  const pole = new THREE.Mesh(
    new THREE.CylinderGeometry(0.06, 0.06, 1.8),
    matWoodBrown
  );
  pole.position.set(3.8, 0.9, 0.5);
  canteenGroup.add(pole);
  const umbrella = new THREE.Mesh(
    new THREE.ConeGeometry(1.2, 0.6, 8),
    matRoofBerry
  );
  umbrella.position.set(3.8, 1.9, 0.5);
  canteenGroup.add(umbrella);

  campusGroup.add(canteenGroup);

  // Trees and foliage
  const treeGeo = new THREE.DodecahedronGeometry(0.85);
  const treeMat1 = new THREE.MeshLambertMaterial({ color: 0x8f5c38 });
  const trunkGeo = new THREE.CylinderGeometry(0.12, 0.16, 1.2, 8);

  function createTree(x, z, scale, mat) {
    const tGroup = new THREE.Group();
    tGroup.position.set(x, 0, z);
    const trunk = new THREE.Mesh(trunkGeo, treeMat1);
    trunk.position.y = 0.6;
    tGroup.add(trunk);
    const foliage = new THREE.Mesh(treeGeo, mat);
    foliage.position.y = 1.4 * scale;
    foliage.scale.set(scale, scale * 1.2, scale);
    foliage.castShadow = true;
    tGroup.add(foliage);
    campusGroup.add(tGroup);
  }

  createTree(-1.5, -4, 1.1, matPave);
  createTree(-3.5, 4.2, 0.9, matGrass);
  createTree(8.2, 1.5, 1.2, matGrass);
  createTree(-9.5, -1, 1.0, matPave);
  createTree(3.5, -7.5, 0.85, matGrass);

  // 5. Stylized Lost & Found Items in the scene
  const itemBobList = [];

  // A. Lost Keys with Berry Keychain near Library
  const keysGroup = new THREE.Group();
  keysGroup.position.set(-3.2, 0.8, 1.2);
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(0.25, 0.05, 8, 16),
    matHighlight
  );
  const keyBlade = new THREE.Mesh(
    new THREE.BoxGeometry(0.1, 0.55, 0.04),
    matHighlight
  );
  keyBlade.position.set(0, -0.35, 0);
  const berryFob = new THREE.Mesh(
    new THREE.BoxGeometry(0.3, 0.45, 0.08),
    matRoofBerry
  );
  berryFob.position.set(0.28, -0.15, 0);
  keysGroup.add(ring);
  keysGroup.add(keyBlade);
  keysGroup.add(berryFob);

  const pinKeys = new THREE.Mesh(
    new THREE.ConeGeometry(0.25, 0.6, 8),
    matRoofBerry
  );
  pinKeys.position.set(0, 1.1, 0);
  pinKeys.rotation.x = Math.PI;
  keysGroup.add(pinKeys);
  campusGroup.add(keysGroup);
  itemBobList.push({ obj: keysGroup, baseY: 0.8, speed: 2.2 });

  // B. Lost Student ID Card near Lab walkway
  const idGroup = new THREE.Group();
  idGroup.position.set(2.8, 0.6, -1.2);
  const idCard = new THREE.Mesh(
    new THREE.BoxGeometry(0.65, 0.42, 0.04),
    matWallBeige
  );
  idCard.rotation.x = 0.5;
  idCard.rotation.y = 0.4;
  const idPhoto = new THREE.Mesh(
    new THREE.BoxGeometry(0.18, 0.22, 0.05),
    matRoofBerry
  );
  idPhoto.position.set(-0.18, 0.04, 0.01);
  idCard.add(idPhoto);
  const lanyard = new THREE.Mesh(
    new THREE.TorusGeometry(0.35, 0.03, 8, 16),
    matWoodBrown
  );
  lanyard.position.set(0.2, 0.3, 0);
  idGroup.add(idCard);
  idGroup.add(lanyard);
  const pinID = new THREE.Mesh(
    new THREE.ConeGeometry(0.25, 0.6, 8),
    matRoofBerry
  );
  pinID.position.set(0, 1.1, 0);
  pinID.rotation.x = Math.PI;
  idGroup.add(pinID);
  campusGroup.add(idGroup);
  itemBobList.push({ obj: idGroup, baseY: 0.6, speed: 2.6 });

  // C. Lost Wireless Headphones near Canteen
  const hpGroup = new THREE.Group();
  hpGroup.position.set(-0.8, 0.7, 3.8);
  const hpBand = new THREE.Mesh(
    new THREE.TorusGeometry(0.38, 0.05, 8, 16, Math.PI),
    matWoodBrown
  );
  hpBand.rotation.z = Math.PI;
  const earcupL = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12),
    matRoofBerry
  );
  earcupL.position.set(-0.38, 0.08, 0);
  earcupL.rotation.z = Math.PI / 2;
  const earcupR = new THREE.Mesh(
    new THREE.CylinderGeometry(0.15, 0.15, 0.12, 12),
    matRoofBerry
  );
  earcupR.position.set(0.38, 0.08, 0);
  earcupR.rotation.z = Math.PI / 2;
  hpGroup.add(hpBand);
  hpGroup.add(earcupL);
  hpGroup.add(earcupR);
  const pinHP = new THREE.Mesh(
    new THREE.ConeGeometry(0.25, 0.6, 8),
    matRoofBerry
  );
  pinHP.position.set(0, 1.1, 0);
  pinHP.rotation.x = Math.PI;
  hpGroup.add(pinHP);
  campusGroup.add(hpGroup);
  itemBobList.push({ obj: hpGroup, baseY: 0.7, speed: 1.8 });

  // D. Found Notebook on Bench
  const bookGroup = new THREE.Group();
  bookGroup.position.set(4.2, 0.45, 3.2);
  const book = new THREE.Mesh(
    new THREE.BoxGeometry(0.55, 0.12, 0.75),
    matWoodBrown
  );
  const bookSpine = new THREE.Mesh(
    new THREE.BoxGeometry(0.08, 0.13, 0.76),
    matPave
  );
  bookSpine.position.set(-0.25, 0, 0);
  bookGroup.add(book);
  bookGroup.add(bookSpine);
  campusGroup.add(bookGroup);
  itemBobList.push({ obj: bookGroup, baseY: 0.45, speed: 2.0 });

  // Natural Scroll and Mouse Parallax (never scroll locks)
  let mouseX = 0;
  let mouseY = 0;
  let targetScrollProgress = 0;
  let currentScrollProgress = 0;
  let isMotionActive = true;
  let animId = null;

  window.addEventListener('mousemove', (e) => {
    mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
    mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
  });

  window.addEventListener('scroll', () => {
    const maxScroll = Math.max(
      1,
      document.documentElement.scrollHeight - window.innerHeight
    );
    targetScrollProgress = Math.min(
      Math.max(window.scrollY / Math.min(maxScroll, 1600), 0),
      1
    );
  });

  // Resize handler
  window.addEventListener('resize', () => {
    const w = container.clientWidth || window.innerWidth;
    const h = container.clientHeight || 520;
    const a = w / h;
    camera.left = -d * a;
    camera.right = d * a;
    camera.top = d;
    camera.bottom = -d;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });

  // Animation Loop
  let clockTime = 0;
  function animate() {
    if (!isMotionActive) return;
    animId = requestAnimationFrame(animate);
    clockTime += 0.02;

    // Smooth scroll interpolation
    currentScrollProgress +=
      (targetScrollProgress - currentScrollProgress) * 0.08;

    // Storytelling camera choreography:
    // Step 1 (0.0): Library focus & lost items reveal
    // Step 2 (0.5): CS Lab & Search/Filter spots
    // Step 3 (1.0): Canteen & Safe handover reunion
    const camBaseX = 20 - currentScrollProgress * 10;
    const camBaseY = 22 - currentScrollProgress * 4;
    const camBaseZ = 20 + currentScrollProgress * 8;
    const lookX = -currentScrollProgress * 3;
    const lookZ = currentScrollProgress * 4;

    camera.position.x = camBaseX + mouseX * 1.5;
    camera.position.y = camBaseY - mouseY * 1.2;
    camera.position.z = camBaseZ;
    camera.lookAt(lookX, 1.2, lookZ);

    // Float lost item pins
    itemBobList.forEach((item, idx) => {
      item.obj.position.y =
        item.baseY + Math.sin(clockTime * item.speed + idx) * 0.12;
      item.obj.rotation.y += 0.012;
    });

    // Gentle base rotation
    campusGroup.rotation.y = Math.sin(clockTime * 0.15) * 0.04;

    renderer.render(scene, camera);
  }

  animate();

  // Reduced motion toggle handling
  const toggleBtn = document.getElementById('motionToggleBtn');
  const toggleLabel = document.getElementById('motionToggleLabel');
  const fallbackNotice = document.getElementById('reducedMotionNotice');
  const resumeBtn = document.getElementById('resume3dBtn');

  function toggleMotion(forceState) {
    if (typeof forceState === 'boolean') {
      isMotionActive = forceState;
    } else {
      isMotionActive = !isMotionActive;
    }

    if (isMotionActive) {
      if (toggleLabel) toggleLabel.textContent = '3D View: Interactive';
      if (fallbackNotice) fallbackNotice.classList.add('hidden');
      animate();
    } else {
      if (toggleLabel) toggleLabel.textContent = '3D View: Paused';
      if (fallbackNotice) fallbackNotice.classList.remove('hidden');
      if (animId) cancelAnimationFrame(animId);
      // Render static frame
      renderer.render(scene, camera);
    }
  }

  if (toggleBtn) {
    toggleBtn.addEventListener('click', () => toggleMotion());
  }
  if (resumeBtn) {
    resumeBtn.addEventListener('click', () => toggleMotion(true));
  }

  // Detect user's OS prefers-reduced-motion setting
  if (
    window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    toggleMotion(false);
  }
}
