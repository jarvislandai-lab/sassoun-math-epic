import { useEffect, useRef } from "react";

type Variant = "crystal" | "sword" | "rings";

export function Scene3D({ variant = "crystal", className = "" }: { variant?: Variant; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let disposed = false;
    let cleanup = () => {};
    void import("three").then((THREE) => {
      const el = ref.current;
      if (!el || disposed) return;
      const w = el.clientWidth, h = el.clientHeight;
      const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setSize(w, h);
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(45, w / h, 0.1, 100);
      camera.position.z = 7;
      scene.add(new THREE.AmbientLight(0xffffff, 0.4));
      const l1 = new THREE.PointLight(0xffc860, 60); l1.position.set(4, 4, 5); scene.add(l1);
      const l2 = new THREE.PointLight(0xff5a30, 40); l2.position.set(-5, -3, 3); scene.add(l2);
      const gold = new THREE.MeshStandardMaterial({ color: 0xe8b84a, metalness: 0.9, roughness: 0.2 });
      const wire = new THREE.MeshBasicMaterial({ color: 0xffd98a, wireframe: true, transparent: true, opacity: 0.35 });
      const group = new THREE.Group(); scene.add(group);
      if (variant === "crystal") {
        group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(1.6, 0), gold));
        group.add(new THREE.Mesh(new THREE.IcosahedronGeometry(2.4, 1), wire));
      } else if (variant === "sword") {
        const blade = new THREE.Mesh(new THREE.BoxGeometry(0.25, 4.2, 0.06), gold); blade.position.y = 0.6;
        const guard = new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.18, 0.2), gold); guard.position.y = -1.5;
        const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.9), gold); grip.position.y = -2;
        group.add(blade, guard, grip);
        group.add(new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.02, 8, 120), wire));
      } else {
        for (let i = 0; i < 4; i++) {
          const t = new THREE.Mesh(new THREE.TorusGeometry(1 + i * 0.55, 0.06, 16, 100), gold);
          t.rotation.x = i * 0.6; t.rotation.y = i * 0.4; group.add(t);
        }
        group.add(new THREE.Mesh(new THREE.TorusKnotGeometry(0.6, 0.18, 120, 16), gold));
      }
      const pg = new THREE.BufferGeometry();
      const pts = new Float32Array(900);
      for (let i = 0; i < 900; i++) pts[i] = (((i * 9301 + 49297) % 233280) / 233280 - 0.5) * 16;
      pg.setAttribute("position", new THREE.BufferAttribute(pts, 3));
      const stars = new THREE.Points(pg, new THREE.PointsMaterial({ color: 0xffd98a, size: 0.04 }));
      scene.add(stars);
      let raf = 0; const start = performance.now();
      const loop = () => {
        const t = (performance.now() - start) / 1000;
        group.rotation.y = t * 0.5; group.rotation.x = Math.sin(t * 0.4) * 0.3;
        group.children.forEach((c, i) => { if (variant === "rings") c.rotation.z = t * (0.2 + i * 0.1); });
        stars.rotation.y = t * 0.03;
        renderer.render(scene, camera);
        raf = requestAnimationFrame(loop);
      };
      loop();
      cleanup = () => { cancelAnimationFrame(raf); renderer.dispose(); renderer.domElement.remove(); };
    });
    return () => { disposed = true; cleanup(); };
  }, [variant]);
  return <div ref={ref} className={className} />;
}
