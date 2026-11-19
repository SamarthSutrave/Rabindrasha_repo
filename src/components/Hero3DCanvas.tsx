"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";

export const Hero3DCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hasWebGL, setHasWebGL] = useState(true);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Detect WebGL support
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setHasWebGL(false);
        return;
      }
    } catch {
      setHasWebGL(false);
      return;
    }

    // Check user preference for reduced motion
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Three.js Scene Setup
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x101c33, 0.045);

    const camera = new THREE.PerspectiveCamera(
      45,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.z = 18;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    container.appendChild(renderer.domElement);

    // Master Group for Globe and Engineering Nodes
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    // 1. Digital Globe Wireframe Sphere (Icosahedron)
    const globeRadius = 5.2;
    const icosaGeo = new THREE.IcosahedronGeometry(globeRadius, 2);
    const wireframeMat = new THREE.MeshBasicMaterial({
      color: 0x176b87, // Ocean Blue
      wireframe: true,
      transparent: true,
      opacity: 0.35,
    });
    const globeWireframe = new THREE.Mesh(icosaGeo, wireframeMat);
    masterGroup.add(globeWireframe);

    // 2. Inner Glowing Core Sphere
    const innerGeo = new THREE.SphereGeometry(globeRadius * 0.94, 24, 24);
    const innerMat = new THREE.MeshBasicMaterial({
      color: 0x0e1d31,
      transparent: true,
      opacity: 0.6,
    });
    const innerCore = new THREE.Mesh(innerGeo, innerMat);
    masterGroup.add(innerCore);

    // 3. Equatorial & Orbital Engineering Rings
    const ringGroup = new THREE.Group();
    masterGroup.add(ringGroup);

    const createRing = (radius: number, tiltX: number, tiltY: number, color: number) => {
      const ringGeo = new THREE.RingGeometry(radius - 0.04, radius + 0.04, 64);
      const ringMat = new THREE.MeshBasicMaterial({
        color,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.45,
      });
      const ring = new THREE.Mesh(ringGeo, ringMat);
      ring.rotation.x = tiltX;
      ring.rotation.y = tiltY;
      return ring;
    };

    const ring1 = createRing(globeRadius * 1.35, Math.PI / 2.3, 0.2, 0x20b7b0); // Tech Teal
    const ring2 = createRing(globeRadius * 1.55, -Math.PI / 3.2, 0.5, 0x8065d8); // Innovation Violet
    ringGroup.add(ring1);
    ringGroup.add(ring2);

    // 4. Technology Network Nodes (Spherical coordinates on the globe)
    const nodeCount = 36;
    const nodeGeo = new THREE.SphereGeometry(0.12, 12, 12);
    const nodeMat = new THREE.MeshBasicMaterial({
      color: 0x20b7b0, // Technology Teal
    });

    const nodePositions: THREE.Vector3[] = [];
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / nodeCount);
      const theta = Math.sqrt(nodeCount * Math.PI) * phi;

      const x = globeRadius * Math.cos(theta) * Math.sin(phi);
      const y = globeRadius * Math.sin(theta) * Math.sin(phi);
      const z = globeRadius * Math.cos(phi);

      const nodeMesh = new THREE.Mesh(nodeGeo, nodeMat);
      nodeMesh.position.set(x, y, z);
      masterGroup.add(nodeMesh);
      nodePositions.push(new THREE.Vector3(x, y, z));
    }

    // 5. Digital Pathways connecting neighboring nodes
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x20b7b0,
      transparent: true,
      opacity: 0.25,
    });
    for (let i = 0; i < nodePositions.length; i++) {
      for (let j = i + 1; j < nodePositions.length; j++) {
        const dist = nodePositions[i].distanceTo(nodePositions[j]);
        if (dist < 3.2) {
          const lineGeo = new THREE.BufferGeometry().setFromPoints([
            nodePositions[i],
            nodePositions[j],
          ]);
          const line = new THREE.Line(lineGeo, lineMat);
          masterGroup.add(line);
        }
      }
    }

    // 6. Subtle Ambient Particle Dust Field
    const particleCount = 220;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePositions[i] = (Math.random() - 0.5) * 36;
      particlePositions[i + 1] = (Math.random() - 0.5) * 26;
      particlePositions[i + 2] = (Math.random() - 0.5) * 22;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute(
      "position",
      new THREE.BufferAttribute(particlePositions, 3)
    );
    const particleMat = new THREE.PointsMaterial({
      color: 0xaeabcb,
      size: 0.14,
      transparent: true,
      opacity: 0.45,
    });
    const particleCloud = new THREE.Points(particleGeo, particleMat);
    scene.add(particleCloud);

    // 7. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.7);
    scene.add(ambientLight);

    const tealLight = new THREE.PointLight(0x20b7b0, 2.5, 30);
    tealLight.position.set(10, 8, 10);
    scene.add(tealLight);

    const violetLight = new THREE.PointLight(0x8065d8, 2.0, 30);
    violetLight.position.set(-10, -6, 8);
    scene.add(violetLight);

    // Mouse Interaction Inertia
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const handleMouseMove = (e: MouseEvent) => {
      const { innerWidth, innerHeight } = window;
      mouseX = (e.clientX / innerWidth - 0.5) * 2;
      mouseY = (e.clientY / innerHeight - 0.5) * 2;
      targetRotationY = mouseX * 0.45;
      targetRotationX = mouseY * 0.35;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    // Handle Window Resize
    const handleResize = () => {
      if (!container) return;
      const width = container.clientWidth;
      const height = container.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height);
    };

    window.addEventListener("resize", handleResize);

    // Animation Loop
    let animationFrameId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        // Continuous organic rotation
        masterGroup.rotation.y += 0.0035;
        globeWireframe.rotation.y += 0.0015;

        // Subtle ring oscillation
        ring1.rotation.z = Math.sin(elapsedTime * 0.4) * 0.15;
        ring2.rotation.z = Math.cos(elapsedTime * 0.3) * 0.15;

        // Gentle interactive mouse lag
        masterGroup.rotation.y += (targetRotationY - masterGroup.rotation.y * 0.1) * 0.02;
        masterGroup.rotation.x += (targetRotationX - masterGroup.rotation.x * 0.1) * 0.02;

        // Particle subtle drift
        particleCloud.rotation.y = elapsedTime * 0.015;
      }

      renderer.render(scene, camera);
    };

    animate();

    // Cleanup
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement) {
        container.removeChild(renderer.domElement);
      }

      // Dispose geometries & materials
      icosaGeo.dispose();
      wireframeMat.dispose();
      innerGeo.dispose();
      innerMat.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      lineMat.dispose();
      particleGeo.dispose();
      particleMat.dispose();
      renderer.dispose();
    };
  }, []);

  if (!hasWebGL) {
    return (
      <div className="absolute inset-0 flex items-center justify-center opacity-40">
        <div className="w-72 h-72 rounded-full border border-techteal/30 bg-techteal/5 animate-pulse-slow flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-ocean/40" />
        </div>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
      aria-hidden="true"
    />
  );
};
