import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  createGlowParticleTexture,
  createInvitationCardTexture,
  createLidEngravingTexture,
  createPetalTexture,
  createVelvetTextures,
  createWaxSealTexture,
} from '../utils/threeTextures';

export default function InvitationBox3D({
  config,
  isOpening,
  onOpenStart,
  onLightWash,
  onOpenComplete,
  onReady,
}) {
  const containerRef = useRef(null);
  const timelineRef = useRef(null);
  const openedRef = useRef(false);
  const callbacksRef = useRef({ onOpenStart, onLightWash, onOpenComplete, onReady });

  useEffect(() => {
    callbacksRef.current = { onOpenStart, onLightWash, onOpenComplete, onReady };
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const isMobile = width < 768;

    // Scene setup
    const scene = new THREE.Scene();

    const getResponsiveLayout = (w, h) => {
      const aspect = w / Math.max(h, 1);
      const mobile = w < 768;
      if (aspect < 0.65) {
        // Narrow portrait phones (e.g. iPhone SE / Android portrait)
        return { boxScale: 0.62, boxY: -0.34, camY: 3.15, camZ: 8.6, openCamY: 2.35, openCamZ: 6.4, cardEndZ: 1.55 };
      }
      if (aspect < 0.9 || mobile) {
        // Larger portrait phones & small portrait tablets
        return { boxScale: 0.72, boxY: -0.26, camY: 3.2, camZ: 8.0, openCamY: 2.25, openCamZ: 5.9, cardEndZ: 1.75 };
      }
      if (aspect < 1.25) {
        // Landscape tablets / square windows
        return { boxScale: 0.88, boxY: -0.08, camY: 3.2, camZ: 7.4, openCamY: 2.15, openCamZ: 5.2, cardEndZ: 2.05 };
      }
      // Desktop / wide screens
      return { boxScale: 1.0, boxY: 0, camY: 3.25, camZ: 7.0, openCamY: 1.9, openCamZ: 4.35, cardEndZ: 2.3 };
    };

    let layout = getResponsiveLayout(width, height);

    const camera = new THREE.PerspectiveCamera(36, width / height, 0.1, 60);
    camera.position.set(0, layout.camY, layout.camZ);
    camera.lookAt(0, 0.12, 0);

    const renderer = new THREE.WebGLRenderer({
      antialias: !isMobile,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2));
    renderer.shadowMap.enabled = !isMobile;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    container.appendChild(renderer.domElement);

    // Cinematic Lighting — Warm golden spotlight + cool ivory rim + velvet fill
    const ambient = new THREE.AmbientLight(0xfff1dc, 0.65);
    scene.add(ambient);

    const keyLight = new THREE.SpotLight(0xffe7b3, 4.2, 24, Math.PI * 0.28, 0.62, 1.3);
    keyLight.position.set(3.2, 6.8, 5.2);
    if (!isMobile) {
      keyLight.castShadow = true;
      keyLight.shadow.mapSize.set(1024, 1024);
      keyLight.shadow.bias = -0.0005;
    }
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffd2d9, 1.1);
    fillLight.position.set(-4.5, 3.0, 3.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xf6dc92, 2.2, 16);
    rimLight.position.set(-1.5, 4.2, -3.8);
    scene.add(rimLight);

    // Inner golden glow light that blooms when the box opens
    const innerGlowLight = new THREE.PointLight(0xffe6a6, 0.0, 8);
    innerGlowLight.position.set(0, 0.45, 0.2);
    scene.add(innerGlowLight);

    // Procedural PBR Textures
    const velvetTex = createVelvetTextures();
    const lidTex = createLidEngravingTexture(config.couple.monogram);
    const cardTex = createInvitationCardTexture({
      brideName: config.couple.bride.firstName,
      groomName: config.couple.groom.firstName,
      dateDisplay: config.event.dateDisplay,
      venueName: config.event.venue,
    });
    const waxTex = createWaxSealTexture(config.couple.monogram.replace(/\s+/g, ''));
    const particleTex = createGlowParticleTexture();
    const petalTex = createPetalTexture();

    // Luxury Materials
    const redVelvetMat = new THREE.MeshPhysicalMaterial({
      map: velvetTex.map,
      bumpMap: velvetTex.bumpMap,
      bumpScale: 0.018,
      roughness: 0.88,
      metalness: 0.04,
      sheen: 1.0,
      sheenRoughness: 0.52,
      sheenColor: new THREE.Color(0xb82b47),
    });

    const lidTopMat = new THREE.MeshPhysicalMaterial({
      map: lidTex,
      bumpMap: velvetTex.bumpMap,
      bumpScale: 0.012,
      roughness: 0.62,
      metalness: 0.24,
      sheen: 0.85,
      sheenColor: new THREE.Color(0xd6a656),
    });

    const silkWhiteMat = new THREE.MeshStandardMaterial({
      color: 0xfcf8f2,
      roughness: 0.58,
      metalness: 0.05,
    });

    const goldMat = new THREE.MeshStandardMaterial({
      color: 0xd9b34a,
      roughness: 0.24,
      metalness: 0.92,
      emissive: 0x2c1d04,
      emissiveIntensity: 0.18,
    });

    const ribbonMat = new THREE.MeshPhysicalMaterial({
      color: 0xdfc067,
      roughness: 0.28,
      metalness: 0.72,
      clearcoat: 0.45,
      clearcoatRoughness: 0.28,
      side: THREE.DoubleSide,
    });

    const waxMat = new THREE.MeshPhysicalMaterial({
      map: waxTex,
      roughness: 0.34,
      metalness: 0.15,
      clearcoat: 0.55,
      clearcoatRoughness: 0.25,
    });

    const cardFaceMat = new THREE.MeshStandardMaterial({
      map: cardTex,
      roughness: 0.48,
      metalness: 0.08,
      emissive: 0xfff0cc,
      emissiveIntensity: 0.06,
    });

    // Transparent shadow-catching floor so the homecoming backdrop image blends seamlessly underneath
    const floorGeo = new THREE.PlaneGeometry(24, 24);
    const floorMat = new THREE.ShadowMaterial({
      opacity: 0.45,
      color: 0x160208,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = layout.boxY - 0.52 * layout.boxScale;
    floor.receiveShadow = true;
    scene.add(floor);

    // Master Box Group (scaled down and positioned cleanly on mobile viewports)
    const boxGroup = new THREE.Group();
    boxGroup.scale.setScalar(layout.boxScale);
    boxGroup.position.y = layout.boxY;
    scene.add(boxGroup);

    const boxW = 3.2;
    const boxD = 2.4;
    const baseH = 0.78;
    const wallT = 0.14;

    // Box Base Outer Walls (hollow so the card sits inside silk-lined walls)
    const bottomSlab = new THREE.Mesh(new THREE.BoxGeometry(boxW, 0.14, boxD), redVelvetMat);
    bottomSlab.position.y = -0.32;
    bottomSlab.castShadow = true;
    bottomSlab.receiveShadow = true;
    boxGroup.add(bottomSlab);

    const frontWall = new THREE.Mesh(new THREE.BoxGeometry(boxW, baseH, wallT), redVelvetMat);
    frontWall.position.set(0, 0, boxD / 2 - wallT / 2);
    frontWall.castShadow = true;
    boxGroup.add(frontWall);

    const backWall = new THREE.Mesh(new THREE.BoxGeometry(boxW, baseH, wallT), redVelvetMat);
    backWall.position.set(0, 0, -boxD / 2 + wallT / 2);
    backWall.castShadow = true;
    boxGroup.add(backWall);

    const leftWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, baseH, boxD - wallT * 2),
      redVelvetMat,
    );
    leftWall.position.set(-boxW / 2 + wallT / 2, 0, 0);
    leftWall.castShadow = true;
    boxGroup.add(leftWall);

    const rightWall = new THREE.Mesh(
      new THREE.BoxGeometry(wallT, baseH, boxD - wallT * 2),
      redVelvetMat,
    );
    rightWall.position.set(boxW / 2 - wallT / 2, 0, 0);
    rightWall.castShadow = true;
    boxGroup.add(rightWall);

    // Crisp White Silk Interior Liner Cushion
    const innerCushion = new THREE.Mesh(
      new THREE.BoxGeometry(boxW - wallT * 2.1, 0.24, boxD - wallT * 2.1),
      silkWhiteMat,
    );
    innerCushion.position.y = -0.14;
    boxGroup.add(innerCushion);

    // Gold base trim collar
    const baseTrim = new THREE.Mesh(
      new THREE.BoxGeometry(boxW + 0.04, 0.06, boxD + 0.04),
      goldMat,
    );
    baseTrim.position.y = -0.34;
    boxGroup.add(baseTrim);

    // Gold inner lip rim
    const lipTrim = new THREE.Mesh(
      new THREE.BoxGeometry(boxW - 0.02, 0.035, boxD - 0.02),
      goldMat,
    );
    lipTrim.position.y = baseH / 2 - 0.01;
    boxGroup.add(lipTrim);

    // Gold corner pillars on box base
    const cornerPositions = [
      [-boxW / 2, boxD / 2],
      [boxW / 2, boxD / 2],
      [-boxW / 2, -boxD / 2],
      [boxW / 2, -boxD / 2],
    ];
    cornerPositions.forEach(([cx, cz]) => {
      const cap = new THREE.Mesh(new THREE.BoxGeometry(0.14, baseH + 0.04, 0.14), goldMat);
      cap.position.set(cx, 0, cz);
      boxGroup.add(cap);
    });

    // Wedding Invitation Card resting inside the box
    const cardGroup = new THREE.Group();
    const cardMesh = new THREE.Mesh(new THREE.BoxGeometry(2.15, 0.04, 2.86), [
      goldMat,
      goldMat,
      cardFaceMat,
      silkWhiteMat,
      goldMat,
      goldMat,
    ]);
    cardMesh.rotation.z = 0;
    // Scale slightly to fit cleanly inside box width & depth when lying flat
    cardMesh.scale.set(0.95, 1, 0.68);
    cardGroup.add(cardMesh);
    cardGroup.position.set(0, 0.04, 0);
    boxGroup.add(cardGroup);

    // Hinged Lid Group (pivot at back edge)
    const lidPivot = new THREE.Group();
    lidPivot.position.set(0, baseH / 2 + 0.01, -boxD / 2);
    boxGroup.add(lidPivot);

    const lidW = boxW + 0.14;
    const lidD = boxD + 0.14;
    const lidH = 0.28;

    const lidMesh = new THREE.Mesh(new THREE.BoxGeometry(lidW, lidH, lidD), [
      redVelvetMat,
      redVelvetMat,
      lidTopMat,
      silkWhiteMat,
      redVelvetMat,
      redVelvetMat,
    ]);
    lidMesh.position.set(0, lidH / 2, boxD / 2);
    lidMesh.castShadow = true;
    lidMesh.receiveShadow = true;
    lidPivot.add(lidMesh);

    // Gold beveled border around lid bottom edge
    const lidGoldRim = new THREE.Mesh(
      new THREE.BoxGeometry(lidW + 0.04, 0.045, lidD + 0.04),
      goldMat,
    );
    lidGoldRim.position.set(0, 0.03, boxD / 2);
    lidPivot.add(lidGoldRim);

    // Gold front clasp emblem
    const clasp = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.18, 0.06), goldMat);
    clasp.position.set(0, 0.02, boxD + 0.09);
    lidPivot.add(clasp);

    // Champagne Gold Satin Ribbon Group (mounted on top of lidPivot so it follows lid before untying)
    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(0, lidH + 0.015, boxD / 2);
    lidPivot.add(ribbonGroup);

    const ribbonAcross = new THREE.Mesh(
      new THREE.BoxGeometry(lidW + 0.08, 0.022, 0.34),
      ribbonMat,
    );
    ribbonGroup.add(ribbonAcross);

    const ribbonLength = new THREE.Mesh(
      new THREE.BoxGeometry(0.34, 0.026, lidD + 0.08),
      ribbonMat,
    );
    ribbonGroup.add(ribbonLength);

    // Ribbon side drops
    const dropLeft = new THREE.Mesh(new THREE.BoxGeometry(0.024, lidH + 0.08, 0.34), ribbonMat);
    dropLeft.position.set(-lidW / 2 - 0.03, -lidH / 2, 0);
    ribbonGroup.add(dropLeft);

    const dropRight = new THREE.Mesh(new THREE.BoxGeometry(0.024, lidH + 0.08, 0.34), ribbonMat);
    dropRight.position.set(lidW / 2 + 0.03, -lidH / 2, 0);
    ribbonGroup.add(dropRight);

    // Sculpted 3D Bow Loops
    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, 0.08, 0);
    ribbonGroup.add(bowGroup);

    const loopGeo = new THREE.TorusGeometry(0.28, 0.065, 16, 40);
    const loopL = new THREE.Mesh(loopGeo, ribbonMat);
    loopL.position.set(-0.28, 0.07, 0.02);
    loopL.rotation.set(Math.PI / 2.6, 0.35, 0.42);
    loopL.scale.set(1.22, 0.68, 0.72);
    bowGroup.add(loopL);

    const loopR = new THREE.Mesh(loopGeo, ribbonMat);
    loopR.position.set(0.28, 0.07, 0.02);
    loopR.rotation.set(Math.PI / 2.6, -0.35, -0.42);
    loopR.scale.set(1.22, 0.68, 0.72);
    bowGroup.add(loopR);

    const loopBackL = new THREE.Mesh(loopGeo, ribbonMat);
    loopBackL.position.set(-0.22, 0.05, -0.14);
    loopBackL.rotation.set(Math.PI / 2.3, -0.5, 0.6);
    loopBackL.scale.set(1.0, 0.58, 0.6);
    bowGroup.add(loopBackL);

    const loopBackR = new THREE.Mesh(loopGeo, ribbonMat);
    loopBackR.position.set(0.22, 0.05, -0.14);
    loopBackR.rotation.set(Math.PI / 2.3, 0.5, -0.6);
    loopBackR.scale.set(1.0, 0.58, 0.6);
    bowGroup.add(loopBackR);

    // Split Wax Seal (two halves so it realistically cracks apart)
    const sealGroup = new THREE.Group();
    sealGroup.position.set(0, 0.14, 0.06);
    ribbonGroup.add(sealGroup);

    const sealLeftGeo = new THREE.CylinderGeometry(0.27, 0.29, 0.065, 28, 1, false, Math.PI, Math.PI);
    const sealRightGeo = new THREE.CylinderGeometry(0.27, 0.29, 0.065, 28, 1, false, 0, Math.PI);
    const sealLeft = new THREE.Mesh(sealLeftGeo, waxMat);
    const sealRight = new THREE.Mesh(sealRightGeo, waxMat);
    sealLeft.rotation.y = Math.PI / 2;
    sealRight.rotation.y = Math.PI / 2;
    sealGroup.add(sealLeft, sealRight);

    // Ambient Golden Particle Field inside 3D scene
    const pCount = isMobile ? 80 : 170;
    const pPositions = new Float32Array(pCount * 3);
    const pBaseY = new Float32Array(pCount);
    for (let i = 0; i < pCount; i += 1) {
      const r = 1.6 + Math.random() * 5.2;
      const theta = Math.random() * Math.PI * 2;
      pPositions[i * 3] = Math.cos(theta) * r;
      pPositions[i * 3 + 1] = -0.3 + Math.random() * 4.4;
      pPositions[i * 3 + 2] = Math.sin(theta) * r * 0.72;
      pBaseY[i] = pPositions[i * 3 + 1];
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
    const pMat = new THREE.PointsMaterial({
      map: particleTex,
      size: isMobile ? 0.16 : 0.14,
      transparent: true,
      opacity: 0.72,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Swirling 3D Rose Petals (intensify during box opening)
    const petalCount = isMobile ? 12 : 24;
    const petalMeshes = [];
    const petalGeo = new THREE.PlaneGeometry(0.28, 0.28);
    const petalMat = new THREE.MeshBasicMaterial({
      map: petalTex,
      transparent: true,
      opacity: 0.86,
      side: THREE.DoubleSide,
      depthWrite: false,
    });
    for (let i = 0; i < petalCount; i += 1) {
      const m = new THREE.Mesh(petalGeo, petalMat);
      const angle = (Math.PI * 2 * i) / petalCount;
      const radius = 2.4 + Math.random() * 3.0;
      m.position.set(
        Math.cos(angle) * radius,
        -0.4 + Math.random() * 3.8,
        Math.sin(angle) * radius * 0.75,
      );
      m.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
      m.userData = {
        angle,
        radius,
        speed: 0.22 + Math.random() * 0.35,
        bobOffset: Math.random() * Math.PI * 2,
      };
      scene.add(m);
      petalMeshes.push(m);
    }

    // Subtle pointer parallax
    const pointer = { x: 0, y: 0 };
    const onPointerMove = (e) => {
      if (openedRef.current) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = (e.clientY / window.innerHeight) * 2 - 1;
      pointer.x = nx;
      pointer.y = ny;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Raycaster click handler directly on the 3D box
    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2();
    const onCanvasClick = (e) => {
      if (openedRef.current) return;
      const rect = renderer.domElement.getBoundingClientRect();
      ndc.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(boxGroup.children, true);
      if (hits.length > 0 && callbacksRef.current.onOpenStart) {
        callbacksRef.current.onOpenStart();
      }
    };
    renderer.domElement.addEventListener('click', onCanvasClick);

    // Handle Resize
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      layout = getResponsiveLayout(w, h);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      if (!openedRef.current) {
        camera.position.set(0, layout.camY, layout.camZ);
        boxGroup.scale.setScalar(layout.boxScale);
        boxGroup.position.y = layout.boxY;
        floor.position.y = layout.boxY - 0.52 * layout.boxScale;
      }
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Store trigger function for parent button click
    const state = { burstSpeed: 0 };
    const triggerOpenAnimation = () => {
      if (openedRef.current) return;
      openedRef.current = true;

      const tl = gsap.timeline({
        onComplete: () => {
          if (callbacksRef.current.onOpenComplete) callbacksRef.current.onOpenComplete();
        },
      });
      timelineRef.current = tl;

      // 1. Camera glides smoothly toward the velvet box
      tl.to(camera.position, {
        x: 0,
        y: layout.openCamY + 0.28,
        z: layout.openCamZ + 1.0,
        duration: 1.05,
        ease: 'power2.inOut',
      }, 0);

      tl.to(boxGroup.rotation, {
        x: 0.08,
        y: 0,
        z: 0,
        duration: 0.9,
        ease: 'power2.out',
      }, 0);

      // 2. Golden particles surge & glow warmly
      tl.to(pMat, { opacity: 1, size: isMobile ? 0.24 : 0.21, duration: 0.7 }, 0.2);
      tl.to(state, { burstSpeed: 1.8, duration: 1.1, ease: 'power2.out' }, 0.25);

      // 3. Satin ribbon unties & gently floats away
      tl.to(bowGroup.scale, { x: 1.18, y: 1.18, z: 1.18, duration: 0.35, ease: 'power1.out' }, 0.35);
      tl.to(sealGroup.position, { y: 0.42, duration: 0.4, ease: 'power2.out' }, 0.55);

      // 4. Wax seal cracks into two halves
      tl.to(sealLeft.position, { x: -0.34, y: 0.14, z: 0.08, duration: 0.55, ease: 'power2.out' }, 0.72);
      tl.to(sealLeft.rotation, { z: 0.55, x: 0.22, duration: 0.55, ease: 'power2.out' }, 0.72);
      tl.to(sealRight.position, { x: 0.34, y: 0.14, z: -0.05, duration: 0.55, ease: 'power2.out' }, 0.72);
      tl.to(sealRight.rotation, { z: -0.55, x: -0.22, duration: 0.55, ease: 'power2.out' }, 0.72);
      tl.to(sealGroup.scale, { x: 0.01, y: 0.01, z: 0.01, duration: 0.42, ease: 'power2.in' }, 1.05);

      // Lift ribbon off lid gracefully
      tl.to(ribbonGroup.position, { y: 1.45, duration: 0.75, ease: 'power2.inOut' }, 0.85);
      tl.to(ribbonGroup.scale, { x: 1.25, y: 0.2, z: 1.25, duration: 0.72, ease: 'power2.in' }, 0.92);
      tl.to(ribbonMat, { opacity: 0, duration: 0.5, onStart: () => { ribbonMat.transparent = true; } }, 1.1);

      // 5. Red velvet lid hinges smoothly open
      tl.to(lidPivot.rotation, {
        x: -Math.PI * 0.62,
        duration: 1.35,
        ease: 'power3.inOut',
      }, 1.2);
      tl.to(innerGlowLight, { intensity: 4.8, duration: 1.0, ease: 'power2.out' }, 1.35);

      // 6. Silk white & gold-engraved invitation card rises gracefully from inside
      tl.to(cardGroup.position, {
        y: 1.42,
        z: 0.18,
        duration: 1.15,
        ease: 'power3.out',
      }, 1.75);
      tl.to(cardGroup.rotation, {
        x: Math.PI * 0.48,
        duration: 1.15,
        ease: 'power3.out',
      }, 1.75);
      tl.to(cardMesh.scale, {
        x: 1.05,
        y: 1,
        z: 1.02,
        duration: 1.05,
        ease: 'power2.out',
      }, 1.85);

      // 7. Card moves towards the camera while lighting brightens
      tl.to(cardGroup.position, {
        y: 1.82,
        z: layout.cardEndZ,
        duration: 1.15,
        ease: 'power2.inOut',
      }, 2.65);
      tl.to(camera.position, {
        y: layout.openCamY,
        z: layout.openCamZ,
        duration: 1.15,
        ease: 'power2.inOut',
      }, 2.65);
      tl.to(cardFaceMat, {
        emissiveIntensity: 0.35,
        duration: 0.9,
      }, 2.75);

      // 8. Soft golden-white light washes over the screen
      tl.call(() => {
        if (callbacksRef.current.onLightWash) callbacksRef.current.onLightWash();
      }, null, 3.25);
    };

    container.__triggerOpen = triggerOpenAnimation;

    // Animation loop
    let rafId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = window.requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      if (!openedRef.current) {
        // Gentle luxury levitation & subtle mouse tilt
        boxGroup.position.y = layout.boxY + Math.sin(t * 1.1) * 0.05;
        boxGroup.rotation.y += (pointer.x * 0.28 + Math.sin(t * 0.45) * 0.08 - boxGroup.rotation.y) * 0.04;
        boxGroup.rotation.x += (pointer.y * 0.08 + 0.06 - boxGroup.rotation.x) * 0.04;
      }

      // Gently drift gold dust
      const posAttr = pGeo.getAttribute('position');
      for (let i = 0; i < pCount; i += 1) {
        posAttr.array[i * 3 + 1] =
          pBaseY[i] + Math.sin(t * 0.8 + i) * 0.18 + state.burstSpeed * 0.45;
      }
      posAttr.needsUpdate = true;
      particles.rotation.y = t * (0.045 + state.burstSpeed * 0.08);

      // Swirl 3D rose petals
      for (let i = 0; i < petalMeshes.length; i += 1) {
        const m = petalMeshes[i];
        const d = m.userData;
        const angle = d.angle + t * d.speed * (0.55 + state.burstSpeed);
        m.position.x = Math.cos(angle) * d.radius;
        m.position.z = Math.sin(angle) * d.radius * 0.72;
        m.position.y += (Math.sin(t * 0.9 + d.bobOffset) * 0.004) + state.burstSpeed * 0.01;
        m.rotation.x += 0.008;
        m.rotation.y += 0.012;
      }

      renderer.render(scene, camera);
    };

    animate();
    if (callbacksRef.current.onReady) callbacksRef.current.onReady();

    return () => {
      window.cancelAnimationFrame(rafId);
      if (timelineRef.current) timelineRef.current.kill();
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('click', onCanvasClick);
      renderer.dispose();
      velvetTex.map.dispose();
      velvetTex.bumpMap.dispose();
      lidTex.dispose();
      cardTex.dispose();
      waxTex.dispose();
      particleTex.dispose();
      petalTex.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [config]);

  useEffect(() => {
    if (isOpening && containerRef.current?.__triggerOpen) {
      containerRef.current.__triggerOpen();
    }
  }, [isOpening]);

  return (
    <div
      ref={containerRef}
      style={{
        position: 'absolute',
        inset: 0,
        zIndex: 3,
        cursor: isOpening ? 'default' : 'pointer',
        touchAction: 'manipulation',
      }}
      aria-label="3D Luxury Red Velvet Wedding Invitation Box"
    />
  );
}
