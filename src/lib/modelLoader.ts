import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const gltfLoader = new GLTFLoader();

/**
 * Attempts to load `/models/<name>.glb` or `/models/<name>.glib`.
 * If neither exists yet, returns null so the caller can render the procedural placeholder.
 */
export async function tryLoadModel(
  baseName: string,
  targetSize = 3.2
): Promise<THREE.Group | null> {
  const candidates = [`/models/${baseName}.glb`, `/models/${baseName}.glib`];

  for (const url of candidates) {
    try {
      const res = await fetch(url, { method: 'HEAD' });
      if (!res.ok) continue;
      const bufRes = await fetch(url);
      if (!bufRes.ok) continue;
      const buffer = await bufRes.arrayBuffer();
      const gltf = await gltfLoader.parseAsync(buffer, '/models/');
      const root = gltf.scene;

      const box = new THREE.Box3().setFromObject(root);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxDim = Math.max(size.x, size.y, size.z) || 1;
      const scale = targetSize / maxDim;

      root.position.sub(center.multiplyScalar(scale));
      root.scale.setScalar(scale);

      const wrapper = new THREE.Group();
      wrapper.add(root);
      return wrapper;
    } catch {
      // Fall through to placeholder
    }
  }
  return null;
}

/**
 * Detailed procedural ENET'Com-inspired architectural 3D model (warm golden-hour materials)
 * used until `public/models/enetcom.glb` (or `.glib`) is provided.
 */
export function createEnetcomPlaceholder(): THREE.Group {
  const group = new THREE.Group();

  const wallMat = new THREE.MeshStandardMaterial({
    color: 0xf6e3cf,
    roughness: 0.48,
    metalness: 0.08,
  });
  const roofMat = new THREE.MeshStandardMaterial({
    color: 0xd9cbbd,
    roughness: 0.65,
    metalness: 0.12,
  });
  const glassMat = new THREE.MeshPhysicalMaterial({
    color: 0x0d3d5c,
    roughness: 0.12,
    metalness: 0.35,
    clearcoat: 1.0,
    emissive: 0x071f30,
    emissiveIntensity: 0.35,
  });
  const warmWinMat = new THREE.MeshStandardMaterial({
    color: 0xffc680,
    emissive: 0xe87722,
    emissiveIntensity: 0.45,
    roughness: 0.2,
  });
  const trimMat = new THREE.MeshStandardMaterial({
    color: 0xd96b27,
    roughness: 0.35,
    metalness: 0.45,
  });
  const lawnMat = new THREE.MeshStandardMaterial({
    color: 0x1e4a2b,
    roughness: 0.85,
  });

  // Ground plinth + walkway
  const plinth = new THREE.Mesh(new THREE.BoxGeometry(4.8, 0.14, 3.6), lawnMat);
  plinth.position.y = -0.78;
  group.add(plinth);

  const walkway = new THREE.Mesh(
    new THREE.BoxGeometry(1.4, 0.16, 1.9),
    new THREE.MeshStandardMaterial({ color: 0xe7d6c4, roughness: 0.7 })
  );
  walkway.position.set(0.15, -0.76, 0.7);
  group.add(walkway);

  // Left wing + rooftop parapet
  const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.35, 1.38, 2.25), wallMat);
  leftWing.position.set(-1.15, -0.02, 0.15);
  group.add(leftWing);

  const leftRoof = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.08, 2.32), roofMat);
  leftRoof.position.set(-1.15, 0.7, 0.15);
  group.add(leftRoof);

  // Window strips on left wing
  for (let row = 0; row < 2; row++) {
    const win = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.18, 0.04), warmWinMat);
    win.position.set(-1.15, 0.25 - row * 0.42, 1.28);
    group.add(win);
  }

  // Right wing (main ENET'Com facade)
  const rightWing = new THREE.Mesh(new THREE.BoxGeometry(1.45, 1.48, 2.05), wallMat);
  rightWing.position.set(1.08, 0.03, 0.2);
  group.add(rightWing);

  const rightRoof = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.08, 2.12), roofMat);
  rightRoof.position.set(1.08, 0.8, 0.2);
  group.add(rightRoof);

  // Blue ENET'Com vertical facade banner + orange frame
  const banner = new THREE.Mesh(new THREE.BoxGeometry(0.92, 1.08, 0.06), glassMat);
  banner.position.set(1.08, 0.06, 1.24);
  group.add(banner);

  const bannerFrame = new THREE.Mesh(new THREE.BoxGeometry(1.02, 1.16, 0.03), trimMat);
  bannerFrame.position.set(1.08, 0.06, 1.21);
  group.add(bannerFrame);

  // Cylindrical glass atrium
  const cyl = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 1.54, 28), glassMat);
  cyl.position.set(-0.08, 0.04, 0.28);
  group.add(cyl);

  // Rear connecting wing
  const backWing = new THREE.Mesh(new THREE.BoxGeometry(3.6, 1.22, 0.85), wallMat);
  backWing.position.set(0, -0.1, -0.78);
  group.add(backWing);

  // Curved glass entrance arch on right
  const arch = new THREE.Mesh(new THREE.BoxGeometry(0.48, 1.68, 1.45), glassMat);
  arch.position.set(1.92, 0.12, 0.05);
  group.add(arch);

  return group;
}

/**
 * Procedural 3D IEEE IES / PES orbiting emblems
 */
export function createSocietyLogoPlaceholder(type: 'IES' | 'PES'): THREE.Group {
  const group = new THREE.Group();

  if (type === 'IES') {
    const mat = new THREE.MeshStandardMaterial({
      color: 0xe87722,
      emissive: 0x8a3806,
      emissiveIntensity: 0.55,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.075, 16, 40), mat);
    group.add(ring);

    for (let i = 0; i < 8; i++) {
      const tooth = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.14, 0.14), mat);
      const angle = (i / 8) * Math.PI * 2;
      tooth.position.set(Math.cos(angle) * 0.4, Math.sin(angle) * 0.4, 0);
      tooth.rotation.z = angle;
      group.add(tooth);
    }

    const core = new THREE.Mesh(
      new THREE.OctahedronGeometry(0.17, 0),
      new THREE.MeshStandardMaterial({
        color: 0xffc680,
        emissive: 0xe87722,
        emissiveIntensity: 0.9,
        roughness: 0.12,
        metalness: 0.9,
      })
    );
    group.add(core);
  } else {
    const greenMat = new THREE.MeshStandardMaterial({
      color: 0x00a854,
      emissive: 0x004d26,
      emissiveIntensity: 0.6,
      roughness: 0.18,
      metalness: 0.75,
    });
    const blueMat = new THREE.MeshStandardMaterial({
      color: 0x1289cc,
      emissive: 0x003a5c,
      emissiveIntensity: 0.55,
      roughness: 0.18,
      metalness: 0.85,
    });

    const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.24, 1), greenMat);
    group.add(core);

    const orbit1 = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.042, 14, 44), blueMat);
    orbit1.rotation.x = Math.PI / 3;
    group.add(orbit1);

    const orbit2 = new THREE.Mesh(new THREE.TorusGeometry(0.39, 0.032, 14, 44), greenMat);
    orbit2.rotation.y = Math.PI / 3;
    group.add(orbit2);
  }

  return group;
}

/**
 * Procedural 3D Chapter Logo + Sculpted Reaching Hand for the Equilibrium-style scene
 */
export function createEquilibriumChapterScene(): {
  logoGroup: THREE.Group;
  handGroup: THREE.Group;
} {
  const logoGroup = new THREE.Group();

  const outerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.82, 0.055, 24, 64),
    new THREE.MeshStandardMaterial({
      color: 0x1289cc,
      emissive: 0x005288,
      emissiveIntensity: 0.8,
      roughness: 0.15,
      metalness: 0.85,
    })
  );
  logoGroup.add(outerRing);

  const innerRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.6, 0.038, 20, 48),
    new THREE.MeshStandardMaterial({
      color: 0x00a854,
      emissive: 0x006633,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.8,
    })
  );
  innerRing.rotation.y = 0.5;
  logoGroup.add(innerRing);

  const crystalCore = new THREE.Mesh(
    new THREE.OctahedronGeometry(0.36, 1),
    new THREE.MeshPhysicalMaterial({
      color: 0xf59b4c,
      emissive: 0xe87722,
      emissiveIntensity: 0.65,
      roughness: 0.06,
      metalness: 0.2,
      clearcoat: 1.0,
    })
  );
  logoGroup.add(crystalCore);

  const handGroup = new THREE.Group();
  const handMat = new THREE.MeshStandardMaterial({
    color: 0xedf2f7,
    roughness: 0.28,
    metalness: 0.5,
  });
  const jointMat = new THREE.MeshStandardMaterial({
    color: 0xe87722,
    emissive: 0x7a3105,
    emissiveIntensity: 0.55,
    roughness: 0.25,
    metalness: 0.8,
  });

  const forearm = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.18, 1.4, 20), handMat);
  forearm.rotation.z = Math.PI / 2;
  forearm.position.set(-1.0, 0, 0);
  handGroup.add(forearm);

  const palm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.32, 0.14), handMat);
  palm.position.set(-0.15, 0, 0);
  handGroup.add(palm);

  const fingerOffsets = [-0.11, -0.035, 0.04, 0.11];
  fingerOffsets.forEach((yOff, idx) => {
    const len = idx === 1 || idx === 2 ? 0.34 : 0.27;
    const finger = new THREE.Mesh(new THREE.CapsuleGeometry(0.035, len, 6, 12), handMat);
    finger.rotation.z = Math.PI / 2 - 0.12;
    finger.position.set(0.22, yOff, 0.02);
    handGroup.add(finger);

    const knuckle = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 10), jointMat);
    knuckle.position.set(0.06, yOff, 0.02);
    handGroup.add(knuckle);
  });

  const thumb = new THREE.Mesh(new THREE.CapsuleGeometry(0.038, 0.22, 6, 12), handMat);
  thumb.rotation.z = Math.PI / 3;
  thumb.position.set(0.02, 0.22, 0.06);
  handGroup.add(thumb);

  return { logoGroup, handGroup };
}

/**
 * Ambient golden-hour floating particle field for depth
 */
export function createAmbientParticles(count = 240): THREE.Points {
  const positions = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 16;
    positions[i * 3 + 1] = (Math.random() - 0.5) * 9;
    positions[i * 3 + 2] = (Math.random() - 0.5) * 12;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const mat = new THREE.PointsMaterial({
    color: 0xf5b971,
    size: 0.045,
    transparent: true,
    opacity: 0.55,
  });
  return new THREE.Points(geo, mat);
}
