import * as THREE from "three";

/** Prepare every material before camera motion, including offscreen props. */
export function warmStudio(
  renderer: THREE.WebGLRenderer,
  scene: THREE.Scene,
  camera: THREE.Camera,
) {
  // This tiny lens would otherwise trigger a second full-scene transmission
  // pass (and new shader programs) as it enters the portrait camera frustum.
  const lens = scene.getObjectByName("VisionOpticDome");
  if (
    lens instanceof THREE.Mesh &&
    lens.material instanceof THREE.MeshPhysicalMaterial
  ) {
    const glass = lens.material;
    glass.transmission = 0;
    glass.transparent = true;
    glass.opacity = 0.45;
    glass.depthWrite = false;
    glass.side = THREE.FrontSide;
  }

  const culled: THREE.Object3D[] = [];
  scene.traverseVisible((object) => {
    if (object.frustumCulled) {
      culled.push(object);
      object.frustumCulled = false;
    }
  });
  try {
    renderer.render(scene, camera);
  } finally {
    for (const object of culled) object.frustumCulled = true;
  }
}
