"use client";
import { chime } from "./Sound";

import { useEffect, useRef } from "react";
import * as THREE from "three";
import { warmStudio } from "./studioWarmup";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { gsap } from "gsap";

interface IntroToken {
  text: string;
  color: string;
}

const INTRO_CODE_LINES: IntroToken[][] = [
  [
    { text: "const ", color: "#FF5226" },
    { text: "studio", color: "#F4F1EA" },
    { text: " = ", color: "#A6ACBE" },
    { text: "buildPortfolio", color: "#FF5226" },
    { text: "(", color: "#F4F1EA" },
    { text: '"Raj"', color: "#10B981" },
    { text: ");", color: "#F4F1EA" },
  ],
  [
    { text: "await ", color: "#FF5226" },
    { text: "studio.", color: "#F4F1EA" },
    { text: "compile", color: "#F4F1EA" },
    { text: "({ ai: ", color: "#A6ACBE" },
    { text: "true", color: "#FF5226" },
    { text: ", fps: ", color: "#A6ACBE" },
    { text: "60", color: "#FF5226" },
    { text: " });", color: "#F4F1EA" },
  ],
  [
    { text: "studio.", color: "#F4F1EA" },
    { text: "launch", color: "#10B981" },
    { text: "();", color: "#F4F1EA" },
  ],
];

const INTRO_FULL_TEXT = INTRO_CODE_LINES.map((line) =>
  line.map((t) => t.text).join(""),
).join("");

// Maps characters to procedural keycap names and which hand strikes them
const CHAR_TO_KEY: Record<string, { key: string; hand: "L" | "R" }> = {
  c: { key: "Key_3_3", hand: "L" },
  o: { key: "Key_1_8", hand: "R" },
  n: { key: "Key_3_6", hand: "R" },
  s: { key: "Key_2_2", hand: "L" },
  t: { key: "Key_1_5", hand: "L" },
  u: { key: "Key_1_7", hand: "R" },
  d: { key: "Key_2_3", hand: "L" },
  i: { key: "Key_1_8", hand: "R" },
  b: { key: "Key_3_5", hand: "L" },
  l: { key: "Key_2_8", hand: "R" },
  p: { key: "Key_1_9", hand: "R" },
  r: { key: "Key_1_4", hand: "L" },
  a: { key: "Key_2_1", hand: "L" },
  j: { key: "Key_2_7", hand: "R" },
  e: { key: "Key_1_3", hand: "L" },
  w: { key: "Key_1_2", hand: "L" },
  m: { key: "Key_3_7", hand: "R" },
  f: { key: "Key_2_4", hand: "L" },
  g: { key: "Key_2_5", hand: "L" },
  h: { key: "Key_2_6", hand: "R" },
  " ": { key: "Key_4_3", hand: "R" },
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

export default function CinematicIntro3D({ finish }: { finish: () => void }) {
  const containerRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    const surface = document.createElement("canvas");
    if (!surface.getContext("webgl2", { antialias: true })) {
      finish();
      return;
    }
    surface.addEventListener("webglcontextlost", finish);
    const overlay = container.parentElement!;
    const label = overlay.querySelector("#shot-label")!;
    const compact = matchMedia("(pointer:coarse), (max-width:760px)").matches;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const renderer = new THREE.WebGLRenderer({
      canvas: surface,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance",
    });
    renderer.setPixelRatio(
      Math.min(window.devicePixelRatio, compact ? 1.25 : 1.6),
    );
    renderer.setSize(width, height);
    renderer.setClearColor(0x07080a, 1);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x07080a);
    scene.fog = new THREE.FogExp2(0x07080a, 0.06);

    const pmrem = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmrem.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    scene.environmentIntensity = 0.34;
    roomEnv.dispose();

    const camera = new THREE.PerspectiveCamera(38, width / height, 0.05, 40);
    // Start framing keyboard + typing character hands close-up from front-right
    const camPosA = new THREE.Vector3(0.48, 0.52, 0.87);
    const camLookA = new THREE.Vector3(0, 0.06, 0.2);
    // Pull back to showcase seated character typing + live glowing MonitorScreen
    const camPosB = new THREE.Vector3(1.56, 1.02, 2.32);
    const camLookB = new THREE.Vector3(-0.04, 0.34, -0.05);

    camera.position.copy(camPosA);
    camera.lookAt(camLookA);

    const hemi = new THREE.HemisphereLight(0xdbeafe, 0x16181d, 0.75);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xffe8dd, 1.25);
    keyLight.position.set(2.4, 3.3, 2.9);
    keyLight.castShadow = true;
    keyLight.shadow.mapSize.set(compact ? 512 : 1024, compact ? 512 : 1024);
    keyLight.shadow.bias = -0.0005;
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xff6120, 4.2);
    rimLight.position.set(-2.6, 2.3, -2.1);
    scene.add(rimLight);

    const fillLight = new THREE.DirectionalLight(0x5988ff, 2.75);
    fillLight.position.set(-2.2, 1.4, 2.2);
    scene.add(fillLight);
    const blue = new THREE.PointLight(0x448aff, 0.7, 1.6);
    blue.position.set(0.05, 0.46, -0.16);
    scene.add(blue);
    const amber = new THREE.PointLight(0xff540e, 0.75, 1.56);
    amber.position.set(0.69, 0.24, 0.32);
    scene.add(amber);

    // Dynamic OLED Monitor CanvasTexture: types code -> pointer moves & clicks ▶ RUN -> launches portfolio
    // Bake the monitor once. Each row is one 1024x400 editor state.
    // The final 48px strip holds the pointer sprite.
    const screenCanvas = document.createElement("canvas");
    const w = 1024,
      h = 400;
    screenCanvas.width = w;
    screenCanvas.height = 2048;
    const sctx = screenCanvas.getContext("2d");
    const screenTexture = new THREE.CanvasTexture(screenCanvas);
    screenTexture.colorSpace = THREE.SRGBColorSpace;
    const caretPositions = [new THREE.Vector2(96, 132)];
    const drawPanel = (panel: number) => {
      if (!sctx) return;
      const runClicked = panel === 3;
      const isHoveringBtn = panel === 2;
      sctx.save();
      sctx.translate(0, panel * h);
      sctx.beginPath();
      sctx.rect(0, 0, w, h);
      sctx.clip();
      const bgGrad = sctx.createRadialGradient(
        w * 0.5,
        h * 0.45,
        30,
        w * 0.5,
        h * 0.5,
        w * 0.78,
      );
      bgGrad.addColorStop(0, "#121521");
      bgGrad.addColorStop(1, "#07080D");
      sctx.fillStyle = bgGrad;
      sctx.fillRect(0, 0, w, h);

      // Subtle architectural grid
      sctx.strokeStyle = "rgba(167, 139, 250, 0.05)";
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

      // Top IDE Toolbar
      sctx.fillStyle = "rgba(20, 24, 36, 0.92)";
      sctx.fillRect(0, 0, w, 58);
      sctx.strokeStyle = "rgba(255, 255, 255, 0.08)";
      sctx.beginPath();
      sctx.moveTo(0, 58);
      sctx.lineTo(w, 58);
      sctx.stroke();

      // Traffic dots
      const dots = ["#FF5226", "#565C6E", "#10B981"];
      dots.forEach((c, idx) => {
        sctx.fillStyle = c;
        sctx.beginPath();
        sctx.arc(36 + idx * 24, 29, 7, 0, Math.PI * 2);
        sctx.fill();
      });

      sctx.fillStyle = "rgba(244, 241, 234, 0.78)";
      sctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      sctx.textAlign = "left";
      sctx.fillText("studio.boot.ts — RAJ.DEV", 122, 35);

      // ▶ RUN button in IDE top-right
      const btnX = w - 196;
      const btnY = 10;
      const btnW = 166;
      const btnH = 38;

      sctx.save();
      if (runClicked) {
        sctx.fillStyle = "#10B981";
        sctx.shadowColor = "rgba(16, 185, 129, 0.65)";
        sctx.shadowBlur = 22;
      } else if (isHoveringBtn) {
        sctx.fillStyle = "#FF5226";
        sctx.shadowColor = "rgba(255, 82, 38, 0.6)";
        sctx.shadowBlur = 18;
      } else {
        sctx.fillStyle = "rgba(255, 82, 38, 0.16)";
      }
      sctx.beginPath();
      sctx.roundRect(btnX, btnY, btnW, btnH, 19);
      sctx.fill();
      sctx.strokeStyle = runClicked ? "#10B981" : "#FF5226";
      sctx.lineWidth = 2;
      sctx.stroke();
      sctx.restore();

      sctx.fillStyle = runClicked || isHoveringBtn ? "#07080A" : "#F4F1EA";
      sctx.font = "700 17px ui-monospace, SFMono-Regular, Menlo, monospace";
      sctx.textAlign = "center";
      sctx.fillText(
        runClicked ? "● RUNNING" : "▶ RUN",
        btnX + btnW / 2,
        btnY + 25,
      );

      // Live syntax-highlighted typed code lines
      sctx.textAlign = "left";
      sctx.font = "600 28px ui-monospace, SFMono-Regular, Menlo, monospace";
      INTRO_CODE_LINES.forEach((line, row) => {
        const y = 132 + row * 62;
        sctx.fillStyle = "rgba(244, 241, 234, 0.3)";
        sctx.fillText("0" + (row + 1), 34, y);
        if (panel === 0) return;
        let x = 96;
        for (const tok of line) {
          sctx.fillStyle = tok.color;
          sctx.fillText(tok.text, x, y);
          const width = sctx.measureText(tok.text).width;
          if (panel === 1) {
            for (let i = 1; i <= tok.text.length; i++)
              caretPositions.push(
                new THREE.Vector2(x + (width * i) / tok.text.length, y),
              );
          }
          x += width;
        }
      });

      // Bottom status bar
      sctx.font = "600 18px ui-monospace, SFMono-Regular, Menlo, monospace";
      if (runClicked) {
        sctx.fillStyle = "#10B981";
        sctx.fillText(
          "✓ BUILD PASSED (0ms) — OPENING PORTFOLIO...",
          34,
          h - 34,
        );
      } else if (panel === 2) {
        sctx.fillStyle = "#FF5226";
        sctx.fillText("→ EXECUTING studio.launch() ...", 34, h - 34);
      } else {
        sctx.fillStyle = "rgba(244, 241, 234, 0.52)";
        sctx.fillText("TYPING SOURCE CODE...", 34, h - 34);
      }

      if (runClicked) {
        sctx.strokeStyle = "#FF5226";
        sctx.lineWidth = 3;
        sctx.beginPath();
        sctx.arc(btnX + btnW * 0.52, btnY + btnH * 0.55, 24, 0, Math.PI * 2);
        sctx.stroke();
      }
      if (panel === 4) {
        sctx.fillStyle = "#0b0c10";
        sctx.fillRect(0, 0, w, h);
        sctx.font = "italic 900 92px Arial";
        sctx.textAlign = "center";
        sctx.fillStyle = "#fffaf3";
        sctx.fillText("RA", w / 2 - 7, h / 2 + 32);
        sctx.fillStyle = "#ff6025";
        sctx.beginPath();
        sctx.arc(w / 2 + 67, h / 2 + 24, 9, 0, Math.PI * 2);
        sctx.fill();
      }
      sctx.restore();
    };
    for (let panel = 0; panel < 5; panel++) drawPanel(panel);
    if (sctx) {
      sctx.save();
      sctx.translate(6, 2006);
      sctx.fillStyle = "#FF5226";
      sctx.strokeStyle = "#07080A";
      sctx.lineWidth = 2.5;
      sctx.beginPath();
      sctx.moveTo(0, 0);
      sctx.lineTo(22, 13);
      sctx.lineTo(12, 16);
      sctx.lineTo(8, 26);
      sctx.closePath();
      sctx.fill();
      sctx.stroke();
      sctx.restore();
    }
    const monitor = {
      atlas: { value: screenTexture },
      caret: { value: caretPositions[0] },
      blink: { value: false },
      pointer: { value: new THREE.Vector2() },
      phase: { value: 0 },
      fade: { value: 0 },
      markScale: { value: 1 },
    };

    // 3D click ripple ring above SculptedMouse when clicking Run
    const clickRingGeo = new THREE.RingGeometry(0.055, 0.082, 36);
    const clickRingMat = new THREE.MeshBasicMaterial({
      color: 0xff5226,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const mouseClickRing = new THREE.Mesh(clickRingGeo, clickRingMat);
    mouseClickRing.rotation.x = -Math.PI / 2;
    mouseClickRing.position.set(0.42, 0.06, 0.24);
    scene.add(mouseClickRing);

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
    let shoulderR: THREE.Object3D | undefined;
    let mouseObj: THREE.Object3D | undefined;
    let forearmLBaseRotX = 0;
    let forearmRBaseRotX = 0;
    let forearmRBaseRotY = 0;
    let shoulderRBaseRotY = 0;
    let handLBaseRotX = 0;
    let handRBaseRotX = 0;
    let mouseBaseY = 0;
    let haloObj: THREE.Object3D | undefined;
    let haloBaseRotZ = 0;
    let jarvisObj: THREE.Object3D | undefined;
    let jarvisBaseY = 0;

    let readyToAnimate = false;
    let disposed = false;
    const shot = { time: 0, pull: 0, zoom: 0 };
    const timeline = gsap.timeline({ paused: true, onComplete: finish });
    timeline
      .to(shot, { time: 4.55, duration: 4.55, ease: "none" }, 0)
      .to(surface, { opacity: 1, duration: 0.24 }, 0)
      .to(".film-progress", { scaleX: 1, ease: "none", duration: 4.55 }, 0)
      .to(shot, { pull: 1, duration: 2.35, ease: "power2.inOut" }, 0.36)
      .call(
        () => {
          label.textContent = "02  /  BUILD";
        },
        [],
        1.42,
      )
      .call(
        () => {
          label.textContent = "03  /  LAUNCH";
        },
        [],
        3.07,
      )
      .to(shot, { zoom: 1, duration: 1.21, ease: "power2.inOut" }, 3.24)
      .to(
        ".film-info,.film-index,.film-progress",
        { opacity: 0, duration: 0.3 },
        3.85,
      )
      .to(
        overlay,
        { scale: 1.5, opacity: 0, duration: 0.54, ease: "power3.inOut" },
        4.21,
      )
      .from(
        ".intro-copy strong,.intro-copy em",
        {
          y: 75,
          rotation: 4,
          opacity: 0,
          stagger: 0.115,
          duration: 0.88,
          ease: "power4.out",
          clearProps: "all",
        },
        4.41,
      )
      .from(
        ".viewport",
        {
          scale: 0.66,
          xPercent: 12,
          opacity: 0,
          duration: 1.15,
          ease: "power4.out",
          clearProps: "transform,opacity",
        },
        4.35,
      )
      .from(
        ".mast-row,.availability,.intro h2,.intro-copy p,.hero-actions,.socials,.deck,.replay",
        {
          opacity: 0,
          y: 20,
          stagger: 0.053,
          duration: 0.58,
          clearProps: "transform,opacity",
        },
        4.6,
      )
      .call(
        () => {
          overlay.style.pointerEvents = "none";
          document.documentElement.classList.remove("in-film");
          document.getElementById("portfolio-page")?.removeAttribute("inert");
        },
        [],
        4.23,
      );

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
                Math.cos(r * 2.1 + c) * 0.032,
              );
              const explodeRot = new THREE.Euler(
                Math.sin(c + r) * 0.28,
                Math.cos(c * 1.3) * 0.3,
                Math.sin(r * 1.9) * 0.22,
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
                anim.baseRot.z + explodeRot.z,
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
        shoulderR = gltf.scene.getObjectByName("DevShoulderR") || undefined;
        mouseObj = gltf.scene.getObjectByName("SculptedMouse") || undefined;
        haloObj = gltf.scene.getObjectByName("VisionOrbitHalo") || undefined;
        jarvisObj = gltf.scene.getObjectByName("JarvisBody") || undefined;

        if (torsoObj) torsoBaseRotX = torsoObj.rotation.x;
        if (headObj) {
          headBaseRotX = headObj.rotation.x;
          headBaseRotY = headObj.rotation.y;
        }
        if (forearmL) forearmLBaseRotX = forearmL.rotation.x;
        if (forearmR) {
          forearmRBaseRotX = forearmR.rotation.x;
          forearmRBaseRotY = forearmR.rotation.y;
        }
        if (shoulderR) shoulderRBaseRotY = shoulderR.rotation.y;
        if (handL) handLBaseRotX = handL.rotation.x;
        if (handR) handRBaseRotX = handR.rotation.x;
        if (mouseObj) mouseBaseY = mouseObj.position.y;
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
          const planeMat = new THREE.ShaderMaterial({
            uniforms: monitor,
            toneMapped: false,
            vertexShader: `
              varying vec2 vUv;
              void main(){
                vUv=uv;
                gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
              }`,
            fragmentShader: `
              varying vec2 vUv;
              uniform sampler2D atlas;
              uniform vec2 caret, pointer;
              uniform bool blink;
              uniform float phase, fade, markScale;
              vec2 coord(vec2 p){
                return vec2(p.x/1024.,1.-p.y/2048.);
              }
              void main(){
                vec2 p=vec2(vUv.x,1.-vUv.y)*vec2(1024.,400.);
                // Fetch both fixed UVs before masking, keeping mip derivatives continuous.
                vec3 base=texture2D(atlas,coord(p)).rgb;
                vec3 code=texture2D(atlas,coord(p+vec2(0.,400.*max(1.,phase)))).rgb;
                vec2 d=p-caret;
                bool hidden=d.y>22. || (d.y > -36. && d.x>=0.);
                vec3 color=phase==0. && hidden ? base : code;
                if(blink && d.x>6. && d.x<12. && d.y > -26. && d.y<8.)
                  color=vec3(1.,.085,.019);
                vec2 sprite=p-pointer+6.;
                vec4 arrow=texture2D(atlas,coord(vec2(0.,2000.)+clamp(sprite,vec2(1.),vec2(37.))));
                if(phase>0. && all(greaterThan(sprite,vec2(0.))) && all(lessThan(sprite,vec2(38.))))
                  color=mix(color,arrow.rgb,arrow.a);
                vec2 logo=clamp((p-vec2(512.,200.))/markScale+vec2(512.,200.),vec2(16.),vec2(1008.,384.));
                vec3 brand=texture2D(atlas,coord(logo+vec2(0.,1600.))).rgb;
                gl_FragColor=vec4(mix(color,brand,fade),1.);
                #include <colorspace_fragment>
              }`,
          });
          const overlayPlane = new THREE.Mesh(planeGeo, planeMat);
          overlayPlane.position.set(0, 0, 0.013);
          monitorScreen.add(overlayPlane);
        }

        scene.add(gltf.scene);
        // Prime the full desk before the moving close-up. Otherwise Safari
        // compiles the screen and character materials mid camera move.
        camera.position.copy(camPosB);
        camera.lookAt(camLookB);
        warmStudio(renderer, scene, camera);
        readyToAnimate = true;
        timeline.play();
      },
      undefined,
      () => {
        if (!disposed) finish();
      },
    );
    let renderWidth = width,
      renderHeight = height;
    const ro = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = Math.max(1, Math.round(entry.contentRect.width));
        const h = Math.max(1, Math.round(entry.contentRect.height));
        if (renderWidth === w && renderHeight === h) continue;
        renderWidth = w;
        renderHeight = h;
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
      if (shot.time >= 4.55) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      if (!readyToAnimate) return;
      if (elapsed < 3.07 && shot.time >= 3.07) chime("launch");
      elapsed = shot.time;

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
          ka.basePos.z + ka.explodeOffset.z * factor,
        );
        ka.mesh.rotation.set(
          ka.baseRot.x + ka.explodeRot.x * factor,
          ka.baseRot.y + ka.explodeRot.y * factor,
          ka.baseRot.z + ka.explodeRot.z * factor,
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

      // 2. Typing multi-line code snippet -> right hand moves mouse -> clicks ▶ RUN -> camera zooms in
      const typeStart = 0.95;
      const typeDuration = 1.55;
      const totalChars = INTRO_FULL_TEXT.length;
      let typedCount = 0;
      if (elapsed > typeStart) {
        const typeFrac = THREE.MathUtils.clamp(
          (elapsed - typeStart) / typeDuration,
          0,
          1,
        );
        typedCount = Math.floor(typeFrac * totalChars);
      }

      if (
        typedCount > lastTypedCount &&
        Math.floor(typedCount / 7) !== Math.floor(lastTypedCount / 7)
      )
        chime("typing");
      while (lastTypedCount < typedCount) {
        const ch = (INTRO_FULL_TEXT[lastTypedCount] || " ").toLowerCase();
        const mapEntry = CHAR_TO_KEY[ch] ?? {
          key: lastTypedCount % 2 === 0 ? "Key_2_3" : "Key_2_7",
          hand: lastTypedCount % 2 === 0 ? "L" : "R",
        };
        const anim = keyMap.get(mapEntry.key);
        if (anim) anim.pressStrength = 1.0;
        if (mapEntry.hand === "L") leftStrike = 1.0;
        else rightStrike = 1.0;
        lastTypedCount++;
      }

      leftStrike = Math.max(0, leftStrike - dt * 6.5);
      rightStrike = Math.max(0, rightStrike - dt * 6.5);

      const moveT = THREE.MathUtils.clamp((elapsed - 2.52) / 0.55, 0, 1);
      const runClicked = elapsed >= 3.07;
      const clickAge = Math.max(0, elapsed - 3.07);

      // Character animation: poised -> typing -> reaching mouse & clicking Run
      const readyBlend = THREE.MathUtils.clamp((elapsed - 0.72) / 0.4, 0, 1);
      const poiseLift = (1 - readyBlend) * 0.28;
      const mouseReach =
        moveT * (runClicked ? Math.max(0.65, 1 - clickAge * 0.4) : 1);
      const mousePress =
        runClicked && clickAge < 0.22
          ? Math.sin((clickAge / 0.22) * Math.PI)
          : 0;

      if (torsoObj) {
        torsoObj.rotation.x =
          torsoBaseRotX -
          (1 - readyBlend) * 0.12 +
          Math.sin(elapsed * 2.5) * 0.02;
      }
      if (headObj) {
        const glanceMonitor = THREE.MathUtils.clamp(
          (elapsed - 1.35) / 0.65,
          0,
          1,
        );
        headObj.rotation.x =
          headBaseRotX -
          0.08 * (1 - glanceMonitor) +
          Math.sin(elapsed * 3.8) * 0.025;
        headObj.rotation.y = headBaseRotY + Math.sin(elapsed * 2.1) * 0.04;
      }
      if (forearmL && handL) {
        forearmL.rotation.x = forearmLBaseRotX + poiseLift - leftStrike * 0.16;
        handL.rotation.x = handLBaseRotX - leftStrike * 0.22;
      }
      if (shoulderR) {
        shoulderR.rotation.y = shoulderRBaseRotY - mouseReach * 0.24;
      }
      if (forearmR && handR) {
        forearmR.rotation.x =
          forearmRBaseRotX + poiseLift - rightStrike * 0.16 - mouseReach * 0.06;
        forearmR.rotation.y = forearmRBaseRotY - mouseReach * 0.28;
        handR.rotation.x =
          handRBaseRotX - rightStrike * 0.22 - mousePress * 0.26;
      }
      if (mouseObj) {
        mouseObj.position.y = mouseBaseY - mousePress * 0.008;
      }
      if (runClicked && clickAge < 0.65) {
        const ringT = clickAge / 0.65;
        mouseClickRing.scale.setScalar(1 + ringT * 3.2);
        clickRingMat.opacity = (1 - ringT) * 0.9;
      } else {
        clickRingMat.opacity = 0;
      }
      if (haloObj) {
        haloObj.rotation.y = elapsed * 1.1;
        haloObj.rotation.z = haloBaseRotZ + Math.sin(elapsed * 1.5) * 0.08;
      }
      if (jarvisObj) {
        jarvisObj.position.y = jarvisBaseY + Math.sin(elapsed * 2.8) * 0.01;
      }

      const zoomEase = shot.zoom;
      const cursorBlink = Math.floor(elapsed * 3.5) % 2 === 0;
      const caret = caretPositions[typedCount] ?? caretPositions[0];
      monitor.caret.value = caret;
      monitor.blink.value = cursorBlink && moveT === 0;
      monitor.phase.value = runClicked
        ? 3
        : moveT > 0.75
          ? 2
          : moveT > 0
            ? 1
            : 0;
      const moveEase = 1 - (1 - moveT) ** 3;
      monitor.pointer.value.set(
        THREE.MathUtils.lerp(caret.x + 20, w - 196 + 166 * 0.52, moveEase),
        THREE.MathUtils.lerp(caret.y, 10 + 38 * 0.55, moveEase),
      );
      monitor.fade.value = THREE.MathUtils.clamp((zoomEase - 0.04) * 4, 0, 1);
      monitor.markScale.value = Math.max(
        0.1,
        Math.min(1, camera.aspect * 1.43),
      );

      const portrait = Math.max(0, 1 - camera.aspect);
      camPosB.set(
        1.56 + portrait * 3.9,
        1.02 + portrait * 1.4,
        2.32 + portrait * 5.1,
      );
      camLookB.set(
        -0.04 + portrait * 0.2,
        0.34 - portrait * 0.25,
        -0.05 + portrait * 0.36,
      );
      camera.position.lerpVectors(camPosA, camPosB, shot.pull);
      camera.position.x += Math.sin(shot.pull * Math.PI) * 0.43;
      const look = liveLookC.lerpVectors(camLookA, camLookB, shot.pull);
      liveCamC
        .copy(screenObjPos)
        .addScaledVector(screenNormal, Math.min(0.44, 0.64 / camera.aspect));
      camera.position.lerp(liveCamC, zoomEase);
      look.lerp(screenObjPos, zoomEase);
      camera.lookAt(look);
      camera.rotateZ((1 - shot.pull) * -0.08);
      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      timeline.revert();
      surface.removeEventListener("webglcontextlost", finish);
      keyLight.shadow.dispose();

      screenTexture.dispose();
      scene.traverse((obj) => {
        const mesh = obj as THREE.Mesh;
        if (mesh.geometry) mesh.geometry.dispose();
        if (mesh.material) {
          const mats = Array.isArray(mesh.material)
            ? mesh.material
            : [mesh.material];
          mats.forEach((m) => m.dispose());
        }
      });
      envTarget.dispose();
      pmrem.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [finish]);
  return <div ref={containerRef} className="film-canvas" />;
}
