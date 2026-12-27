import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import gsap from 'gsap';
import {
  createContactShadowTexture,
  createCoverFoilBadgeTexture,
  createFolioInteriorSpreadTexture,
  createPaperEdgeTexture,
  createScarfBlockPrintTexture,
} from '../utils/folioTextures';
import { clampPointerTilt } from '../utils/analytics';

interface FolioScene3DProps {
  isOpen: boolean;
  reducedMotion: boolean;
  isVisible: boolean;
  onFolioClick: () => void;
  onContextLost: () => void;
}

const FOLIO_W = 2.45;
const FOLIO_H = 3.25;
const BOARD_T = 0.065;
const PAPER_T = 0.16;

function detectSoftwareWebGL(): boolean {
  try {
    const probe = document.createElement('canvas');
    const gl = probe.getContext('webgl2') || probe.getContext('webgl');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

function StudioEnvironment({ isSoftwareGl }: { isSoftwareGl: boolean }) {
  const { gl, scene } = useThree();

  useEffect(() => {
    gl.outputColorSpace = THREE.SRGBColorSpace;
    gl.toneMapping = THREE.ACESFilmicToneMapping;
    gl.toneMappingExposure = 1.08;

    const pmrem = new THREE.PMREMGenerator(gl);
    const envScene = new RoomEnvironment();
    const envRT = pmrem.fromScene(envScene, 0.04);
    scene.environment = envRT.texture;
    pmrem.dispose();

    return () => {
      envRT.dispose();
    };
  }, [gl, scene, isSoftwareGl]);

  return null;
}

function TactileFolioModel({
  isOpen,
  reducedMotion,
  isVisible,
  onFolioClick,
}: {
  isOpen: boolean;
  reducedMotion: boolean;
  isVisible: boolean;
  onFolioClick: () => void;
}) {
  const { gl, invalidate } = useThree();
  const rootRef = useRef<THREE.Group>(null);
  const coverPivotRef = useRef<THREE.Group>(null);
  const crestSweepRef = useRef<THREE.Mesh>(null);
  const crestMaterialRef = useRef<THREE.MeshBasicMaterial>(null);
  const pointerTarget = useRef<{ rotX: number; rotY: number }>({ rotX: 0, rotY: 0 });
  const isAnimating = useRef(false);
  const hasPlayedCrestSweep = useRef(false);

  const maxAniso = useMemo(() => {
    try {
      return Math.min(8, gl.capabilities.getMaxAnisotropy());
    } catch {
      return 2;
    }
  }, [gl]);

  const textures = useMemo(() => {
    return {
      scarf: createScarfBlockPrintTexture(maxAniso),
      paperEdge: createPaperEdgeTexture(),
      spread: createFolioInteriorSpreadTexture(maxAniso),
      crest: createCoverFoilBadgeTexture(maxAniso),
      shadow: createContactShadowTexture(),
    };
  }, [maxAniso]);

  // Geometries: front Wine cover with arched cutout hole + matching gold arch bezel
  const geometries = useMemo(() => {
    const hw = FOLIO_W / 2;
    const hh = FOLIO_H / 2;

    const coverShape = new THREE.Shape();
    coverShape.moveTo(-hw, -hh);
    coverShape.lineTo(hw, -hh);
    coverShape.lineTo(hw, hh);
    coverShape.lineTo(-hw, hh);
    coverShape.closePath();

    // Arched cutout inside the cover
    const archRadius = 0.64;
    const archCenterY = 0.42;
    const archBottomY = -0.34;

    const archHole = new THREE.Path();
    archHole.moveTo(-archRadius, archBottomY);
    archHole.lineTo(-archRadius, archCenterY);
    archHole.absarc(0, archCenterY, archRadius, Math.PI, 0, true);
    archHole.lineTo(archRadius, archBottomY);
    archHole.closePath();
    coverShape.holes.push(archHole);

    const coverGeo = new THREE.ExtrudeGeometry(coverShape, {
      depth: BOARD_T,
      bevelEnabled: true,
      bevelThickness: 0.014,
      bevelSize: 0.014,
      bevelSegments: 2,
      curveSegments: 24,
    });

    // Gold inner arch rim framing the cutout
    const rimOuter = new THREE.Shape();
    const outerR = archRadius + 0.045;
    rimOuter.moveTo(-outerR, archBottomY - 0.04);
    rimOuter.lineTo(-outerR, archCenterY);
    rimOuter.absarc(0, archCenterY, outerR, Math.PI, 0, true);
    rimOuter.lineTo(outerR, archBottomY - 0.04);
    rimOuter.closePath();

    const rimInner = new THREE.Path();
    rimInner.moveTo(-archRadius, archBottomY);
    rimInner.lineTo(-archRadius, archCenterY);
    rimInner.absarc(0, archCenterY, archRadius, Math.PI, 0, true);
    rimInner.lineTo(archRadius, archBottomY);
    rimInner.closePath();
    rimOuter.holes.push(rimInner);

    const archRimGeo = new THREE.ExtrudeGeometry(rimOuter, {
      depth: 0.02,
      bevelEnabled: true,
      bevelThickness: 0.005,
      bevelSize: 0.005,
      bevelSegments: 1,
      curveSegments: 24,
    });

    // Gold outer perimeter frame
    const frameOuter = new THREE.Shape();
    const fPad = 0.14;
    frameOuter.moveTo(-hw + fPad, -hh + fPad);
    frameOuter.lineTo(hw - fPad, -hh + fPad);
    frameOuter.lineTo(hw - fPad, hh - fPad);
    frameOuter.lineTo(-hw + fPad, hh - fPad);
    frameOuter.closePath();

    const frameHole = new THREE.Path();
    const fIn = fPad + 0.025;
    frameHole.moveTo(-hw + fIn, -hh + fIn);
    frameHole.lineTo(hw - fIn, -hh + fIn);
    frameHole.lineTo(hw - fIn, hh - fIn);
    frameHole.lineTo(-hw + fIn, hh - fIn);
    frameHole.closePath();
    frameOuter.holes.push(frameHole);

    const frameGeo = new THREE.ExtrudeGeometry(frameOuter, {
      depth: 0.015,
      bevelEnabled: false,
    });

    return { coverGeo, archRimGeo, frameGeo };
  }, []);

  useEffect(() => {
    return () => {
      Object.values(textures).forEach((tex) => tex.dispose());
      geometries.coverGeo.dispose();
      geometries.archRimGeo.dispose();
      geometries.frameGeo.dispose();
    };
  }, [textures, geometries]);

  // Animate cover rotation around spine hinge (850ms via GSAP per Motion #01)
  useEffect(() => {
    const pivot = coverPivotRef.current;
    if (!pivot) return;

    const targetAngle = isOpen ? -Math.PI * 0.78 : 0;

    if (reducedMotion) {
      pivot.rotation.y = targetAngle;
      invalidate();
      return;
    }

    isAnimating.current = true;
    const tween = gsap.to(pivot.rotation, {
      y: targetAngle,
      duration: 0.85,
      ease: 'power3.inOut',
      onUpdate: () => {
        invalidate();
      },
      onComplete: () => {
        isAnimating.current = false;
        invalidate();
      },
    });

    return () => {
      tween.kill();
    };
  }, [isOpen, reducedMotion, invalidate]);

  // Motion #03: Soft one-time light sweep across gold SS crest on settle
  useEffect(() => {
    if (reducedMotion || hasPlayedCrestSweep.current) return;
    const sweepMesh = crestSweepRef.current;
    const sweepMat = crestMaterialRef.current;
    if (!sweepMesh || !sweepMat) return;

    hasPlayedCrestSweep.current = true;
    sweepMesh.position.x = -0.52;
    sweepMat.opacity = 0;

    const tl = gsap.timeline({
      delay: 0.45,
      onUpdate: () => invalidate(),
    });
    tl.to(sweepMat, { opacity: 0.52, duration: 0.28, ease: 'power2.out' })
      .to(sweepMesh.position, { x: 0.52, duration: 0.65, ease: 'power2.inOut' }, '<')
      .to(sweepMat, { opacity: 0, duration: 0.26, ease: 'power2.in' }, '-=0.22');

    return () => {
      tl.kill();
    };
  }, [reducedMotion, invalidate]);

  // Motion #02: Max 4° fine pointer tilt on desktop; disable on touch and ease back to neutral on exit
  useEffect(() => {
    if (reducedMotion || !isVisible) return;

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const nx = (e.clientX / Math.max(1, window.innerWidth)) * 2 - 1;
      const ny = (e.clientY / Math.max(1, window.innerHeight)) * 2 - 1;
      pointerTarget.current = clampPointerTilt(nx, ny, 4);
      invalidate();
    };

    const resetTilt = () => {
      pointerTarget.current = { rotX: 0, rotY: 0 };
      invalidate();
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('pointerleave', resetTilt);
    window.addEventListener('blur', resetTilt);
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('pointerleave', resetTilt);
      window.removeEventListener('blur', resetTilt);
    };
  }, [reducedMotion, isVisible, invalidate]);

  useFrame((_, delta) => {
    if (!rootRef.current || !isVisible) return;
    const baseTiltX = 0.06;
    const baseTiltY = isOpen ? 0.12 : 0.18;
    const targetPosX = isOpen ? 0.65 : 0.18;

    const targetX = baseTiltX + (reducedMotion ? 0 : pointerTarget.current.rotX);
    const targetY = baseTiltY + (reducedMotion ? 0 : pointerTarget.current.rotY);

    const prevX = rootRef.current.rotation.x;
    const prevY = rootRef.current.rotation.y;
    const prevPosX = rootRef.current.position.x;

    rootRef.current.rotation.x = THREE.MathUtils.damp(prevX, targetX, 7, delta);
    rootRef.current.rotation.y = THREE.MathUtils.damp(prevY, targetY, 7, delta);
    rootRef.current.position.x = THREE.MathUtils.damp(prevPosX, targetPosX, 7, delta);

    const stillMoving =
      Math.abs(rootRef.current.rotation.x - targetX) > 0.0005 ||
      Math.abs(rootRef.current.rotation.y - targetY) > 0.0005 ||
      Math.abs(rootRef.current.position.x - targetPosX) > 0.0005 ||
      isAnimating.current;

    if (stillMoving) {
      invalidate();
    }
  });

  const wineMaterialProps = {
    color: '#3A1014',
    roughness: 0.72,
    metalness: 0.06,
  };

  const goldFoilProps = {
    color: '#A3713E',
    roughness: 0.28,
    metalness: 0.85,
  };

  return (
    <group position={[0, 0.1, 0]}>
      {/* Soft radial contact shadow beneath the folio */}
      <mesh position={[0.18, -FOLIO_H / 2 - 0.18, -0.2]} rotation={[-Math.PI / 2, 0, 0]}>
        <planeGeometry args={[4.8, 2.4]} />
        <meshBasicMaterial map={textures.shadow} transparent opacity={0.82} depthWrite={false} />
      </mesh>

      <group
        ref={rootRef}
        position={[0.18, 0, 0]}
        rotation={[0.06, 0.18, 0]}
        onClick={(e) => {
          e.stopPropagation();
          onFolioClick();
        }}
        onPointerOver={() => {
          document.body.style.cursor = 'pointer';
        }}
        onPointerOut={() => {
          document.body.style.cursor = 'auto';
        }}
      >
        {/* 1. Back cover board */}
        <mesh position={[0, 0, -BOARD_T - PAPER_T / 2]} castShadow receiveShadow>
          <boxGeometry args={[FOLIO_W, FOLIO_H, BOARD_T]} />
          <meshStandardMaterial {...wineMaterialProps} />
        </mesh>

        {/* 2. Stepped Champagne Paper Block (distinct textures for edges vs interior spread face) */}
        <mesh position={[0.02, 0, 0]} castShadow receiveShadow>
          <boxGeometry args={[FOLIO_W - 0.08, FOLIO_H - 0.08, PAPER_T]} />
          <meshStandardMaterial attach="material-0" map={textures.paperEdge} roughness={0.85} />
          <meshStandardMaterial attach="material-1" map={textures.paperEdge} roughness={0.85} />
          <meshStandardMaterial attach="material-2" map={textures.paperEdge} roughness={0.85} />
          <meshStandardMaterial attach="material-3" map={textures.paperEdge} roughness={0.85} />
          <meshStandardMaterial attach="material-4" map={textures.spread} roughness={0.84} />
          <meshStandardMaterial attach="material-5" color="#E7CBA4" roughness={0.88} />
        </mesh>

        {/* 4. Rounded Wine Spine & Gold Foil Bands */}
        <group position={[-FOLIO_W / 2, 0, -PAPER_T / 4]}>
          <mesh castShadow receiveShadow>
            <cylinderGeometry args={[0.13, 0.13, FOLIO_H + 0.01, 20]} />
            <meshStandardMaterial {...wineMaterialProps} />
          </mesh>
          {[-1.15, 0, 1.15].map((yPos) => (
            <mesh key={yPos} position={[0, yPos, 0]}>
              <cylinderGeometry args={[0.136, 0.136, 0.06, 20]} />
              <meshStandardMaterial {...goldFoilProps} />
            </mesh>
          ))}
        </group>

        {/* 5. Hinged Front Cover Group (rotates on spine axis x = -FOLIO_W / 2) */}
        <group ref={coverPivotRef} position={[-FOLIO_W / 2, 0, PAPER_T / 2 + 0.02]}>
          <group position={[FOLIO_W / 2, 0, 0]}>
            {/* Cutout Wine Cover */}
            <mesh geometry={geometries.coverGeo} castShadow receiveShadow>
              <meshStandardMaterial {...wineMaterialProps} />
            </mesh>

            {/* Gold Arch Rim */}
            <mesh geometry={geometries.archRimGeo} position={[0, 0, BOARD_T + 0.002]}>
              <meshStandardMaterial {...goldFoilProps} />
            </mesh>

            {/* Gold Outer Perimeter Rule */}
            <mesh geometry={geometries.frameGeo} position={[0, 0, BOARD_T + 0.002]}>
              <meshStandardMaterial {...goldFoilProps} />
            </mesh>

            {/* Embossed Gold SS Monogram Crest below the Arch Cutout */}
            <mesh position={[0, -0.96, BOARD_T + 0.022]}>
              <circleGeometry args={[0.38, 32]} />
              <meshStandardMaterial
                map={textures.crest}
                roughness={0.35}
                metalness={0.45}
              />
            </mesh>

            {/* One-time soft light sweep across embossed SS crest on initial settle */}
            <mesh ref={crestSweepRef} position={[-0.52, -0.96, BOARD_T + 0.027]} rotation={[0, 0, -0.35]}>
              <planeGeometry args={[0.16, 0.72]} />
              <meshBasicMaterial
                ref={crestMaterialRef}
                color="#FFF5DF"
                transparent
                opacity={0}
                depthWrite={false}
              />
            </mesh>

            {/* Metallic Gold Crest Bezel Ring */}
            <mesh position={[0, -0.96, BOARD_T + 0.02]}>
              <ringGeometry args={[0.37, 0.4, 36]} />
              <meshStandardMaterial {...goldFoilProps} />
            </mesh>

            {/* Inside cover backplane when swung open */}
            <mesh position={[0, 0, -0.003]} rotation={[0, Math.PI, 0]}>
              <planeGeometry args={[FOLIO_W - 0.18, FOLIO_H - 0.18]} />
              <meshStandardMaterial color="#E7CBA4" roughness={0.85} />
            </mesh>
          </group>
        </group>
      </group>
    </group>
  );
}

export function FolioScene3D({
  isOpen,
  reducedMotion,
  isVisible,
  onFolioClick,
  onContextLost,
}: FolioScene3DProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareWebGL(), []);

  return (
    <div
      className="relative h-[420px] w-full sm:h-[480px] lg:h-[520px]"
      data-testid="three-folio-canvas"
      data-folio-open={isOpen ? 'true' : 'false'}
    >
      <Canvas
        frameloop="demand"
        dpr={isSoftwareGl ? 1 : [1, 2]}
        shadows={!isSoftwareGl}
        camera={{ position: [-0.28, 0.08, 6.2], fov: 35, near: 0.1, far: 30 }}
        gl={{
          antialias: !isSoftwareGl,
          alpha: true,
          powerPreference: 'high-performance',
        }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener('webglcontextlost', (e) => {
            e.preventDefault();
            onContextLost();
          });
        }}
      >
        <StudioEnvironment isSoftwareGl={isSoftwareGl} />
        <hemisphereLight args={['#FFF7EA', '#422515', 0.85]} />
        <directionalLight
          position={[4, 6, 5]}
          intensity={1.9}
          color="#FFF2DC"
          castShadow={!isSoftwareGl}
          shadow-mapSize={[1024, 1024]}
          shadow-bias={-0.0005}
        />
        <directionalLight position={[-4, 2, -3]} intensity={0.75} color="#E7CBA4" />

        <TactileFolioModel
          isOpen={isOpen}
          reducedMotion={reducedMotion}
          isVisible={isVisible}
          onFolioClick={onFolioClick}
        />
      </Canvas>
    </div>
  );
}
