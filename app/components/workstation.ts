import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";

export function mount(canvas: HTMLCanvasElement, ready: () => void) {
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    preserveDrawingBuffer: true,
  });
  const scene = new T.Scene(),
    camera = new T.OrthographicCamera(-3, 3, 2.5, -2.5, 0.1, 60);
  camera.position.set(0, 5.6, 16);
  camera.lookAt(0, 0, 0);
  const desk = new T.Group();
  scene.add(desk);
  desk.position.set(-0.13, -1.47, -0.42);
  const sun = new T.DirectionalLight(0xfff6e8, 1.94);
  sun.position.set(-4, 7, 4);
  const rim = new T.DirectionalLight(0xfff4dc, 1.2);
  rim.position.set(3, 5, -4);
  scene.add(sun, rim, new T.HemisphereLight(0xfffaff, 0x988a77, 1.44));
  const cream = 0xe4dbca,
    edge = 0xb8af9d,
    ivory = 0xf4ebda,
    orange = 0xff5318,
    ink = 0x232420;
  const mats = new Map<number, T.MeshStandardMaterial>();
  function material(color: number) {
    if (!mats.has(color))
      mats.set(color, new T.MeshStandardMaterial({ color, roughness: 0.62 }));
    return mats.get(color)!;
  }
  const forms = new Map<string, T.BufferGeometry>();
  function mesh(
    geo: T.BufferGeometry,
    mat: T.Material,
    x: number,
    y: number,
    z: number,
    parent = desk,
  ) {
    const m = new T.Mesh(geo, mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }
  function box(
    w: number,
    h: number,
    d: number,
    x: number,
    y: number,
    z: number,
    color: number,
    r = 0.025,
    parent = desk,
  ) {
    const key = [w, h, d, r].join();
    if (!forms.has(key))
      forms.set(
        key,
        r
          ? new RoundedBoxGeometry(w, h, d, r > 0.08 ? 5 : 2, r)
          : new T.BoxGeometry(w, h, d),
      );
    return mesh(forms.get(key)!, material(color), x, y, z, parent);
  }
  function cord(points: number[][], radius: number, color: number) {
    const path = new T.CatmullRomCurve3(
      points.map(([x, y, z]) => new T.Vector3(x, y, z)),
    );
    mesh(
      new T.TubeGeometry(path, 96, radius, 10, false),
      material(color),
      0,
      0,
      0,
    );
  }
  const grad = document.createElement("canvas");
  grad.width = grad.height = 256;
  const ctx = grad.getContext("2d")!,
    shade = ctx.createRadialGradient(128, 128, 0, 128, 128, 128);
  shade.addColorStop(0, "#201609dc");
  shade.addColorStop(0.56, "#25180875");
  shade.addColorStop(1, "#25180800");
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 256, 256);
  const shadowMap = new T.CanvasTexture(grad);
  function shadow(x: number, z: number, w: number, d: number, opacity: number) {
    mesh(
      new T.PlaneGeometry(w, d),
      new T.MeshBasicMaterial({
        map: shadowMap,
        transparent: true,
        opacity,
        depthWrite: false,
      }),
      x,
      0.002,
      z,
    ).rotation.x = -Math.PI / 2;
  }
  shadow(1.86, -1.14, 1.8, 1.5, 0.6);
  shadow(0.26, 0.15, 5.8, 4.2, 0.53);
  shadow(0, 0, 3.95, 3.05, 0.96);
  shadow(-0.06, 1.98, 4.45, 1.72, 0.75);
  shadow(2.04, 1.66, 1.34, 1.5, 0.64);
  // Moulded case, vents and recessed drive
  box(2.55, 0.25, 1.84, 0, 0.16, 0, 0x88806f, 0.09);
  box(2.79, 0.56, 2.03, 0, 0.5, 0, cream, 0.1);
  box(2.7, 0.05, 1.96, 0, 0.788, 0, 0x786f60, 0.015);
  box(2.82, 2.25, 1.92, 0, 1.92, -0.13, 0xd1c7b5, 0.17);
  box(2.84, 2.32, 0.52, 0, 1.94, 0.82, 0x837b6c, 0.125);
  box(2.9, 2.37, 0.52, 0, 1.94, 0.88, cream, 0.14);
  box(2.53, 1.88, 0.18, 0, 2.026, 1.112, 0xa59b87, 0.09);
  box(2.415, 1.802, 0.16, 0, 2.026, 1.161, 0x252725, 0.08);
  for (let i = 0; i < 13; i++) {
    box(0.024, 0.54, 0.045, 1.405, 2.48, 0.32 - i * 0.086, 0x655f54, 0.012);
    box(0.025, 0.165, 0.044, 1.39, 0.49, 0.3 - i * 0.084, 0x655f54, 0.01);
  }
  for (let i = 0; i < 17; i++)
    box(0.049, 0.012, 0.58, -0.72 + i * 0.09, 3.047, -0.48, 0x81796d, 0.006);
  for (let i = 0; i < 8; i++)
    box(0.043, 0.185, 0.019, -1.14 + i * 0.076, 0.51, 1.018, ink, 0.008);
  box(1.15, 0.107, 0.024, 0.54, 0.535, 1.018, 0x645c52);
  box(1.055, 0.057, 0.026, 0.54, 0.536, 1.026, ink);
  box(0.22, 0.086, 0.06, 1.01, 0.37, 1.035, orange);
  box(0.135, 0.135, 0.042, -1.12, 0.942, 1.15, orange);
  for (let i = 0; i < 3; i++)
    box(0.032, 0.095, 0.02, -0.96 + i * 0.057, 0.94, 1.145, 0x655d51, 0.004);
  box(0.135, 0.054, 0.038, 1.09, 0.927, 1.148, 0x3a392f);
  box(0.083, 0.027, 0.039, 1.09, 0.927, 1.155, 0xb8f643);
  // Raster screen
  const display = document.createElement("canvas");
  display.width = 640;
  display.height = 480;
  const c = display.getContext("2d")!,
    tex = new T.CanvasTexture(display);
  tex.colorSpace = T.SRGBColorSpace;
  const panel = mesh(
    new T.PlaneGeometry(2.25, 1.66),
    new T.MeshBasicMaterial({ map: tex }),
    0,
    2.025,
    1.245,
  );
  const bezel = new T.PlaneGeometry(2.25, 1.66, 32, 24);
  panel.geometry.dispose();
  panel.geometry = bezel;
  const v = bezel.attributes.position;
  for (let i = 0; i < v.count; i++) {
    const x = v.getX(i),
      y = v.getY(i),
      a = x / 1.125,
      b = y / 0.83;
    v.setXYZ(
      i,
      x * (1 - 0.04 * b ** 8),
      y * (1 - 0.038 * a ** 8),
      0.078 * (1 - a * a) * (1 - b * b),
    );
  }
  function draw(mode: number) {
    const glow = c.createRadialGradient(300, 222, 24, 320, 232, 370);
    glow.addColorStop(0, "#303531");
    glow.addColorStop(1, "#111716");
    c.fillStyle = glow;
    c.fillRect(0, 0, 640, 480);
    c.fillStyle = "#ff783b";
    c.shadowColor = "#ff591c";
    c.shadowBlur = 15;
    const tiles = [
      [
        "00100000100",
        "00010001000",
        "00111111100",
        "01111111110",
        "11111111111",
        "11001110011",
        "11001110011",
        "11111111111",
        "01111111110",
        "00100000100",
        "01000000010",
      ],
      [
        "00000000000",
        "01110001110",
        "11111011111",
        "11111111111",
        "11111111111",
        "01111111110",
        "00111111100",
        "00011111000",
        "00001110000",
        "00000100000",
      ],
      [
        "00000100000",
        "00001110000",
        "00011111000",
        "00010101000",
        "00011111000",
        "00111111100",
        "01111111110",
        "11011111011",
        "00001010000",
        "00010100000",
      ],
    ][mode];
    tiles.forEach((row, y) =>
      Array.from(row).forEach((cell, x) => {
        if (cell === "1") c.fillRect(199 + x * 22, 72 + y * 22, 22, 22);
      }),
    );
    c.fillStyle = "#ffe4b2";
    for (const [x, y] of [
      [121, 166],
      [508, 253],
      [482, 103],
      [148, 291],
    ]) {
      c.fillRect(x - 12, y - 3, 24, 6);
      c.fillRect(x - 3, y - 12, 6, 24);
    }
    c.font = "bold 41px monospace";
    c.textAlign = "center";
    c.fillText(
      ["HELLO, WORLD!", "MADE WITH LOVE", "LET’S BUILD!"][mode],
      320,
      393,
    );
    c.shadowBlur = 0;
    c.fillStyle = "#0002";
    for (let i = 0; i < 480; i += 5) c.fillRect(0, i, 640, 2);
    tex.needsUpdate = true;
  }
  draw(0);
  // Keybed with individual keycaps and space bar
  const kb = new T.Group();
  desk.add(kb);
  kb.position.set(-0.045, 0.14, 2.02);
  kb.rotation.x = 0.105;
  box(3.16, 0.19, 1.05, 0, 0, 0, cream, 0.065, kb);
  box(2.98, 0.07, 0.87, 0, 0.09, 0, 0x5c554e, 0.025, kb);
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 15; col++) {
      if (row === 4 && col > 3 && col < 11) continue;
      const space = row === 4 && col === 3;
      const x = (col - 7) * 0.196 + (space ? 0.686 : 0),
        z = (row - 2) * 0.17;
      const color =
        (row === 0 && col === 0) || (row === 3 && col === 14)
          ? orange
          : col === 0 || col === 14 || row === 0 || (row === 4 && !space)
            ? edge
            : ivory;
      box(space ? 1.548 : 0.178, 0.118, 0.155, x, 0.16, z, color, 0.023, kb);
      if (!space)
        box(0.039, 0.002, 0.012, x - 0.024, 0.22, z - 0.024, 0x80786b, 0, kb);
    }
  box(0.53, 0.255, 0.76, 2.045, 0.136, 1.685, cream, 0.125);
  box(0.44, 0.011, 0.02, 2.045, 0.263, 1.61, 0x847969, 0.004);
  box(0.016, 0.015, 0.19, 2.045, 0.26, 1.515, 0x847969, 0.004);
  cord(
    [
      [2.04, 0.1, 1.36],
      [2.06, 0.06, 0.99],
      [2.5, 0.06, 0.58],
      [2.58, 0.06, -0.19],
      [2.31, 0.06, -0.62],
      [1.32, 0.13, -0.57],
    ],
    0.034,
    0x494239,
  );
  cord(
    [
      [-1.4, 0.29, 0.04],
      [-1.9, 0.15, 0.02],
      [-2.23, 0.09, 0.41],
      [-2.23, 0.064, 0.94],
      [-1.81, 0.064, 1.16],
      [-1.4, 0.09, 1.14],
      [-1.12, 0.11, 1.55],
    ],
    0.041,
    orange,
  );
  // Small floppy disk on the desk
  const disk = new T.Group();
  desk.add(disk);
  disk.position.set(1.86, 0.055, -1.14);
  disk.rotation.y = 0.34;
  box(0.92, 0.078, 0.88, 0, 0, 0, orange, 0.025, disk);
  box(0.72, 0.012, 0.398, 0, 0.04, 0.15, ivory, 0.009, disk);
  box(0.52, 0.016, 0.25, -0.015, 0.041, -0.305, 0x585448, 0.008, disk);
  box(0.12, 0.013, 0.18, -0.13, 0.052, -0.3, ink, 0.005, disk);
  let frame = 0,
    visible = true,
    yaw = -0.48,
    target = yaw,
    drag = false,
    start = 0,
    origin = 0;
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  function render() {
    frame = 0;
    if (!visible) return;
    yaw = reduce.matches ? target : yaw + (target - yaw) * 0.18;
    desk.rotation.y = yaw;
    // Keep the whole keyboard in frame when turning the computer sideways.
    camera.zoom = 1 - 0.09 * Math.max(0, Math.abs(Math.sin(yaw)) - 0.5);
    camera.updateProjectionMatrix();
    renderer.render(scene, camera);
    if (Math.abs(target - yaw) > 0.001) invalidate();
  }
  function invalidate() {
    if (!frame && visible) frame = requestAnimationFrame(render);
  }
  function resize() {
    const { width, height } = canvas.getBoundingClientRect();
    if (!width || !height) return;
    const span = Math.max(5.04, (6.08 * height) / width);
    camera.top = span / 2;
    camera.bottom = -span / 2;
    camera.right = (span * width) / height / 2;
    camera.left = -camera.right;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height, false);
    invalidate();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(canvas);
  const view = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    invalidate();
  });
  view.observe(canvas);
  canvas.onpointerdown = (e) => {
    if (e.button !== 0) return;
    drag = true;
    start = e.clientX;
    origin = target;
    canvas.setPointerCapture(e.pointerId);
  };
  canvas.onpointermove = (e) => {
    if (drag) target = origin + (e.clientX - start) * 0.012;
    else if (
      e.pointerType === "mouse" &&
      !reduce.matches &&
      Math.abs(target + 0.48) < 0.2
    )
      target = -0.48 + (e.offsetX / canvas.clientWidth - 0.5) * 0.32;
    else return;
    invalidate();
  };
  canvas.onlostpointercapture = () => {
    drag = false;
  };
  resize();
  render();
  ready();
  return {
    setMode(mode: number) {
      draw(mode);
      target = [-0.48, 0.38, -0.22][mode];
      invalidate();
    },
    turn(step: number) {
      target = step === 0 ? -0.48 : target + step;
      invalidate();
    },
    destroy() {
      visible = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      view.disconnect();
      canvas.onpointermove =
        canvas.onpointerdown =
        canvas.onlostpointercapture =
          null;
      scene.traverse((m) => {
        if (m instanceof T.Mesh) {
          m.geometry.dispose();
          m.material.dispose();
        }
      });
      shadowMap.dispose();
      tex.dispose();
      renderer.dispose();
    },
  };
}
