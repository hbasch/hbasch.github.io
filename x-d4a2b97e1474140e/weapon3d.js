import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

/**
 * Generates clean world-space box-projected UVs on a BufferGeometry so a tiled
 * stencil texture wraps consistently with zero stretching across all sides.
 */
function applyBoxUVs(geometry, scale = 0.28) {
  geometry.computeVertexNormals();
  const pos = geometry.attributes.position;
  const norm = geometry.attributes.normal;
  const uvs = new Float32Array(pos.count * 2);

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
    const nx = Math.abs(norm.getX(i));
    const ny = Math.abs(norm.getY(i));
    const nz = Math.abs(norm.getZ(i));

    let u, v;
    if (ny >= nx && ny >= nz) {
      u = x * scale;
      v = z * scale;
    } else if (nx >= ny && nx >= nz) {
      u = z * scale;
      v = y * scale;
    } else {
      u = x * scale;
      v = y * scale;
    }
    uvs[i * 2] = u;
    uvs[i * 2 + 1] = v;
  }
  geometry.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  return geometry;
}

function makeBeveledBox(w, h, d, r = 0.03) {
  const s = new THREE.Shape();
  const hw = w / 2 - r;
  const hh = h / 2 - r;
  s.moveTo(-hw, -hh - r);
  s.lineTo(hw, -hh - r);
  s.quadraticCurveTo(hw + r, -hh - r, hw + r, -hh);
  s.lineTo(hw + r, hh);
  s.quadraticCurveTo(hw + r, hh + r, hw, hh + r);
  s.lineTo(-hw, hh + r);
  s.quadraticCurveTo(-hw - r, hh + r, -hw - r, hh);
  s.lineTo(-hw - r, -hh);
  s.quadraticCurveTo(-hw - r, -hh - r, -hw, -hh - r);

  const geo = new THREE.ExtrudeGeometry(s, {
    depth: d,
    bevelEnabled: true,
    bevelThickness: Math.min(r * 0.45, 0.025),
    bevelSize: Math.min(r * 0.45, 0.025),
    bevelSegments: 2
  });
  geo.center();
  return applyBoxUVs(geo);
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
    this.camera.position.set(2.4, 1.3, 8.8);

    // Controls
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.06;
    this.controls.minDistance = 3.2;
    this.controls.maxDistance = 16;
    this.controls.target.set(0.15, -0.05, 0);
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

    this.yellowMat = new THREE.MeshStandardMaterial({
      color: 0xd9a72c,
      roughness: 0.48,
      metalness: 0.22
    });

    this.brassWireMat = new THREE.MeshStandardMaterial({
      color: 0xc29c45,
      roughness: 0.36,
      metalness: 0.72
    });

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

    this.cableMat = new THREE.MeshStandardMaterial({
      color: 0x262a33,
      roughness: 0.78,
      metalness: 0.08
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
    key.shadow.mapSize.set(1024, 1024);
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

  buildRifle() {
    const g = new THREE.Group();

    // ── 1. Main Industrial Receiver (Painted) ─────────────────────────
    const mainRec = this.reg(new THREE.Mesh(makeBeveledBox(4.35, 0.88, 0.56, 0.045), this.paintedMat), true);
    mainRec.position.set(-0.22, 0.24, 0);
    g.add(mainRec);

    // Rear tall stepped receiver housing (Painted)
    const rearRec = this.reg(new THREE.Mesh(makeBeveledBox(1.82, 1.12, 0.60, 0.045), this.paintedMat), true);
    rearRec.position.set(-2.95, 0.22, 0);
    g.add(rearRec);

    // Rear lower side block / cheek plate (Painted)
    const rearCheek = this.reg(new THREE.Mesh(makeBeveledBox(1.22, 0.66, 0.70, 0.03), this.paintedMat), true);
    rearCheek.position.set(-3.08, 0.02, 0);
    g.add(rearCheek);

    // Rear bottom step box (Painted)
    const rearStep = this.reg(new THREE.Mesh(makeBeveledBox(0.65, 0.42, 0.58, 0.02), this.paintedMat), true);
    rearStep.position.set(-3.55, -0.44, 0);
    g.add(rearStep);

    // Front receiver extension / transition collar (Painted)
    const frontCollar = this.reg(new THREE.Mesh(makeBeveledBox(0.95, 0.80, 0.52, 0.03), this.paintedMat), true);
    frontCollar.position.set(1.62, 0.22, 0);
    g.add(frontCollar);

    // Lower magwell angled lip above grip (Painted)
    const magLipShape = new THREE.Shape();
    magLipShape.moveTo(-0.55, 0.12);
    magLipShape.lineTo(0.55, 0.12);
    magLipShape.lineTo(0.32, -0.18);
    magLipShape.lineTo(-0.32, -0.18);
    magLipShape.closePath();
    const magLipGeo = applyBoxUVs(new THREE.ExtrudeGeometry(magLipShape, {
      depth: 0.44, bevelEnabled: true, bevelThickness: 0.02, bevelSize: 0.02, bevelSegments: 2
    }));
    magLipGeo.center();
    const magLip = this.reg(new THREE.Mesh(magLipGeo, this.paintedMat), true);
    magLip.position.set(-0.95, -0.28, 0);
    g.add(magLip);

    // ── 2. Dual Horizontal Skeletal Front Shroud Rails (Painted) ─────
    const upperShape = new THREE.Shape();
    upperShape.moveTo(0, 0);
    upperShape.lineTo(0.85, 0);
    upperShape.lineTo(1.22, 0.18);
    upperShape.lineTo(3.55, 0.18);
    upperShape.lineTo(3.58, 0.01);
    upperShape.lineTo(1.26, 0.01);
    upperShape.lineTo(0.82, -0.15);
    upperShape.lineTo(0, -0.15);
    upperShape.closePath();
    const upperRailGeo = applyBoxUVs(new THREE.ExtrudeGeometry(upperShape, {
      depth: 0.40, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2
    }));
    upperRailGeo.center();
    const upperRail = this.reg(new THREE.Mesh(upperRailGeo, this.paintedMat), true);
    upperRail.position.set(2.86, 0.68, 0);
    g.add(upperRail);

    const lowerShape = new THREE.Shape();
    lowerShape.moveTo(0, 0.14);
    lowerShape.lineTo(0.88, 0.14);
    lowerShape.lineTo(1.22, -0.02);
    lowerShape.lineTo(3.52, -0.02);
    lowerShape.lineTo(3.52, -0.18);
    lowerShape.lineTo(1.16, -0.18);
    lowerShape.lineTo(0.80, -0.02);
    lowerShape.lineTo(0, -0.02);
    lowerShape.closePath();
    const lowerRailGeo = applyBoxUVs(new THREE.ExtrudeGeometry(lowerShape, {
      depth: 0.40, bevelEnabled: true, bevelThickness: 0.018, bevelSize: 0.018, bevelSegments: 2
    }));
    lowerRailGeo.center();
    const lowerRail = this.reg(new THREE.Mesh(lowerRailGeo, this.paintedMat), true);
    lowerRail.position.set(2.84, -0.22, 0);
    g.add(lowerRail);

    // ── 3. Top Optic / Iron Sight Housing (Painted) ───────────────────
    const sightBase = this.reg(new THREE.Mesh(makeBeveledBox(0.96, 0.24, 0.36, 0.02), this.paintedMat), true);
    sightBase.position.set(0.85, 0.80, 0);
    g.add(sightBase);

    const sightShape = new THREE.Shape();
    sightShape.moveTo(-0.34, 0);
    sightShape.lineTo(0.28, 0);
    sightShape.lineTo(0.05, 0.30);
    sightShape.lineTo(-0.22, 0.38);
    sightShape.lineTo(-0.28, 0.28);
    sightShape.closePath();
    const sightGeo = applyBoxUVs(new THREE.ExtrudeGeometry(sightShape, {
      depth: 0.26, bevelEnabled: true, bevelThickness: 0.015, bevelSize: 0.015, bevelSegments: 2
    }));
    sightGeo.center();
    const sightHood = this.reg(new THREE.Mesh(sightGeo, this.paintedMat), true);
    sightHood.position.set(0.82, 1.02, 0);
    g.add(sightHood);

    // Sight adjustment screw (steel)
    const sightKnob = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 0.34, 18), this.gunmetalMat));
    sightKnob.rotation.x = Math.PI / 2;
    sightKnob.position.set(0.88, 0.92, 0);
    g.add(sightKnob);

    // ── 4. Bolt Slot, Charging Rod & Details (Dark Steel) ─────────────
    for (const side of [-1, 1]) {
      const boltRod = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 1.55, 16), this.gunmetalMat));
      boltRod.rotation.z = Math.PI / 2;
      boltRod.position.set(-1.32, 0.32, side * 0.31);
      g.add(boltRod);

      const boltPiston = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.082, 0.42, 18), this.darkSteelMat));
      boltPiston.rotation.z = Math.PI / 2;
      boltPiston.position.set(-1.90, 0.32, side * 0.31);
      g.add(boltPiston);

      const rearSlot = this.reg(new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.22, 0.08), this.darkSteelMat));
      rearSlot.position.set(-3.16, 0.34, side * 0.35);
      g.add(rearSlot);

      const slotBar = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.68, 12), this.gunmetalMat));
      slotBar.rotation.z = Math.PI / 2;
      slotBar.position.set(-3.16, 0.38, side * 0.39);
      g.add(slotBar);

      // Decorative rivets
      const rivetPositions = [
        [-3.72, -0.35], [-3.72, 0.56], [-2.22, 0.04],
        [-1.30, -0.26], [-0.62, -0.26], [1.05, 0.72]
      ];
      for (const [rx, ry] of rivetPositions) {
        const rv = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.04, 12), this.gunmetalMat));
        rv.rotation.x = Math.PI / 2;
        rv.position.set(rx, ry, side * 0.31);
        g.add(rv);
      }
    }

    // Clamp strap around mid-receiver
    const strap = this.reg(new THREE.Mesh(makeBeveledBox(0.22, 0.96, 0.64, 0.02), this.darkSteelMat));
    strap.position.set(0.32, 0.14, 0);
    g.add(strap);

    // ── 5. Exposed Steel Barrel & Support Bracket ─────────────────────
    const barrelRear = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 1.35, 24), this.gunmetalMat));
    barrelRear.rotation.z = Math.PI / 2;
    barrelRear.position.set(2.55, 0.25, 0);
    g.add(barrelRear);

    const barrelMid = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.095, 1.30, 24), this.darkSteelMat));
    barrelMid.rotation.z = Math.PI / 2;
    barrelMid.position.set(3.55, 0.25, 0);
    g.add(barrelMid);

    const barrelCollar = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.125, 0.125, 0.28, 24), this.brassWireMat));
    barrelCollar.rotation.z = Math.PI / 2;
    barrelCollar.position.set(3.92, 0.25, 0);
    g.add(barrelCollar);

    const barrelTip = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.068, 0.85, 24), this.gunmetalMat));
    barrelTip.rotation.z = Math.PI / 2;
    barrelTip.position.set(4.48, 0.25, 0);
    g.add(barrelTip);

    // Vertical front barrel support bracket
    const bracket = this.reg(new THREE.Mesh(makeBeveledBox(0.16, 0.78, 0.28, 0.02), this.gunmetalMat));
    bracket.position.set(3.60, 0.16, 0);
    g.add(bracket);

    // Front thin wire alignment pins
    for (const wx of [4.08, 4.18]) {
      const pin = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.62, 10), this.darkSteelMat));
      pin.position.set(wx, 0.50, 0.14);
      pin.rotation.z = 0.06;
      g.add(pin);
    }

    // ── 6. Mustard-Yellow Curved Hook Buttstock ───────────────────────
    const stockCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-4.26, -0.46, 0),
      new THREE.Vector3(-4.26, 0.18, 0),
      new THREE.Vector3(-4.26, 0.88, 0),
      new THREE.Vector3(-4.04, 1.12, 0),
      new THREE.Vector3(-3.68, 1.15, 0)
    ]);
    const stockTube = this.reg(new THREE.Mesh(new THREE.TubeGeometry(stockCurve, 32, 0.115, 18, false), this.yellowMat));
    g.add(stockTube);

    const stockEndCap = this.reg(new THREE.Mesh(new THREE.SphereGeometry(0.115, 18, 14), this.yellowMat));
    stockEndCap.position.set(-3.68, 1.15, 0);
    g.add(stockEndCap);

    const stockBaseCap = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.135, 0.135, 0.10, 20), this.yellowMat));
    stockBaseCap.position.set(-4.26, -0.46, 0);
    g.add(stockBaseCap);

    // Buffer rod linking stock to receiver
    const bufferRod = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.075, 0.52, 16), this.darkSteelMat));
    bufferRod.rotation.z = Math.PI / 2;
    bufferRod.position.set(-3.98, 0.24, 0);
    g.add(bufferRod);

    const bufferKnob = this.reg(new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.145, 0.16, 20), this.gunmetalMat));
    bufferKnob.rotation.x = Math.PI / 2;
    bufferKnob.position.set(-4.02, 0.24, 0);
    g.add(bufferKnob);

    // ── 7. Mustard-Yellow Side Battery Box & Cables ───────────────────
    const battBox = this.reg(new THREE.Mesh(makeBeveledBox(0.76, 0.44, 0.30, 0.04), this.yellowMat));
    battBox.position.set(0.32, 0.42, 0.42);
    g.add(battBox);

    const battCable1 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.04, 0.52, 0.42),
      new THREE.Vector3(-0.34, 0.64, 0.36),
      new THREE.Vector3(-0.78, 0.66, 0.22),
      new THREE.Vector3(-1.02, 0.72, 0.08)
    ]);
    g.add(this.reg(new THREE.Mesh(new THREE.TubeGeometry(battCable1, 24, 0.026, 10, false), this.cableMat)));

    const battCable2 = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0.02, 0.60, 0.42),
      new THREE.Vector3(0.14, 0.84, 0.36),
      new THREE.Vector3(0.46, 0.84, 0.22)
    ]);
    g.add(this.reg(new THREE.Mesh(new THREE.TubeGeometry(battCable2, 20, 0.026, 10, false), this.cableMat)));

    // ── 8. Ribbed Mustard-Yellow Pistol Grip & Trigger ────────────────
    const gripShape = new THREE.Shape();
    gripShape.moveTo(-0.26, 0.68);
    gripShape.lineTo(0.28, 0.68);
    gripShape.lineTo(0.20, -0.02);
    gripShape.lineTo(0.08, -0.78);
    gripShape.lineTo(-0.46, -0.78);
    gripShape.lineTo(-0.36, -0.05);
    gripShape.closePath();
    const gripGeo = applyBoxUVs(new THREE.ExtrudeGeometry(gripShape, {
      depth: 0.34, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.035, bevelSegments: 3
    }));
    gripGeo.center();
    const grip = this.reg(new THREE.Mesh(gripGeo, this.yellowMat));
    grip.position.set(-1.02, -0.96, 0);
    g.add(grip);

    // Subtle horizontal grip ribs
    for (let r = 0; r < 9; r++) {
      const rib = this.reg(new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.028, 0.43), this.yellowMat));
      rib.position.set(-1.02 - r * 0.018, -0.62 - r * 0.088, 0);
      g.add(rib);
    }

    // Yellow trigger tab
    const trigger = this.reg(new THREE.Mesh(makeBeveledBox(0.16, 0.30, 0.14, 0.025), this.yellowMat));
    trigger.position.set(-0.62, -0.56, 0);
    g.add(trigger);

    // ── 9. Sweeping Brass Wire Trigger Guard Loop ─────────────────────
    const guardCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-2.55, -0.22, 0),
      new THREE.Vector3(-2.52, -0.56, 0),
      new THREE.Vector3(-1.82, -0.60, 0),
      new THREE.Vector3(-1.62, -1.55, 0),
      new THREE.Vector3(-1.35, -1.78, 0),
      new THREE.Vector3(0.48, -1.78, 0),
      new THREE.Vector3(1.12, -0.98, 0),
      new THREE.Vector3(1.52, -0.24, 0)
    ]);
    const guard = this.reg(new THREE.Mesh(new THREE.TubeGeometry(guardCurve, 64, 0.044, 14, false), this.brassWireMat));
    g.add(guard);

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
      hero:  { pos: [2.4, 1.3, 8.8],  target: [0.15, -0.05, 0] },
      side:  { pos: [0.15, 0.05, 9.8], target: [0.15, -0.05, 0] },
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
