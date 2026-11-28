import {
  ACESFilmicToneMapping,
  CanvasTexture,
  CatmullRomCurve3,
  Clock,
  Color,
  Euler,
  Group,
  IcosahedronGeometry,
  InstancedMesh,
  MathUtils,
  Mesh,
  MeshBasicMaterial,
  MeshPhysicalMaterial,
  Object3D,
  PerspectiveCamera,
  PlaneGeometry,
  PMREMGenerator,
  PointLight,
  Quaternion,
  Scene,
  SRGBColorSpace,
  TubeGeometry,
  Vector3,
  WebGLRenderer,
} from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { ARTIFACTS, artifactTexture } from "./stageArtifacts";

const INK = "#09090c";
const VIOLET = 0xa78bfa;
const INDIGO = 0x6366f1;
const WHITE = 0xf5f5fa;
const CAMERA_Z = 7;
const TILES = 12;
const ROADMAP_TILES = 6;

// Transmission only refracts opaque objects, so the light is baked into an opaque plane
// that fades to exactly the page colour well before its edge.
function glowTexture() {
  const size = 512;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = INK;
  ctx.fillRect(0, 0, size, size);
  ctx.globalCompositeOperation = "lighter";
  const blob = (x, y, radius, rgb, strength) => {
    const gradient = ctx.createRadialGradient(x * size, y * size, 0, x * size, y * size, radius * size);
    gradient.addColorStop(0, `rgba(${rgb}, ${strength})`);
    gradient.addColorStop(0.45, `rgba(${rgb}, ${strength * 0.3})`);
    gradient.addColorStop(1, `rgba(${rgb}, 0)`);
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, size, size);
  };
  blob(0.5, 0.5, 0.26, "110, 60, 230", 0.36);
  blob(0.57, 0.44, 0.18, "70, 80, 230", 0.3);
  blob(0.44, 0.56, 0.14, "190, 70, 230", 0.18);
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  return texture;
}

// mulberry32: small seeds still give well-spread first values.
const seeded = (seed) => {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
};

const damp = (current, target, lambda, dt) => MathUtils.lerp(current, target, 1 - Math.exp(-lambda * dt));
const wrap = (value, range) => ((((value + range) % (2 * range)) + 2 * range) % (2 * range)) - range;

export function createStageScene(canvas, { still = false } = {}) {
  const small = window.innerWidth < 1024;
  const renderer = new WebGLRenderer({ canvas, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, small ? 1.25 : 1.6));
  renderer.toneMapping = ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.outputColorSpace = SRGBColorSpace;

  const scene = new Scene();
  scene.background = new Color(INK);
  const pmrem = new PMREMGenerator(renderer);
  const envTarget = pmrem.fromScene(new RoomEnvironment(), 0.04);
  scene.environment = envTarget.texture;
  scene.environmentIntensity = 0.55;

  const camera = new PerspectiveCamera(35, 1, 0.1, 60);
  camera.position.set(0, 0, CAMERA_Z);

  const disposables = [envTarget, pmrem];
  const track = (item) => {
    disposables.push(item);
    return item;
  };

  const backdrop = new Mesh(
    track(new PlaneGeometry(30, 30)),
    track(new MeshBasicMaterial({ map: track(glowTexture()), toneMapped: false }))
  );
  backdrop.position.z = -6;
  scene.add(backdrop);

  // Glass clears up as work moves right: Discover is frosted, Shipped is clear.
  const glassFor = (roughness, thickness) =>
    track(
      new MeshPhysicalMaterial({
        color: 0xffffff,
        roughness,
        transmission: 1,
        thickness,
        ior: 1.45,
        dispersion: small ? 0 : 0.4,
        iridescence: 0.3,
        iridescenceIOR: 1.25,
        clearcoat: 0.5,
        clearcoatRoughness: 0.12,
        specularIntensity: 0.6,
        attenuationColor: new Color(0xd9d0ff),
        attenuationDistance: 1.6,
      })
    );
  const materials = [glassFor(0.2, 0.5), glassFor(0.09, 0.7), glassFor(0.02, 0.9)];
  materials[2].attenuationColor = new Color(0xb69cff);
  materials[2].attenuationDistance = 0.9;

  const tileGeometry = track(new RoundedBoxGeometry(0.78, 0.5, 0.06, 4, 0.05));
  const faceGeometry = track(new PlaneGeometry(0.74, 0.46));
  const anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const tiles = Array.from({ length: TILES }, (_, i) => {
    const random = seeded(i * 977 + 13);
    // Roadmap cards clear up as work moves right; the backlog is mid-frost.
    const column = i < ROADMAP_TILES ? Math.floor(i / 2) : 1;
    const mesh = new Mesh(tileGeometry, materials[column]);
    const faceMaterial = track(
      new MeshBasicMaterial({ map: track(artifactTexture(ARTIFACTS[i], anisotropy)), toneMapped: false })
    );
    // One face per side, each just behind the glass from its own viewpoint, so cards read from any angle.
    [-1, 1].forEach((side) => {
      const face = new Mesh(faceGeometry, faceMaterial);
      face.position.z = side * 0.034;
      if (side > 0) face.rotation.y = Math.PI;
      mesh.add(face);
    });
    const r = Array.from({ length: 6 }, random);
    mesh.position.set((r[0] - 0.5) * 9, (r[1] - 0.5) * 6, -2 - r[2] * 3);
    mesh.quaternion.setFromEuler(new Euler(r[3] * 6, r[4] * 6, r[5] * 6));
    scene.add(mesh);
    return { mesh, r, phase: r[0] * Math.PI * 2, goal: new Vector3(), goalQuat: new Quaternion(), scale: 1 };
  });

  // The roadmap lives on a tilted plane so the grid reads as an isometric board.
  const grid = new Group();
  grid.rotation.set(-0.32, -0.55, -0.06);
  scene.add(grid);
  const slot = new Object3D();
  grid.add(slot);

  const curve = new CatmullRomCurve3([
    new Vector3(-2.2, 0.9, -0.35),
    new Vector3(-0.95, 0.31, -0.3),
    new Vector3(0, -0.31, -0.3),
    new Vector3(0.95, 0.31, -0.3),
    new Vector3(2.2, -0.4, -0.35),
  ]);
  const pipeline = new Group();
  grid.add(pipeline);
  pipeline.add(new Mesh(track(new TubeGeometry(curve, 220, 0.009, 6)), track(new MeshBasicMaterial({ color: VIOLET, toneMapped: false }))));
  const beadGeometry = track(new IcosahedronGeometry(0.03, 1));
  const beadMaterial = track(new MeshBasicMaterial({ color: WHITE, toneMapped: false }));
  const beads = Array.from({ length: 5 }, () => {
    const bead = new Mesh(beadGeometry, beadMaterial);
    pipeline.add(bead);
    return bead;
  });

  const DUST = small ? 60 : 110;
  const dust = new InstancedMesh(track(new IcosahedronGeometry(0.011, 0)), track(new MeshBasicMaterial({ color: 0x7c6fd6, toneMapped: false })), DUST);
  const dummy = new Object3D();
  const dustRandom = seeded(4242);
  for (let i = 0; i < DUST; i += 1) {
    dummy.position.set((dustRandom() - 0.5) * 12, (dustRandom() - 0.5) * 8, -1.5 - dustRandom() * 3.5);
    dummy.scale.setScalar(0.5 + dustRandom() * 1.1);
    dummy.updateMatrix();
    dust.setMatrixAt(i, dummy.matrix);
  }
  scene.add(dust);

  const warm = new PointLight(VIOLET, 26, 14);
  warm.position.set(2.4, 1.8, 3);
  const cool = new PointLight(INDIGO, 14, 14);
  cool.position.set(-3, -1.5, 2);
  scene.add(warm, cool);

  const state = {
    mode: "drift",
    progress: 0,
    smoothProgress: 0,
    pointer: { x: 0, y: 0, ndcX: 9, ndcY: 9 },
    smooth: { x: 0, y: 0 },
    scatter: 1,
    spin: 0,
    spinVelocity: 0,
    roadmap: 0,
    glowX: 0,
    glowScale: 1,
    lastScroll: window.scrollY,
    active: true,
    frame: 0,
    width: 1,
    height: 1,
    halfW: 1,
    halfH: 1,
  };

  const euler = new Euler();
  const wobble = new Quaternion();
  const messyQuat = new Quaternion();
  const messyPos = new Vector3();
  const projected = new Vector3();
  const look = new Vector3();
  const gridWorld = new Vector3();
  const clock = new Clock();

  // Positions are authored at z = 0; deeper objects are pushed out so they keep the same screen spot.
  const depth = (z) => (CAMERA_Z - z) / CAMERA_Z;

  function messy(tile, out, quat) {
    const { r } = tile;
    const z = -1.4 - r[2] * 3;
    out.set((r[0] - 0.5) * 1.9 * state.halfW * depth(z), (r[1] - 0.5) * 1.9 * state.halfH * depth(z), z);
    quat.setFromEuler(euler.set(r[3] * 6, r[4] * 6, r[5] * 6));
  }

  function slotWorld(x, y, z, out, quat) {
    slot.position.set(x, y, z);
    slot.updateMatrixWorld(true);
    slot.getWorldPosition(out);
    slot.getWorldQuaternion(quat);
  }

  function computeGoal(tile, index, scrollY, p) {
    const { r, goal, goalQuat } = tile;
    const side = index % 2 ? 1 : -1;
    tile.scale = 1;

    switch (state.mode) {
      case "roadmap": {
        if (index < ROADMAP_TILES) {
          const column = Math.floor(index / 2);
          slotWorld((column - 1) * 0.95, index % 2 ? -0.31 : 0.31, 0, goal, goalQuat);
          tile.scale = grid.scale.x;
        } else {
          // The backlog: loose problems behind the headline that the pipeline pulls in on scroll.
          const k = index - ROADMAP_TILES;
          const z = -2.8 - r[2] * 1.6;
          messyPos.set((-0.35 - r[0] * 0.6) * state.halfW * depth(z), (r[1] - 0.5) * 1.7 * state.halfH * depth(z), z);
          messyQuat.setFromEuler(euler.set(r[3] * 2.4, r[4] * 2.4, r[5] * 1.2));
          slotWorld(-0.95, k % 2 ? -0.31 : 0.31, -0.16 * (1 + Math.floor(k / 2)), goal, goalQuat);
          const pull = MathUtils.smoothstep(p, 0.15 + k * 0.08, 0.6 + k * 0.06);
          goal.lerpVectors(messyPos, goal, pull);
          goalQuat.slerpQuaternions(messyQuat, goalQuat, pull);
          tile.scale = MathUtils.lerp(0.55, grid.scale.x, pull);
        }
        break;
      }
      case "stack": {
        const z = -2.4 - (index % 3) * 0.15;
        const y = (index - (TILES - 1) / 2) * 0.22 + Math.sin(scrollY * 0.002 - index * 0.55) * 0.06;
        goal.set(state.halfW * (small ? 0.7 : 0.86) * depth(z), y * depth(z), z);
        goalQuat.setFromEuler(euler.set(-1.15, Math.sin(scrollY * 0.0015 - index * 0.4) * 0.35, -0.5));
        tile.scale = small ? 0.6 : 0.85;
        break;
      }
      case "chaos": {
        messy(tile, goal, goalQuat);
        break;
      }
      default: {
        const read = state.mode === "read";
        const z = read ? -2.6 - r[2] * 2.4 : -1 - r[2] * 3;
        const reach = read ? 0.98 + 0.18 * r[0] : 0.72 + 0.25 * r[0];
        const y = wrap((r[1] - 0.5) * 2.4 + scrollY * 0.0011 * (0.5 + r[2]), 1.25);
        tile.wrapped = tile.lastY !== undefined && Math.abs(y - tile.lastY) > 1.5;
        tile.lastY = y;
        goal.set(side * state.halfW * reach * depth(z), y * state.halfH * depth(z), z);
        goalQuat.setFromEuler(euler.set(r[3] * 2 - 1, r[4] * 2 - 1, r[5] - 0.5));
        tile.scale = read ? 0.7 : 1.05;
      }
    }

    if (state.scatter > 0.001) {
      messy(tile, messyPos, messyQuat);
      goal.lerp(messyPos, state.scatter);
      goalQuat.slerp(messyQuat, state.scatter);
    }
  }

  function layoutGrid() {
    const wide = state.width >= 1024;
    grid.position.set(state.halfW * (wide ? 0.5 : 1.05), wide ? -0.05 : state.halfH * 1.12, wide ? -0.9 : -2.4);
    grid.scale.setScalar(wide ? Math.min(1.15, state.halfH / 1.9) : 0.48);
    grid.updateMatrixWorld(true);
  }

  function resize() {
    state.width = canvas.clientWidth || window.innerWidth;
    state.height = canvas.clientHeight || window.innerHeight;
    renderer.setSize(state.width, state.height, false);
    camera.aspect = state.width / state.height;
    camera.updateProjectionMatrix();
    state.halfH = CAMERA_Z * Math.tan(MathUtils.degToRad(camera.fov / 2));
    state.halfW = state.halfH * camera.aspect;
    layoutGrid();
    if (still) renderStill();
  }

  function frame(t, dt, snap = false) {
    const scrollY = window.scrollY;
    const scrollVelocity = (scrollY - state.lastScroll) / Math.max(dt, 1 / 120);
    state.lastScroll = scrollY;

    const lambda = (fast) => (snap ? Infinity : fast);
    state.scatter = snap ? 0 : state.scatter * Math.exp(-1.5 * dt);
    const p = (state.smoothProgress = damp(state.smoothProgress, state.progress, lambda(5), dt));
    const sx = (state.smooth.x = damp(state.smooth.x, state.pointer.x, lambda(2.6), dt));
    const sy = (state.smooth.y = damp(state.smooth.y, state.pointer.y, lambda(2.6), dt));
    state.spinVelocity = damp(state.spinVelocity, MathUtils.clamp(scrollVelocity * 0.0009, -2.5, 2.5), 3, dt);
    state.spin += (0.05 + state.spinVelocity) * dt;
    const roadmap = (state.roadmap = damp(state.roadmap, state.mode === "roadmap" ? 1 : 0, lambda(2.4), dt));

    const chaos = state.mode === "chaos";
    const stacked = state.mode === "stack";
    const lag = MathUtils.clamp(-scrollVelocity * 0.00012, -0.35, 0.35);

    tiles.forEach((tile, index) => {
      computeGoal(tile, index, scrollY, p);
      const amp = chaos ? 0.9 : stacked ? 0.05 : 0.12;
      const turn = stacked ? state.spinVelocity * 0.25 : state.spin * (chaos ? 1 : 0.6) * (index % 2 ? 1 : -1);
      wobble.setFromEuler(
        euler.set(
          Math.sin(t * 0.5 + tile.phase) * amp,
          Math.cos(t * 0.4 + tile.phase) * amp + turn,
          Math.sin(t * 0.3 + tile.phase) * amp * 0.5
        )
      );
      tile.goalQuat.multiply(wobble);
      tile.goal.x += Math.sin(t * 0.6 + tile.phase) * 0.06;
      tile.goal.y += Math.cos(t * 0.5 + tile.phase) * 0.07 + lag * (0.5 + tile.r[2]);

      // Cards duck away from the pointer, then spring back.
      projected.copy(tile.mesh.position).project(camera);
      const dx = (projected.x - state.pointer.ndcX) * camera.aspect;
      const dy = projected.y - state.pointer.ndcY;
      const distance = Math.hypot(dx, dy);
      if (distance < 0.45 && distance > 0.0001) {
        const push = ((0.45 - distance) / 0.45) ** 2 * 0.9;
        tile.goal.x += (dx / distance) * push;
        tile.goal.y += (dy / distance) * push;
        tile.goal.z += push * 0.6;
      }

      const mesh = tile.mesh;
      if (tile.wrapped) mesh.position.y = tile.goal.y;
      mesh.position.x = damp(mesh.position.x, tile.goal.x, lambda(2.2), dt);
      mesh.position.y = damp(mesh.position.y, tile.goal.y, lambda(2.2), dt);
      mesh.position.z = damp(mesh.position.z, tile.goal.z, lambda(2.2), dt);
      mesh.quaternion.slerp(tile.goalQuat, snap ? 1 : 1 - Math.exp(-2.6 * dt));
      mesh.scale.setScalar(damp(mesh.scale.x, tile.scale, lambda(2.2), dt));
    });

    pipeline.visible = roadmap > 0.01;
    pipeline.scale.setScalar(Math.max(roadmap, 0.001));
    beads.forEach((bead, j) => bead.position.copy(curve.getPointAt((t * 0.09 + j / beads.length + p * 0.6) % 1)));

    dust.rotation.set(sy * 0.1, t * 0.02 + scrollY * 0.00025 + sx * 0.2, 0);

    const focusX = { roadmap: grid.position.x * 1.7, stack: state.halfW * 1.5 }[state.mode] ?? 0;
    const focusScale = { roadmap: 1, stack: 0.85, chaos: 1.1, read: 0.5 }[state.mode] ?? 0.7;
    state.glowX = damp(state.glowX, focusX, lambda(1.8), dt);
    state.glowScale = damp(state.glowScale, focusScale, lambda(1.8), dt);
    backdrop.position.x = state.glowX;
    backdrop.scale.setScalar(state.glowScale);

    // One continuous camera: drift with the pointer, dolly toward the board on the hero scroll.
    gridWorld.copy(grid.position);
    const dolly = p * roadmap;
    camera.position.set(
      MathUtils.lerp(sx * 0.45, gridWorld.x * 0.8, dolly),
      MathUtils.lerp(-sy * 0.3, gridWorld.y, dolly),
      CAMERA_Z - dolly * 3
    );
    look.set(gridWorld.x * dolly * 0.9, gridWorld.y * dolly, 0);
    camera.lookAt(look);

    renderer.render(scene, camera);
  }

  function renderStill() {
    frame(0, 1 / 60, true);
  }

  function loop() {
    if (!state.active) return;
    const dt = Math.min(clock.getDelta(), 0.05);
    frame(clock.elapsedTime, dt);
    state.frame = requestAnimationFrame(loop);
  }

  const onPointer = (event) => {
    if (event.pointerType !== "mouse") return;
    state.pointer.x = event.clientX / window.innerWidth - 0.5;
    state.pointer.y = event.clientY / window.innerHeight - 0.5;
    state.pointer.ndcX = state.pointer.x * 2;
    state.pointer.ndcY = -state.pointer.y * 2;
  };
  const onLeave = () => {
    state.pointer.ndcX = 9;
    state.pointer.ndcY = 9;
  };
  const onVisibility = () => setActive(!document.hidden);

  function setActive(active) {
    if (still || active === state.active) return;
    state.active = active;
    if (active) {
      clock.getDelta();
      state.frame = requestAnimationFrame(loop);
    } else {
      cancelAnimationFrame(state.frame);
    }
  }

  window.addEventListener("pointermove", onPointer, { passive: true });
  document.documentElement.addEventListener("pointerleave", onLeave);
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  if (!still) state.frame = requestAnimationFrame(loop);

  return {
    resize,
    setMode(mode) {
      state.mode = mode;
      if (still) renderStill();
    },
    setProgress(value) {
      state.progress = value;
      if (still) renderStill();
    },
    burst() {
      if (still) return;
      state.scatter = Math.max(state.scatter, 0.85);
      state.spinVelocity += 1.5;
    },
    dispose() {
      state.active = false;
      cancelAnimationFrame(state.frame);
      window.removeEventListener("pointermove", onPointer);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("visibilitychange", onVisibility);
      for (const item of disposables) item.dispose?.();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
