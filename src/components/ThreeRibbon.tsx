import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const ThreeRibbon = () => {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const [webglError, setWebglError] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    let animationFrameId = 0;

    try {
      const width = container.clientWidth || 600;
      const height = container.clientHeight || 360;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
      camera.position.set(0, 0, 7.2);

      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      container.appendChild(renderer.domElement);

      // Helical closed curve
      const points: THREE.Vector3[] = [];
      const segments = 160;
      for (let i = 0; i <= segments; i++) {
        const t = (i / segments) * Math.PI * 2;
        const x = Math.cos(t) * (2.1 + 0.55 * Math.cos(3 * t));
        const y = Math.sin(t) * (1.25 + 0.45 * Math.sin(3 * t));
        const z = 0.85 * Math.sin(3 * t);
        points.push(new THREE.Vector3(x, y, z));
      }

      const curve = new THREE.CatmullRomCurve3(points, true);
      const tubeGeo = new THREE.TubeGeometry(curve, 180, 0.34, 24, true);

      const solidMat = new THREE.MeshStandardMaterial({
        color: 0x0d0d0d,
        metalness: 0.35,
        roughness: 0.28,
      });

      const wireMat = new THREE.MeshBasicMaterial({
        color: 0xf2f2f0,
        wireframe: true,
        transparent: true,
        opacity: 0.18,
      });

      const ribbonMesh = new THREE.Mesh(tubeGeo, solidMat);
      const wireMesh = new THREE.Mesh(tubeGeo, wireMat);
      ribbonMesh.add(wireMesh);
      scene.add(ribbonMesh);

      const ambient = new THREE.AmbientLight(0xffffff, 1.3);
      scene.add(ambient);

      const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
      keyLight.position.set(5, 6, 7);
      scene.add(keyLight);

      const rimLight = new THREE.DirectionalLight(0xc8f902, 1.1);
      rimLight.position.set(-5, -4, 4);
      scene.add(rimLight);

      let targetX = 0;
      let targetY = 0;

      const handlePointerMove = (e: PointerEvent) => {
        const rect = container.getBoundingClientRect();
        const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
        targetY = nx * 0.65;
        targetX = ny * 0.45;
      };

      const handleResize = () => {
        if (!container || !renderer) return;
        const w = container.clientWidth || 600;
        const h = container.clientHeight || 360;
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
        renderer.setSize(w, h);
      };

      window.addEventListener('pointermove', handlePointerMove);
      window.addEventListener('resize', handleResize);

      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        ribbonMesh.rotation.z += 0.0045;
        ribbonMesh.rotation.y += (targetY - ribbonMesh.rotation.y) * 0.06;
        ribbonMesh.rotation.x += (targetX - ribbonMesh.rotation.x) * 0.06;
        renderer?.render(scene, camera);
      };

      animate();

      return () => {
        cancelAnimationFrame(animationFrameId);
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('resize', handleResize);
        tubeGeo.dispose();
        solidMat.dispose();
        wireMat.dispose();
        if (renderer) {
          renderer.dispose();
          if (renderer.domElement.parentNode === container) {
            container.removeChild(renderer.domElement);
          }
        }
      };
    } catch {
      setWebglError(true);
    }
  }, []);

  if (webglError) {
    return (
      <div className="w-full h-full flex items-center justify-center border border-[#D5D5D2] bg-[#EAEAE6]">
        <div className="w-40 h-40 rounded-full border-4 border-[#0D0D0D] animate-spin" />
      </div>
    );
  }

  return <div ref={mountRef} className="w-full h-full cursor-grab active:cursor-grabbing" />;
};