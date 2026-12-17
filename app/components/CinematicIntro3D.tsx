"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { AnimatePresence, motion } from "framer-motion";
import { FastForward } from "lucide-react";

const TYPED_WORD = "raj aryan";

// Maps characters to exact procedural keycap names and which hand strikes them
const CHAR_TO_KEY: Record<string, { key: string; hand: "L" | "R" }> = {
  r: { key: "Key_1_4", hand: "L" },
  a: { key: "Key_2_1", hand: "L" },
  j: { key: "Key_2_7", hand: "R" },
  " ": { key: "Key_4_3", hand: "R" },
  y: { key: "Key_1_6", hand: "R" },
  n: { key: "Key_3_6", hand: "R" },
};

interface KeyAnim {
  mesh: THREE.Object3D;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
  explodeOffset: THREE.Vector3;
  explodeRot: THREE.Euler;
  delay: number;
  pressStrength: number;
  mat?: THREE.MeshStandardMaterial;
  baseEmissive?: THREE.Color;
  baseEmissiveIntensity?: number;
}

export default function CinematicIntro3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(true);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const onReplay = () => {
      setExiting(false);
      setVisible(true);
    };
    window.addEventListener("raj-replay-intro", onReplay);
    return () => window.removeEventListener("raj-replay-intro", onReplay);
  }, []);

  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const container = containerRef.current;
    if (!container) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.setClearColor(0x07080a, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080a);
    scene.fog = new THREE.FogExp2(0x07080a, 0.06);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.64;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 40);
    // Start framing keyboard + typing character hands close-up from front-right
    const camPosA = new THREE.Vector3(0.72, 0.72, 1.32);
    const camLookA = new THREE.Vector3(-0.14, 0.08, 0.24);
    // Pull back to showcase seated character typing + live glowing MonitorScreen
    const camPosB = new THREE.Vector3(1.18, 0.92, 1.85);
    const camLookB = new THREE.Vector3(-0.04, 0.34, -0.05);

    camera.position.copy(camPosA);
    camera.lookAt(camLookA);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x16181d, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff5ec, 2.55);
    keyLight.position.set(2.4, 3.3, 2.9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff6b42, 1.95);
    rimLight.position.set(-2.6, 2.3, -2.1);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x9ec5ff, 0.95);
    fillLight.position.set(-2.2, 1.4, 2.2);
    scene.add(fillLight);

    // Dynamic OLED Monitor CanvasTexture showing live typing "raj aryan"
    const screenCanvas = document.createElement("canvas");
    screenCanvas.width = 1024;
    screenCanvas.height = 400;
    const sctx = screenCanvas.getContext("2d");
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;

    const drawMonitorFrame = (
      typedChars: number,
      showCursor: boolean,
      launching: boolean,
      zoomProgress: number
    ) => {
      if (!sctx) return;
      const w = screenCanvas.width;
      const h = screenCanvas.height;

      const bgGrad = sctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        30,
        w * 0.5,
        h * 0.5,
        w * 0.75
      );
      bgGrad.addColorStop(0, "#12151c");
      bgGrad.addColorStop(1, "#07080b");
      sctx.fillStyle = bgGrad;
      sctx.fillRect(0, 0, w, h);

      sctx.strokeStyle = "rgba(255, 255, 255, 0.04)";
      sctx.lineWidth = 1;
      for (let gx = 0; gx < w; gx += 48) {
        sctx.beginPath();
        sctx.moveTo(gx, 0);
        sctx.lineTo(gx, h);
        sctx.stroke();
      }
      for (let gy = 0; gy < h; gy += 48) {
        sctx.beginPath();
        sctx.moveTo(0, gy);
        sctx.lineTo(w, gy);
        sctx.stroke();
      }

      sctx.fillStyle = "#ff5226";
      sctx.beginPath();
      sctx.arc(46, 40, 6, 0, Math.PI * 2);
      sctx.fill();

      sctx.fillStyle = "rgba(244, 241, 234, 0.45)";
      sctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      sctx.textAlign = "left";
      sctx.fillText("RAJ.STUDIO // BOOT SEQUENCE", 66, 46);

      const currentText = TYPED_WORD.slice(0, typedChars);
      sctx.textAlign = "center";
      sctx.font =
        "700 84px -apple-system, BlinkMacSystemFont, 'Plus Jakarta Sans', sans-serif";
      const displayStr = currentText || "";

      sctx.save();
      sctx.shadowColor = "rgba(255, 82, 38, 0.35)";
      sctx.shadowBlur = 24;
      sctx.fillStyle = "#f4f1ea";
      sctx.fillText(displayStr, w * 0.5, h * 0.54);
      sctx.restore();

      if (showCursor) {
        const metrics = sctx.measureText(displayStr);
        const caretX = w * 0.5 + metrics.width * 0.5 + 8;
        sctx.fillStyle = "#ff5226";
        sctx.fillRect(caretX, h * 0.54 - 64, 6, 72);
      }

      sctx.font = "500 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      if (launching) {
        sctx.fillStyle = "#ff5226";
        sctx.fillText("LAUNCHING PORTFOLIO...", w * 0.5, h * 0.74);
      } else {
        sctx.fillStyle = "rgba(244, 241, 234, 0.45)";
        sctx.fillText("AWAITING INPUT...", w * 0.5, h * 0.74);
      }

      if (zoomProgress > 0.25) {
        const alpha = Math.min(1, (zoomProgress - 0.25) * 1.15);
        sctx.fillStyle = `rgba(7, 8, 10, ${alpha * 0.35})`;
        sctx.fillRect(0, 0, w, h);
      }

      screenTexture.needsUpdate = true;
    };

    drawMonitorFrame(0, true, false, 0);

    const keyAnims: KeyAnim[] = [];
    const keyMap = new Map<string, KeyAnim>();
    const screenObjPos = new THREE.Vector3(0.04, 0.54, -0.37);
    const screenNormal = new THREE.Vector3(0, 0, 1);

    let torsoObj: THREE.Object3D | undefined;
    let torsoBaseRotX = 0;
    let headObj: THREE.Object3D | undefined;
    let headBaseRotX = 0;
    let headBaseRotY = 0;
    let forearmL: THREE.Object3D | undefined;
    let forearmR: THREE.Object3D | undefined;
    let handL: THREE.Object3D | undefined;
    let handR: THREE.Object3D | undefined;
    let forearmLBaseRotX = 0;
    let forearmRBaseRotX = 0;
    let handLBaseRotX = 0;
    let handRBaseRotX = 0;
    let haloObj: THREE.Object3D | undefined;
    let haloBaseRotZ = 0;
    let jarvisObj: THREE.Object3D | undefined;
    let jarvisBaseY = 0;

    let readyToAnimate = false;
    let disposed = false;
    let exitStarted = false;

    const loader = new GLTFLoader();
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
              const rowMatch = mesh.name.match(/Key_(\d+)_(\d+)/);
              const r = rowMatch ? Number(rowMatch[1]) : 0;
              const c = rowMatch ? Number(rowMatch[2]) : 0;

              const explodeH = 0.36 + ((r * 3 + c * 7) % 11) * 0.042;
              const explodeOffset = new THREE.Vector3(
                Math.sin(c * 1.7 + r) * 0.032,
                explodeH,
                Math.cos(r * 2.1 + c) * 0.032
              );
              const explodeRot = new THREE.Euler(
                Math.sin(c + r) * 0.28,
                Math.cos(c * 1.3) * 0.3,
                Math.sin(r * 1.9) * 0.22
              );

              const anim: KeyAnim = {
                mesh,
                basePos: mesh.position.clone(),
                baseRot: mesh.rotation.clone(),
                explodeOffset,
                explodeRot,
                delay: 0.16 + (r * 0.065 + c * 0.024),
                pressStrength: 0,
                mat,
                baseEmissive: mat?.emissive
                  ? mat.emissive.clone()
                  : new THREE.Color(0x000000),
                baseEmissiveIntensity: mat?.emissiveIntensity ?? 0,
              };

              mesh.position.add(explodeOffset);
              mesh.rotation.set(
                anim.baseRot.x + explodeRot.x,
                anim.baseRot.y + explodeRot.y,
                anim.baseRot.z + explodeRot.z
              );

              keyAnims.push(anim);
              keyMap.set(mesh.name, anim);
            }

            if (
              mesh.name.startsWith("TelemetryBar_") ||
              mesh.name.startsWith("MonitorHeader") ||
              mesh.name.startsWith("MonitorSub") ||
              mesh.name.startsWith("MonitorReticle")
            ) {
              mesh.visible = false;
            }
          }
        });

        torsoObj = gltf.scene.getObjectByName("DevTorso") || undefined;
        headObj = gltf.scene.getObjectByName("DevHead") || undefined;
        forearmL = gltf.scene.getObjectByName("DevForearmL") || undefined;
        forearmR = gltf.scene.getObjectByName("DevForearmR") || undefined;
        handL = gltf.scene.getObjectByName("DevHandL") || undefined;
        handR = gltf.scene.getObjectByName("DevHandR") || undefined;
        haloObj = gltf.scene.getObjectByName("VisionOrbitHalo") || undefined;
        jarvisObj = gltf.scene.getObjectByName("JarvisBody") || undefined;

        if (torsoObj) torsoBaseRotX = torsoObj.rotation.x;
        if (headObj) {
          headBaseRotX = headObj.rotation.x;
          headBaseRotY = headObj.rotation.y;
        }
        if (forearmL) forearmLBaseRotX = forearmL.rotation.x;
        if (forearmR) forearmRBaseRotX = forearmR.rotation.x;
        if (handL) handLBaseRotX = handL.rotation.x;
        if (handR) handRBaseRotX = handR.rotation.x;
        if (haloObj) haloBaseRotZ = haloObj.rotation.z;
        if (jarvisObj) jarvisBaseY = jarvisObj.position.y;

        const monitorScreen = gltf.scene.getObjectByName("MonitorScreen");
        if (monitorScreen) {
          monitorScreen.updateWorldMatrix(true, false);
          monitorScreen.getWorldPosition(screenObjPos);
          const screenQuat = new THREE.Quaternion();
          monitorScreen.getWorldQuaternion(screenQuat);
          screenNormal.set(0, 0, 1).applyQuaternion(screenQuat).normalize();

          const planeGeo = new THREE.PlaneGeometry(1.26, 0.48);
          const planeMat = new THREE.MeshBasicMaterial({
            map: screenTexture,
            toneMapped: false,
          });
          const overlayPlane = new THREE.Mesh(planeGeo, planeMat);
          overlayPlane.position.set(0, 0, 0.013);
          monitorScreen.add(overlayPlane);
        }

        scene.add(gltf.scene);
        readyToAnimate = true;
      },
      undefined,
      () => {
        setExiting(true);
        setTimeout(() => setVisible(false), 300);
      }
    );

    const finishIntro = () => {
      if (exitStarted) return;
      exitStarted = true;
      setExiting(true);
      setTimeout(() => {
        setVisible(false);
      }, 480);
    };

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

    let elapsed = 0;
    let lastTime = performance.now();
    let lastTypedCount = 0;
    let leftStrike = 0;
    let rightStrike = 0;
    let rafId = 0;

    const liveCamC = new THREE.Vector3();
    const liveLookC = new THREE.Vector3();

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (readyToAnimate) {
        elapsed += dt;
      }

      // 1. Exploded keycaps drop + snap
      for (const ka of keyAnims) {
        const t = THREE.MathUtils.clamp((elapsed - ka.delay) / 0.62, 0, 1);
        const c1 = 1.70158;
        const c3 = c1 + 1;
        const ease =
          t === 1 ? 1 : 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
        const factor = Math.max(0, 1 - ease);

        ka.mesh.position.set(
          ka.basePos.x + ka.explodeOffset.x * factor,
          ka.basePos.y + ka.explodeOffset.y * factor - ka.pressStrength * 0.012,
          ka.basePos.z + ka.explodeOffset.z * factor
        );
        ka.mesh.rotation.set(
          ka.baseRot.x + ka.explodeRot.x * factor,
          ka.baseRot.y + ka.explodeRot.y * factor,
          ka.baseRot.z + ka.explodeRot.z * factor
        );

        ka.pressStrength = Math.max(0, ka.pressStrength - dt * 4.2);
        if (ka.mat && ka.baseEmissive) {
          if (ka.pressStrength > 0.02) {
            ka.mat.emissive.setHex(0xff5226);
            ka.mat.emissiveIntensity = ka.pressStrength * 2.4;
          } else {
            ka.mat.emissive.copy(ka.baseEmissive);
            ka.mat.emissiveIntensity = ka.baseEmissiveIntensity ?? 0;
          }
        }
      }

      // 2. Typing sequence ("raj aryan") driving physical character hands + keys
      const typeStart = 1.25;
      const charInterval = 0.13;
      let typedCount = 0;
      if (elapsed > typeStart) {
        typedCount = Math.min(
          TYPED_WORD.length,
          Math.floor((elapsed - typeStart) / charInterval) + 1
        );
      }

      while (lastTypedCount < typedCount) {
        const ch = TYPED_WORD[lastTypedCount];
        const mapEntry = CHAR_TO_KEY[ch];
        if (mapEntry) {
          const anim = keyMap.get(mapEntry.key);
          if (anim) anim.pressStrength = 1.0;
          if (mapEntry.hand === "L") leftStrike = 1.0;
          else rightStrike = 1.0;
        }
        lastTypedCount++;
      }

      leftStrike = Math.max(0, leftStrike - dt * 6.5);
      rightStrike = Math.max(0, rightStrike - dt * 6.5);

      // Character animation: poised hands during explosion -> active typing + monitor glance
      const readyBlend = THREE.MathUtils.clamp((elapsed - 0.8) / 0.45, 0, 1);
      const poiseLift = (1 - readyBlend) * 0.28;

      if (torsoObj) {
        torsoObj.rotation.x =
          torsoBaseRotX - (1 - readyBlend) * 0.12 + Math.sin(elapsed * 2.5) * 0.02;
      }
      if (headObj) {
        // Look down slightly toward keys while starting, then lift cleanly toward monitor
        const glanceMonitor = THREE.MathUtils.clamp((elapsed - 1.55) / 0.7, 0, 1);
        headObj.rotation.x =
          headBaseRotX - 0.08 * (1 - glanceMonitor) + Math.sin(elapsed * 3.8) * 0.025;
        headObj.rotation.y = headBaseRotY + Math.sin(elapsed * 2.1) * 0.04;
      }
      if (forearmL && handL) {
        forearmL.rotation.x =
          forearmLBaseRotX + poiseLift - leftStrike * 0.16;
        handL.rotation.x = handLBaseRotX - leftStrike * 0.22;
      }
      if (forearmR && handR) {
        forearmR.rotation.x =
          forearmRBaseRotX + poiseLift - rightStrike * 0.16;
        handR.rotation.x = handRBaseRotX - rightStrike * 0.22;
      }
      if (haloObj) {
        haloObj.rotation.y = elapsed * 1.1;
        haloObj.rotation.z = haloBaseRotZ + Math.sin(elapsed * 1.5) * 0.08;
      }
      if (jarvisObj) {
        jarvisObj.position.y = jarvisBaseY + Math.sin(elapsed * 2.8) * 0.01;
      }

      const launching = elapsed > 2.5;
      const zoomT = THREE.MathUtils.clamp((elapsed - 2.65) / 1.15, 0, 1);
      const zoomEase =
        zoomT < 0.5
          ? 4 * zoomT * zoomT * zoomT
          : 1 - Math.pow(-2 * zoomT + 2, 3) / 2;

      const cursorBlink = Math.floor(elapsed * 3.5) % 2 === 0;
      drawMonitorFrame(typedCount, cursorBlink, launching, zoomEase);

      // 3. Three-stage smooth cinematic camera trajectory
      const curLook = new THREE.Vector3();
      if (elapsed <= 2.65) {
        const pullT = THREE.MathUtils.clamp((elapsed - 0.95) / 1.45, 0, 1);
        const pullEase = 1 - Math.pow(1 - pullT, 3);
        camera.position.lerpVectors(camPosA, camPosB, pullEase);
        curLook.lerpVectors(camLookA, camLookB, pullEase);
      } else {
        liveCamC.copy(screenObjPos).addScaledVector(screenNormal, 0.58);
        liveLookC.copy(screenObjPos).addScaledVector(screenNormal, -0.2);
        camera.position.lerpVectors(camPosB, liveCamC, zoomEase);
        curLook.lerpVectors(camLookB, liveLookC, zoomEase);
      }
      camera.lookAt(curLook);

      if (elapsed >= 3.82) {
        finishIntro();
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.body.style.overflow = prevOverflow;

      screenTexture.dispose();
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
  }, [visible]);

  const handleSkip = () => {
    setExiting(true);
    setTimeout(() => setVisible(false), 320);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1, scale: 1 }}
          animate={
            exiting ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }
          }
          exit={{ opacity: 0 }}
          transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[70] bg-[#07080A] flex items-center justify-center overflow-hidden"
          role="dialog"
          aria-modal="true"
          aria-label="3D Studio keyboard intro animation"
        >
          <div ref={containerRef} className="w-full h-full" />

          <button
            type="button"
            onClick={handleSkip}
            data-cursor="SKIP"
            className="absolute bottom-7 right-7 inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/15 bg-black/55 backdrop-blur-md text-xs font-mono text-white/80 hover:text-white hover:border-[#FF5226] transition-colors cursor-pointer"
          >
            <span>Skip</span>
            <FastForward className="w-3.5 h-3.5 text-[#FF5226]" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
