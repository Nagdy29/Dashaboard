import { Canvas } from "@react-three/fiber";
import { OrbitControls, Stars, Html } from "@react-three/drei";
import { useEffect, useState } from "react";

export default function Player3D({ playerData }) {
  // playerData ممكن يجي من الباك اند لاحقًا
  const [rotation, setRotation] = useState(0);

  // Simulate data update من الباك اند (لو في حركة)
  useEffect(() => {
    const interval = setInterval(() => {
      setRotation(prev => prev + 0.02); // دوران مستمر
    }, 16); // 60fps
    return () => clearInterval(interval);
  }, []);

  return (
    <Canvas shadows camera={{ position: [0, 2, 5], fov: 50 }}>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 5, 5]} intensity={1} castShadow />
      <Stars radius={50} depth={50} count={200} factor={4} saturation={0} fade />

      {/* اللاعب (Cube placeholder) */}
      <mesh rotation={[0, rotation, 0]} position={[0, 0.5, 0]}>
        <boxGeometry args={[1, 2, 0.5]} />
        <meshStandardMaterial color="cyan" />
      </mesh>

      {/* أرضية الملعب */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <planeGeometry args={[10, 6]} />
        <meshStandardMaterial color="#0f3460" />
      </mesh>

      {/* تحكم بالكاميرا */}
      <OrbitControls enablePan={true} enableZoom={true} enableRotate={true} />

      {/* Label فوق اللاعب */}
      <Html position={[0, 1.8, 0]}>
        <div className="text-white font-bold text-sm">Player #10</div>
      </Html>
    </Canvas>
  );
}
