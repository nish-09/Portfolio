'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState, Suspense } from 'react';
import { Canvas, extend, useFrame, type ThreeEvent } from '@react-three/fiber';
import { useGLTF, useTexture, Environment, Lightformer } from '@react-three/drei';
import { BallCollider, CuboidCollider, Physics, RigidBody, useRopeJoint, useSphericalJoint, type RapierRigidBody, type RigidBodyProps } from '@react-three/rapier';
import { MeshLineGeometry, MeshLineMaterial } from 'meshline';
import * as THREE from 'three';
import { useMediaQuery } from '@/lib/use-media-query';

import './Lanyard.css';

extend({ MeshLineGeometry, MeshLineMaterial });

declare module '@react-three/fiber' {
  interface ThreeElements {
    meshLineGeometry: Record<string, unknown>;
    meshLineMaterial: Record<string, unknown>;
  }
}

type LanyardRigidBody = RapierRigidBody & { lerped?: THREE.Vector3 };
type GLTFCardResult = {
  nodes: {
    card: THREE.Mesh;
    clip: THREE.Mesh;
    clamp: THREE.Mesh;
  };
  materials: {
    metal: THREE.Material;
  };
};

function Band({ maxSpeed = 50, minSpeed = 0, isMobile = false }) {
  const band = useRef<THREE.Mesh>(null);
  const fixed = useRef<LanyardRigidBody>(null);
  const j1 = useRef<LanyardRigidBody>(null);
  const j2 = useRef<LanyardRigidBody>(null);
  const j3 = useRef<LanyardRigidBody>(null);
  const card = useRef<LanyardRigidBody>(null);

  const vec = new THREE.Vector3(),
    ang = new THREE.Vector3(),
    rot = new THREE.Vector3(),
    dir = new THREE.Vector3();

  const segmentProps: RigidBodyProps = { type: 'dynamic', canSleep: true, colliders: false, angularDamping: 4, linearDamping: 4 };

  const { nodes, materials } = useGLTF('/assets/lanyard/card.glb') as unknown as GLTFCardResult;
  const [rawCardMap, bandSource] = useTexture([
    '/assets/images/mypic.png',
    '/assets/lanyard/lanyard.png',
  ]);

  const cardMatRef = useRef<THREE.MeshPhysicalMaterial>(null);

  const cardMap = useMemo(() => {
    const t = rawCardMap.clone();
    t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.flipY = false;
    t.center.set(0.5, 0.5);
    t.rotation = 0;
    t.needsUpdate = true;
    return t;
  }, [rawCardMap]);

  const bandTexture = useMemo(() => {
    const t = bandSource.clone();
  
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    t.colorSpace = THREE.SRGBColorSpace;
    t.center.set(0.5, 0.5);
    t.rotation = -Math.PI;
    t.needsUpdate = true;
    return t;
  }, [bandSource]);
  useLayoutEffect(() => {
    const geo = nodes?.card?.geometry as THREE.BufferGeometry | undefined;
    const mat = cardMatRef.current;
    const tex = mat?.map;
    const img = tex?.image as HTMLImageElement | undefined;
    if (!geo || !tex || !img) return;
  
    const applyCardTexture = () => {
      if (!img.naturalWidth) return;

      geo.computeBoundingBox();
      const box = geo.boundingBox;
      if (!box) return;
    
      const size = new THREE.Vector3();
      box.getSize(size);
    
      const faceW = Math.max(size.x, size.z);
      const faceH = size.y;
    
      const surfaceAspect = faceW / faceH;
      const imageAspect = img.naturalWidth / img.naturalHeight;
      
      const cardAspect = 0.8 / 1.125;
      const scaleX = (cardAspect / imageAspect) * 0.8;

      if (imageAspect > surfaceAspect) {
        tex.repeat.set(scaleX, 1);
        tex.offset.set((1 - scaleX) / 2, 0);
      } else {
        tex.repeat.set(1, imageAspect / cardAspect);
        tex.offset.set(0, (1 - tex.repeat.y) / 2);
      }
      tex.needsUpdate = true;
    };
  
    if (!img.complete || !img.naturalWidth) {
      const onLoad = () => applyCardTexture();
      img.addEventListener('load', onLoad);
      return () => img.removeEventListener('load', onLoad);
    }
  
    applyCardTexture();
  }, [nodes, cardMap]);

  const curve = useMemo(() => {
    const c = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 1, 0),
      new THREE.Vector3(0, 2, 0),
      new THREE.Vector3(0, 3, 0),
    ]);
    c.curveType = 'chordal';
    return c;
  }, []);

  const [dragged, drag] = useState<THREE.Vector3 | false>(false);
  const [hovered, hover] = useState(false);

  useRopeJoint(fixed as React.RefObject<RapierRigidBody>, j1 as React.RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j1 as React.RefObject<RapierRigidBody>, j2 as React.RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useRopeJoint(j2 as React.RefObject<RapierRigidBody>, j3 as React.RefObject<RapierRigidBody>, [[0, 0, 0], [0, 0, 0], 1]);
  useSphericalJoint(j3 as React.RefObject<RapierRigidBody>, card as React.RefObject<RapierRigidBody>, [
    [0, 0, 0],
    [0, 1.5, 0]
  ]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia('(pointer: fine)').matches) return;
    if (hovered) {
      document.body.style.cursor = dragged ? 'grabbing' : 'grab';
      return () => void (document.body.style.cursor = '');
    }
  }, [hovered, dragged]);

  useFrame((state, delta) => {
    if (dragged) {
      vec.set(state.pointer.x, state.pointer.y, 0.5).unproject(state.camera);
      dir.copy(vec).sub(state.camera.position).normalize();
      vec.add(dir.multiplyScalar(state.camera.position.length()));
      [card, j1, j2, j3, fixed].forEach(ref => ref.current?.wakeUp());
      card.current?.setNextKinematicTranslation({
        x: vec.x - dragged.x,
        y: vec.y - dragged.y,
        z: vec.z - dragged.z
      });
    }

    if (fixed.current && j1.current && j2.current && j3.current && card.current && band.current) {
      [j1, j2].forEach(ref => {
        const body = ref.current;
        if (!body) return;
        if (!body.lerped) body.lerped = new THREE.Vector3().copy(body.translation());
        const clampedDistance = Math.max(0.1, Math.min(1, body.lerped.distanceTo(body.translation())));
        body.lerped.lerp(
          body.translation(),
          delta * (minSpeed + clampedDistance * (maxSpeed - minSpeed))
        );
      });

      curve.points[0].copy(j3.current.translation());
      curve.points[1].copy(j2.current.lerped ?? j2.current.translation());
      curve.points[2].copy(j1.current.lerped ?? j1.current.translation());
      curve.points[3].copy(fixed.current.translation());

      if (curve.points[0].distanceToSquared(curve.points[3]) > 1e-5) {
        (band.current.geometry as unknown as MeshLineGeometry).setPoints(curve.getPoints(isMobile ? 16 : 32));
      }

      ang.copy(card.current.angvel());
      const q = card.current.rotation();
      rot.set(q.x, q.y, q.z);
      card.current.setAngvel({ x: ang.x, y: ang.y - rot.y * 0.25, z: ang.z }, true);
    }
  });

  return (
    <>
      <group position={[0, 4, 0]}>
        <RigidBody ref={fixed} {...segmentProps} type="fixed" />
        <RigidBody position={[0.5, 0, 0]} ref={j1} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1, 0, 0]} ref={j2} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody position={[1.5, 0, 0]} ref={j3} {...segmentProps}>
          <BallCollider args={[0.1]} />
        </RigidBody>
        <RigidBody
          position={[2, 0, 0]}
          ref={card}
          {...segmentProps}
          type={dragged ? 'kinematicPosition' : 'dynamic'}
        >
          <CuboidCollider args={[0.8, 1.125, 0.01]} />
          <group
            scale={2.25}
            position={[0, -1.2, -0.05]}
            onPointerOver={() => hover(true)}
            onPointerOut={() => hover(false)}
            onPointerUp={(e: ThreeEvent<PointerEvent>) => {
              (e.target as HTMLElement)?.releasePointerCapture?.(e.pointerId);
              drag(false);
            }}
            onPointerDown={(e: ThreeEvent<PointerEvent>) => {
              (e.target as HTMLElement)?.setPointerCapture?.(e.pointerId);
              if (card.current) {
                drag(new THREE.Vector3().copy(e.point).sub(vec.copy(card.current.translation())));
              }
            }}
          >
            <mesh geometry={nodes.card.geometry}>
              <meshPhysicalMaterial
                ref={cardMatRef}
                map={cardMap}
                clearcoat={1}
                roughness={0.35}
                metalness={0}
              />
            </mesh>
            <mesh geometry={nodes.clip.geometry} material={materials.metal} material-roughness={0.3} />
            <mesh geometry={nodes.clamp.geometry} material={materials.metal} />
          </group>
        </RigidBody>
      </group>
      <mesh ref={band}>
        <meshLineGeometry />
        <meshLineMaterial
          color="white"
          depthTest={false}
          resolution={isMobile ? [1000, 2000] : [1000, 1000]}
          useMap
          map={bandTexture}
          repeat={[1, 4]}
          lineWidth={1}
          transparent
        />
      </mesh>
    </>
  );
}

export default function Lanyard({ position = [0, 0, 20] as [number, number, number], gravity = [0, -40, 0] as [number, number, number], fov = 20 }) {
  const isMobile = useMediaQuery('(max-width: 767px)', false);

  return (
    <div className="lanyard-wrapper">
      <Canvas
        camera={{ position: position, fov: fov }}
        dpr={[1, isMobile ? 1.5 : 2]}
        gl={{ alpha: true, antialias: true }}
      >
        <ambientLight intensity={Math.PI} />
        <Suspense fallback={null}>
          <Physics gravity={gravity} timeStep={isMobile ? 1 / 30 : 1 / 60}>
            <Band isMobile={isMobile} />
          </Physics>
        </Suspense>

        <Environment blur={0.75}>
          <Lightformer
            intensity={2}
            color="white"
            position={[0, -1, 5]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[-1, -1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={3}
            color="white"
            position={[1, 1, 1]}
            rotation={[0, 0, Math.PI / 3]}
            scale={[100, 0.1, 1]}
          />
          <Lightformer
            intensity={10}
            color="white"
            position={[-10, 0, 14]}
            rotation={[0, Math.PI / 2, Math.PI / 3]}
            scale={[100, 10, 1]}
          />
        </Environment>
      </Canvas>
    </div>
  );
}
