import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import {
  AnatomyPartId,
  GardenCareVisualState,
  MissionId,
  PlantingMethodFocus,
  ScreenMode,
} from '../types/mpi';
import { createProceduralTextures } from '../three/textures';
import {
  createAnatomyStation,
  createCareGardenStation,
  createComparisonStation,
  createEnvironmentDecor,
  createFarmerCharacter,
  createGazeboStation,
  createHarvestStation,
  createMissionSignpost,
  createPrepBedStation,
  createSeedlingStation,
  InteractablePayload,
} from '../three/models';
import { MISSIONS } from '../data/materiUbi';

export interface Farm3DSyncState {
  screen: ScreenMode;
  activeMission: MissionId;
  selectedAnatomyPart: AnatomyPartId | null;
  prepClearedWeeds: boolean;
  prepTilledBed: boolean;
  prepAddedCompost: boolean;
  selectedSeedlingId: string | null;
  plantedCorrectly: boolean;
  compareFocus: PlantingMethodFocus;
  sackStepCount: number;
  careVisualState: GardenCareVisualState;
  harvestPruned: boolean;
  harvestDone: boolean;
  cheerTrigger: number;
}

interface FarmViewport3DProps {
  syncState: Farm3DSyncState;
  onInteract: (payload: InteractablePayload) => void;
  cameraResetTrigger: number;
}

interface CameraPreset {
  pos: [number, number, number];
  target: [number, number, number];
}

// Station layout around the farmstead circle (radius ~7.6)
const STATION_ANGLES: Record<MissionId, number> = {
  1: -Math.PI * 0.72,
  2: -Math.PI * 0.43,
  3: -Math.PI * 0.14,
  4: Math.PI * 0.15,
  5: Math.PI * 0.45,
  6: Math.PI * 0.74,
  7: Math.PI * 1.03,
};

function getStationPosition(id: MissionId): [number, number, number] {
  const angle = STATION_ANGLES[id];
  const r = 7.6;
  return [Math.cos(angle) * r, 0, Math.sin(angle) * r];
}

function getCameraPreset(sync: Farm3DSyncState): CameraPreset {
  if (sync.screen === 'opening') {
    return { pos: [4.2, 3.1, 7.6], target: [0, 1.0, -0.5] };
  }
  if (sync.screen === 'hub' || sync.screen === 'evaluation') {
    return { pos: [0.5, 11.2, 14.5], target: [0, 0.5, 0] };
  }

  const [sx, , sz] = getStationPosition(sync.activeMission);
  const angle = STATION_ANGLES[sync.activeMission];
  const inwardX = Math.cos(angle);
  const inwardZ = Math.sin(angle);

  // Offset camera slightly inward toward center looking outward at the station
  if (sync.activeMission === 5) {
    if (sync.compareFocus === 'lahan') {
      return {
        pos: [sx - inwardX * 3.8 - inwardZ * 1.3, 2.5, sz - inwardZ * 3.8 + inwardX * 1.3],
        target: [sx - inwardZ * 1.2, 0.5, sz + inwardX * 1.2],
      };
    }
    if (sync.compareFocus === 'karung') {
      return {
        pos: [sx - inwardX * 3.8 + inwardZ * 1.3, 2.5, sz - inwardZ * 3.8 - inwardX * 1.3],
        target: [sx + inwardZ * 1.2, 0.6, sz - inwardX * 1.2],
      };
    }
  }

  const dist = sync.activeMission === 2 ? 3.5 : 4.6;
  const height = sync.activeMission === 2 ? 2.25 : 2.65;
  return {
    pos: [sx - inwardX * dist, height, sz - inwardZ * dist],
    target: [sx, sync.activeMission === 2 ? 0.95 : 0.65, sz],
  };
}

// Pre-allocated math helpers outside render loop (zero GC)
const _targetPos = new THREE.Vector3();
const _targetLook = new THREE.Vector3();
const _mouse = new THREE.Vector2();

export const FarmViewport3D: React.FC<FarmViewport3DProps> = ({
  syncState,
  onInteract,
  cameraResetTrigger,
}) => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const syncRef = useRef<Farm3DSyncState>(syncState);
  const onInteractRef = useRef(onInteract);
  const transitionActiveRef = useRef<boolean>(true);
  const lastCheerRef = useRef<number>(syncState.cheerTrigger);
  const cheerTimerRef = useRef<number>(0);

  const [hoveredLabel, setHoveredLabel] = useState<string | null>(null);
  const [webglError, setWebglError] = useState<boolean>(false);

  // Keep refs updated without tearing down WebGL scene
  useEffect(() => {
    const prev = syncRef.current;
    const cameraTargetChanged =
      prev.screen !== syncState.screen ||
      prev.activeMission !== syncState.activeMission ||
      prev.compareFocus !== syncState.compareFocus;

    if (syncState.cheerTrigger !== lastCheerRef.current) {
      lastCheerRef.current = syncState.cheerTrigger;
      cheerTimerRef.current = 1.6;
    }

    syncRef.current = syncState;
    if (cameraTargetChanged) {
      transitionActiveRef.current = true;
    }
  }, [syncState]);

  useEffect(() => {
    if (cameraResetTrigger > 0) {
      transitionActiveRef.current = true;
    }
  }, [cameraResetTrigger]);

  useEffect(() => {
    onInteractRef.current = onInteract;
  }, [onInteract]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const isSoftwareGl = (() => {
      try {
        const probe = document.createElement('canvas');
        const gl = probe.getContext('webgl2') || probe.getContext('webgl');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param));
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch {
        return true;
      }
    })();

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglError(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth || window.innerWidth, container.clientHeight || window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    const canvas = renderer.domElement;
    canvas.style.display = 'block';
    canvas.style.width = '100%';
    canvas.style.height = '100%';
    container.appendChild(canvas);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglError(true);
    };
    const handleContextRestored = () => {
      setWebglError(false);
    };
    canvas.addEventListener('webglcontextlost', handleContextLost);
    canvas.addEventListener('webglcontextrestored', handleContextRestored);

    const scene = new THREE.Scene();
    const skyColor = new THREE.Color(0xdbeafe);
    scene.background = skyColor;
    scene.fog = new THREE.FogExp2(0xdbeafe, 0.017);

    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTex = pmremGenerator.fromScene(roomEnv, 0.04).texture;
    scene.environment = envTex;
    roomEnv.dispose();
    pmremGenerator.dispose();

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(48, width / height, 0.1, 140);
    const initialPreset = getCameraPreset(syncRef.current);
    camera.position.set(...initialPreset.pos);

    const controls = new OrbitControls(camera, canvas);
    controls.target.set(...initialPreset.target);
    controls.enableDamping = !isSoftwareGl;
    controls.dampingFactor = 0.06;
    controls.maxPolarAngle = Math.PI / 2 - 0.06;
    controls.minPolarAngle = 0.2;
    controls.minDistance = 2.1;
    controls.maxDistance = 24;
    controls.enablePan = false;
    controls.update();

    const onControlsStart = () => {
      transitionActiveRef.current = false;
    };
    controls.addEventListener('start', onControlsStart);

    // 3-Point Warm/Cool Outdoor Studio Lighting
    const hemiLight = new THREE.HemisphereLight(0xe0f2fe, 0x6b4f35, 0.72);
    scene.add(hemiLight);

    const sunLight = new THREE.DirectionalLight(0xfff1d6, 1.55);
    sunLight.position.set(14, 19, 11);
    sunLight.castShadow = !isSoftwareGl;
    sunLight.shadow.mapSize.width = 1024;
    sunLight.shadow.mapSize.height = 1024;
    sunLight.shadow.camera.near = 2;
    sunLight.shadow.camera.far = 52;
    sunLight.shadow.camera.left = -15;
    sunLight.shadow.camera.right = 15;
    sunLight.shadow.camera.top = 15;
    sunLight.shadow.camera.bottom = -15;
    sunLight.shadow.bias = -0.0005;
    sunLight.shadow.normalBias = 0.02;
    scene.add(sunLight);

    const rimLight = new THREE.DirectionalLight(0xbae6fd, 0.45);
    rimLight.position.set(-12, 8, -14);
    scene.add(rimLight);

    const textures = createProceduralTextures(renderer.capabilities.getMaxAnisotropy());
    createEnvironmentDecor(scene, textures);

    // Central Farmer Guide Raka
    const farmer = createFarmerCharacter(textures);
    farmer.root.position.set(0, 0, 0);
    scene.add(farmer.root);

    // Build all 7 Mission Stations around farmstead
    const gazebo = createGazeboStation(textures);
    const anatomy = createAnatomyStation(textures);
    const prepBed = createPrepBedStation(textures);
    const seedling = createSeedlingStation(textures);
    const comparison = createComparisonStation(textures);
    const careGarden = createCareGardenStation(textures);
    const harvest = createHarvestStation(textures);

    const stationMap: Record<MissionId, THREE.Group> = {
      1: gazebo,
      2: anatomy.root,
      3: prepBed.root,
      4: seedling.root,
      5: comparison.root,
      6: careGarden.root,
      7: harvest.root,
    };

    MISSIONS.forEach((m) => {
      const st = stationMap[m.id];
      const [sx, sy, sz] = getStationPosition(m.id);
      const angle = STATION_ANGLES[m.id];
      st.position.set(sx, sy, sz);
      // Orient station to face toward center of farmstead
      st.lookAt(0, 0, 0);
      scene.add(st);

      // Wooden numbered signpost beside each station
      const sign = createMissionSignpost(m.id, m.shortTitle, textures);
      const signDist = 5.35;
      sign.position.set(
        Math.cos(angle + 0.14) * signDist,
        0,
        Math.sin(angle + 0.14) * signDist,
      );
      sign.lookAt(0, 0.8, 0);
      scene.add(sign);
    });

    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Raycasting for 3D Hover & Click/Tap
    const raycaster = new THREE.Raycaster();
    raycaster.layers.set(1);

    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverCheck = 0;

    const updateMouseNDC = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      _mouse.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      _mouse.y = -((clientY - rect.top) / rect.height) * 2 + 1;
    };

    const pickInteractable = (): InteractablePayload | null => {
      raycaster.setFromCamera(_mouse, camera);
      const hits = raycaster.intersectObjects(scene.children, true);
      for (let i = 0; i < hits.length; i++) {
        const data = hits[i].object.userData?.interactable as InteractablePayload | undefined;
        if (data) return data;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerMove = (e: PointerEvent) => {
      const now = performance.now();
      if (now - lastHoverCheck < 55) return;
      lastHoverCheck = now;
      updateMouseNDC(e.clientX, e.clientY);
      const hit = pickInteractable();
      if (hit) {
        canvas.style.cursor = 'pointer';
        setHoveredLabel(hit.label);
      } else {
        canvas.style.cursor = 'grab';
        setHoveredLabel(null);
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      const moveDist = Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY);
      if (moveDist > 8) return; // Ignore orbit drags
      updateMouseNDC(e.clientX, e.clientY);
      const hit = pickInteractable();
      if (hit) {
        onInteractRef.current(hit);
      }
    };

    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    // Animation loop (with software WebGL afterDraw pacing)
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      const gl = renderer.getContext() as WebGL2RenderingContext;
      const sync = gl.fenceSync ? gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      gl.flush();
      const poll = () => {
        if (disposed) return;
        const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
        if (state === gl.UNSIGNALED) {
          frameId = window.setTimeout(poll, 5);
        } else {
          if (sync) gl.deleteSync(sync);
          frameId = window.setTimeout(cb, 80);
        }
      };
      frameId = window.setTimeout(poll, 5);
    }

    function applyDynamicStationVisuals(cur: Farm3DSyncState) {
      anatomy.setSelectedPart(cur.selectedAnatomyPart);
      prepBed.updateState(cur.prepClearedWeeds, cur.prepTilledBed, cur.prepAddedCompost);
      seedling.updateState(cur.selectedSeedlingId, cur.plantedCorrectly);
      comparison.updateSackProgress(cur.sackStepCount);
      careGarden.applyVisualState(cur.careVisualState);
      harvest.updateHarvestStage(cur.harvestPruned, cur.harvestDone);
    }

    function tick() {
      if (disposed) return;
      const delta = Math.min(clock.getDelta(), 0.05);
      const elapsed = clock.elapsedTime;
      const cur = syncRef.current;

      applyDynamicStationVisuals(cur);

      // Farmer character animation (breathing, waving, facing active station)
      farmer.bodyGroup.position.y = Math.sin(elapsed * 2.2) * 0.025;
      if (cheerTimerRef.current > 0) {
        cheerTimerRef.current = Math.max(0, cheerTimerRef.current - delta);
        farmer.bodyGroup.position.y += Math.abs(Math.sin(elapsed * 9)) * 0.14;
        farmer.rightArm.rotation.z = -2.3 + Math.sin(elapsed * 12) * 0.3;
        farmer.leftArm.rotation.z = 2.3 - Math.sin(elapsed * 12) * 0.3;
      } else if (cur.screen === 'opening') {
        farmer.rightArm.rotation.z = -2.2 + Math.sin(elapsed * 5) * 0.35;
        farmer.leftArm.rotation.z = 0.15;
      } else {
        farmer.rightArm.rotation.z = -0.15 + Math.sin(elapsed * 1.5) * 0.05;
        farmer.leftArm.rotation.z = 0.15 - Math.sin(elapsed * 1.5) * 0.05;
      }

      if (cur.screen === 'mission') {
        const [sx, , sz] = getStationPosition(cur.activeMission);
        const targetYaw = Math.atan2(sx, sz);
        farmer.root.rotation.y = THREE.MathUtils.damp(farmer.root.rotation.y, targetYaw, 5, delta);
      } else {
        farmer.root.rotation.y = THREE.MathUtils.damp(farmer.root.rotation.y, 0.35, 4, delta);
      }

      // Smooth damped camera preset transitions
      if (transitionActiveRef.current) {
        const preset = getCameraPreset(cur);
        _targetPos.set(...preset.pos);
        _targetLook.set(...preset.target);

        const dampFactor = 4.2;
        camera.position.x = THREE.MathUtils.damp(camera.position.x, _targetPos.x, dampFactor, delta);
        camera.position.y = THREE.MathUtils.damp(camera.position.y, _targetPos.y, dampFactor, delta);
        camera.position.z = THREE.MathUtils.damp(camera.position.z, _targetPos.z, dampFactor, delta);

        controls.target.x = THREE.MathUtils.damp(controls.target.x, _targetLook.x, dampFactor, delta);
        controls.target.y = THREE.MathUtils.damp(controls.target.y, _targetLook.y, dampFactor, delta);
        controls.target.z = THREE.MathUtils.damp(controls.target.z, _targetLook.z, dampFactor, delta);

        if (
          camera.position.distanceTo(_targetPos) < 0.05 &&
          controls.target.distanceTo(_targetLook) < 0.05
        ) {
          transitionActiveRef.current = false;
        }
      }

      controls.update();
      renderer.render(scene, camera);

      if (isSoftwareGl) {
        afterDraw(tick);
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    tick();

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerup', onPointerUp);
      canvas.removeEventListener('webglcontextlost', handleContextLost);
      canvas.removeEventListener('webglcontextrestored', handleContextRestored);
      controls.removeEventListener('start', onControlsStart);
      controls.dispose();
      envTex.dispose();
      textures.dispose();
      scene.traverse((obj) => {
        if ((obj as THREE.Mesh).isMesh) {
          const mesh = obj as THREE.Mesh;
          mesh.geometry?.dispose();
          if (Array.isArray(mesh.material)) {
            mesh.material.forEach((m) => m.dispose());
          } else {
            mesh.material?.dispose();
          }
        }
      });
      renderer.dispose();
      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div className="relative w-full h-full overflow-hidden bg-sky-100">
      {/* Dedicated isolated container for WebGL canvas */}
      <div ref={mountRef} className="w-full h-full" />

      {/* 3D Hover Affordance Label (solid surface, zero backdrop-filter over WebGL) */}
      {hoveredLabel && !webglError && (
        <div className="pointer-events-none fixed top-20 left-1/2 -translate-x-1/2 z-20 px-3.5 py-1.5 rounded-lg bg-[#14241B] text-[#FAF8F2] text-xs font-medium shadow-md border border-emerald-700/40 whitespace-nowrap">
          Klik objek 3D: {hoveredLabel}
        </div>
      )}

      {/* Graceful Fallback if WebGL fails */}
      {webglError && (
        <div className="absolute inset-0 z-10 flex items-center justify-center bg-[#F6F4EC] p-6">
          <div className="max-w-md rounded-xl bg-white p-6 border border-stone-200 shadow-sm text-center">
            <h2 className="text-lg font-bold text-[#14241B] mb-2">
              Mode Visualisasi Alternatif
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              Perangkat saat ini mengalami kendala konteks WebGL 3D. Kamu tetap dapat
              menjalankan seluruh misi belajar, simulasi langkah budidaya, drag-and-drop,
              dan evaluasi melalui panel pembelajaran di layar.
            </p>
          </div>
        </div>
      )}
    </div>
  );
};
