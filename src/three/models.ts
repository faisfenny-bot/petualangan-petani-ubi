import * as THREE from 'three';
import {
  AnatomyPartId,
  GardenCareVisualState,
  MissionId,
} from '../types/mpi';
import { createSignpostPlaqueTexture, ProceduralTextureSet } from './textures';

export interface InteractablePayload {
  type: 'mission' | 'variety' | 'anatomy' | 'prep' | 'seedling' | 'compare' | 'harvest';
  id: string;
  label: string;
}

function tagInteractable(obj: THREE.Object3D, payload: InteractablePayload) {
  obj.traverse((child) => {
    child.userData.interactable = payload;
    child.layers.enable(1);
  });
}

function createHeartLeafGeometry(scale = 1): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.bezierCurveTo(0.14 * scale, 0.08 * scale, 0.22 * scale, -0.08 * scale, 0, -0.26 * scale);
  shape.bezierCurveTo(-0.22 * scale, -0.08 * scale, -0.14 * scale, 0.08 * scale, 0, 0);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.015 * scale,
    bevelEnabled: true,
    bevelThickness: 0.005 * scale,
    bevelSize: 0.005 * scale,
    bevelSegments: 2,
  });
  geo.rotateX(Math.PI / 2);
  return geo;
}

function createTuberGeometry(radius = 0.14, length = 0.48): THREE.LatheGeometry {
  const pts: THREE.Vector2[] = [
    new THREE.Vector2(0.001, 0),
    new THREE.Vector2(radius * 0.45, length * 0.12),
    new THREE.Vector2(radius * 0.92, length * 0.35),
    new THREE.Vector2(radius, length * 0.55),
    new THREE.Vector2(radius * 0.78, length * 0.8),
    new THREE.Vector2(radius * 0.32, length * 0.94),
    new THREE.Vector2(0.001, length),
  ];
  const geo = new THREE.LatheGeometry(pts, 18);
  geo.rotateZ(Math.PI / 2);
  geo.center();
  return geo;
}

function addContactShadow(parent: THREE.Group, tex: THREE.CanvasTexture, radius = 0.8) {
  const geo = new THREE.PlaneGeometry(radius * 2, radius * 2);
  geo.rotateX(-Math.PI / 2);
  const mat = new THREE.MeshBasicMaterial({
    map: tex,
    transparent: true,
    depthWrite: false,
    opacity: 0.6,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.y = 0.015;
  parent.add(mesh);
}

// ============================================================================
// 1. FARMER CHARACTER (Raka) - 11 composite parts, bottom-center pivot
// ============================================================================
export interface FarmerRig {
  root: THREE.Group;
  leftArm: THREE.Group;
  rightArm: THREE.Group;
  headGroup: THREE.Group;
  bodyGroup: THREE.Group;
}

export function createFarmerCharacter(textures: ProceduralTextureSet): FarmerRig {
  const root = new THREE.Group();
  addContactShadow(root, textures.contactShadow, 0.68);

  const bodyGroup = new THREE.Group();
  root.add(bodyGroup);

  const bootMat = new THREE.MeshStandardMaterial({ color: 0x3b2a1e, roughness: 0.8 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: 0x2f4858, roughness: 0.75 });
  const shirtMat = new THREE.MeshStandardMaterial({ color: 0xf4efe2, roughness: 0.7 });
  const apronMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.65 });
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xd99b6c, roughness: 0.55 });
  const hatMat = new THREE.MeshStandardMaterial({ color: 0xd6b06b, map: textures.bamboo, roughness: 0.82 });
  const bandMat = new THREE.MeshStandardMaterial({ color: 0xc2410c, roughness: 0.6 });

  // Boots + legs
  [-0.14, 0.14].forEach((xOffset) => {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.16, 0.24), bootMat);
    boot.position.set(xOffset, 0.08, 0.03);
    boot.castShadow = true;
    bodyGroup.add(boot);

    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.08, 0.46, 12), pantsMat);
    leg.position.set(xOffset, 0.36, 0);
    leg.castShadow = true;
    bodyGroup.add(leg);
  });

  // Torso & apron
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.21, 0.56, 16), shirtMat);
  torso.position.y = 0.85;
  torso.castShadow = true;
  bodyGroup.add(torso);

  const apron = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.46, 0.06), apronMat);
  apron.position.set(0, 0.78, 0.2);
  apron.castShadow = true;
  bodyGroup.add(apron);

  // Arms
  const leftArm = new THREE.Group();
  leftArm.position.set(-0.29, 1.06, 0);
  const lSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.38, 12), shirtMat);
  lSleeve.position.y = -0.17;
  lSleeve.castShadow = true;
  const lHand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), skinMat);
  lHand.position.y = -0.39;
  leftArm.add(lSleeve, lHand);
  bodyGroup.add(leftArm);

  const rightArm = new THREE.Group();
  rightArm.position.set(0.29, 1.06, 0);
  const rSleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.06, 0.38, 12), shirtMat);
  rSleeve.position.y = -0.17;
  rSleeve.castShadow = true;
  const rHand = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 12), skinMat);
  rHand.position.y = -0.39;
  rightArm.add(rSleeve, rHand);
  bodyGroup.add(rightArm);

  // Head + eyes + caping hat
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.28, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.21, 20, 20), skinMat);
  head.castShadow = true;
  headGroup.add(head);

  const eyeMat = new THREE.MeshStandardMaterial({ color: 0x18181b, roughness: 0.2 });
  [-0.07, 0.07].forEach((ex) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 10), eyeMat);
    eye.position.set(ex, 0.02, 0.19);
    headGroup.add(eye);
  });

  // Indonesian bamboo caping hat
  const caping = new THREE.Mesh(new THREE.ConeGeometry(0.46, 0.24, 24), hatMat);
  caping.position.set(0, 0.21, -0.01);
  caping.castShadow = true;
  headGroup.add(caping);

  const hatBand = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.022, 8, 24), bandMat);
  hatBand.rotation.x = Math.PI / 2;
  hatBand.position.y = 0.12;
  headGroup.add(hatBand);

  bodyGroup.add(headGroup);

  return { root, leftArm, rightArm, headGroup, bodyGroup };
}

// ============================================================================
// 2. STATION 1: GAZEBO PENGENALAN & VARIETAS UBI
// ============================================================================
export function createGazeboStation(textures: ProceduralTextureSet): THREE.Group {
  const group = new THREE.Group();
  const woodMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.78 });
  const bambooMat = new THREE.MeshStandardMaterial({ map: textures.bamboo, roughness: 0.72 });
  const roofMat = new THREE.MeshStandardMaterial({ color: 0x9a5b32, roughness: 0.88 });

  // Deck platform
  const deck = new THREE.Mesh(new THREE.BoxGeometry(3.2, 0.16, 3.2), woodMat);
  deck.position.y = 0.08;
  deck.receiveShadow = true;
  deck.castShadow = true;
  group.add(deck);

  // 4 Bamboo posts
  [
    [-1.3, -1.3],
    [1.3, -1.3],
    [-1.3, 1.3],
    [1.3, 1.3],
  ].forEach(([px, pz]) => {
    const post = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.085, 2.3, 12), bambooMat);
    post.position.set(px, 1.23, pz);
    post.castShadow = true;
    group.add(post);
  });

  // Roof pyramid
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.55, 1.0, 4), roofMat);
  roof.position.y = 2.8;
  roof.rotation.y = Math.PI / 4;
  roof.castShadow = true;
  group.add(roof);

  // Display table
  const tableTop = new THREE.Mesh(new THREE.CylinderGeometry(0.72, 0.72, 0.08, 20), woodMat);
  tableTop.position.set(0, 0.78, 0);
  tableTop.castShadow = true;
  tableTop.receiveShadow = true;
  const tableLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.16, 0.64, 12), woodMat);
  tableLeg.position.set(0, 0.44, 0);
  group.add(tableTop, tableLeg);

  // Woven Basket
  const basketMat = new THREE.MeshStandardMaterial({ map: textures.burlap, roughness: 0.85 });
  const basket = new THREE.Mesh(new THREE.CylinderGeometry(0.48, 0.36, 0.22, 18), basketMat);
  basket.position.set(0, 0.91, 0);
  basket.castShadow = true;
  group.add(basket);

  // 3 Clickable Sweet Potato Varieties
  const varieties: { id: string; label: string; color: number; pos: [number, number, number]; rot: number }[] = [
    { id: 'ubi-ungu', label: 'Ubi Jalar Ungu', color: 0x6b21a8, pos: [-0.18, 1.04, 0.12], rot: 0.4 },
    { id: 'ubi-oranye', label: 'Ubi Jalar Oranye / Madu', color: 0xea580c, pos: [0.18, 1.05, 0.06], rot: -0.5 },
    { id: 'ubi-putih', label: 'Ubi Jalar Putih / Kuning', color: 0xd9a74a, pos: [0.0, 1.05, -0.18], rot: 1.2 },
  ];

  varieties.forEach((v) => {
    const tuber = new THREE.Mesh(
      createTuberGeometry(0.11, 0.36),
      new THREE.MeshStandardMaterial({ color: v.color, roughness: 0.65 }),
    );
    tuber.position.set(...v.pos);
    tuber.rotation.set(0.1, v.rot, 0.15);
    tuber.castShadow = true;
    tagInteractable(tuber, { type: 'variety', id: v.id, label: v.label });
    group.add(tuber);
  });

  return group;
}

// ============================================================================
// 3. STATION 2: MEJA ANATOMI TANAMAN UBI 3D (Interactive Cutaway)
// ============================================================================
export interface AnatomyModelRig {
  root: THREE.Group;
  parts: Record<AnatomyPartId, THREE.Group>;
  setSelectedPart: (part: AnatomyPartId | null) => void;
}

export function createAnatomyStation(textures: ProceduralTextureSet): AnatomyModelRig {
  const root = new THREE.Group();

  const woodMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.78 });
  const frame = new THREE.Mesh(new THREE.BoxGeometry(2.5, 0.55, 1.8), woodMat);
  frame.position.y = 0.275;
  frame.castShadow = true;
  frame.receiveShadow = true;
  root.add(frame);

  // Soil cutaway block sitting slightly proud inside table
  const soilMat = new THREE.MeshStandardMaterial({
    map: textures.soilMoist,
    roughness: 0.94,
  });
  const soilBlock = new THREE.Mesh(new THREE.BoxGeometry(2.26, 0.65, 1.56), soilMat);
  soilBlock.position.y = 0.78;
  soilBlock.receiveShadow = true;
  soilBlock.castShadow = true;
  root.add(soilBlock);

  // 4 Interactive Anatomy Groups
  const daunGroup = new THREE.Group();
  const batangGroup = new THREE.Group();
  const akarGroup = new THREE.Group();
  const umbiGroup = new THREE.Group();

  // --- Batang Menjalar & Buku (Creeping vine with node rings) ---
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.6 });
  const nodeMat = new THREE.MeshStandardMaterial({ color: 0x3f6212, roughness: 0.5 });

  const mainCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.75, 1.13, 0.18),
    new THREE.Vector3(-0.25, 1.18, 0.02),
    new THREE.Vector3(0.28, 1.15, -0.08),
    new THREE.Vector3(0.82, 1.24, 0.12),
  ]);
  const mainStem = new THREE.Mesh(new THREE.TubeGeometry(mainCurve, 28, 0.036, 10, false), stemMat);
  mainStem.castShadow = true;
  batangGroup.add(mainStem);

  const sideCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.1, 1.16, 0.0),
    new THREE.Vector3(0.15, 1.2, 0.35),
    new THREE.Vector3(0.55, 1.17, 0.45),
  ]);
  const sideStem = new THREE.Mesh(new THREE.TubeGeometry(sideCurve, 18, 0.028, 8, false), stemMat);
  sideStem.castShadow = true;
  batangGroup.add(sideStem);

  // Nodes (buku-buku)
  [
    new THREE.Vector3(-0.55, 1.15, 0.11),
    new THREE.Vector3(-0.1, 1.17, 0.0),
    new THREE.Vector3(0.32, 1.16, -0.07),
    new THREE.Vector3(0.68, 1.2, 0.06),
  ].forEach((np) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.015, 8, 16), nodeMat);
    ring.position.copy(np);
    ring.rotation.y = Math.PI / 2;
    batangGroup.add(ring);
  });

  // --- Daun Berbentuk Jantung ---
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.52 });
  const leafGeo = createHeartLeafGeometry(1.15);
  const leafPositions: [number, number, number, number, number][] = [
    [-0.55, 1.32, 0.14, 0.3, -0.2],
    [-0.18, 1.42, -0.1, -0.5, 0.15],
    [0.08, 1.38, 0.16, 0.8, 0.2],
    [0.36, 1.36, -0.12, -1.1, -0.1],
    [0.72, 1.46, 0.12, 0.4, 0.25],
    [0.45, 1.34, 0.46, 1.3, 0.1],
    [-0.35, 1.34, -0.18, -2.0, 0.1],
  ];
  leafPositions.forEach(([lx, ly, lz, ry, rx]) => {
    const petiole = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.2, 8), stemMat);
    petiole.position.set(lx, ly - 0.09, lz);
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(lx, ly, lz);
    leaf.rotation.set(rx, ry, 0);
    leaf.castShadow = true;
    daunGroup.add(petiole, leaf);
  });

  // --- Akar Serabut (Fibrous roots emerging visibly in front cutaway) ---
  const rootMat = new THREE.MeshStandardMaterial({ color: 0xc29b61, roughness: 0.8 });
  const rootPaths = [
    [new THREE.Vector3(-0.1, 1.12, 0.2), new THREE.Vector3(-0.22, 0.92, 0.65), new THREE.Vector3(-0.35, 0.65, 0.79)],
    [new THREE.Vector3(0.05, 1.12, 0.2), new THREE.Vector3(0.18, 0.88, 0.72), new THREE.Vector3(0.3, 0.58, 0.79)],
    [new THREE.Vector3(-0.45, 1.12, 0.25), new THREE.Vector3(-0.58, 0.82, 0.7), new THREE.Vector3(-0.72, 0.6, 0.79)],
    [new THREE.Vector3(0.45, 1.12, 0.25), new THREE.Vector3(0.58, 0.85, 0.7), new THREE.Vector3(0.72, 0.56, 0.79)],
  ];
  rootPaths.forEach((pts) => {
    const curve = new THREE.CatmullRomCurve3(pts);
    const rMesh = new THREE.Mesh(new THREE.TubeGeometry(curve, 16, 0.018, 6, false), rootMat);
    akarGroup.add(rMesh);
  });

  // --- Umbi Akar (Plump tubers sitting in front cutaway window) ---
  const tuberMat = new THREE.MeshStandardMaterial({ color: 0x9d174d, roughness: 0.62 });
  const tuberConfigs: [number, number, number, number, number][] = [
    [-0.28, 0.78, 0.78, 0.25, 0.12],
    [0.14, 0.72, 0.79, -0.3, -0.15],
    [0.48, 0.84, 0.78, 0.45, 0.1],
  ];
  tuberConfigs.forEach(([tx, ty, tz, rz, ry]) => {
    const tMesh = new THREE.Mesh(createTuberGeometry(0.12, 0.44), tuberMat);
    tMesh.position.set(tx, ty, tz);
    tMesh.rotation.set(0, ry, rz);
    tMesh.castShadow = true;
    umbiGroup.add(tMesh);
  });

  tagInteractable(daunGroup, { type: 'anatomy', id: 'daun', label: 'Daun Ubi' });
  tagInteractable(batangGroup, { type: 'anatomy', id: 'batang', label: 'Batang Menjalar & Buku' });
  tagInteractable(akarGroup, { type: 'anatomy', id: 'akar', label: 'Akar Serabut' });
  tagInteractable(umbiGroup, { type: 'anatomy', id: 'umbi', label: 'Umbi Akar' });

  root.add(daunGroup, batangGroup, akarGroup, umbiGroup);

  const parts: Record<AnatomyPartId, THREE.Group> = {
    daun: daunGroup,
    batang: batangGroup,
    akar: akarGroup,
    umbi: umbiGroup,
  };

  const setSelectedPart = (selected: AnatomyPartId | null) => {
    (Object.keys(parts) as AnatomyPartId[]).forEach((key) => {
      const grp = parts[key];
      const isActive = key === selected;
      grp.position.y = isActive ? 0.09 : 0;
      grp.traverse((child) => {
        if ((child as THREE.Mesh).isMesh) {
          const mat = (child as THREE.Mesh).material as THREE.MeshStandardMaterial;
          if (mat && mat.emissive) {
            mat.emissive.setHex(isActive ? 0xd97706 : 0x000000);
            mat.emissiveIntensity = isActive ? 0.35 : 0;
          }
        }
      });
    });
  };

  return { root, parts, setSelectedPart };
}

// ============================================================================
// 4. STATION 3: PETAK PERSIAPAN LAHAN (Gulma, Cangkul, Bedengan, Kompos)
// ============================================================================
export interface PrepBedRig {
  root: THREE.Group;
  updateState: (clearedWeeds: boolean, tilledBed: boolean, addedCompost: boolean) => void;
}

export function createPrepBedStation(textures: ProceduralTextureSet): PrepBedRig {
  const root = new THREE.Group();

  const moundGeo = new THREE.BoxGeometry(3.1, 0.34, 1.5);
  const moundMat = new THREE.MeshStandardMaterial({ map: textures.soilDry, roughness: 0.95 });
  const mound = new THREE.Mesh(moundGeo, moundMat);
  mound.position.y = 0.17;
  mound.receiveShadow = true;
  mound.castShadow = true;
  tagInteractable(mound, { type: 'prep', id: 'bedengan', label: 'Gemburkan & Buat Bedengan' });
  root.add(mound);

  // Weeds group
  const weedsGroup = new THREE.Group();
  const weedMat = new THREE.MeshStandardMaterial({ color: 0x718334, roughness: 0.85 });
  for (let i = 0; i < 12; i++) {
    const tuft = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.28, 6), weedMat);
    tuft.position.set(-1.1 + (i % 6) * 0.44, 0.46, i < 6 ? -0.35 : 0.35);
    tuft.rotation.z = (i % 2 === 0 ? 1 : -1) * 0.18;
    weedsGroup.add(tuft);
  }
  tagInteractable(weedsGroup, { type: 'prep', id: 'gulma', label: 'Bersihkan Gulma' });
  root.add(weedsGroup);

  // Hoe (Cangkul)
  const hoeGroup = new THREE.Group();
  hoeGroup.position.set(-1.85, 0, 0.45);
  const handle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.032, 0.035, 1.25, 10),
    new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.78 }),
  );
  handle.position.y = 0.62;
  handle.rotation.z = -0.25;
  handle.castShadow = true;
  const blade = new THREE.Mesh(
    new THREE.BoxGeometry(0.24, 0.28, 0.03),
    new THREE.MeshStandardMaterial({ color: 0x475569, metalness: 0.75, roughness: 0.35 }),
  );
  blade.position.set(0.2, 0.18, 0);
  blade.rotation.z = 0.4;
  blade.castShadow = true;
  hoeGroup.add(handle, blade);
  tagInteractable(hoeGroup, { type: 'prep', id: 'bedengan', label: 'Cangkul Tanah Gembur' });
  root.add(hoeGroup);

  // Compost bucket/pile
  const compostGroup = new THREE.Group();
  compostGroup.position.set(1.9, 0, 0.2);
  const sack = new THREE.Mesh(
    new THREE.CylinderGeometry(0.28, 0.32, 0.56, 14),
    new THREE.MeshStandardMaterial({ map: textures.burlap, roughness: 0.88 }),
  );
  sack.position.y = 0.28;
  sack.castShadow = true;
  const compostTop = new THREE.Mesh(
    new THREE.SphereGeometry(0.26, 12, 10, 0, Math.PI * 2, 0, Math.PI / 2),
    new THREE.MeshStandardMaterial({ map: textures.soilCompost, roughness: 0.92 }),
  );
  compostTop.position.y = 0.54;
  compostGroup.add(sack, compostTop);
  tagInteractable(compostGroup, { type: 'prep', id: 'kompos', label: 'Campurkan Kompos Organik' });
  root.add(compostGroup);

  // Compost sprinkle layer on mound
  const compostLayer = new THREE.Mesh(
    new THREE.BoxGeometry(2.9, 0.05, 1.35),
    new THREE.MeshStandardMaterial({ map: textures.soilCompost, roughness: 0.92 }),
  );
  compostLayer.position.y = 0.36;
  compostLayer.visible = false;
  root.add(compostLayer);

  const updateState = (clearedWeeds: boolean, tilledBed: boolean, addedCompost: boolean) => {
    weedsGroup.visible = !clearedWeeds;
    mound.scale.y = tilledBed ? 1.35 : 0.75;
    mound.position.y = tilledBed ? 0.23 : 0.13;
    moundMat.map = tilledBed ? textures.soilMoist : textures.soilDry;
    moundMat.needsUpdate = true;
    compostLayer.visible = addedCompost;
    compostLayer.position.y = tilledBed ? 0.46 : 0.26;
  };

  return { root, updateState };
}

// ============================================================================
// 5. STATION 4: RAK PEMBIBITAN & SIMULASI PENANAMAN 45°
// ============================================================================
export interface SeedlingStationRig {
  root: THREE.Group;
  updateState: (selectedId: string | null, plantedCorrectly: boolean) => void;
}

export function createSeedlingStation(textures: ProceduralTextureSet): SeedlingStationRig {
  const root = new THREE.Group();

  // Table
  const woodMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.78 });
  const top = new THREE.Mesh(new THREE.BoxGeometry(3.1, 0.12, 1.3), woodMat);
  top.position.set(0, 0.75, -0.4);
  top.castShadow = true;
  top.receiveShadow = true;
  root.add(top);

  [-1.35, 1.35].forEach((lx) => {
    [-0.9, 0.1].forEach((lz) => {
      const leg = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.75, 0.1), woodMat);
      leg.position.set(lx, 0.375, lz);
      leg.castShadow = true;
      root.add(leg);
    });
  });

  // 4 Seedlings on table
  const candidates: { id: string; label: string; x: number; len: number; color: number; leaves: number }[] = [
    { id: 'bibit-ideal', label: 'Stek Pucuk Sehat (22 cm, 4 buku)', x: -1.05, len: 0.52, color: 0x16a34a, leaves: 4 },
    { id: 'bibit-pendek', label: 'Potongan Pendek (8 cm, 1 buku)', x: -0.35, len: 0.2, color: 0x4d7c0f, leaves: 1 },
    { id: 'bibit-layu', label: 'Stek Layu & Berlubang', x: 0.35, len: 0.48, color: 0x854d0e, leaves: 2 },
    { id: 'bibit-tua-kering', label: 'Batang Tua Kering', x: 1.05, len: 0.35, color: 0x78350f, leaves: 1 },
  ];

  const candidateMeshes: Record<string, THREE.Group> = {};
  const leafGeo = createHeartLeafGeometry(0.55);

  candidates.forEach((c) => {
    const cg = new THREE.Group();
    cg.position.set(c.x, 0.84, -0.4);

    const tray = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.05, 0.85),
      new THREE.MeshStandardMaterial({ color: 0xe7e5e4, roughness: 0.6 }),
    );
    cg.add(tray);

    const stem = new THREE.Mesh(
      new THREE.CylinderGeometry(0.025, 0.03, c.len, 10),
      new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.6 }),
    );
    stem.rotation.x = Math.PI / 2;
    stem.position.set(0, 0.06, 0);
    stem.castShadow = true;
    cg.add(stem);

    for (let i = 0; i < c.leaves; i++) {
      const leaf = new THREE.Mesh(
        leafGeo,
        new THREE.MeshStandardMaterial({ color: c.color, roughness: 0.55 }),
      );
      leaf.position.set((i % 2 === 0 ? 1 : -1) * 0.08, 0.1, -c.len * 0.35 + i * 0.12);
      leaf.rotation.y = i % 2 === 0 ? 0.5 : -0.5;
      cg.add(leaf);
    }

    tagInteractable(cg, { type: 'seedling', id: c.id, label: c.label });
    candidateMeshes[c.id] = cg;
    root.add(cg);
  });

  // Front planting mound for 45-degree demonstration
  const plantMound = new THREE.Mesh(
    new THREE.BoxGeometry(1.7, 0.28, 0.9),
    new THREE.MeshStandardMaterial({ map: textures.soilMoist, roughness: 0.9 }),
  );
  plantMound.position.set(0, 0.14, 0.9);
  plantMound.receiveShadow = true;
  root.add(plantMound);

  const plantedStek = new THREE.Group();
  plantedStek.position.set(0, 0.24, 0.9);
  const plantedStem = new THREE.Mesh(
    new THREE.CylinderGeometry(0.028, 0.032, 0.56, 10),
    new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 }),
  );
  plantedStem.rotation.z = -Math.PI / 4; // 45 degrees!
  plantedStem.position.set(0.12, 0.12, 0);
  plantedStem.castShadow = true;
  plantedStek.add(plantedStem);

  for (let i = 0; i < 3; i++) {
    const leaf = new THREE.Mesh(
      createHeartLeafGeometry(0.65),
      new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.5 }),
    );
    leaf.position.set(0.24 + i * 0.06, 0.28 + i * 0.04, (i - 1) * 0.08);
    plantedStek.add(leaf);
  }
  plantedStek.visible = false;
  root.add(plantedStek);

  const updateState = (selectedId: string | null, plantedCorrectly: boolean) => {
    Object.entries(candidateMeshes).forEach(([id, grp]) => {
      const active = id === selectedId;
      grp.position.y = active ? 0.92 : 0.84;
    });
    plantedStek.visible = plantedCorrectly;
  };

  return { root, updateState };
}

// ============================================================================
// 6. STATION 5: PERBANDINGAN LAHAN LANGSUNG VS MEDIA KARUNG
// ============================================================================
export interface ComparisonStationRig {
  root: THREE.Group;
  updateSackProgress: (stepCount: number) => void;
}

export function createComparisonStation(textures: ProceduralTextureSet): ComparisonStationRig {
  const root = new THREE.Group();
  const leafGeo = createHeartLeafGeometry(0.75);
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.55 });
  const stemMat = new THREE.MeshStandardMaterial({ color: 0x65a30d, roughness: 0.6 });

  // LEFT: Bedengan Lahan Langsung
  const bedGroup = new THREE.Group();
  bedGroup.position.set(-1.35, 0, 0);
  const bed = new THREE.Mesh(
    new THREE.BoxGeometry(1.9, 0.36, 1.35),
    new THREE.MeshStandardMaterial({ map: textures.soilMoist, roughness: 0.92 }),
  );
  bed.position.y = 0.18;
  bed.castShadow = true;
  bed.receiveShadow = true;
  bedGroup.add(bed);

  // Two plants on bed
  [-0.45, 0.45].forEach((px) => {
    for (let i = 0; i < 4; i++) {
      const leaf = new THREE.Mesh(leafGeo, leafMat);
      leaf.position.set(px + (i - 1.5) * 0.14, 0.46 + (i % 2) * 0.07, (i % 2 === 0 ? 1 : -1) * 0.12);
      leaf.rotation.y = i * 1.1;
      leaf.castShadow = true;
      bedGroup.add(leaf);
    }
  });
  tagInteractable(bedGroup, { type: 'compare', id: 'lahan', label: 'Bedengan Lahan Langsung' });
  root.add(bedGroup);

  // RIGHT: Media Karung Bekas (Interactive Step Assembly)
  const sackGroup = new THREE.Group();
  sackGroup.position.set(1.35, 0, 0);

  const sackBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.56, 0.52, 0.92, 22, 1, false),
    new THREE.MeshStandardMaterial({ map: textures.burlap, roughness: 0.85, side: THREE.DoubleSide }),
  );
  sackBody.position.y = 0.46;
  sackBody.castShadow = true;
  sackBody.receiveShadow = true;
  sackGroup.add(sackBody);

  // Drainage holes indicator around lower side
  const holesGroup = new THREE.Group();
  const holeMat = new THREE.MeshStandardMaterial({ color: 0x1c1917, roughness: 0.9 });
  for (let i = 0; i < 6; i++) {
    const angle = (i / 6) * Math.PI * 2;
    const hole = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.04, 10), holeMat);
    hole.position.set(Math.cos(angle) * 0.52, 0.16, Math.sin(angle) * 0.52);
    hole.rotation.z = Math.PI / 2;
    hole.rotation.y = -angle;
    holesGroup.add(hole);
  }
  sackGroup.add(holesGroup);

  // Soil fill inside sack
  const sackSoil = new THREE.Mesh(
    new THREE.CylinderGeometry(0.51, 0.5, 0.55, 20),
    new THREE.MeshStandardMaterial({ map: textures.soilCompost, roughness: 0.94 }),
  );
  sackSoil.position.y = 0.62;
  sackGroup.add(sackSoil);

  // Planted cutting + leaves on top of sack
  const sackPlant = new THREE.Group();
  sackPlant.position.y = 0.9;
  const sackStem = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.03, 0.42, 8), stemMat);
  sackStem.rotation.z = -0.5;
  sackStem.position.set(0.08, 0.12, 0);
  sackPlant.add(sackStem);
  for (let i = 0; i < 5; i++) {
    const leaf = new THREE.Mesh(leafGeo, leafMat);
    leaf.position.set(Math.cos(i * 1.2) * 0.2, 0.15 + (i % 2) * 0.06, Math.sin(i * 1.2) * 0.2);
    leaf.rotation.y = i * 1.2;
    leaf.castShadow = true;
    sackPlant.add(leaf);
  }
  sackGroup.add(sackPlant);

  tagInteractable(sackGroup, { type: 'compare', id: 'karung', label: 'Media Tanam Karung Bekas' });
  root.add(sackGroup);

  const updateSackProgress = (stepCount: number) => {
    holesGroup.visible = stepCount >= 1;
    sackSoil.visible = stepCount >= 2;
    sackPlant.visible = stepCount >= 3;
    sackPlant.scale.setScalar(stepCount >= 4 ? 1.15 : 0.85);
  };

  return { root, updateSackProgress };
}

// ============================================================================
// 7. STATION 6: KEBUN SIMULASI PERAWATAN (Dynamic Visual Consequences)
// ============================================================================
export interface CareGardenRig {
  root: THREE.Group;
  applyVisualState: (state: GardenCareVisualState) => void;
}

export function createCareGardenStation(textures: ProceduralTextureSet): CareGardenRig {
  const root = new THREE.Group();

  const soilMat = new THREE.MeshStandardMaterial({ map: textures.soilMoist, roughness: 0.94 });
  const mound = new THREE.Mesh(new THREE.BoxGeometry(3.0, 0.42, 1.55), soilMat);
  mound.position.y = 0.21;
  mound.receiveShadow = true;
  mound.castShadow = true;
  root.add(mound);

  // Leaf canopy
  const leafMat = new THREE.MeshStandardMaterial({ color: 0x16a34a, roughness: 0.55 });
  const plantGroup = new THREE.Group();
  const leafGeo = createHeartLeafGeometry(0.95);
  const leaves: THREE.Mesh[] = [];
  for (let i = 0; i < 12; i++) {
    const l = new THREE.Mesh(leafGeo, leafMat);
    l.position.set(-1.0 + (i % 6) * 0.4, 0.54 + (i % 2) * 0.08, i < 6 ? -0.25 : 0.25);
    l.rotation.y = i * 0.9;
    l.castShadow = true;
    leaves.push(l);
    plantGroup.add(l);
  }
  root.add(plantGroup);

  // Weeds
  const weeds = new THREE.Group();
  const weedMat = new THREE.MeshStandardMaterial({ color: 0x84cc16, roughness: 0.8 });
  for (let i = 0; i < 10; i++) {
    const w = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 6), weedMat);
    w.position.set(-1.1 + i * 0.24, 0.52, (i % 2 === 0 ? 1 : -1) * 0.48);
    weeds.add(w);
  }
  weeds.visible = false;
  root.add(weeds);

  // Water puddle
  const puddle = new THREE.Mesh(
    new THREE.BoxGeometry(3.8, 0.06, 2.3),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.55, roughness: 0.15 }),
  );
  puddle.position.y = 0.06;
  puddle.visible = false;
  root.add(puddle);

  // Exposed tuber & pest indicators
  const exposedGroup = new THREE.Group();
  const exposedTuber = new THREE.Mesh(
    createTuberGeometry(0.11, 0.38),
    new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.7 }),
  );
  exposedTuber.position.set(0.1, 0.43, 0.28);
  exposedGroup.add(exposedTuber);

  const beetleMat = new THREE.MeshStandardMaterial({ color: 0x1e1b4b, roughness: 0.4 });
  for (let i = 0; i < 3; i++) {
    const beetle = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), beetleMat);
    beetle.position.set(-0.05 + i * 0.14, 0.54, 0.32);
    exposedGroup.add(beetle);
  }
  exposedGroup.visible = false;
  root.add(exposedGroup);

  const applyVisualState = (state: GardenCareVisualState) => {
    weeds.visible = state === 'weedy';
    puddle.visible = state === 'waterlogged';
    exposedGroup.visible = state === 'pest';

    if (state === 'dry') {
      soilMat.map = textures.soilDry;
      leafMat.color.setHex(0xca8a04);
      leaves.forEach((l) => {
        l.rotation.x = 0.55; // wilted drooping
      });
    } else if (state === 'waterlogged') {
      soilMat.map = textures.soilCompost;
      leafMat.color.setHex(0x65a30d);
      leaves.forEach((l) => {
        l.rotation.x = 0.25;
      });
    } else if (state === 'harvestReady') {
      soilMat.map = textures.soilDry;
      leafMat.color.setHex(0xd97706);
      leaves.forEach((l) => {
        l.rotation.x = 0.1;
      });
    } else {
      soilMat.map = textures.soilMoist;
      leafMat.color.setHex(0x16a34a);
      leaves.forEach((l) => {
        l.rotation.x = -0.05;
      });
    }
    soilMat.needsUpdate = true;
  };

  return { root, applyVisualState };
}

// ============================================================================
// 8. STATION 7: AREA PANEN NUSANTARA
// ============================================================================
export interface HarvestStationRig {
  root: THREE.Group;
  updateHarvestStage: (pruned: boolean, harvested: boolean) => void;
}

export function createHarvestStation(textures: ProceduralTextureSet): HarvestStationRig {
  const root = new THREE.Group();

  const mound = new THREE.Mesh(
    new THREE.BoxGeometry(2.6, 0.4, 1.4),
    new THREE.MeshStandardMaterial({ map: textures.soilDry, roughness: 0.94 }),
  );
  mound.position.set(-0.55, 0.2, 0);
  mound.castShadow = true;
  mound.receiveShadow = true;
  tagInteractable(mound, { type: 'harvest', id: 'mound', label: 'Guludan Ubi Siap Panen' });
  root.add(mound);

  // Mature yellowing vines
  const vineGroup = new THREE.Group();
  const matureLeafMat = new THREE.MeshStandardMaterial({ color: 0xca8a04, roughness: 0.65 });
  const leafGeo = createHeartLeafGeometry(0.85);
  for (let i = 0; i < 8; i++) {
    const l = new THREE.Mesh(leafGeo, matureLeafMat);
    l.position.set(-1.3 + i * 0.22, 0.5, (i % 2 === 0 ? 1 : -1) * 0.25);
    l.rotation.y = i;
    vineGroup.add(l);
  }
  root.add(vineGroup);

  // Harvest crate
  const crateMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.8 });
  const crate = new THREE.Mesh(new THREE.BoxGeometry(1.0, 0.45, 0.8), crateMat);
  crate.position.set(1.45, 0.225, 0.1);
  crate.castShadow = true;
  crate.receiveShadow = true;
  tagInteractable(crate, { type: 'harvest', id: 'crate', label: 'Peti Hasil Panen' });
  root.add(crate);

  // Harvested tubers inside crate
  const harvestedTubers = new THREE.Group();
  harvestedTubers.position.set(1.45, 0.5, 0.1);
  const colors = [0x6b21a8, 0xea580c, 0x9a3412, 0x7e22ce, 0xd97706];
  colors.forEach((col, i) => {
    const t = new THREE.Mesh(
      createTuberGeometry(0.11, 0.38),
      new THREE.MeshStandardMaterial({ color: col, roughness: 0.6 }),
    );
    t.position.set((i - 2) * 0.16, 0.04 + (i % 2) * 0.08, (i % 2 === 0 ? 1 : -1) * 0.12);
    t.rotation.set(0.2, i * 0.7, 0.15);
    t.castShadow = true;
    harvestedTubers.add(t);
  });
  harvestedTubers.visible = false;
  root.add(harvestedTubers);

  const updateHarvestStage = (pruned: boolean, harvested: boolean) => {
    vineGroup.visible = !pruned && !harvested;
    harvestedTubers.visible = harvested;
  };

  return { root, updateHarvestStage };
}

// ============================================================================
// 9. ENVIRONMENT PROPS, TREES, FENCES & MISSION SIGNPOSTS
// ============================================================================
export function createMissionSignpost(
  missionId: MissionId,
  shortTitle: string,
  textures: ProceduralTextureSet,
): THREE.Group {
  const group = new THREE.Group();
  const postMat = new THREE.MeshStandardMaterial({ map: textures.wood, roughness: 0.8 });
  const post = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 1.3, 10), postMat);
  post.position.y = 0.65;
  post.castShadow = true;
  group.add(post);

  const plaqueTex = createSignpostPlaqueTexture(missionId, shortTitle);
  const plaque = new THREE.Mesh(
    new THREE.BoxGeometry(1.1, 0.55, 0.07),
    new THREE.MeshStandardMaterial({ map: plaqueTex, roughness: 0.65 }),
  );
  plaque.position.set(0, 1.25, 0);
  plaque.castShadow = true;
  group.add(plaque);

  tagInteractable(group, {
    type: 'mission',
    id: String(missionId),
    label: `Pos ${missionId}: ${shortTitle}`,
  });

  return group;
}

export function createEnvironmentDecor(
  scene: THREE.Scene,
  textures: ProceduralTextureSet,
): THREE.Group {
  const decor = new THREE.Group();

  // Rolling ground extending far to horizon fog
  const groundGeo = new THREE.PlaneGeometry(140, 140, 24, 24);
  groundGeo.rotateX(-Math.PI / 2);
  const posAttr = groundGeo.attributes.position;
  for (let i = 0; i < posAttr.count; i++) {
    const x = posAttr.getX(i);
    const z = posAttr.getZ(i);
    const dist = Math.hypot(x, z);
    if (dist > 20) {
      const hill = Math.sin(x * 0.09) * Math.cos(z * 0.09) * ((dist - 20) * 0.12);
      posAttr.setY(i, Math.max(0, hill));
    }
  }
  groundGeo.computeVertexNormals();
  const ground = new THREE.Mesh(
    groundGeo,
    new THREE.MeshStandardMaterial({ map: textures.grass, roughness: 0.95 }),
  );
  ground.receiveShadow = true;
  decor.add(ground);

  // Stepping stone garden walkways
  const stoneMat = new THREE.MeshStandardMaterial({ map: textures.stone, roughness: 0.9 });
  for (let a = 0; a < 28; a++) {
    const theta = (a / 28) * Math.PI * 2;
    const rad = 7.4 + Math.sin(a * 2) * 0.25;
    const stone = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.46, 0.06, 9), stoneMat);
    stone.position.set(Math.cos(theta) * rad, 0.025, Math.sin(theta) * rad);
    stone.receiveShadow = true;
    decor.add(stone);
  }

  // Bamboo perimeter fence
  const bambooMat = new THREE.MeshStandardMaterial({ map: textures.bamboo, roughness: 0.78 });
  const fenceRadius = 15.5;
  for (let i = 0; i < 32; i++) {
    const angle = (i / 32) * Math.PI * 2;
    const fx = Math.cos(angle) * fenceRadius;
    const fz = Math.sin(angle) * fenceRadius;
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.08, 1.15, 8), bambooMat);
    pole.position.set(fx, 0.57, fz);
    pole.castShadow = true;
    decor.add(pole);

    const nextAngle = ((i + 1) / 32) * Math.PI * 2;
    const nx = Math.cos(nextAngle) * fenceRadius;
    const nz = Math.sin(nextAngle) * fenceRadius;
    const railLen = Math.hypot(nx - fx, nz - fz);
    const rail = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, railLen, 6), bambooMat);
    rail.position.set((fx + nx) / 2, 0.78, (fz + nz) / 2);
    rail.rotation.y = Math.atan2(nx - fx, nz - fz);
    rail.rotation.x = Math.PI / 2;
    decor.add(rail);
  }

  // Multi-part tropical shade trees around perimeter
  const trunkMat = new THREE.MeshStandardMaterial({ color: 0x6b4423, roughness: 0.9 });
  const canopyMat1 = new THREE.MeshStandardMaterial({ color: 0x15803d, roughness: 0.78 });
  const canopyMat2 = new THREE.MeshStandardMaterial({ color: 0x22c55e, roughness: 0.75 });
  const treeAngles = [0.25, 0.9, 1.65, 2.35, 3.05, 3.85, 4.6, 5.4, 5.95];
  treeAngles.forEach((ang, idx) => {
    const dist = 17.5 + (idx % 3) * 2.5;
    const tree = new THREE.Group();
    tree.position.set(Math.cos(ang) * dist, 0, Math.sin(ang) * dist);
    const scale = 0.88 + (idx % 3) * 0.18;
    tree.scale.setScalar(scale);

    const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.34, 2.6, 10), trunkMat);
    trunk.position.y = 1.3;
    trunk.castShadow = true;
    tree.add(trunk);

    const crown1 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.45, 1), canopyMat1);
    crown1.position.set(0, 3.1, 0);
    crown1.castShadow = true;
    const crown2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.05, 1), canopyMat2);
    crown2.position.set(0.6, 3.65, 0.4);
    crown2.castShadow = true;
    const crown3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.95, 1), canopyMat1);
    crown3.position.set(-0.55, 3.45, -0.35);
    crown3.castShadow = true;
    tree.add(crown1, crown2, crown3);

    decor.add(tree);
  });

  // Irrigation water barrel near garden center
  const barrel = new THREE.Group();
  barrel.position.set(-2.2, 0, -2.5);
  const drum = new THREE.Mesh(
    new THREE.CylinderGeometry(0.42, 0.4, 0.88, 16),
    new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.55 }),
  );
  drum.position.y = 0.44;
  drum.castShadow = true;
  const waterSurface = new THREE.Mesh(
    new THREE.CircleGeometry(0.38, 16),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.15 }),
  );
  waterSurface.rotation.x = -Math.PI / 2;
  waterSurface.position.y = 0.82;
  barrel.add(drum, waterSurface);
  decor.add(barrel);

  scene.add(decor);
  return decor;
}
