'use strict';

// Fluorescence Communications — Interactive UI & 3D Rotating Architectural Sphere

document.addEventListener('DOMContentLoaded', () => {
  // Tesla-Style Office Man Walking Across Fluorescence Logo (Auto + Scroll-Driven)
  const officeLoader = document.getElementById('officeLoader');
  if (officeLoader) {
    const manRunner = document.getElementById('olManRunner');
    const logoReveal = document.getElementById('olLogoReveal');
    const trackFill = document.getElementById('olTrackFill');
    const pctEl = document.getElementById('olPct');

    // Wait briefly for the Tesla-style blue panel collapse before the Office Man starts striding across
    let progress = 0;
    let targetProgress = 0;
    let exited = false;
    const autoSpeed = 0.044;
    const walkStartDelay = 620;
    const mountTime = performance.now();
    let lastTime = mountTime;

    const finishLoader = () => {
      if (exited) return;
      exited = true;
      officeLoader.classList.add('flash-ready');
      setTimeout(() => {
        officeLoader.classList.add('exit');
      }, 260);
      setTimeout(() => {
        officeLoader.classList.add('done');
        document.body.style.overflow = '';
      }, 1150);
    };

    const renderWalk = (pct) => {
      const clamped = Math.max(0, Math.min(100, pct));
      if (manRunner) manRunner.style.left = `${clamped.toFixed(2)}%`;
      if (logoReveal) logoReveal.style.clipPath = `inset(0 ${(100 - clamped).toFixed(2)}% 0 0)`;
      if (trackFill) trackFill.style.width = `${clamped.toFixed(2)}%`;
      if (pctEl) pctEl.textContent = `${String(Math.round(clamped)).padStart(2, '0')}%`;
    };

    // Scroll accelerates the office man walking across the Fluorescence logo
    const onWheel = (e) => {
      if (exited) return;
      e.preventDefault();
      targetProgress = Math.min(100, targetProgress + Math.abs(e.deltaY) * 0.14);
    };

    let touchStartY = 0;
    const onTouchStart = (e) => {
      if (e.touches[0]) touchStartY = e.touches[0].clientY;
    };
    const onTouchMove = (e) => {
      if (exited || !e.touches[0]) return;
      const dy = Math.abs(touchStartY - e.touches[0].clientY);
      touchStartY = e.touches[0].clientY;
      targetProgress = Math.min(100, targetProgress + dy * 0.45);
    };

    officeLoader.addEventListener('wheel', onWheel, { passive: false });
    officeLoader.addEventListener('touchstart', onTouchStart, { passive: true });
    officeLoader.addEventListener('touchmove', onTouchMove, { passive: true });
    officeLoader.addEventListener('click', () => {
      targetProgress = 100;
      progress = 100;
      renderWalk(100);
      finishLoader();
    });

    const tick = (now) => {
      if (exited) return;
      const dt = Math.min(50, now - lastTime);
      lastTime = now;

      if (now - mountTime >= walkStartDelay) {
        targetProgress = Math.min(100, targetProgress + dt * autoSpeed);
      }
      progress += (targetProgress - progress) * 0.16;
      if (100 - progress < 0.45 && targetProgress >= 100) {
        progress = 100;
      }

      renderWalk(progress);

      if (progress >= 100) {
        finishLoader();
      } else {
        requestAnimationFrame(tick);
      }
    };

    requestAnimationFrame(tick);
  }

  const navbar = document.getElementById('navbar');
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  const scrollProgress = document.getElementById('scrollProgress');
  const yearEl = document.getElementById('year');

  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Automatically increment years of experience every calendar year (base year: 2026)
  const updateAutoExperience = () => {
    const currentYear = new Date().getFullYear();
    document.querySelectorAll('.auto-exp[data-exp-base]').forEach((el) => {
      const baseExp = parseInt(el.dataset.expBase, 10);
      const baseYear = parseInt(el.dataset.expYear, 10) || 2026;
      if (!Number.isNaN(baseExp)) {
        const yearsPassed = Math.max(0, currentYear - baseYear);
        el.textContent = String(baseExp + yearsPassed);
      }
    });
  };
  updateAutoExperience();

  // Mobile Menu Toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Scroll Progress + Navbar Sticky State + Active Nav Highlight
  const sections = document.querySelectorAll('main section[id]');
  const navItems = document.querySelectorAll('.nav-links a[href^="#"]');

  const handleScroll = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

    if (scrollProgress) {
      scrollProgress.style.width = `${progress}%`;
    }

    if (navbar) {
      navbar.classList.toggle('scrolled', scrollTop > 40);
    }

    let currentId = 'hero';
    sections.forEach((sec) => {
      const rect = sec.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.42) {
        currentId = sec.getAttribute('id');
      }
    });

    navItems.forEach((link) => {
      const href = link.getAttribute('href').slice(1);
      link.classList.toggle('active', href === currentId);
    });
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll();

  // Scroll Reveal Observer
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('visible'));
  }

  // Quick Inquiry Form
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('senderName').value.trim();
      const email = document.getElementById('senderEmail').value.trim();
      const message = document.getElementById('senderMessage').value.trim();

      const subject = encodeURIComponent(`Website Inquiry from ${name} — Fluorescence Communications`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`
      );

      window.location.href = `mailto:hemantfcom@gmail.com?subject=${subject}&body=${body}`;
      if (formStatus) {
        formStatus.textContent = 'Opening your email client to send your message to Hemant Sharma...';
      }
      contactForm.reset();
    });
  }

  // Initialize Track Record Modal + Leader Zoom Modal + 3D Globe + Solar System Orbit + Cat & Rat + Crazy Interactive UX
  initTrackRecordModal();
  initLeaderProfileModal();
  initRotatingHeroBall();
  initSolarSystemClients();
  initCatAndRatCursor();
  initAccordionGallery();
  initInteractiveCardsAndMagnetics();
  initAmbientConstellationCanvas();
  initStatCountUpsAndOrmSpine();
  initStickyStackingPages();
  initSuddenFlyingBirds();
  initHemantMediaSwitcher();
  initBrandAdReel();
});

function initCatAndRatCursor() {
  const ratEl = document.getElementById('ratCursor');
  const catEl = document.getElementById('catFollower');
  const toggleBtn = document.getElementById('catToggleBtn');
  const toggleLabel = document.getElementById('catToggleLabel');
  if (!ratEl || !catEl) return;

  // Disable on touch-only devices
  if (window.matchMedia('(pointer: coarse)').matches) return;

  // States: 'active' (playing/chasing) | 'going_home' (running into house & bil) | 'home' (inside house & bil)
  let mode = 'active';
  document.body.classList.add('cat-mode-active');

  let mouseX = window.innerWidth * 0.5;
  let mouseY = window.innerHeight * 0.5;
  let prevMouseX = mouseX;
  let prevMouseY = mouseY;
  let ratX = mouseX;
  let ratY = mouseY;
  let ratFacing = 1;
  let ratScale = 1;

  let catX = mouseX - 110;
  let catY = mouseY + 26;
  let catFacing = 1;
  let catScale = 1;
  let lastMoveTime = performance.now();
  let ratMoveTimeout = null;
  let hasMoved = false;

  const getHomeTargets = () => {
    if (!toggleBtn) {
      return {
        houseX: window.innerWidth - 65,
        houseY: window.innerHeight - 36,
        bilX: window.innerWidth - 32,
        bilY: window.innerHeight - 30,
      };
    }
    const r = toggleBtn.getBoundingClientRect();
    return {
      houseX: r.left + r.width * 0.34,
      houseY: r.top + r.height * 0.62,
      bilX: r.left + r.width * 0.78,
      bilY: r.top + r.height * 0.68,
    };
  };

  if (toggleBtn && toggleLabel) {
    toggleBtn.addEventListener('click', () => {
      const targets = getHomeTargets();

      if (mode === 'active') {
        // Send Cat running into House & Rat scurrying into its Bil!
        mode = 'going_home';
        document.body.classList.remove('cat-mode-active');
        toggleBtn.setAttribute('aria-pressed', 'false');
        toggleLabel.textContent = 'Going Home...';

        if (!hasMoved) {
          hasMoved = true;
          ratX = mouseX;
          ratY = mouseY;
          catX = mouseX - 105;
          catY = mouseY + 22;
        }
        ratEl.classList.add('ready', 'going-home', 'moving');
        catEl.classList.add('ready', 'going-home', 'state-run');
        catEl.classList.remove('state-sit');
      } else {
        // Call Cat & Rat back OUT of House & Bil!
        mode = 'active';
        hasMoved = true;
        ratScale = 1;
        catScale = 1;
        ratX = targets.bilX;
        ratY = targets.bilY - 10;
        catX = targets.houseX;
        catY = targets.houseY - 10;

        document.body.classList.add('cat-mode-active');
        toggleBtn.classList.remove('is-home');
        toggleBtn.setAttribute('aria-pressed', 'true');
        toggleLabel.textContent = 'Home';

        ratEl.classList.remove('going-home');
        catEl.classList.remove('going-home', 'state-sit');
        ratEl.classList.add('ready', 'moving');
        catEl.classList.add('ready', 'state-run');
        lastMoveTime = performance.now();
      }
    });
  }

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;

    if (mode !== 'active') return;

    lastMoveTime = performance.now();

    if (!hasMoved) {
      hasMoved = true;
      ratX = mouseX;
      ratY = mouseY;
      catX = mouseX - 105;
      catY = mouseY + 22;
      ratEl.classList.add('ready');
      catEl.classList.add('ready');
    }

    const dx = mouseX - prevMouseX;
    const dy = mouseY - prevMouseY;
    if (Math.hypot(dx, dy) > 1.5) {
      if (Math.abs(dx) > 1) {
        ratFacing = dx >= 0 ? -1 : 1;
      }
      prevMouseX = mouseX;
      prevMouseY = mouseY;

      ratEl.classList.add('moving');
      clearTimeout(ratMoveTimeout);
      ratMoveTimeout = setTimeout(() => {
        if (mode === 'active') ratEl.classList.remove('moving');
      }, 150);
    }
  }, { passive: true });

  const step = (now) => {
    requestAnimationFrame(step);
    if (!hasMoved || mode === 'home') return;

    if (mode === 'going_home') {
      const { houseX, houseY, bilX, bilY } = getHomeTargets();

      // Rat scurries into its Bil
      const rdx = bilX - ratX;
      const rdy = bilY - ratY;
      const rDist = Math.hypot(rdx, rdy);
      if (rDist > 6) {
        const rSpeed = Math.min(16, Math.max(6, rDist * 0.14));
        ratX += (rdx / rDist) * rSpeed;
        ratY += (rdy / rDist) * rSpeed;
        if (Math.abs(rdx) > 1) ratFacing = rdx >= 0 ? -1 : 1;
      }
      ratScale = rDist < 48 ? Math.max(0.1, rDist / 48) : 1;

      // Cat runs into its House
      const cdx = houseX - catX;
      const cdy = houseY - catY;
      const cDist = Math.hypot(cdx, cdy);
      if (cDist > 6) {
        const cSpeed = Math.min(14, Math.max(5.5, cDist * 0.12));
        catX += (cdx / cDist) * cSpeed;
        catY += (cdy / cDist) * cSpeed;
        if (Math.abs(cdx) > 1) catFacing = cdx >= 0 ? -1 : 1;
      }
      catScale = cDist < 54 ? Math.max(0.1, cDist / 54) : 1;

      ratEl.style.transform = `translate3d(${(ratX - 14).toFixed(1)}px, ${(ratY - 15).toFixed(1)}px, 0) scaleX(${ratFacing}) scale(${ratScale.toFixed(2)})`;
      catEl.style.transform = `translate3d(${(catX - 21).toFixed(1)}px, ${(catY - 21).toFixed(1)}px, 0) scaleX(${catFacing}) scale(${catScale.toFixed(2)})`;

      // Both safely tucked inside House & Bil!
      if (rDist <= 10 && cDist <= 10) {
        mode = 'home';
        ratEl.classList.remove('ready', 'going-home', 'moving');
        catEl.classList.remove('ready', 'going-home', 'state-run');
        if (toggleBtn) toggleBtn.classList.add('is-home');
        if (toggleLabel) toggleLabel.textContent = 'Call Out';
      }
      return;
    }

    // Active mode: Rat follows cursor, Cat chases with comfortable ~96px gap
    ratX = mouseX;
    ratY = mouseY;
    ratScale = 1;
    catScale = 1;

    ratEl.style.transform = `translate3d(${(ratX - 14).toFixed(1)}px, ${(ratY - 15).toFixed(1)}px, 0) scaleX(${ratFacing})`;

    const dx = mouseX - catX;
    const dy = mouseY - catY;
    const dist = Math.hypot(dx, dy);
    const idleMs = now - lastMoveTime;

    const stopGap = 96;
    const isCursorMoving = idleMs < 240;

    if (dist > stopGap) {
      const speed = Math.min(8.5, Math.max(2.8, (dist - stopGap) * 0.095));
      catX += (dx / dist) * speed;
      catY += (dy / dist) * speed;

      if (Math.abs(dx) > 2) {
        catFacing = dx >= 0 ? -1 : 1;
      }

      catEl.classList.add('state-run');
      catEl.classList.remove('state-sit');
    } else if (!isCursorMoving && idleMs >= 320) {
      catEl.classList.remove('state-run');
      catEl.classList.add('state-sit');
    }

    catEl.style.transform = `translate3d(${(catX - 21).toFixed(1)}px, ${(catY - 21).toFixed(1)}px, 0) scaleX(${catFacing})`;
  };

  requestAnimationFrame(step);
}

let openTrackModalFn = () => {};

function initTrackRecordModal() {
  const modal = document.getElementById('trackRecordModal');
  const backdrop = document.getElementById('trackModalBackdrop');
  const closeBtn = document.getElementById('trackModalClose');
  const navLink = document.getElementById('openTrackRecordNav');
  if (!modal) return;

  const openModal = () => {
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  openTrackModalFn = openModal;

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (navLink) {
    navLink.addEventListener('click', (e) => {
      e.preventDefault();
      openModal();
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('open')) {
      closeModal();
    }
  });
}

function initSolarSystemClients() {
  const container = document.getElementById('solarPlanets');
  const stage = document.getElementById('heroStage');
  if (!container || !stage) return;

  const nodes = Array.from(container.querySelectorAll('.planet-node'));
  if (!nodes.length) return;

  // Two tilted planetary orbital tracks — both rotating smoothly CLOCKWISE
  const orbits = [
    { rx: 270, ry: 85, tilt: -0.26, speed: 0.26, count: 5 }, // Inner orbit (-15 deg, clockwise)
    { rx: 315, ry: 115, tilt: 0.28, speed: 0.20, count: 5 }, // Outer orbit (+16 deg, clockwise)
  ];

  let paused = false;
  nodes.forEach((node) => {
    node.addEventListener('mouseenter', () => { paused = true; });
    node.addEventListener('mouseleave', () => { paused = false; });
    node.addEventListener('click', () => {
      openTrackModalFn();
    });
  });

  let elapsed = 0;
  let lastTime = performance.now();

  const updateOrbits = (now) => {
    requestAnimationFrame(updateOrbits);
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;
    if (!paused) {
      elapsed += dt;
    }

    // Responsive scale factor so orbits fit gracefully on smaller screens too
    const scaleFactor = Math.min(1, Math.max(0.56, stage.clientWidth / 660));

    nodes.forEach((node) => {
      const orbitIdx = Number(node.dataset.orbit) || 0;
      const itemIdx = Number(node.dataset.index) || 0;
      const cfg = orbits[orbitIdx];

      const baseAngle = (itemIdx / cfg.count) * Math.PI * 2;
      const angle = baseAngle + elapsed * cfg.speed;

      // Elliptical position before tilt
      const rawX = Math.cos(angle) * cfg.rx * scaleFactor;
      const rawY = Math.sin(angle) * cfg.ry * scaleFactor;
      const depth = Math.sin(angle); // -1 (behind globe) to +1 (in front of globe)

      // Apply orbital plane tilt
      const cosT = Math.cos(cfg.tilt);
      const sinT = Math.sin(cfg.tilt);
      const x = rawX * cosT - rawY * sinT;
      const y = rawX * sinT + rawY * cosT;

      // Perspective depth scaling & opacity
      const perspectiveScale = (0.74 + (depth + 1) * 0.17) * Math.max(0.78, scaleFactor);
      const opacity = 0.72 + (depth + 1) * 0.14;

      // Layer in front of 3D globe canvas (z-index: 4) when depth >= 0, behind (z-index: 2) when depth < 0
      node.style.zIndex = depth >= 0 ? '6' : '2';
      node.style.opacity = opacity.toFixed(2);
      node.style.transform = `translate(calc(-50% + ${x.toFixed(1)}px), calc(-50% + ${y.toFixed(1)}px)) scale(${perspectiveScale.toFixed(3)})`;
    });
  };

  requestAnimationFrame(updateOrbits);
}

function initRotatingHeroBall() {
  const canvas = document.getElementById('heroBallCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  const parent = canvas.parentElement;
  const scene = new THREE.Scene();

  const camera = new THREE.PerspectiveCamera(
    34,
    parent.clientWidth / parent.clientHeight,
    0.1,
    100
  );
  camera.position.set(0, 0.18, 7.8);

  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(parent.clientWidth, parent.clientHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;

  // Studio 3-Point Lighting + Subtle Fluorescence Blue Rim Light (No Yellow Lamp)
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.85);
  scene.add(ambientLight);

  const keyLight = new THREE.DirectionalLight(0xffffff, 1.55);
  keyLight.position.set(-5, 6, 6);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.25);
  rimLight.position.set(6, 3, -3);
  scene.add(rimLight);

  const coolFill = new THREE.PointLight(0x00aeef, 2.2, 9);
  coolFill.position.set(2.2, -1.2, 2.5);
  scene.add(coolFill);

  // Materials matching the sculpted matte-pearl white + dark recessed core
  const shellMaterial = new THREE.MeshStandardMaterial({
    color: 0xf4f6f9,
    roughness: 0.28,
    metalness: 0.08,
  });

  const blockMaterial = new THREE.MeshStandardMaterial({
    color: 0xf8fafc,
    roughness: 0.32,
    metalness: 0.12,
  });

  const coreDarkMaterial = new THREE.MeshStandardMaterial({
    color: 0x262d38,
    roughness: 0.55,
    metalness: 0.35,
  });

  const darkSphereMat = new THREE.MeshStandardMaterial({
    color: 0x272d38,
    roughness: 0.26,
    metalness: 0.35,
  });

  const pearlSphereMat = new THREE.MeshStandardMaterial({
    color: 0xf9fafb,
    roughness: 0.18,
    metalness: 0.08,
  });

  const glassBubbleMat = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    roughness: 0.08,
    metalness: 0.05,
    transmission: 0.72,
    transparent: true,
    opacity: 0.55,
  });

  // Main Sculpted Ball Root Group (floating cleanly without pedestal)
  const sculptureGroup = new THREE.Group();
  sculptureGroup.position.set(-0.2, 0.05, 0);
  scene.add(sculptureGroup);

  const ballGroup = new THREE.Group();
  ballGroup.rotation.z = -0.34;
  ballGroup.rotation.x = 0.22;
  sculptureGroup.add(ballGroup);

  // 1. Inner Recessed Dark Core
  const innerCore = new THREE.Mesh(
    new THREE.SphereGeometry(1.52, 40, 40),
    coreDarkMaterial
  );
  ballGroup.add(innerCore);

  // 2. Intricate Rotating Geometric Maze / Circuit Lattice Belt (InstancedMesh)
  const latticeGroup = new THREE.Group();
  ballGroup.add(latticeGroup);

  const boxGeo = new THREE.BoxGeometry(1, 1, 1);
  const blockCount = 340;
  const instancedBlocks = new THREE.InstancedMesh(boxGeo, blockMaterial, blockCount);
  const dummy = new THREE.Object3D();

  // Golden-angle Fibonacci distribution concentrated along the exposed middle band
  const phiStep = Math.PI * (3 - Math.sqrt(5));
  let placed = 0;
  for (let i = 0; i < 620 && placed < blockCount; i++) {
    const t = i / 620;
    const y = 1 - 2 * t; // -1 to 1
    // Concentrate blocks in the middle exposed circuit band (-0.58 to +0.58)
    if (Math.abs(y) > 0.58) continue;

    const radiusAtY = Math.sqrt(1 - y * y);
    const theta = phiStep * i;
    const x = Math.cos(theta) * radiusAtY;
    const z = Math.sin(theta) * radiusAtY;

    const r = 1.62 + ((i * 17) % 10) * 0.014;
    dummy.position.set(x * r, y * r, z * r);
    dummy.lookAt(0, 0, 0);

    // Architectural varied rectangular tiles & circuit bars
    const isWide = i % 3 === 0;
    const w = isWide ? 0.28 : 0.14;
    const h = i % 4 === 0 ? 0.24 : 0.13;
    const d = 0.16 + ((i * 7) % 5) * 0.025;
    dummy.scale.set(w, h, d);
    dummy.updateMatrix();
    instancedBlocks.setMatrixAt(placed, dummy.matrix);
    placed++;
  }
  instancedBlocks.count = placed;
  latticeGroup.add(instancedBlocks);

  // Thin glowing Fluorescence cyan accent equator ring recessed inside the maze
  const innerGlowRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.57, 0.018, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x00aeef })
  );
  innerGlowRing.rotation.x = Math.PI / 2;
  latticeGroup.add(innerGlowRing);

  // 3. Sculpted Upper & Lower Glossy White Hemisphere Caps (like reference sphere)
  const topCapGeo = new THREE.SphereGeometry(1.78, 56, 32, 0, Math.PI * 2, 0, Math.PI * 0.33);
  const topCap = new THREE.Mesh(topCapGeo, shellMaterial);
  ballGroup.add(topCap);

  const topRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.78 * Math.sin(Math.PI * 0.33), 0.036, 16, 64),
    shellMaterial
  );
  topRim.rotation.x = Math.PI / 2;
  topRim.position.y = 1.78 * Math.cos(Math.PI * 0.33);
  ballGroup.add(topRim);

  // Subtle decorative notch on top cap
  const notchRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.45, 0.015, 12, 48),
    coreDarkMaterial
  );
  notchRing.rotation.x = Math.PI / 2;
  notchRing.position.y = 1.72;
  ballGroup.add(notchRing);

  const bottomCapGeo = new THREE.SphereGeometry(
    1.78,
    56,
    32,
    0,
    Math.PI * 2,
    Math.PI * 0.67,
    Math.PI * 0.33
  );
  const bottomCap = new THREE.Mesh(bottomCapGeo, shellMaterial);
  ballGroup.add(bottomCap);

  const bottomRim = new THREE.Mesh(
    new THREE.TorusGeometry(1.78 * Math.sin(Math.PI * 0.67), 0.036, 16, 64),
    shellMaterial
  );
  bottomRim.rotation.x = Math.PI / 2;
  bottomRim.position.y = 1.78 * Math.cos(Math.PI * 0.67);
  ballGroup.add(bottomRim);

  // Mouse Parallax, Interactive Drag-to-Spin, and Click-to-Open Track Record
  let targetRotX = 0;
  let targetRotY = 0;
  let isDragging = false;
  let downX = 0;
  let downY = 0;
  let prevX = 0;
  let prevY = 0;
  let dragSpinY = 0;
  let dragSpinX = 0;

  window.addEventListener('pointermove', (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    targetRotY = nx * 0.28;
    targetRotX = ny * 0.18;

    if (isDragging) {
      dragSpinY += (e.clientX - prevX) * 0.008;
      dragSpinX += (e.clientY - prevY) * 0.006;
      prevX = e.clientX;
      prevY = e.clientY;
    }
  });

  canvas.addEventListener('pointerdown', (e) => {
    isDragging = true;
    downX = e.clientX;
    downY = e.clientY;
    prevX = e.clientX;
    prevY = e.clientY;
  });

  window.addEventListener('pointerup', (e) => {
    if (isDragging) {
      const moved = Math.hypot(e.clientX - downX, e.clientY - downY);
      isDragging = false;
      // Treat a clean click on the 3D globe as opening the separate Track Record view
      if (moved < 6 && e.target === canvas) {
        openTrackModalFn();
      }
    }
  });

  // Resize Handler
  const handleResize = () => {
    if (!parent.clientWidth || !parent.clientHeight) return;
    camera.aspect = parent.clientWidth / parent.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(parent.clientWidth, parent.clientHeight);
  };
  window.addEventListener('resize', handleResize);

  // Smooth 60 FPS Animation Loop
  const clock = new THREE.Clock();
  const animate = () => {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Smooth continuous clockwise rotation of the intricate architectural core
    latticeGroup.rotation.y = -t * 0.42 + dragSpinY;
    // Gentle counter-drift on outer shell + mouse tilt
    ballGroup.rotation.y = Math.sin(t * 0.35) * 0.18 + targetRotY + dragSpinY * 0.35;
    ballGroup.rotation.x = 0.22 + targetRotX + Math.max(-0.5, Math.min(0.5, dragSpinX * 0.35));

    // Smooth levitation bobbing
    sculptureGroup.position.y = 0.06 + Math.sin(t * 1.35) * 0.12;

    renderer.render(scene, camera);
  };

  animate();
}

function initLeaderProfileModal() {
  const modal = document.getElementById('leaderModal');
  if (!modal) return;

  const backdrop = document.getElementById('leaderModalBackdrop');
  const closeBtn = document.getElementById('leaderModalClose');
  const prevBtn = document.getElementById('leaderModalPrev');
  const nextBtn = document.getElementById('leaderModalNext');
  const avatarEl = document.getElementById('leaderModalAvatar');
  const expEl = document.getElementById('leaderModalExp');
  const nameEl = document.getElementById('leaderModalName');
  const roleEl = document.getElementById('leaderModalRole');
  const bioEl = document.getElementById('leaderModalBio');
  const tagsEl = document.getElementById('leaderModalTags');
  const contactEl = document.getElementById('leaderModalContact');
  const counterEl = document.getElementById('leaderModalCounter');
  const voiceBar = document.getElementById('leaderVoiceBar');
  const voiceText = document.getElementById('leaderVoiceText');
  const voiceToggle = document.getElementById('leaderVoiceToggle');

  const yearsPassed = Math.max(0, new Date().getFullYear() - 2026);
  const expYears = (base) => `${base + yearsPassed}+ Yrs`;

  // Click-only AI Voice Narrator for Hemant Sharma (never auto-plays on scroll/load)
  let isSpeakingHemant = false;
  const stopHemantVoice = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    isSpeakingHemant = false;
    if (voiceBar) voiceBar.classList.add('is-stopped');
    if (voiceText) voiceText.textContent = 'AI Voice paused — click Replay to listen';
    if (voiceToggle) voiceToggle.textContent = 'Replay AI Voice';
  };

  // Preload available speech voices so female voice is ready on first click
  let cachedVoices = [];
  if ('speechSynthesis' in window) {
    const loadVoices = () => { cachedVoices = window.speechSynthesis.getVoices(); };
    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }

  const pickFemaleEnglishVoice = () => {
    const voices = cachedVoices.length ? cachedVoices : window.speechSynthesis.getVoices();
    const isFemaleName = /female|neerja|heera|zira|aria|jenny|sonia|samantha|victoria|karen|moira|tessa|veena|libby|natasha|clara|ava|emma|fiona|google uk english female/i;
    const isMaleName = /\b(male|ravi|prabhat|david|mark|guy|george|ryan|daniel|alex|james|richard)\b/i;

    return (
      voices.find((v) => /en[-_]IN/i.test(v.lang) && isFemaleName.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang) && isFemaleName.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang) && !isMaleName.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang))
    );
  };

  const speakHemantVoice = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const yrs = 20 + yearsPassed;
    const script =
      `Meet Hemant Sharma, Partner at Fluorescence Communications. ` +
      `With over ${yrs} years of leadership across Hindustan Times, Business Standard, India Today, and Red FM, ` +
      `he drives strategic media planning, client partnerships, and business-first brand growth across Delhi and Meerut.`;
    const utter = new SpeechSynthesisUtterance(script);
    utter.lang = 'en-IN';
    utter.rate = 0.98;
    utter.pitch = 1.12;

    const preferred = pickFemaleEnglishVoice();
    if (preferred) {
      utter.voice = preferred;
      utter.lang = preferred.lang;
    }

    utter.onstart = () => {
      isSpeakingHemant = true;
      if (voiceBar) {
        voiceBar.hidden = false;
        voiceBar.classList.remove('is-stopped');
      }
      if (voiceText) voiceText.textContent = 'AI Voice explaining Hemant Sharma...';
      if (voiceToggle) voiceToggle.textContent = 'Stop Voice';
    };
    utter.onend = () => {
      isSpeakingHemant = false;
      if (voiceBar) voiceBar.classList.add('is-stopped');
      if (voiceText) voiceText.textContent = 'AI Voice finished — click Replay to hear again';
      if (voiceToggle) voiceToggle.textContent = 'Replay AI Voice';
    };
    utter.onerror = () => {
      isSpeakingHemant = false;
      if (voiceBar) voiceBar.classList.add('is-stopped');
      if (voiceToggle) voiceToggle.textContent = 'Replay AI Voice';
    };

    if (voiceBar) {
      voiceBar.hidden = false;
      voiceBar.classList.remove('is-stopped');
    }
    if (voiceText) voiceText.textContent = 'AI Voice explaining Hemant Sharma...';
    if (voiceToggle) voiceToggle.textContent = 'Stop Voice';
    isSpeakingHemant = true;
    window.speechSynthesis.speak(utter);
  };

  if (voiceToggle) {
    voiceToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      if (isSpeakingHemant) stopHemantVoice();
      else speakHemantVoice();
    });
  }

  const leaders = [
    {
      id: 'hemant-sharma',
      initials: 'HS',
      name: 'Hemant Sharma',
      role: 'Partner · Media & Business Development',
      baseExp: 20,
      bio: 'Senior media and business development leader with extensive experience across Hindustan Times, Business Standard, India Today, and Red FM. Drives strategic client partnerships, integrated media planning, and business-first communication growth across Delhi & Meerut.',
      tags: ['Strategic Media Planning', 'Business Development', 'Print, TV & Radio', 'Client Partnerships'],
      phone: '9899060603',
      email: 'hemantfcom@gmail.com',
    },
    {
      id: 'harish-joshi',
      initials: 'HJ',
      name: 'Harish Joshi',
      role: 'Creative Strategy',
      baseExp: 20,
      bio: 'Creative leadership across Jagran Prakashan & Hindustan Times. Specializes in translating complex business objectives into high-retention creative narratives and multi-platform campaign architecture.',
      tags: ['Creative Strategy', 'Editorial Leadership', 'Brand Storytelling', 'Campaign Architecture'],
    },
    {
      id: 'devender-singh',
      initials: 'DS',
      name: 'Devender Singh',
      role: 'Visual Communication',
      baseExp: 19,
      bio: 'Visualisation expert across top publication environments. Crafts distinctive visual systems, publication-grade layouts, and high-impact brand assets that elevate clarity and recall.',
      tags: ['Visual Communication', 'Publication Design', 'Visualisation', 'Brand Identity'],
    },
    {
      id: 'rizwan-khan',
      initials: 'RK',
      name: 'Rizwan Khan',
      role: 'Creative & Brand Comms',
      baseExp: 25,
      bio: 'Advertising & consumer campaigns veteran across leading agencies. Brings deep experience in building integrated brand communications and high-impact consumer storytelling.',
      tags: ['Creative & Brand Comms', 'Consumer Campaigns', 'Advertising Strategy', 'Integrated Storytelling'],
    },
    {
      id: 'rajiv-chhibber',
      initials: 'RC',
      name: 'Dr. Rajiv Chhibber - Advisor',
      role: 'Corporate Affairs, Policy & Comms',
      baseExp: 22,
      bio: 'Senior advisor specializing in corporate affairs, public policy, sustainability, pharma, medical devices, and media strategy — guiding organizations through complex stakeholder and regulatory environments.',
      tags: ['Corporate Affairs', 'Public Policy', 'Sustainability & Pharma', 'Medical Devices & Media Strategy'],
    },
    {
      id: 'nainakshi-sharma',
      initials: 'NS',
      name: 'Nainakshi Sharma – ORM Lead',
      role: 'Online Reputation Management Lead',
      baseExp: 16,
      bio: 'Handled Indigo Airlines, Delhivery, and many more clients across verticals. Leads comprehensive reputation audits, real-time brand monitoring, review workflows, positive SEO asset plans, and crisis management playbooks.',
      tags: ['Online Reputation Management', 'Brand Monitoring', 'SEO Asset Plans', 'Crisis Management'],
    },
  ];

  let activeIndex = 0;

  const renderLeader = (idx) => {
    activeIndex = (idx + leaders.length) % leaders.length;
    const person = leaders[activeIndex];
    avatarEl.textContent = person.initials;
    expEl.textContent = `${expYears(person.baseExp)} Experience`;
    nameEl.textContent = person.name;
    roleEl.textContent = `${person.role} | ${expYears(person.baseExp)}`;
    bioEl.textContent = person.bio;

    tagsEl.replaceChildren();
    person.tags.forEach((tag) => {
      const span = document.createElement('span');
      span.className = 'leader-modal-tag';
      span.textContent = tag;
      tagsEl.appendChild(span);
    });

    contactEl.replaceChildren();
    if (person.phone) {
      const tel = document.createElement('a');
      tel.className = 'leader-contact-btn';
      tel.href = `tel:+91${person.phone}`;
      tel.textContent = `Call ${person.phone}`;
      contactEl.appendChild(tel);
    }
    if (person.email) {
      const mail = document.createElement('a');
      mail.className = 'leader-contact-btn';
      mail.href = `mailto:${person.email}`;
      mail.textContent = person.email;
      contactEl.appendChild(mail);
    }

    counterEl.textContent = `${activeIndex + 1} / ${leaders.length}`;

    // Show AI Voice bar only on Hemant Sharma; stop voice whenever switching away
    if (person.id === 'hemant-sharma') {
      if (voiceBar) voiceBar.hidden = false;
    } else {
      stopHemantVoice();
      if (voiceBar) voiceBar.hidden = true;
    }
  };

  const openModal = (leaderId) => {
    const idx = leaders.findIndex((l) => l.id === leaderId);
    renderLeader(idx >= 0 ? idx : 0);
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Trigger AI Voice ONLY when user explicitly clicks Hemant Sharma
    if (leaderId === 'hemant-sharma') {
      speakHemantVoice();
    }
  };

  const closeModal = () => {
    stopHemantVoice();
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  };

  document.querySelectorAll('[data-leader-id]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      openModal(card.dataset.leaderId);
    });
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(card.dataset.leaderId);
      }
    });
  });

  if (backdrop) backdrop.addEventListener('click', closeModal);
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  if (prevBtn) prevBtn.addEventListener('click', () => renderLeader(activeIndex - 1));
  if (nextBtn) nextBtn.addEventListener('click', () => renderLeader(activeIndex + 1));

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('open')) return;
    if (e.key === 'Escape') closeModal();
    if (e.key === 'ArrowLeft') renderLeader(activeIndex - 1);
    if (e.key === 'ArrowRight') renderLeader(activeIndex + 1);
  });
}

function initAccordionGallery() {
  const gallery = document.getElementById('accordionGallery');
  if (!gallery) return;
  const panels = Array.from(gallery.querySelectorAll('.ed-acc-panel'));
  const activate = (target) => {
    panels.forEach((p) => p.classList.toggle('active', p === target));
  };
  panels.forEach((panel) => {
    panel.addEventListener('mouseenter', () => activate(panel));
    panel.addEventListener('click', () => activate(panel));
  });
}

function initInteractiveCardsAndMagnetics() {
  if (window.matchMedia('(pointer: coarse)').matches) return;

  // 3D Perspective Tilt + Luminous Fluorescence Blue Cursor Spotlight
  const cardSelectors = '.ed-svc-card, .ed-dark-showcase, .ed-leader-card, .ed-why-card';
  document.querySelectorAll(cardSelectors).forEach((card) => {
    card.classList.add('tilt-card');
    const spot = document.createElement('span');
    spot.className = 'card-spotlight';
    spot.setAttribute('aria-hidden', 'true');
    card.appendChild(spot);

    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const rx = ((y / rect.height) - 0.5) * -9;
      const ry = ((x / rect.width) - 0.5) * 9;
      card.style.setProperty('--mx', `${x.toFixed(1)}px`);
      card.style.setProperty('--my', `${y.toFixed(1)}px`);
      card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-5px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });

  // Magnetic Pull on Key CTA Buttons
  const magSelectors = '.btn-amber, .ed-cta-pill, .ed-pill-outline, .ed-strip-link';
  document.querySelectorAll(magSelectors).forEach((btn) => {
    btn.classList.add('magnetic-btn');
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.18;
      const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

function initAmbientConstellationCanvas() {
  const canvas = document.getElementById('bgAmbientCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  const mouse = { x: w * 0.5, y: h * 0.5, active: false };
  window.addEventListener('pointermove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;
  }, { passive: true });

  const count = Math.min(44, Math.max(22, Math.floor((w * h) / 34000)));
  const nodes = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    vx: (Math.random() - 0.5) * 0.38,
    vy: (Math.random() - 0.5) * 0.38,
    r: 1.4 + Math.random() * 2.1,
  }));

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const draw = () => {
    requestAnimationFrame(draw);
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < nodes.length; i++) {
      const n = nodes[i];
      n.x += n.vx;
      n.y += n.vy;

      if (n.x < 0 || n.x > w) n.vx *= -1;
      if (n.y < 0 || n.y > h) n.vy *= -1;

      if (mouse.active) {
        const dx = mouse.x - n.x;
        const dy = mouse.y - n.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 20 && dist < 190) {
          n.x += (dx / dist) * 0.25;
          n.y += (dy / dist) * 0.25;
        }
      }

      ctx.beginPath();
      ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(0, 174, 239, 0.38)';
      ctx.fill();

      for (let j = i + 1; j < nodes.length; j++) {
        const m = nodes[j];
        const d = Math.hypot(n.x - m.x, n.y - m.y);
        if (d < 155) {
          const alpha = (1 - d / 155) * 0.18;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(m.x, m.y);
          ctx.strokeStyle = `rgba(0, 174, 239, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  };

  requestAnimationFrame(draw);
}

function initStatCountUpsAndOrmSpine() {
  // Animated Stat Count-Ups in Who We Are
  const counters = document.querySelectorAll('.count-up');
  if ('IntersectionObserver' in window && counters.length) {
    const countObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = parseInt(el.textContent, 10) || parseInt(el.dataset.countTarget, 10) || 0;
        const duration = 1200;
        const start = performance.now();
        const step = (now) => {
          const p = Math.min(1, (now - start) / duration);
          const eased = 1 - Math.pow(1 - p, 3);
          el.textContent = String(Math.round(eased * target));
          if (p < 1) requestAnimationFrame(step);
          else el.textContent = String(target);
        };
        requestAnimationFrame(step);
        countObserver.unobserve(el);
      });
    }, { threshold: 0.4 });
    counters.forEach((c) => countObserver.observe(c));
  }

  // Sequential Luminous Step Highlight in ORM Section
  const ormSteps = document.querySelectorAll('.ed-orm-list .ed-step-row');
  if ('IntersectionObserver' in window && ormSteps.length) {
    const ormObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const idx = Array.from(ormSteps).indexOf(entry.target);
          setTimeout(() => entry.target.classList.add('step-lit'), idx * 140);
          ormObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.25 });
    ormSteps.forEach((row) => ormObserver.observe(row));
  }
}

function initStickyStackingPages() {
  const sheets = Array.from(document.querySelectorAll('main > section'));
  if (!sheets.length) return;

  const updateStickyOffsets = () => {
    const isDesktop = window.innerWidth > 768;
    const vh = window.innerHeight;
    sheets.forEach((sec, idx) => {
      if (!isDesktop || idx === sheets.length - 1) {
        sec.style.top = '';
        return;
      }
      const h = sec.offsetHeight;
      // Pin at top if section fits viewport; otherwise scroll to its bottom first, then pin!
      const topOffset = h > vh ? Math.round(vh - h) : 0;
      sec.style.top = `${topOffset}px`;
    });
  };

  let rafPending = false;
  const updateRecedingDepth = () => {
    rafPending = false;
    if (window.innerWidth <= 768) {
      sheets.forEach((sec) => {
        sec.style.transform = '';
        sec.style.filter = '';
      });
      return;
    }

    const vh = window.innerHeight;
    for (let i = 0; i < sheets.length - 1; i++) {
      const current = sheets[i];
      const next = sheets[i + 1];
      const nextTop = next.getBoundingClientRect().top;

      // As the next sheet glides up from bottom of viewport to cover current sheet
      if (nextTop < vh && nextTop > -60) {
        const progress = Math.max(0, Math.min(1, 1 - nextTop / vh));
        const scale = 1 - progress * 0.042;
        const dim = 1 - progress * 0.07;
        current.style.transform = `scale(${scale.toFixed(4)})`;
        current.style.filter = `brightness(${dim.toFixed(3)})`;
      } else if (nextTop >= vh) {
        current.style.transform = '';
        current.style.filter = '';
      }
    }
  };

  const onScroll = () => {
    if (!rafPending) {
      rafPending = true;
      requestAnimationFrame(updateRecedingDepth);
    }
  };

  updateStickyOffsets();
  updateRecedingDepth();
  window.addEventListener('resize', () => {
    updateStickyOffsets();
    updateRecedingDepth();
  });
  window.addEventListener('scroll', onScroll, { passive: true });
  // Recalculate once fonts & images settle
  setTimeout(updateStickyOffsets, 600);
  setTimeout(updateStickyOffsets, 1800);
}

function initSuddenFlyingBirds() {
  const canvas = document.getElementById('skyFlockCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  let dpr = Math.min(window.devicePixelRatio || 1, 2);
  let w = window.innerWidth;
  let h = window.innerHeight;

  const resize = () => {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const activeBirds = [];
  let routeIndex = 0;

  // 4 dramatic corner-to-corner swoop trajectories
  const getRoute = (idx) => {
    const r = idx % 4;
    if (r === 0) {
      // Bottom-left -> Top-right
      return {
        sx: -70, sy: h * 0.84,
        cx: w * 0.45, cy: h * 0.26,
        ex: w + 90, ey: h * 0.12,
      };
    }
    if (r === 1) {
      // Top-right -> Bottom-left
      return {
        sx: w + 70, sy: h * 0.18,
        cx: w * 0.52, cy: h * 0.62,
        ex: -90, ey: h * 0.78,
      };
    }
    if (r === 2) {
      // Bottom-right -> Top-left
      return {
        sx: w + 70, sy: h * 0.86,
        cx: w * 0.54, cy: h * 0.24,
        ex: -90, ey: h * 0.14,
      };
    }
    // Top-left -> Bottom-right
    return {
      sx: -70, sy: h * 0.2,
      cx: w * 0.48, cy: h * 0.64,
      ex: w + 90, ey: h * 0.82,
    };
  };

  const spawnFlock = () => {
    const base = getRoute(routeIndex++);
    const count = 6 + Math.floor(Math.random() * 4); // 6 to 9 birds in V/organic formation
    const now = performance.now();

    for (let i = 0; i < count; i++) {
      const spreadX = (Math.random() - 0.5) * 90;
      const spreadY = (Math.random() - 0.5) * 110;
      const isBlue = i % 2 === 0;
      activeBirds.push({
        startTime: now + i * (110 + Math.random() * 90),
        duration: 4200 + Math.random() * 1400,
        sx: base.sx + spreadX * 0.4,
        sy: base.sy + spreadY,
        cx: base.cx + spreadX * 1.4,
        cy: base.cy + spreadY * 1.15,
        ex: base.ex + spreadX * 0.5,
        ey: base.ey + spreadY,
        size: 11 + Math.random() * 9,
        flapSpeed: 8.5 + Math.random() * 3.8,
        flapPhase: Math.random() * Math.PI * 2,
        color: isBlue ? '#00AEEF' : '#0F172A',
        glow: isBlue ? 'rgba(0, 174, 239, 0.45)' : 'rgba(15, 23, 42, 0.22)',
        trail: [],
      });
    }
  };

  // First sudden swoop right after landing, then unpredictably every 6.5–10.5 seconds
  const scheduleNextFlock = () => {
    const delay = 6500 + Math.random() * 4000;
    setTimeout(() => {
      if (!document.hidden) spawnFlock();
      scheduleNextFlock();
    }, delay);
  };
  setTimeout(() => {
    if (!document.hidden) spawnFlock();
    scheduleNextFlock();
  }, 3400);

  // Draw sleek minimalist flapping bird silhouette oriented along its flight vector
  const drawBird = (x, y, angle, size, wingY, color, glow, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    ctx.shadowColor = glow;
    ctx.shadowBlur = 8;

    // Sleek body + tail
    ctx.beginPath();
    ctx.moveTo(size * 0.72, 0);
    ctx.quadraticCurveTo(0, -size * 0.18, -size * 0.68, -size * 0.08);
    ctx.lineTo(-size * 0.92, -size * 0.22);
    ctx.lineTo(-size * 0.72, 0.04 * size);
    ctx.lineTo(-size * 0.92, size * 0.22);
    ctx.lineTo(-size * 0.65, size * 0.1);
    ctx.quadraticCurveTo(0, size * 0.18, size * 0.72, 0);
    ctx.closePath();
    ctx.fill();

    // Sweeping animated upper & lower wings
    ctx.lineWidth = Math.max(1.8, size * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(size * 0.12, -size * 0.06);
    ctx.quadraticCurveTo(-size * 0.18, -size * (0.52 + wingY * 0.55), -size * 0.52, -size * (0.28 + wingY * 0.78));
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(size * 0.12, size * 0.06);
    ctx.quadraticCurveTo(-size * 0.18, size * (0.52 - wingY * 0.45), -size * 0.52, size * (0.28 - wingY * 0.68));
    ctx.stroke();

    ctx.restore();
  };

  const quadPoint = (t, p0, p1, p2) => {
    const inv = 1 - t;
    return inv * inv * p0 + 2 * inv * t * p1 + t * t * p2;
  };

  const animate = (now) => {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, w, h);

    for (let i = activeBirds.length - 1; i >= 0; i--) {
      const b = activeBirds[i];
      if (now < b.startTime) continue;

      const t = (now - b.startTime) / b.duration;
      if (t >= 1) {
        activeBirds.splice(i, 1);
        continue;
      }

      // Smooth quad Bezier position + forward tangent angle
      const x = quadPoint(t, b.sx, b.cx, b.ex);
      const y = quadPoint(t, b.sy, b.cy, b.ey);
      const dt = 0.01;
      const nx = quadPoint(Math.min(1, t + dt), b.sx, b.cx, b.ex);
      const ny = quadPoint(Math.min(1, t + dt), b.sy, b.cy, b.ey);
      const angle = Math.atan2(ny - y, nx - x);

      // Gentle wingbeat oscillation
      const wingY = Math.sin((now * 0.001) * b.flapSpeed + b.flapPhase);

      // Soft wind-wisp trail
      b.trail.push({ x, y });
      if (b.trail.length > 10) b.trail.shift();

      if (b.trail.length > 2) {
        ctx.save();
        ctx.beginPath();
        b.trail.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.strokeStyle = b.color === '#00AEEF' ? 'rgba(0, 174, 239, 0.2)' : 'rgba(15, 23, 42, 0.1)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
        ctx.restore();
      }

      const fade = t < 0.08 ? t / 0.08 : t > 0.9 ? (1 - t) / 0.1 : 1;
      drawBird(x, y, angle, b.size, wingY, b.color, b.glow, fade * 0.92);
    }
  };

  requestAnimationFrame(animate);
}

function initHemantMediaSwitcher() {
  const tabsWrap = document.getElementById('hemantMediaTabs');
  const readout = document.getElementById('hemantMediaReadout');
  if (!tabsWrap || !readout) return;

  const info = {
    ht: {
      title: 'Print & National Editorial Reach',
      desc: 'Strategic brand positioning across India\'s flagship daily print & editorial ecosystem.',
    },
    bs: {
      title: 'Corporate & Financial Press',
      desc: 'High-credibility C-suite, policy, and business leadership narratives for institutional audiences.',
    },
    it: {
      title: 'Broadcast & News Leadership',
      desc: 'Integrated television, digital news, and high-visibility national media storytelling.',
    },
    rfm: {
      title: 'Audio & Mass Audience Connect',
      desc: 'High-frequency radio and regional consumer engagement built for instant recall.',
    },
  };

  const buttons = Array.from(tabsWrap.querySelectorAll('.hemant-media-pill'));
  let activeIdx = 0;

  const selectMedia = (key) => {
    const data = info[key];
    if (!data) return;
    buttons.forEach((b, i) => {
      const isMatch = b.dataset.media === key;
      b.classList.toggle('active', isMatch);
      if (isMatch) activeIdx = i;
    });
    readout.classList.add('swapping');
    setTimeout(() => {
      const strong = document.createElement('strong');
      strong.textContent = data.title;
      const span = document.createElement('span');
      span.textContent = data.desc;
      readout.replaceChildren(strong, span);
      readout.classList.remove('swapping');
    }, 150);
  };

  buttons.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectMedia(btn.dataset.media);
    });
    btn.addEventListener('mouseenter', () => selectMedia(btn.dataset.media));
  });

  // Gentle auto-cycle every 4.2s when not hovered
  let paused = false;
  tabsWrap.addEventListener('mouseenter', () => { paused = true; });
  tabsWrap.addEventListener('mouseleave', () => { paused = false; });
  setInterval(() => {
    if (paused || document.hidden) return;
    activeIdx = (activeIdx + 1) % buttons.length;
    selectMedia(buttons[activeIdx].dataset.media);
  }, 4200);
}

function initBrandAdReel() {
  const section = document.getElementById('brand-film');
  const canvas = document.getElementById('adReelCanvas');
  if (!section || !canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const playerCard = document.getElementById('filmPlayerCard');
  const subtitleEl = document.getElementById('filmSubtitle');
  const voiceLabelEl = document.getElementById('filmVoiceLabel');
  const progressFill = document.getElementById('filmProgressFill');
  const playBtn = document.getElementById('filmPlayBtn');
  const muteBtn = document.getElementById('filmMuteBtn');
  const chapBtns = Array.from(document.querySelectorAll('#filmChapters .film-chap'));

  const scenes = [
    {
      kicker: 'FLUORESCENCE COMMUNICATIONS',
      headline: "WE DON'T JUST CREATE COMMUNICATION.",
      accent: 'We Create Relevance.',
      subtitle: 'Welcome to Fluorescence Communications — a strategic media and communications firm driving clarity, credibility, and measurable business impact.',
      speech: 'Welcome to Fluorescence Communications. We do not just create communication. We create relevance that drives clarity, credibility, and measurable business impact.',
    },
    {
      kicker: '360° COMMUNICATIONS ECOSYSTEM',
      headline: 'PRINT · TV · DIGITAL · OOH · ORM',
      accent: 'Strategy & Execution.',
      subtitle: 'From Strategic Media Planning and Digital PR to Brand Comms, Thought Leadership, and Online Reputation Management.',
      speech: 'Our 360 degree ecosystem unites strategic media planning, digital PR, corporate communications, thought leadership, creative storytelling, and online reputation management.',
    },
    {
      kicker: 'TRUSTED ACROSS STRATEGIC SECTORS',
      headline: 'EDUCATION · HEALTHCARE · INFRASTRUCTURE',
      accent: 'Senior Experience.',
      subtitle: 'Led by senior industry veterans with over 20 years of leadership across India\'s top media houses and strategic sectors.',
      speech: 'Trusted across education, healthcare, infrastructure, and the public sector, our senior leadership brings over twenty years of hands-on media intelligence to every brand.',
    },
    {
      kicker: 'DELHI | MEERUT',
      headline: 'FLUORESCENCE COMMUNICATIONS',
      accent: 'Behind Brands That Matter.',
      subtitle: 'Partner with Fluorescence Communications — built around your business objective first.',
      speech: 'Partner with Fluorescence Communications in Delhi and Meerut. Behind every brand that matters is communication built on clarity, credibility, and lasting relevance.',
    },
  ];

  // Preload brand logo for Scene 4 lockup
  const brandImg = new Image();
  brandImg.src = 'assets/logo-transparent.png';

  let w = 640, h = 360;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(320, rect.width || 640);
    h = Math.max(180, rect.height || 360);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const pickFemaleVoice = () => {
    if (!('speechSynthesis' in window)) return null;
    const voices = window.speechSynthesis.getVoices();
    const isFemale = /female|neerja|heera|zira|aria|jenny|sonia|samantha|victoria|karen|veena|libby|ava|emma/i;
    const isMale = /\b(male|ravi|prabhat|david|mark|guy|george|ryan|daniel|alex|james)\b/i;
    return (
      voices.find((v) => /en[-_]IN/i.test(v.lang) && isFemale.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang) && isFemale.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang) && !isMale.test(v.name)) ||
      voices.find((v) => /^en/i.test(v.lang))
    );
  };

  let inView = false;
  let playing = false;
  let muted = false;
  let currentScene = 0;
  let sceneStartTime = performance.now();
  const sceneDuration = 7200; // 7.2s per scene (~28.8s full ad reel)
  let hasAutoSpoken = false;
  let pendingVoiceOnGesture = false;

  const stopAdVoice = () => {
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
  };

  const speakScene = (idx) => {
    if (muted || !inView || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(scenes[idx].speech);
    utter.lang = 'en-IN';
    utter.rate = 0.98;
    utter.pitch = 1.12;
    const v = pickFemaleVoice();
    if (v) {
      utter.voice = v;
      utter.lang = v.lang;
    }
    utter.onstart = () => {
      pendingVoiceOnGesture = false;
      if (voiceLabelEl) voiceLabelEl.textContent = 'AI Voice Playing';
      if (playerCard) playerCard.classList.remove('is-muted');
    };
    utter.onerror = () => {
      // Browser blocked autoplay before user gesture — arm instant unlock on first click
      pendingVoiceOnGesture = true;
      if (voiceLabelEl) voiceLabelEl.textContent = 'Tap to Unmute Voice';
      if (playerCard) playerCard.classList.add('is-muted');
    };
    window.speechSynthesis.speak(utter);
  };

  const setScene = (idx, triggerVoice = true) => {
    currentScene = (idx + scenes.length) % scenes.length;
    sceneStartTime = performance.now();
    chapBtns.forEach((b, i) => b.classList.toggle('active', i === currentScene));
    if (subtitleEl) subtitleEl.textContent = scenes[currentScene].subtitle;
    if (triggerVoice) speakScene(currentScene);
  };

  // Unlock audio immediately on first pointer/click if visitor scrolled in without clicking first
  window.addEventListener('pointerdown', () => {
    if (pendingVoiceOnGesture && inView && !muted && playing) {
      pendingVoiceOnGesture = false;
      speakScene(currentScene);
    }
  }, { passive: true });

  // Auto-start video + female AI voice when visitor arrives on #brand-film, and stop when leaving!
  if ('IntersectionObserver' in window) {
    const filmObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          inView = true;
          playing = true;
          if (!hasAutoSpoken) {
            hasAutoSpoken = true;
            setScene(0, true);
          } else if (!muted) {
            speakScene(currentScene);
          }
          if (playBtn) playBtn.textContent = 'Pause';
        } else {
          inView = false;
          playing = false;
          stopAdVoice();
          if (voiceLabelEl) voiceLabelEl.textContent = 'AI Voice Ready';
          if (playerCard) playerCard.classList.add('is-muted');
        }
      });
    }, { threshold: 0.45 });
    filmObserver.observe(section);
  }

  chapBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      playing = true;
      muted = false;
      if (muteBtn) muteBtn.textContent = 'Mute Voice';
      if (playBtn) playBtn.textContent = 'Pause';
      setScene(Number(btn.dataset.scene) || 0, true);
    });
  });

  if (playBtn) {
    playBtn.addEventListener('click', () => {
      if (playing) {
        playing = false;
        stopAdVoice();
        playBtn.textContent = 'Play';
        if (playerCard) playerCard.classList.add('is-muted');
      } else {
        playing = true;
        playBtn.textContent = 'Pause';
        setScene(currentScene, true);
      }
    });
  }

  if (muteBtn) {
    muteBtn.addEventListener('click', () => {
      muted = !muted;
      if (muted) {
        stopAdVoice();
        muteBtn.textContent = 'Unmute Voice';
        if (voiceLabelEl) voiceLabelEl.textContent = 'Voice Muted';
        if (playerCard) playerCard.classList.add('is-muted');
      } else {
        muteBtn.textContent = 'Mute Voice';
        if (playing && inView) speakScene(currentScene);
      }
    });
  }

  // Animated 60fps Commercial Motion-Graphics Renderer
  const stars = Array.from({ length: 34 }, () => ({
    x: Math.random(), y: Math.random(), r: 1 + Math.random() * 2, s: 0.4 + Math.random() * 0.9,
  }));

  const drawAdFrame = (now) => {
    requestAnimationFrame(drawAdFrame);
    const elapsed = now - sceneStartTime;
    const t = now * 0.001;

    if (playing && elapsed >= sceneDuration) {
      setScene((currentScene + 1) % scenes.length, inView && !muted);
    }

    const totalProgress = ((currentScene + Math.min(1, elapsed / sceneDuration)) / scenes.length) * 100;
    if (progressFill) progressFill.style.width = `${totalProgress.toFixed(1)}%`;

    // Rich dark cinema gradient background
    const bg = ctx.createRadialGradient(w * 0.5, h * 0.45, 20, w * 0.5, h * 0.5, w * 0.72);
    bg.addColorStop(0, currentScene % 2 === 0 ? '#0B243E' : '#121B36');
    bg.addColorStop(1, '#050811');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Floating luminous particles
    stars.forEach((p, idx) => {
      const px = ((p.x + t * 0.025 * p.s) % 1) * w;
      const py = ((p.y + Math.sin(t + idx) * 0.02 + 1) % 1) * h;
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fillStyle = idx % 3 === 0 ? 'rgba(0, 174, 239, 0.55)' : 'rgba(255, 255, 255, 0.28)';
      ctx.fill();
    });

    // Dynamic animated orbital light rings behind the headline
    ctx.save();
    ctx.translate(w * 0.5, h * 0.46);
    for (let r = 0; r < 2; r++) {
      ctx.rotate((r === 0 ? 1 : -1) * t * 0.25);
      ctx.beginPath();
      ctx.ellipse(0, 0, w * (0.26 + r * 0.08), h * (0.22 + r * 0.06), r * 0.5, 0, Math.PI * 2);
      ctx.strokeStyle = r === 0 ? 'rgba(0, 174, 239, 0.28)' : 'rgba(56, 189, 248, 0.16)';
      ctx.lineWidth = 1.4;
      ctx.stroke();
    }
    ctx.restore();

    const sc = scenes[currentScene];
    const enter = Math.min(1, elapsed / 650);
    const ease = 1 - Math.pow(1 - enter, 3);

    ctx.save();
    ctx.globalAlpha = ease;
    ctx.textAlign = 'center';

    // Kicker
    ctx.font = `700 ${Math.max(10, w * 0.017)}px "Chakra Petch", sans-serif`;
    ctx.fillStyle = '#38BDF8';
    ctx.fillText(sc.kicker, w * 0.5, h * 0.34 - (1 - ease) * 14);

    if (currentScene === 3 && brandImg.complete && brandImg.naturalWidth > 0) {
      const lw = Math.min(w * 0.52, 310);
      const lh = lw * (brandImg.naturalHeight / brandImg.naturalWidth);
      ctx.shadowColor = 'rgba(0, 174, 239, 0.65)';
      ctx.shadowBlur = 22;
      ctx.drawImage(brandImg, (w - lw) * 0.5, h * 0.39 - (1 - ease) * 10, lw, lh);
      ctx.shadowBlur = 0;
    } else {
      ctx.font = `700 ${Math.max(17, w * 0.036)}px "Cormorant Garamond", Georgia, serif`;
      ctx.fillStyle = '#FFFFFF';
      ctx.fillText(sc.headline, w * 0.5, h * 0.48 - (1 - ease) * 12);
    }

    // Glowing calligraphic signature line
    ctx.font = `700 ${Math.max(22, w * 0.052)}px "Dancing Script", cursive`;
    ctx.fillStyle = '#00AEEF';
    ctx.shadowColor = 'rgba(0, 174, 239, 0.7)';
    ctx.shadowBlur = 18;
    ctx.fillText(sc.accent, w * 0.5, h * 0.65 + (1 - ease) * 10);
    ctx.restore();
  };

  requestAnimationFrame(drawAdFrame);
}
