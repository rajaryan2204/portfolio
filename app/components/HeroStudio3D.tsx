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
  lines: CodeToken[][];
  terminal: { text: string; color: string }[];
}

const CODE_SNIPPETS: CodeSnippet[] = [
  {
    filename: "visionx.py",
    lines: [
      [
        { text: "from ", color: "#FF5226" },
        { text: "ultralytics ", color: "#7DD3FC" },
        { text: "import ", color: "#FF5226" },
        { text: "YOLO", color: "#FDE68A" },
      ],
      [
        { text: "import ", color: "#FF5226" },
        { text: "cv2", color: "#7DD3FC" },
      ],
      [
        { text: "model ", color: "#E5E7EB" },
        { text: "= ", color: "#9CA3AF" },
        { text: "YOLO(", color: "#FDE68A" },
        { text: '"yolov8n.pt"', color: "#6EE7B7" },
        { text: ")", color: "#FDE68A" },
      ],
      [
        { text: "while ", color: "#FF5226" },
        { text: "cam.isOpened():", color: "#7DD3FC" },
      ],
      [
        { text: "  hits ", color: "#E5E7EB" },
        { text: "= ", color: "#9CA3AF" },
        { text: "model.track(", color: "#7DD3FC" },
        { text: "frame", color: "#E5E7EB" },
        { text: ")", color: "#7DD3FC" },
      ],
      [
        { text: "  emit(", color: "#FDE68A" },
        { text: '"60fps · tracked"', color: "#6EE7B7" },
        { text: ")", color: "#FDE68A" },
      ],
    ],
    terminal: [
      { text: "$ python visionx.py", color: "#9CA3AF" },
      { text: "✓ CUDA/MPS ready", color: "#6EE7B7" },
      { text: "> objects: 4 · 11ms", color: "#7DD3FC" },
      { text: "> status: STREAMING ●", color: "#FF5226" },
    ],
  },
  {
    filename: "techfest-3d.tsx",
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
        { text: "  useFrame((", color: "#7DD3FC" },
        { text: "state", color: "#E5E7EB" },
        { text: ") => {", color: "#7DD3FC" },
      ],
      [
        { text: "    rig.orbit(", color: "#E5E7EB" },
        { text: "state.pointer", color: "#7DD3FC" },
        { text: ")", color: "#E5E7EB" },
      ],
      [
        { text: "  })", color: "#7DD3FC" },
      ],
      [
        { text: "  return ", color: "#FF5226" },
        { text: "<Scene shadows />", color: "#6EE7B7" },
      ],
    ],
    terminal: [
      { text: "$ next dev --turbo", color: "#9CA3AF" },
      { text: "✓ built GLB scene", color: "#6EE7B7" },
      { text: "> drawCalls: 42 @ 60fps", color: "#7DD3FC" },
      { text: "> raj@sliet :: LIVE ●", color: "#FF5226" },
    ],
  },
];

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

    // Dynamic Live Coding Monitor CanvasTexture
    const codeCanvas = document.createElement("canvas");
    codeCanvas.width = 1024;
    codeCanvas.height = 400;
    const cctx = codeCanvas.getContext("2d");
    const codeTexture = new THREE.CanvasTexture(codeCanvas);
    codeTexture.colorSpace = THREE.SRGBColorSpace;

    const drawCodeScreen = (charBudget: number, snippetIdx: number, blinkOn: boolean) => {
      if (!cctx) return;
      const snip = CODE_SNIPPETS[snippetIdx % CODE_SNIPPETS.length];
      const w = codeCanvas.width;
      const h = codeCanvas.height;

      // Clean Dark IDE Canvas
      cctx.fillStyle = "#0B0D12";
      cctx.fillRect(0, 0, w, h);

      // Window top bar
      cctx.fillStyle = "#141821";
      cctx.fillRect(0, 0, w, 46);
      cctx.fillStyle = "#FF5226";
      cctx.beginPath();
      cctx.arc(32, 23, 6, 0, Math.PI * 2);
      cctx.fill();
      cctx.fillStyle = "#F59E0B";
      cctx.beginPath();
      cctx.arc(54, 23, 6, 0, Math.PI * 2);
      cctx.fill();
      cctx.fillStyle = "#10B981";
      cctx.beginPath();
      cctx.arc(76, 23, 6, 0, Math.PI * 2);
      cctx.fill();

      // Active file tab pill
      cctx.fillStyle = "#0B0D12";
      cctx.fillRect(108, 8, 220, 38);
      cctx.fillStyle = "#FF5226";
      cctx.fillRect(108, 8, 220, 3);
      cctx.fillStyle = "#F4F1EA";
      cctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      cctx.fillText(snip.filename, 128, 32);

      // Divider between code editor & live terminal
      const splitX = 640;
      cctx.strokeStyle = "rgba(255,255,255,0.08)";
      cctx.lineWidth = 2;
      cctx.beginPath();
      cctx.moveTo(splitX, 46);
      cctx.lineTo(splitX, h);
      cctx.stroke();

      // Code lines with syntax highlighting & typing progression
      cctx.font = "500 22px ui-monospace, SFMono-Regular, Menlo, monospace";
      let remaining = charBudget;
      let cursorLine = 0;
      let cursorX = 76;

      snip.lines.forEach((lineTokens, rowIdx) => {
        const y = 96 + rowIdx * 46;
        // Line number
        cctx.fillStyle = "rgba(156,163,175,0.45)";
        cctx.fillText(`0${rowIdx + 1}`, 24, y);

        let x = 76;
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

      // Blinking coral code cursor
      if (blinkOn) {
        const cy = 96 + cursorLine * 46 - 20;
        cctx.fillStyle = "#FF5226";
        cctx.fillRect(cursorX + 3, cy, 4, 26);
      }

      // Right Terminal Pane Header
      cctx.fillStyle = "rgba(255,255,255,0.5)";
      cctx.font = "600 15px ui-monospace, SFMono-Regular, Menlo, monospace";
      cctx.fillText("TERMINAL // LIVE", splitX + 24, 82);

      cctx.font = "500 19px ui-monospace, SFMono-Regular, Menlo, monospace";
      snip.terminal.forEach((entry, idx) => {
        const threshold = (idx + 1) * 28;
        if (charBudget >= threshold || idx === 0) {
          cctx.fillStyle = entry.color;
          cctx.fillText(entry.text, splitX + 24, 134 + idx * 52);
        }
      });

      codeTexture.needsUpdate = true;
    };

    let haloObj: THREE.Object3D | undefined;
    let dialObj: THREE.Object3D | undefined;
    let jarvisObj: THREE.Object3D | undefined;
    let visionHead: THREE.Object3D | undefined;
    let torsoObj: THREE.Object3D | undefined;
    let headObj: THREE.Object3D | undefined;
    let forearmL: THREE.Object3D | undefined;
    let forearmR: THREE.Object3D | undefined;
    let handL: THREE.Object3D | undefined;
    let handR: THREE.Object3D | undefined;

    let jarvisBaseY = 0;
    let haloBaseRotZ = 0;
    let visionHeadBaseRotY = 0;
    let torsoBaseRotX = 0;
    let headBaseRotX = 0;
    let headBaseRotY = 0;
    let forearmLBaseRotX = 0;
    let forearmRBaseRotX = 0;
    let handLBaseRotX = 0;
    let handRBaseRotX = 0;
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

        // Attach crisp animated coding display onto MonitorScreen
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
          drawCodeScreen(85, 0, true);
        }

        haloObj = gltf.scene.getObjectByName("VisionOrbitHalo") || undefined;
        dialObj = gltf.scene.getObjectByName("PrimaryRotaryDial") || undefined;
        jarvisObj = gltf.scene.getObjectByName("JarvisBody") || undefined;
        visionHead = gltf.scene.getObjectByName("VisionPodHead") || undefined;
        torsoObj = gltf.scene.getObjectByName("DevTorso") || undefined;
        headObj = gltf.scene.getObjectByName("DevHead") || undefined;
        forearmL = gltf.scene.getObjectByName("DevForearmL") || undefined;
        forearmR = gltf.scene.getObjectByName("DevForearmR") || undefined;
        handL = gltf.scene.getObjectByName("DevHandL") || undefined;
        handR = gltf.scene.getObjectByName("DevHandR") || undefined;

        if (jarvisObj) jarvisBaseY = jarvisObj.position.y;
        if (haloObj) haloBaseRotZ = haloObj.rotation.z;
        if (visionHead) visionHeadBaseRotY = visionHead.rotation.y;
        if (torsoObj) torsoBaseRotX = torsoObj.rotation.x;
        if (headObj) {
          headBaseRotX = headObj.rotation.x;
          headBaseRotY = headObj.rotation.y;
        }
        if (forearmL) forearmLBaseRotX = forearmL.rotation.x;
        if (forearmR) forearmRBaseRotX = forearmR.rotation.x;
        if (handL) handLBaseRotX = handL.rotation.x;
        if (handR) handRBaseRotX = handR.rotation.x;

        modelPivot.add(gltf.scene);
        setLoaded(true);
      },
      undefined,
      () => {
        // Fails gracefully
      }
    );

    const pointer = { targetX: 0, targetY: 0, curX: 0, curY: 0 };
    let pulseBoost = 0;

    const onPointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
      pointer.targetX = THREE.MathUtils.clamp(nx, -1.2, 1.2);
      pointer.targetY = THREE.MathUtils.clamp(ny, -1.2, 1.2);
    };

    const onClick = () => {
      if (!prefersReducedMotion) pulseBoost = 1;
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
    let codeChars = 28;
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
      pulseBoost = Math.max(0, pulseBoost - dt * 1.8);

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
        nextKeyTimer -= dt * (1 + pulseBoost * 1.8);
        if (nextKeyTimer <= 0 && typingKeys.length > 0) {
          nextKeyTimer = 0.11 + (Math.sin(elapsed * 7.3) + 1) * 0.045;
          keyCycleIdx = (keyCycleIdx + 17) % typingKeys.length;
          const chosen = typingKeys[keyCycleIdx];
          chosen.press = 1.0;
          if (chosen.hand === "L") leftTap = 1.0;
          else rightTap = 1.0;

          codeChars += 2;
          if (codeChars > 155) {
            codeChars = 18;
            snippetIdx = (snippetIdx + 1) % CODE_SNIPPETS.length;
          }
        }

        const paintTick = Math.floor(elapsed * 10);
        if (paintTick !== lastCodePaint) {
          lastCodePaint = paintTick;
          drawCodeScreen(codeChars, snippetIdx, Math.floor(elapsed * 3.2) % 2 === 0);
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

        if (torsoObj) {
          torsoObj.rotation.x =
            torsoBaseRotX +
            Math.sin(elapsed * 1.9) * 0.024 +
            pulseBoost * 0.05;
        }
        if (headObj) {
          headObj.rotation.y =
            headBaseRotY -
            pointer.curX * 0.14 +
            Math.sin(elapsed * 1.2) * 0.03;
          headObj.rotation.x =
            headBaseRotX +
            pointer.curY * 0.08 +
            Math.sin(elapsed * 3.1) * 0.02 +
            pulseBoost * 0.08;
        }
        if (forearmL && handL) {
          forearmL.rotation.x =
            forearmLBaseRotX - leftTap * 0.14 + Math.sin(elapsed * 6.5) * 0.02;
          handL.rotation.x = handLBaseRotX - leftTap * 0.2;
        }
        if (forearmR && handR) {
          forearmR.rotation.x =
            forearmRBaseRotX - rightTap * 0.14 + Math.cos(elapsed * 6.5) * 0.02;
          handR.rotation.x = handRBaseRotX - rightTap * 0.2;
        }

        if (haloObj) {
          haloObj.rotation.y = elapsed * (0.9 + pulseBoost * 3.2);
          haloObj.rotation.z = haloBaseRotZ + Math.sin(elapsed * 1.4) * 0.08;
        }
        if (visionHead) {
          visionHead.rotation.y = visionHeadBaseRotY - pointer.curX * 0.16;
        }
        if (dialObj) {
          dialObj.rotation.y = Math.sin(elapsed * 0.9) * 0.45 + pulseBoost * 1.4;
        }
        if (jarvisObj) {
          jarvisObj.position.y =
            jarvisBaseY + Math.sin(elapsed * 2.3) * 0.009 + pulseBoost * 0.03;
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
      data-cursor="STUDIO 3D"
      role="region"
      aria-label="Interactive 3D Blender workstation with developer typing live code"
      className={`relative w-full h-[265px] sm:h-[360px] lg:h-[440px] select-none transition-opacity duration-700 ${
        loaded ? "opacity-100" : "opacity-0"
      }`}
    />
  );
}
