import { useEffect, useRef } from 'react';
import * as THREE from 'three';

export function ThreeScene() {
  const containerRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const animationIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const scene = new THREE.Scene();
    sceneRef.current = scene;

    const camera = new THREE.PerspectiveCamera(
      75,
      window.innerWidth / window.innerHeight,
      0.1,
      1000
    );
    camera.position.z = 50;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Add ambient light to prevent dark rendering on load
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    // Create wireframe sphere
    const sphereGeometry = new THREE.SphereGeometry(15, 32, 32);
    const sphereMaterial = new THREE.MeshBasicMaterial({
      color: 0x134E5E,
      wireframe: true,
      transparent: true,
      opacity: 0.3,
    });
    const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
    scene.add(sphere);

    // Reduce particle count for better performance
    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 500;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
      posArray[i] = (Math.random() - 0.5) * 100;
    }

    particlesGeometry.setAttribute(
      'position',
      new THREE.BufferAttribute(posArray, 3)
    );

    const particlesMaterial = new THREE.PointsMaterial({
      size: 0.3,
      color: 0x10B981,
      transparent: true,
      opacity: 0.8,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Create geometric shapes with precomputed rotation offsets
    const geometries = [
      new THREE.TetrahedronGeometry(3),
      new THREE.OctahedronGeometry(2),
      new THREE.IcosahedronGeometry(2.5),
    ];

    const shapes: { mesh: THREE.Mesh; rotationSpeed: { x: number; y: number }; yOffset: number }[] = [];
    for (let i = 0; i < 3; i++) {
      const geometry = geometries[i];
      const material = new THREE.MeshBasicMaterial({
        color: 0x0B3037,
        wireframe: true,
        transparent: true,
        opacity: 0.2,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40,
        (Math.random() - 0.5) * 40
      );
      // Precompute rotation speeds and offsets
      shapes.push({
        mesh,
        rotationSpeed: { x: 0.01, y: 0.01 },
        yOffset: i * 2,
      });
      scene.add(mesh);
    }

    // Mouse interaction with throttling
    let mouseX = 0;
    let mouseY = 0;
    let lastMouseUpdate = 0;

    const handleMouseMove = (event: MouseEvent) => {
      const now = Date.now();
      if (now - lastMouseUpdate < 50) return;
      lastMouseUpdate = now;
      
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    // Visibility tracking
    let isVisible = true;
    let isInView = true;
    
    const handleVisibilityChange = () => {
      isVisible = !document.hidden;
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // IntersectionObserver for hero section
    let heroObserver: IntersectionObserver | null = null;
    const heroSection = document.getElementById('hero');
    if (heroSection) {
      heroObserver = new IntersectionObserver(
        ([entry]) => {
          isInView = entry.isIntersecting;
        },
        { threshold: 0.1 }
      );
      heroObserver.observe(heroSection);
    }

    // Animation with optimized performance
    const animate = () => {
      animationIdRef.current = requestAnimationFrame(animate);

      // Pause rendering when tab is hidden or hero is out of view
      if (!isVisible || !isInView) return;

      // Rotate sphere deterministically
      sphere.rotation.x += 0.001;
      sphere.rotation.y += 0.002;

      // Rotate particles deterministically
      particlesMesh.rotation.y += 0.0005;

      // Animate shapes with precomputed speeds and offsets
      const time = Date.now() * 0.001;
      shapes.forEach(({ mesh, rotationSpeed, yOffset }) => {
        mesh.rotation.x += rotationSpeed.x;
        mesh.rotation.y += rotationSpeed.y;
        mesh.position.y += Math.sin(time + yOffset) * 0.01;
      });

      // Camera follows mouse with capped movement
      const targetX = Math.max(-3, Math.min(3, mouseX * 5));
      const targetY = Math.max(-3, Math.min(3, mouseY * 5));
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    // Handle resize with throttling
    let resizeTimeout: NodeJS.Timeout;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(() => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      }, 100);
    };

    window.addEventListener('resize', handleResize);

    // Cleanup
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (heroObserver) {
        heroObserver.disconnect();
      }
      clearTimeout(resizeTimeout);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      renderer.dispose();
      sphereGeometry.dispose();
      sphereMaterial.dispose();
      particlesGeometry.dispose();
      particlesMaterial.dispose();
      geometries.forEach(g => g.dispose());
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 -z-10"
      style={{ pointerEvents: 'none' }}
    />
  );
}
