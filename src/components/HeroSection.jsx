"use client";
import React, { useEffect, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";

import { Vertex, Fragment } from "@/shaders/GallerySgader";

import gsap from "gsap";
import ScrollTrigger from "gsap/dist/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

const imgData = [
  `/img1.jpg`,
  `/img2.jpg`,
  `/img3.jpg`,
  `/img4.jpg`,
  `/img5.jpg`,
  `/img6.jpg`,

   `/img1.jpg`,
  `/img2.jpg`,
  `/img3.jpg`,
  `/img4.jpg`,
  `/img5.jpg`,
  `/img6.jpg`,
];

const ImageGallary = ({ radius = 1.5 }) => {
  const groupRef = useRef();

  const scrollData = useRef({
    target: 0,
    current: 0,
  });

  useEffect(() => {
    const st = ScrollTrigger.create({
      trigger: ".mainContHero",
      start: "top top",
      end: "bottom bottom",
      scrub: true,

      onUpdate: (self) => {
        // 🎯 get velocity (+ up / - down)
        let velocity = self.getVelocity();

        // normalize
        velocity *= 0.0005;

        // clamp (-0.5 → +0.5)
        velocity = THREE.MathUtils.clamp(velocity, -0.5, 0.5);

        scrollData.current.target = velocity;

        // 🔁 rotation (same trigger)
        if (groupRef.current) {
          groupRef.current.rotation.y = self.progress * Math.PI * 2;
        }
      },
    });

    return () => st.kill();
  }, []);

   // 🎯 smooth + auto return to 0
  useFrame(() => {
    const s = scrollData.current;

    s.current = THREE.MathUtils.lerp(s.current, s.target, 0.08);

    // decay (IMPORTANT for going back to 0)
    s.target *= 0.9;
  });

  return (
    <group ref={groupRef} position={[0, 0.5, 0]} rotation={[0.4, 0, 0]}>
      {imgData.map((src, i) => {
        const angle = (i / imgData.length) * Math.PI * 2;
        const x = radius * Math.cos(angle);
        const z = radius * Math.sin(angle);

        return (
          <ImagePlane
            key={i}
            url={src}
            position={[x, 0, z]}
            rotation={[0, -angle, 0]}
            scroll={scrollData}
          />
        );
      })}
    </group>
  );
};

function ImagePlane({ url, position, rotation,scroll }) {
  const texture = useTexture(url);
  const meshRef = useRef();



  const uniforms = useMemo(
    () => ({
      uTexture: { value: texture },
      uPlaneResolution: { value: new THREE.Vector2(1.5, 1) }, // same as geometry
      uImageResolution: {
        value: new THREE.Vector2(
          texture.image?.width || 1,
          texture.image?.height || 1,
        ),
      },
      uScroll: { value: 0 }, // 🔥 IMPORTANT
    }),
    [texture],
  );

  // 🎯 update shader uniform every frame
  useFrame(() => {
    if (meshRef.current) {
      meshRef.current.material.uniforms.uScroll.value =
        scroll.current.current;
    }
  });

  return (
    <mesh scale={1.5} ref={meshRef} position={position} rotation={rotation}>
      <planeGeometry args={[1.5, 1, 40, 40]} />
      <shaderMaterial
        side={THREE.DoubleSide}
        uniforms={uniforms}
        vertexShader={Vertex}
        fragmentShader={Fragment}
      />
    </mesh>
  );
}

const HeroSection = () => {
  return (
    <div className="w-full h-[400vh] relative mainContHero">
      <div className="w-full h-screen sticky top-0 left-0">
        <Canvas className="w-full h-full">
          <ImageGallary />
        </Canvas>
      </div>
    </div>
  );
};

export default HeroSection;
