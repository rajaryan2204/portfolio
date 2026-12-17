"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { useStudio } from "./StudioContext";

interface KeyPulse {
  mesh: THREE.Object3D;
  baseY: number;
  press: number;
  hand: "L" | "R";
  mat?: THREE.MeshStandardMaterial;
  baseEmissive?: THREE.Color;
  baseEmissiveIntensity?: number;
}

interface CodeToken {
  text: string;
  color: string;
}

interface CodeSnippet {
  filename: string;
  runTitle: string;
  lines: CodeToken[][];
  terminal: { text: string; color: string }[];
}

const CODE_SNIPPETS: CodeSnippet[] = [
  {
    filename: "visionx.py",
    runTitle: "YOLOv8 DETECT // 60 FPS",
    lines: [
      [
        { text: "from ", color: "#FF5226" },
        { text: "ultralytics ", color: "#7DD3FC" },
        { text: "import ", color: "#FF5226" },
        { text: "YOLO", color: "#FDE68A" },
      ],
      [
        { text: "model ", color: "#E5E7EB" },
        { text: "= ", color: "#9CA3AF" },
        { text: "YOLO(", color: "#FDE68A" },
        { text: '"yolov8n.pt"', color: "#6EE7B7" },
        { text: ")", color: "#FDE68A" },
      ],
      [
        { text: "hits ", color: "#E5E7EB" },
        { text: "= ", color: "#9CA3AF" },
        { text: "model.track(", color: "#7DD3FC" },
        { text: "frame", color: "#E5E7EB" },
        { text: ")", color: "#7DD3FC" },
      ],
      [
        { text: "print(", color: "#FDE68A" },
        { text: '"active: 98.4%"', color: "#6EE7B7" },
        { text: ")", color: "#FDE68A" },
      ],
    ],
    terminal: [
      { text: "$ python visionx.py", color: "#9CA3AF" },
      { text: "✓ model loaded (11ms)", color: "#6EE7B7" },
      { text: "> objects: [dev, desk]", color: "#7DD3FC" },
      { text: "▶ EXECUTED · OK", color: "#10B981" },
    ],
  },
  {
    filename: "techfest-3d.tsx",
    runTitle: "WEBGL SCENE // RENDERING",
    lines: [
      [
        { text: "export function ", color: "#FF5226" },
        { text: "WorldCanvas", color: "#FDE68A" },
        { text: "() {", color: "#E5E7EB" },
      ],
      [
        { text: "  const ", color: "#FF5226" },
        { text: "rig ", color: "#7DD3FC" },
        { text: "= ", color: "#9CA3AF" },
        { text: "useGLTF(", color: "#FDE68A" },
        { text: '"/studio.glb"', color: "#6EE7B7" },
        { text: ")", color: "#FDE68A" },
      ],
      [
        { text: "  useFrame(() => ", color: "#7DD3FC" },
        { text: "rig.animate()", color: "#E5E7EB" },
        { text: ")", color: "#7DD3FC" },
      ],
      [
        { text: "  return ", color: "#FF5226" },
        { text: "<Scene shadows />", color: "#6EE7B7" },
      ],
    ],
    terminal: [
      { text: "$ next dev --turbo", color: "#9CA3AF" },
      { text: "✓ compiled 3D scene", color: "#6EE7B7" },
      { text: "> drawCalls: 42 @ 60fps", color: "#7DD3FC" },
      { text: "▶ RUNNING · LIVE", color: "#10B981" },
    ],
  },
];

const CYCLE_DURATION = 8.4; // seconds: type (0-4.2) -> reach & click mouse (4.2-5.4) -> distinct Run effect (5.4-8.4)

export default function HeroStudio3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { theme } = useStudio();
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const width = container.clientWidth || 620;
    const height = container.clientHeight || 460;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = theme === "dark" ? 1.15 : 1.08;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = theme === "dark" ? 0.58 : 0.8;
    roomEnv.dispose();

    const target = new THREE.Vector3(-0.06, 0.16, 0.14);
    const camera = new THREE.PerspectiveCamera(37, width / height, 0.1, 40);
    const baseCam = new THREE.Vector3(2.68, 1.66, 2.86);
    camera.position.copy(baseCam);
    camera.lookAt(target);

    const hemi = new THREE.HemisphereLight(
      theme === "dark" ? 0xdbeafe : 0xffffff,
      theme === "dark" ? 0x1e2026 : 0xd6d3cd,
      theme === "dark" ? 0.68 : 0.92
    );
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(
      0xfff6ee,
      theme === "dark" ? 2.45 : 2.15
    );
    keyLight.position.set(2.8, 3.4, 3.1);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.camera.near = 0.5;
    keyLight.shadow.camera.far = 12;
    keyLight.shadow.camera.left = -2.4;
    keyLight.shadow.camera.right = 2.4;
    keyLight.shadow.camera.top = 2.4;
    keyLight.shadow.camera.bottom = -2.4;
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff784f, 1.85);
    rimLight.position.set(-3.2, 2.4, -2.4);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x9ec5ff, 0.9);
    fillLight.position.set(-2.6, 1.6, 2.6);
    scene.add(fillLight);

    const modelPivot = new THREE.Group();
    scene.add(modelPivot);

    // Click ripple ring floating over SculptedMouse
    const clickRingGeo = new THREE.RingGeometry(0.06, 0.085, 36);
    const clickRingMat = new THREE.MeshBasicMaterial({
      color: 0xff5226,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const mouseClickRing = new THREE.Mesh(clickRingGeo, clickRingMat);
    mouseClickRing.rotation.x = -Math.PI / 2;
    mouseClickRing.position.set(0.42, 0.06, 0.24);
    modelPivot.add(mouseClickRing);

    // Dynamic Live Coding + Run Preview Monitor CanvasTexture
    const codeCanvas = document.createElement("canvas");
    codeCanvas.width = 1024;
    codeCanvas.height = 400;
    const cctx = codeCanvas.getContext("2d");
    const codeTexture = new THREE.CanvasTexture(codeCanvas);
    codeTexture.colorSpace = THREE.SRGBColorSpace;

    const drawCodeScreen = (
      charBudget: number,
      snippetIdx: number,
      blinkOn: boolean,
      cycleT: number,
      runTime: number
    ) => {
      if (!cctx) return;
      const snip = CODE_SNIPPETS[snippetIdx % CODE_SNIPPETS.length];
      const w = codeCanvas.width;
      const h = codeCanvas.height;

      const isMovingMouse = cycleT >= 4.2 && cycleT < 5.35;
      const isRunning = cycleT >= 5.35;

      cctx.fillStyle = "#0B0D12";
      cctx.fillRect(0, 0, w, h);

      // IDE Top Chrome
      cctx.fillStyle = "#141821";
      cctx.fillRect(0, 0, w, 50);
      cctx.fillStyle = "#FF5226";
      cctx.beginPath();
      cctx.arc(32, 25, 6, 0, Math.PI * 2);
      cctx.fill();
      cctx.fillStyle = "#F59E0B";
      cctx.beginPath();
      cctx.arc(54, 25, 6, 0, Math.PI * 2);
      cctx.fill();
      cctx.fillStyle = "#10B981";
      cctx.beginPath();
      cctx.arc(76, 25, 6, 0, Math.PI * 2);
      cctx.fill();

      // Active File Tab
      cctx.fillStyle = "#0B0D12";
      cctx.fillRect(108, 8, 220, 42);
      cctx.fillStyle = "#FF5226";
      cctx.fillRect(108, 8, 220, 3);
      cctx.fillStyle = "#F4F1EA";
      cctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      cctx.fillText(snip.filename, 128, 34);

      // Clickable ▶ Run Button on IDE Toolbar
      const runBtnX = w - 165;
      const runBtnY = 9;
      const runBtnW = 140;
      const runBtnH = 32;
      const btnClicked = cycleT >= 4.85 && cycleT < 5.35;
      cctx.fillStyle = isRunning
        ? "#10B981"
        : btnClicked
        ? "#FF5226"
        : isMovingMouse
        ? "rgba(255, 82, 38, 0.28)"
        : "rgba(16, 185, 129, 0.22)";
      cctx.beginPath();
      cctx.roundRect(runBtnX, runBtnY, runBtnW, runBtnH, 16);
      cctx.fill();
      cctx.strokeStyle = isRunning ? "#10B981" : "#FF5226";
      cctx.lineWidth = 1.5;
      cctx.stroke();

      cctx.fillStyle = isRunning || btnClicked ? "#07080A" : "#F4F1EA";
      cctx.font = "700 15px ui-monospace, SFMono-Regular, Menlo, monospace";
      cctx.fillText(isRunning ? "● RUNNING" : "▶ RUN", runBtnX + 28, runBtnY + 21);

      const splitX = 600;
      cctx.strokeStyle = "rgba(255,255,255,0.08)";
      cctx.lineWidth = 2;
      cctx.beginPath();
      cctx.moveTo(splitX, 50);
      cctx.lineTo(splitX, h);
      cctx.stroke();

      // Left Pane: Either Syntax Code OR Live Visual Execution HUD during Run!
      if (!isRunning) {
        cctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
        let remaining = charBudget;
        let cursorLine = 0;
        let cursorX = 72;

        snip.lines.forEach((lineTokens, rowIdx) => {
          const y = 108 + rowIdx * 56;
          cctx.fillStyle = "rgba(156,163,175,0.45)";
          cctx.fillText(`0${rowIdx + 1}`, 24, y);

          let x = 72;
          for (const tok of lineTokens) {
            if (remaining <= 0) break;
            const visibleText = tok.text.slice(0, remaining);
            remaining -= visibleText.length;
            cctx.fillStyle = tok.color;
            cctx.fillText(visibleText, x, y);
            x += cctx.measureText(visibleText).width;
            cursorLine = rowIdx;
            cursorX = x;
          }
        });

        if (blinkOn && !isMovingMouse) {
          cctx.fillStyle = "#FF5226";
          cctx.fillRect(cursorX + 4, 108 + cursorLine * 56 - 20, 4, 26);
        }
      } else {
        // Distinct Live Run Output Animation inside IDE Viewport!
        cctx.fillStyle = "#10B981";
        cctx.font = "700 16px ui-monospace, SFMono-Regular, Menlo, monospace";
        cctx.fillText(snip.runTitle, 28, 86);

        // Animated Detection Box + Scanning Pulse + Orbit Rings
        const cx = 300;
        const cy = 236;
        const pulse = Math.sin(runTime * 5) * 10;

        cctx.strokeStyle = "rgba(16, 185, 129, 0.45)";
        cctx.lineWidth = 2;
        cctx.strokeRect(110, 114, 380, 232);

        // Rotating wire ring
        cctx.save();
        cctx.translate(cx, cy);
        cctx.rotate(runTime * 2.2);
        cctx.strokeStyle = "#FF5226";
        cctx.lineWidth = 3;
        cctx.beginPath();
        cctx.arc(0, 0, 56 + pulse * 0.4, 0, Math.PI * 1.45);
        cctx.stroke();

        cctx.rotate(-runTime * 3.6);
        cctx.strokeStyle = "#38BDF8";
        cctx.lineWidth = 2.5;
        cctx.beginPath();
        cctx.arc(0, 0, 36, 0, Math.PI * 1.3);
        cctx.stroke();
        cctx.restore();

        // Corner Bounding Brackets + Confidence Label
        cctx.fillStyle = "#FF5226";
        cctx.font = "600 14px ui-monospace, SFMono-Regular, Menlo, monospace";
        cctx.fillText("CONF 0.99 · ACTIVE", 124, 136);
        cctx.fillStyle = "#6EE7B7";
        cctx.fillText("60.0 FPS · LATENCY 11ms", 124, 330);
      }

      // Right Terminal Pane
      cctx.fillStyle = "rgba(255,255,255,0.5)";
      cctx.font = "600 15px ui-monospace, SFMono-Regular, Menlo, monospace";
      cctx.fillText("TERMINAL", splitX + 24, 86);

      cctx.font = "500 19px ui-monospace, SFMono-Regular, Menlo, monospace";
      snip.terminal.forEach((entry, idx) => {
        const showLine =
          idx === 0 ||
          (idx === 1 && (charBudget > 40 || isRunning)) ||
          (idx === 2 && (charBudget > 75 || isRunning)) ||
          (idx === 3 && isRunning);
        if (showLine) {
          cctx.fillStyle = entry.color;
          cctx.fillText(entry.text, splitX + 24, 140 + idx * 54);
        }
      });

      // On-Screen Moving Pointer Gliding onto ▶ RUN Button when moving mouse!
      if (isMovingMouse) {
        const moveP = Math.min(1, (cycleT - 4.2) / 0.65);
        const ease = 1 - Math.pow(1 - moveP, 3);
        const mx = 260 + (runBtnX + 52 - 260) * ease;
        const my = 240 + (runBtnY + 18 - 240) * ease;

        cctx.fillStyle = "#FFFFFF";
        cctx.beginPath();
        cctx.moveTo(mx, my);
        cctx.lineTo(mx + 16, my + 24);
        cctx.lineTo(mx + 6, my + 22);
        cctx.lineTo(mx, my + 30);
        cctx.closePath();
        cctx.fill();
      }

      codeTexture.needsUpdate = true;
    };

    let haloObj: THREE.Object3D | undefined;
    let dialObj: THREE.Object3D | undefined;
    let jarvisObj: THREE.Object3D | undefined;
    let visionHead: THREE.Object3D | undefined;
    let torsoObj: THREE.Object3D | undefined;
    let headObj: THREE.Object3D | undefined;
    let shoulderR: THREE.Object3D | undefined;
    let forearmL: THREE.Object3D | undefined;
    let forearmR: THREE.Object3D | undefined;
    let handL: THREE.Object3D | undefined;
    let handR: THREE.Object3D | undefined;
    let mouseObj: THREE.Object3D | undefined;
    let wheelObj: THREE.Object3D | undefined;
    let wheelMat: THREE.MeshStandardMaterial | undefined;
    let jarvisMat: THREE.MeshStandardMaterial | undefined;

    let jarvisBaseY = 0;
    let haloBaseRotZ = 0;
    let visionHeadBaseRotY = 0;
    let torsoBaseRotX = 0;
    let headBaseRotX = 0;
    let headBaseRotY = 0;
    let shoulderRBaseRotY = 0;
    let shoulderRBaseRotX = 0;
    let forearmLBaseRotX = 0;
    let forearmRBaseRotX = 0;
    let forearmRBaseRotY = 0;
    let handLBaseRotX = 0;
    let handRBaseRotX = 0;
    let mouseBaseY = 0;
    let introProgress = prefersReducedMotion ? 1 : 0;

    const typingKeys: KeyPulse[] = [];

    const loader = new GLTFLoader();
    let disposed = false;

    loader.load(
      "/models/raj-studio.glb",
      (gltf) => {
        if (disposed) return;

        gltf.scene.traverse((child) => {
          const mesh = child as THREE.Mesh;
          if (mesh.isMesh) {
            mesh.castShadow = true;
            mesh.receiveShadow = true;

            if (mesh.name.startsWith("Key_")) {
              if (mesh.material && !Array.isArray(mesh.material)) {
                mesh.material = mesh.material.clone();
              }
              const mat = mesh.material as THREE.MeshStandardMaterial;
              const match = mesh.name.match(/Key_(\d+)_(\d+)/);
              const col = match ? Number(match[2]) : 0;
              typingKeys.push({
                mesh,
                baseY: mesh.position.y,
                press: 0,
                hand: col <= 5 ? "L" : "R",
                mat,
                baseEmissive: mat?.emissive
                  ? mat.emissive.clone()
                  : new THREE.Color(0x000000),
                baseEmissiveIntensity: mat?.emissiveIntensity ?? 0,
              });
            }
          }
        });

        const monitorScreen = gltf.scene.getObjectByName("MonitorScreen");
        if (monitorScreen) {
          const planeGeo = new THREE.PlaneGeometry(1.26, 0.48);
          const planeMat = new THREE.MeshBasicMaterial({
            map: codeTexture,
            toneMapped: false,
          });
          const screenPlane = new THREE.Mesh(planeGeo, planeMat);
          screenPlane.position.set(0, 0, 0.013);
          monitorScreen.add(screenPlane);
          drawCodeScreen(85, 0, true, 1.5, 0);
        }

        haloObj = gltf.scene.getObjectByName("VisionOrbitHalo") || undefined;
        dialObj = gltf.scene.getObjectByName("PrimaryRotaryDial") || undefined;
        jarvisObj = gltf.scene.getObjectByName("JarvisBody") || undefined;
        visionHead = gltf.scene.getObjectByName("VisionPodHead") || undefined;
        torsoObj = gltf.scene.getObjectByName("DevTorso") || undefined;
        headObj = gltf.scene.getObjectByName("DevHead") || undefined;
        shoulderR = gltf.scene.getObjectByName("DevShoulderR") || undefined;
        forearmL = gltf.scene.getObjectByName("DevForearmL") || undefined;
        forearmR = gltf.scene.getObjectByName("DevForearmR") || undefined;
        handL = gltf.scene.getObjectByName("DevHandL") || undefined;
        handR = gltf.scene.getObjectByName("DevHandR") || undefined;
        mouseObj = gltf.scene.getObjectByName("SculptedMouse") || undefined;
        wheelObj = gltf.scene.getObjectByName("MouseScrollWheel") || undefined;

        if (wheelObj && (wheelObj as THREE.Mesh).material) {
          const mesh = wheelObj as THREE.Mesh;
          if (!Array.isArray(mesh.material)) {
            mesh.material = mesh.material.clone();
            wheelMat = mesh.material as THREE.MeshStandardMaterial;
          }
        }
        if (jarvisObj && (jarvisObj as THREE.Mesh).material) {
          const mesh = jarvisObj as THREE.Mesh;
          if (!Array.isArray(mesh.material)) {
            mesh.material = mesh.material.clone();
            jarvisMat = mesh.material as THREE.MeshStandardMaterial;
          }
        }

        if (jarvisObj) jarvisBaseY = jarvisObj.position.y;
        if (haloObj) haloBaseRotZ = haloObj.rotation.z;
        if (visionHead) visionHeadBaseRotY = visionHead.rotation.y;
        if (torsoObj) torsoBaseRotX = torsoObj.rotation.x;
        if (headObj) {
          headBaseRotX = headObj.rotation.x;
          headBaseRotY = headObj.rotation.y;
        }
        if (shoulderR) {
          shoulderRBaseRotY = shoulderR.rotation.y;
          shoulderRBaseRotX = shoulderR.rotation.x;
        }
        if (forearmL) forearmLBaseRotX = forearmL.rotation.x;
        if (forearmR) {
          forearmRBaseRotX = forearmR.rotation.x;
          forearmRBaseRotY = forearmR.rotation.y;
        }
        if (handL) handLBaseRotX = handL.rotation.x;
        if (handR) handRBaseRotX = handR.rotation.x;
        if (mouseObj) mouseBaseY = mouseObj.position.y;

        modelPivot.add(gltf.scene);
        setLoaded(true);
      },
      undefined,
      () => {
        // Fails gracefully
      }
    );

    const pointer = { targetX: 0, targetY: 0, curX: 0, curY: 0 };
    let manualRunTrigger = false;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const onClick = () => {
      if (!prefersReducedMotion) manualRunTrigger = true;
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    container.addEventListener("click", onClick);

    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, entry.contentRect.width);
        const h = Math.max(1, entry.contentRect.height);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      }
    });
    ro.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;
    let nextKeyTimer = 0;
    let leftTap = 0;
    let rightTap = 0;
    let keyCycleIdx = 0;
    let cycleTime = 0;
    let snippetIdx = 0;
    let lastCodePaint = -1;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.getElapsedTime();

      if (introProgress < 1) {
        introProgress = Math.min(1, introProgress + dt * 1.45);
      }
      const easeOut = 1 - Math.pow(1 - introProgress, 3);

      pointer.curX += (pointer.targetX - pointer.curX) * 0.06;
      pointer.curY += (pointer.targetY - pointer.curY) * 0.06;

      if (manualRunTrigger) {
        manualRunTrigger = false;
        cycleTime = 4.6; // Jump immediately into moving hand to mouse -> click -> Run!
      }

      const yawOffset = pointer.curX * 0.22;
      const pitchOffset = pointer.curY * 0.13;
      const baseRadius = Math.hypot(baseCam.x, baseCam.z);
      const baseAngle = Math.atan2(baseCam.z, baseCam.x);
      const angle = baseAngle + yawOffset - (1 - easeOut) * 0.25;

      camera.position.set(
        Math.cos(angle) * baseRadius,
        baseCam.y - pitchOffset + (1 - easeOut) * 0.3,
        Math.sin(angle) * baseRadius
      );
      camera.lookAt(target);

      modelPivot.position.y = (1 - easeOut) * -0.14;

      if (!prefersReducedMotion) {
        cycleTime += dt;
        if (cycleTime >= CYCLE_DURATION) {
          cycleTime -= CYCLE_DURATION;
          snippetIdx = (snippetIdx + 1) % CODE_SNIPPETS.length;
        }

        const isTyping = cycleTime < 4.2;
        const isRunning = cycleTime >= 5.35;

        // Smooth arm reach envelope to SculptedMouse (4.2..8.4)
        let mouseReach = 0;
        if (cycleTime >= 4.2 && cycleTime < 4.75) {
          const p = (cycleTime - 4.2) / 0.55;
          mouseReach = p * p * (3 - 2 * p);
        } else if (cycleTime >= 4.75 && cycleTime < 7.8) {
          mouseReach = 1;
        } else if (cycleTime >= 7.8) {
          const p = (cycleTime - 7.8) / 0.6;
          mouseReach = 1 - p * p * (3 - 2 * p);
        }

        // Physical Mouse Click impulse right at cycleTime 4.88..5.28
        let mouseClickDip = 0;
        if (cycleTime >= 4.88 && cycleTime <= 5.28) {
          mouseClickDip = Math.sin(((cycleTime - 4.88) / 0.4) * Math.PI);
        }

        // Keystrokes during typing phase
        if (isTyping) {
          nextKeyTimer -= dt;
          if (nextKeyTimer <= 0 && typingKeys.length > 0) {
            nextKeyTimer = 0.11 + (Math.sin(elapsed * 7.3) + 1) * 0.04;
            keyCycleIdx = (keyCycleIdx + 17) % typingKeys.length;
            const chosen = typingKeys[keyCycleIdx];
            chosen.press = 1.0;
            if (chosen.hand === "L") leftTap = 1.0;
            else rightTap = 1.0;
          }
        }

        leftTap = Math.max(0, leftTap - dt * 7.0);
        rightTap = Math.max(0, rightTap - dt * 7.0);

        for (const tk of typingKeys) {
          if (tk.press > 0.001) {
            tk.press = Math.max(0, tk.press - dt * 5.2);
            tk.mesh.position.y = tk.baseY - tk.press * 0.011;
            if (tk.mat && tk.baseEmissive) {
              tk.mat.emissive.setHex(0xff5226);
              tk.mat.emissiveIntensity = tk.press * 1.9;
            }
          } else if (tk.mat && tk.baseEmissive) {
            tk.mesh.position.y = tk.baseY;
            tk.mat.emissive.copy(tk.baseEmissive);
            tk.mat.emissiveIntensity = tk.baseEmissiveIntensity ?? 0;
          }
        }

        // Mouse Click Ripple Ring + ScrollWheel Flash + Mouse Dip
        if (mouseObj) {
          mouseObj.position.y = mouseBaseY - mouseClickDip * 0.012;
        }
        if (wheelMat) {
          wheelMat.emissive.setHex(0xff5226);
          wheelMat.emissiveIntensity = mouseClickDip * 2.4;
        }
        if (cycleTime >= 4.95 && cycleTime <= 5.75) {
          const rp = (cycleTime - 4.95) / 0.8;
          mouseClickRing.scale.setScalar(1 + rp * 2.4);
          clickRingMat.opacity = (1 - rp) * 0.85;
        } else {
          clickRingMat.opacity = 0;
        }

        // Developer Character Animation
        const runStrength = isRunning
          ? Math.sin(Math.min(1, (cycleTime - 5.35) / 0.4) * (Math.PI / 2))
          : 0;

        if (torsoObj) {
          torsoObj.rotation.x =
            torsoBaseRotX -
            runStrength * 0.07 +
            Math.sin(elapsed * 1.9) * 0.022;
        }
        if (headObj) {
          headObj.rotation.y =
            headBaseRotY -
            pointer.curX * 0.14 -
            mouseReach * 0.08 +
            Math.sin(elapsed * 1.2) * 0.03;
          headObj.rotation.x =
            headBaseRotX +
            pointer.curY * 0.08 +
            (isRunning ? Math.sin(elapsed * 4.5) * 0.045 : Math.sin(elapsed * 3.1) * 0.02);
        }
        if (forearmL && handL) {
          forearmL.rotation.x =
            forearmLBaseRotX - leftTap * 0.14 + (isTyping ? Math.sin(elapsed * 6.5) * 0.02 : 0.05);
          handL.rotation.x = handLBaseRotX - leftTap * 0.2;
        }
        if (shoulderR && forearmR && handR) {
          // Right shoulder swings outward cleanly onto SculptedMouse!
          shoulderR.rotation.y = shoulderRBaseRotY - mouseReach * 0.44;
          shoulderR.rotation.x = shoulderRBaseRotX - mouseReach * 0.06;
          forearmR.rotation.y = forearmRBaseRotY - mouseReach * 0.14;
          forearmR.rotation.x =
            forearmRBaseRotX -
            (isTyping ? rightTap * 0.14 : 0) -
            mouseClickDip * 0.16;
          handR.rotation.x =
            handRBaseRotX -
            (isTyping ? rightTap * 0.2 : 0) -
            mouseClickDip * 0.24;
        }

        // Desk Hardware Celebration During RUN Mode
        const spinSpeed = isRunning ? 3.8 : 0.9;
        if (haloObj) {
          haloObj.rotation.y += dt * spinSpeed;
          haloObj.rotation.z =
            haloBaseRotZ + Math.sin(elapsed * (isRunning ? 4.2 : 1.4)) * (isRunning ? 0.16 : 0.08);
        }
        if (visionHead) {
          visionHead.rotation.y =
            visionHeadBaseRotY -
            pointer.curX * 0.16 +
            (isRunning ? Math.sin(elapsed * 3.6) * 0.32 : 0);
        }
        if (dialObj) {
          dialObj.rotation.y =
            Math.sin(elapsed * (isRunning ? 3.2 : 0.9)) * (isRunning ? 1.15 : 0.45);
        }
        if (jarvisObj) {
          const hop = isRunning ? Math.abs(Math.sin(elapsed * 6.2)) * 0.055 : 0;
          jarvisObj.position.y =
            jarvisBaseY + Math.sin(elapsed * 2.3) * 0.008 + hop;
          if (jarvisMat) {
            jarvisMat.emissive.setHex(0xff5226);
            jarvisMat.emissiveIntensity = isRunning ? 1.45 : 0.65;
          }
        }

        // Repaint 3D Monitor Code / Run HUD cleanly at ~12fps
        const paintTick = Math.floor(elapsed * 12);
        if (paintTick !== lastCodePaint) {
          lastCodePaint = paintTick;
          const charBudget = isTyping
            ? Math.floor((cycleTime / 4.2) * 145)
            : 145;
          drawCodeScreen(
            charBudget,
            snippetIdx,
            Math.floor(elapsed * 3.2) % 2 === 0,
            cycleTime,
            Math.max(0, cycleTime - 5.35)
          );
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      container.removeEventListener("click", onClick);

      codeTexture.dispose();
      clickRingGeo.dispose();
      clickRingMat.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          const mats = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
          mats.forEach((m) => m.dispose());
        }
      });
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [theme]);

  return (
    <div
      ref={containerRef}
      data-cursor="RUN_3D"
      role="region"
      aria-label="Interactive 3D workstation where developer writes code, clicks mouse, and runs output"
      className={`relative w-full h-[270px] sm:h-[360px] lg:h-[440px] select-none transition-opacity duration-700 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
