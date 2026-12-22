import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

/** Box projection chosen per triangle, so no triangle is stretched across two axes. */
function projectUVs(geometry, scale = 0.28) {
  const g = geometry.index ? geometry.toNonIndexed() : geometry;
  const p = g.attributes.position;
  const uv = new Float32Array(p.count * 2);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
  for (let i = 0; i < p.count; i += 3) {
    a.fromBufferAttribute(p, i); b.fromBufferAttribute(p, i + 1); c.fromBufferAttribute(p, i + 2);
    b.sub(a); c.sub(a); b.cross(c);
    const nx = Math.abs(b.x), ny = Math.abs(b.y), nz = Math.abs(b.z);
    for (let k = i; k < i + 3; k++) {
      const x = p.getX(k), y = p.getY(k), z = p.getZ(k);
      const side = nz >= nx && nz >= ny, top = !side && ny >= nx;
      uv[k * 2] = (side || top ? x : z) * scale;
      uv[k * 2 + 1] = (top ? z : y) * scale;
    }
  }
  g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  return g;
}

/** Traces a polygon with rounded corners onto a Shape or Path. */
function trace(path, pts, r) {
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const c = new THREE.Vector2(...pts[i]);
    const toP = new THREE.Vector2(...pts[(i + n - 1) % n]).sub(c);
    const toN = new THREE.Vector2(...pts[(i + 1) % n]).sub(c);
    const s = c.clone().add(toP.setLength(Math.min(r, toP.length() * 0.45)));
    const e = c.clone().add(toN.setLength(Math.min(r, toN.length() * 0.45)));
    if (i === 0) path.moveTo(s.x, s.y); else path.lineTo(s.x, s.y);
    path.quadraticCurveTo(c.x, c.y, e.x, e.y);
  }
  path.closePath();
  return path;
}

/** Bevelled plate from a side profile, centred on z = 0. */
function plate(pts, depth, { r = 0.05, bevel = 0.02, holes = [] } = {}) {
  const shape = trace(new THREE.Shape(), pts, r);
  for (const h of holes) shape.holes.push(trace(new THREE.Path(), h.pts, h.r));
  return new THREE.ExtrudeGeometry(shape, {
    depth, curveSegments: 10, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel,
    bevelOffset: -bevel, bevelSegments: 4
  }).translate(0, 0, -depth / 2);
}

/** Turned part; points are [radius, position along the axis]. */
function lathe(pts, seg = 56) {
  return new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
}

/** Fine paint grain, so highlights are not perfectly clean. */
function grainTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d'), d = x.createImageData(256, 256);
  for (let i = 0; i < d.data.length; i += 4) {
    d.data[i] = d.data[i + 1] = d.data[i + 2] = 205 + Math.random() * 50;
    d.data[i + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(5, 5);
  return t;
}

function tagTexture() {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#15181d'; x.fillRect(0, 0, 512, 128);
  x.fillStyle = '#e4e0d4'; x.textBaseline = 'middle';
  x.font = '700 66px sans-serif'; x.fillText('VESPER', 28, 68);
  x.fillStyle = '#2fa7a0'; x.fillRect(400, 30, 82, 68);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

export class ArcRifleViewer3D {
  constructor(container, tileCanvas) {
    this.container = container;
    this.tileCanvas = tileCanvas;
    this.autoRotate = true;
    this.applyMode = 'painted';
    this.paintedMeshes = [];
    this.allWeaponMeshes = [];
    this.originalMaterials = new Map();

    // Renderer
    this.renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      preserveDrawingBuffer: true
    });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.setSize(container.clientWidth || 900, container.clientHeight || 480);
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.12;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(this.renderer.domElement);

    // Scene & Studio Environment
    this.scene = new THREE.Scene();
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    this.scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    // Camera
    const aspect = (container.clientWidth || 900) / Math.max(1, container.clientHeight || 480);
    this.camera = new THREE.PerspectiveCamera(34, aspect, 0.1, 100);
    this.camera.position.set(2.9, 1.7, 10.2);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 3.2;
    this.controls.maxDistance = 16;
    this.controls.target.set(0.25, 0.1, 0);
    this.controls.autoRotate = this.autoRotate;
    this.controls.autoRotateSpeed = 1.15;

    // Studio Lighting (ARC Raiders dark indigo mood)
    this.setupLights();

    // Subtle futuristic turntable floor ring
    const ringGeo = new THREE.RingGeometry(4.1, 4.18, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0xf4c01b,
      transparent: true,
      opacity: 0.22,
      side: THREE.DoubleSide
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = -Math.PI / 2;
    ring.position.y = -2.05;
    this.scene.add(ring);

    const grid = new THREE.GridHelper(14, 28, 0x3b2b73, 0x1e153d);
    grid.position.y = -2.06;
    this.scene.add(grid);

    const floor = new THREE.Mesh(new THREE.PlaneGeometry(16, 16), new THREE.ShadowMaterial({ opacity: 0.4 }));
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -2.05;
    floor.receiveShadow = true;
    this.scene.add(floor);

    // Dynamic stencil CanvasTexture
    this.stencilTexture = new THREE.CanvasTexture(this.tileCanvas);
    this.stencilTexture.colorSpace = THREE.SRGBColorSpace;
    this.stencilTexture.wrapS = THREE.RepeatWrapping;
    this.stencilTexture.wrapT = THREE.RepeatWrapping;
    this.stencilTexture.anisotropy = this.renderer.capabilities.getMaxAnisotropy();

    // Materials
    this.paintedMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      map: this.stencilTexture,
      roughness: 0.42,
      metalness: 0.28
    });

    this.paintedMat.roughnessMap = this.paintedMat.bumpMap = grainTexture();
    this.paintedMat.bumpScale = 0.25;

    const std = (color, roughness, metalness) =>
      new THREE.MeshStandardMaterial({ color, roughness, metalness });
    this.coreMat = std(0x2a2e35, 0.62, 0.15);
    this.rubberMat = std(0x191b1f, 0.88, 0.0);
    this.tealMat = std(0x1f8f89, 0.4, 0.25);
    this.boneMat = std(0xb9b4a6, 0.55, 0.05);
    this.lensMat = new THREE.MeshPhysicalMaterial({
      color: 0x0d2a3a, roughness: 0.05, metalness: 0.6, clearcoat: 1
    });
    this.tagMat = new THREE.MeshStandardMaterial({ map: tagTexture(), roughness: 0.5, metalness: 0.3 });

    this.gunmetalMat = new THREE.MeshStandardMaterial({
      color: 0x3a3e46,
      roughness: 0.34,
      metalness: 0.88
    });

    this.darkSteelMat = new THREE.MeshStandardMaterial({
      color: 0x1f2228,
      roughness: 0.44,
      metalness: 0.82
    });

    this.rifleGroup = this.buildRifle();
    this.scene.add(this.rifleGroup);

    // Handle resize
    this.resizeObs = new ResizeObserver(() => this.onResize());
    this.resizeObs.observe(container);

    // Start loop
    this.animate = this.animate.bind(this);
    this.rafId = requestAnimationFrame(this.animate);
  }

  setupLights() {
    const hemi = new THREE.HemisphereLight(0xd9d4ff, 0x1e1338, 0.85);
    this.scene.add(hemi);

    const key = new THREE.DirectionalLight(0xfff6e5, 2.2);
    key.position.set(5, 7, 6);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    key.shadow.bias = -0.0004;
    key.shadow.normalBias = 0.015;
    Object.assign(key.shadow.camera, { left: -6, right: 6, top: 5, bottom: -5, near: 1, far: 22 });
    this.scene.add(key);

    // Signature ARC cyan rim light
    const rimCyan = new THREE.DirectionalLight(0x4dd4ff, 1.15);
    rimCyan.position.set(-7, 3, -5);
    this.scene.add(rimCyan);

    // Warm yellow accent fill from lower right
    const fillWarm = new THREE.DirectionalLight(0xffb84d, 0.65);
    fillWarm.position.set(4, -3, -4);
    this.scene.add(fillWarm);
  }

  reg(mesh, isPainted = false) {
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    this.allWeaponMeshes.push(mesh);
    this.originalMaterials.set(mesh, mesh.material);
    if (isPainted) this.paintedMeshes.push(mesh);
    return mesh;
  }

  /**
   * Bakes the placement into the geometry, then projects the pattern from the
   * final position. The stencil therefore runs unbroken from one part to the next.
   */
  part(geo, mat, painted = false, pos = [0, 0, 0], rot = [0, 0, 0], crease = 0.6) {
    const m = new THREE.Matrix4().compose(
      new THREE.Vector3(...pos),
      new THREE.Quaternion().setFromEuler(new THREE.Euler(...rot)),
      new THREE.Vector3(1, 1, 1)
    );
    const g = projectUVs(toCreasedNormals(geo.applyMatrix4(m), crease));
    const mesh = this.reg(new THREE.Mesh(g, mat), painted);
    this.build.add(mesh);
    return mesh;
  }

  /** Original design: "Vesper", a bullpup rifle made of paintable shells over a dark core. */
  buildRifle() {
    const g = (this.build = new THREE.Group());
    const P = this.paintedMat, core = this.coreMat, steel = this.gunmetalMat,
      dark = this.darkSteelMat, teal = this.tealMat, rubber = this.rubberMat, bone = this.boneMat;
    const HP = Math.PI / 2;

    // 1. Core frame: one silhouette with grip, trigger guard and butt
    this.part(plate([
      [-4.25, 0.52], [-3.95, 0.75], [1.7, 0.75], [2.72, 0.46], [2.72, -0.1], [2.2, -0.4],
      [1.22, -0.47], [0.86, -1.06], [0.66, -1.17], [-0.2, -1.17], [-0.36, -1.62], [-0.98, -1.62],
      [-0.66, -0.62], [-1.1, -0.52], [-3.0, -0.56], [-3.42, -0.98], [-4.25, -1.12]
    ], 0.4, { r: 0.09, bevel: 0.045, holes: [
      { pts: [[0.98, -0.5], [0.72, -1.0], [-0.1, -1.0], [0.0, -0.5]], r: 0.09 }
    ] }), core);

    // 2. Painted side shells
    const slot = (x, y, w, h, lean = 0) => ({
      pts: [[x, y], [x + w, y], [x + w + lean, y + h], [x + lean, y + h]], r: Math.min(w, h) * 0.42
    });
    const rear = [[-4.1, 0.46], [-3.84, 0.66], [-0.96, 0.66], [-0.58, 0.28], [-0.78, -0.42],
      [-2.92, -0.46], [-3.34, -0.87], [-4.1, -1.0]];
    const front = [[-0.76, 0.66], [1.62, 0.66], [2.56, 0.38], [2.56, -0.04], [2.12, -0.3],
      [-0.56, -0.38], [-0.4, 0.28]];
    for (const s of [-1, 1]) {
      const z = s * 0.29;
      this.part(plate(rear, 0.1, { r: 0.07, bevel: 0.032, holes: [
        slot(-2.62, 0.12, 1.2, 0.32), slot(-3.86, -0.62, 0.12, 0.62, 0.0), slot(-3.62, -0.5, 0.12, 0.5, 0.0)
      ] }), P, true, [0, 0, z]);
      this.part(plate(front, 0.1, { r: 0.07, bevel: 0.032, holes: [
        slot(0.42, -0.14, 0.17, 0.5, 0.2), slot(0.84, -0.13, 0.17, 0.49, 0.2),
        slot(1.26, -0.12, 0.17, 0.48, 0.2), slot(1.68, -0.1, 0.17, 0.42, 0.17)
      ] }), P, true, [0, 0, z]);

      // Bolt behind the ejection port, with charging tab
      this.part(new RoundedBoxGeometry(1.24, 0.3, 0.05, 3, 0.02), steel, false, [-2.02, 0.28, s * 0.258]);
      this.part(new RoundedBoxGeometry(0.16, 0.13, 0.26, 3, 0.04), teal, false, [-1.62, 0.28, s * 0.37]);
      for (let i = 0; i < 5; i++)
        this.part(new THREE.BoxGeometry(0.025, 0.24, 0.03), dark, false, [-2.5 + i * 0.09, 0.28, s * 0.285]);

      // Raised painted cheek panel
      this.part(plate([[-3.6, 0.5], [-2.85, 0.5], [-2.98, 0.14], [-3.6, 0.14]], 0.04,
        { r: 0.05, bevel: 0.018 }), P, true, [0, 0, s * 0.372]);

      // Grip side pads with ribs
      this.part(plate([[-0.55, -0.68], [-0.12, -0.68], [-0.42, -1.5], [-0.84, -1.5]], 0.05,
        { r: 0.07, bevel: 0.025 }), rubber, false, [0, 0, s * 0.255]);
      for (let i = 0; i < 8; i++)
        this.part(new RoundedBoxGeometry(0.34, 0.032, 0.03, 2, 0.012), rubber, false,
          [-0.37 - i * 0.034, -0.78 - i * 0.088, s * 0.312]);

      // Hex screws: head plus recessed socket
      for (const [x, y] of [[-3.94, 0.36], [-3.94, -0.84], [-1.05, 0.48], [-1.0, -0.26],
        [-0.36, 0.5], [-0.3, -0.22], [2.36, 0.26], [2.2, -0.12]]) {
        this.part(new THREE.CylinderGeometry(0.058, 0.064, 0.035, 28), steel, false, [x, y, s * 0.382], [HP, 0, 0]);
        this.part(new THREE.CylinderGeometry(0.03, 0.03, 0.012, 6), dark, false, [x, y, s * 0.401], [HP, 0, 0]);
      }

      // Selector lever
      this.part(new THREE.CylinderGeometry(0.1, 0.1, 0.06, 32), dark, false, [0.08, -0.18, s * 0.385], [HP, 0, 0]);
      this.part(new RoundedBoxGeometry(0.25, 0.06, 0.05, 3, 0.02), teal, false, [0.0, -0.15, s * 0.425], [0, 0, -0.35]);

      // Maker's plate
      const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.72, 0.18), this.tagMat);
      tag.position.set(0.2, 0.49, s * 0.376);
      if (s < 0) tag.rotation.y = Math.PI;
      g.add(tag);
    }

    // 3. Painted spine and carry handle with see-through opening
    this.part(plate([[-3.86, 0.76], [-3.7, 0.9], [1.62, 0.9], [1.78, 0.76]], 0.3,
      { r: 0.03, bevel: 0.03 }), P, true);
    this.part(plate([[-2.5, 0.88], [-2.0, 1.32], [0.95, 1.32], [1.62, 0.86]], 0.2, { r: 0.08, bevel: 0.035,
      holes: [{ pts: [[-2.06, 0.94], [-1.82, 1.16], [0.86, 1.16], [1.18, 0.94]], r: 0.07 }] }), P, true);
    this.part(new RoundedBoxGeometry(2.7, 0.07, 0.3, 3, 0.02), dark, false, [-0.5, 1.38, 0]);
    for (let i = 0; i < 19; i++)
      this.part(new RoundedBoxGeometry(0.075, 0.06, 0.32, 2, 0.012), dark, false, [-1.76 + i * 0.14, 1.435, 0]);

    // 4. Compact optic
    this.part(new RoundedBoxGeometry(0.72, 0.12, 0.34, 3, 0.03), steel, false, [-0.5, 1.51, 0]);
    this.part(lathe([[0.17, -0.62], [0.215, -0.6], [0.225, -0.36], [0.17, -0.28], [0.17, 0.2], [0.235, 0.34],
      [0.245, 0.62], [0.215, 0.64], [0.205, 0.5], [0.15, 0.3], [0.15, -0.5], [0.17, -0.62]]), dark, false,
      [-0.5, 1.78, 0], [0, 0, -HP]);
    this.part(lathe([[0.236, -0.03], [0.25, -0.02], [0.25, 0.02], [0.236, 0.03]]), teal, false, [0.06, 1.78, 0], [0, 0, -HP]);
    this.part(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 24), steel, false, [-0.52, 1.99, 0]);
    this.part(new THREE.CylinderGeometry(0.085, 0.085, 0.12, 24), steel, false, [-0.52, 1.78, 0.21], [HP, 0, 0]);
    for (const [x, r] of [[0.0, 0.19], [-1.0, 0.15]]) {
      const lens = new THREE.Mesh(new THREE.CircleGeometry(r, 48), this.lensMat);
      lens.position.set(x, 1.78, 0);
      lens.rotation.y = x < -0.5 ? -HP : HP;
      g.add(lens);
    }

    // 5. Barrel, painted octagonal shroud, muzzle device
    const bar = (pts, mat, painted = false, crease = 0.6, seg = 56) =>
      this.part(lathe(pts, seg), mat, painted, [0, 0.18, 0], [0, 0, -HP], crease);
    bar([[0, 2.6], [0.12, 2.6], [0.12, 3.75], [0.095, 3.8], [0.095, 4.4], [0, 4.4]], steel);
    bar([[0.17, 2.68], [0.27, 2.7], [0.27, 3.52], [0.21, 3.64], [0.15, 3.64], [0.15, 2.68], [0.17, 2.68]], P, true, 0.3, 8);
    for (let i = 0; i < 8; i++) {
      const a = (i + 0.5) * Math.PI / 4;
      this.part(new RoundedBoxGeometry(0.5, 0.02, 0.07, 3, 0.009), dark, false,
        [3.1, 0.18 + Math.cos(a) * 0.249, Math.sin(a) * 0.249], [a, 0, 0]);
    }
    bar([[0.1, 3.84], [0.135, 3.86], [0.135, 3.94], [0.1, 3.96]], teal);
    bar([[0.06, 4.3], [0.15, 4.3], [0.17, 4.34], [0.17, 4.42], [0.12, 4.44], [0.12, 4.5], [0.17, 4.52], [0.17, 4.6],
      [0.12, 4.62], [0.12, 4.68], [0.17, 4.7], [0.17, 4.84], [0.145, 4.88], [0.07, 4.88], [0.06, 4.6], [0.06, 4.3]], dark);

    // 6. Magazine behind the grip, slightly raked, with painted floor plate
    const mag = [0, 0, -0.14];
    this.part(new RoundedBoxGeometry(0.92, 0.26, 0.5, 4, 0.05), core, false, [-1.98, -0.56, 0]);
    this.part(new RoundedBoxGeometry(0.72, 1.15, 0.32, 4, 0.06), bone, false, [-2.05, -1.08, 0], mag);
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++)
      this.part(new RoundedBoxGeometry(0.52, 0.05, 0.03, 2, 0.013), bone, false,
        [-2.02 - i * 0.025, -0.86 - i * 0.18, s * 0.165], mag);
    this.part(new RoundedBoxGeometry(0.82, 0.14, 0.4, 4, 0.045), P, true, [-2.13, -1.68, 0], mag);

    // 7. Trigger, butt pad, hand stop, sling loops
    this.part(plate([[0.3, -0.48], [0.46, -0.48], [0.4, -0.7], [0.45, -0.88], [0.36, -0.9], [0.28, -0.7]], 0.1,
      { r: 0.03, bevel: 0.015 }), teal);
    this.part(new RoundedBoxGeometry(0.2, 1.62, 0.48, 5, 0.08), rubber, false, [-4.34, -0.3, 0]);
    for (let i = 0; i < 9; i++)
      this.part(new RoundedBoxGeometry(0.05, 0.05, 0.42, 2, 0.02), dark, false, [-4.44, -0.94 + i * 0.16, 0]);
    this.part(plate([[1.35, -0.4], [2.2, -0.36], [2.05, -0.5], [1.75, -0.6], [1.6, -0.82], [1.42, -0.82]], 0.26,
      { r: 0.06, bevel: 0.03 }), rubber);
    this.part(new THREE.TorusGeometry(0.1, 0.024, 14, 36), steel, false, [-3.72, -1.12, 0]);
    this.part(new THREE.TorusGeometry(0.1, 0.024, 14, 36), steel, false, [2.62, -0.24, 0]);

    return g;
  }

  updateTexture() {
    this.stencilTexture.needsUpdate = true;
  }

  setApplyMode(mode) {
    this.applyMode = mode;
    if (mode === 'full') {
      for (const m of this.allWeaponMeshes) {
        m.material = this.paintedMat;
      }
    } else {
      for (const m of this.allWeaponMeshes) {
        m.material = this.paintedMeshes.includes(m)
          ? this.paintedMat
          : this.originalMaterials.get(m);
      }
    }
  }

  setTextureTransform(scale, rotationDeg, offsetX, offsetY) {
    const s = 1 / Math.max(0.2, scale);
    this.stencilTexture.repeat.set(s, s);
    this.stencilTexture.center.set(0.5, 0.5);
    this.stencilTexture.rotation = (rotationDeg * Math.PI) / 180;
    this.stencilTexture.offset.set(offsetX / 100, -offsetY / 100);
  }

  setMaterialProps(roughness, metalness) {
    this.paintedMat.roughness = roughness;
    this.paintedMat.metalness = metalness;
  }

  setAutoRotate(enabled) {
    this.autoRotate = enabled;
    this.controls.autoRotate = enabled;
  }

  setCameraPreset(preset) {
    const presets = {
      hero:  { pos: [2.9, 1.7, 10.2], target: [0.25, 0.1, 0] },
      side:  { pos: [0.25, 0.15, 10.4], target: [0.25, 0.1, 0] },
      front: { pos: [9.4, 0.6, 2.2],  target: [0.2, 0.0, 0] },
      top:   { pos: [0.15, 9.5, 1.4], target: [0.15, 0.0, 0] }
    };
    const p = presets[preset] || presets.hero;
    this.camera.position.set(...p.pos);
    this.controls.target.set(...p.target);
    this.controls.update();
  }

  exportScreenshot(filename = 'arc-raiders-3d-preview.png') {
    this.renderer.render(this.scene, this.camera);
    const link = document.createElement('a');
    link.download = filename;
    link.href = this.renderer.domElement.toDataURL('image/png');
    link.click();
  }

  onResize() {
    const w = this.container.clientWidth;
    const h = this.container.clientHeight;
    if (!w || !h) return;
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.renderer.setSize(w, h);
  }

  animate() {
    this.rafId = requestAnimationFrame(this.animate);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    cancelAnimationFrame(this.rafId);
    this.resizeObs.disconnect();
    this.controls.dispose();
    this.renderer.dispose();
  }
}
