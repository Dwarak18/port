import { useEffect, useRef } from 'react';
import * as THREE from 'three';

const AnimatedMascot = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Three.js setup for 3D animated cybersecurity mascot
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, 1, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true });
    
    // Create a glowing geometric figure representing a cybersecurity guardian
    const geometry = new THREE.OctahedronGeometry(1);
    const material = new THREE.MeshBasicMaterial({ 
      color: 0x00ffff,
      wireframe: true 
    });
    const mascot = new THREE.Mesh(geometry, material);
    
    scene.add(mascot);
    camera.position.z = 3;
    
    const animate = () => {
      requestAnimationFrame(animate);
      mascot.rotation.x += 0.01;
      mascot.rotation.y += 0.01;
      renderer.render(scene, camera);
    };
    
    if (mountRef.current) {
      mountRef.current.appendChild(renderer.domElement);
      animate();
    }
    
    return () => {
      if (mountRef.current) {
        mountRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return <div ref={mountRef} className="w-64 h-64" />;
};

export default AnimatedMascot;