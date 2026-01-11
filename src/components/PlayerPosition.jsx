import { useEffect, useRef, useState } from "react";

const STADIUM_WIDTH = 60;
const STADIUM_HEIGHT = 100;

export default function PlayerPosition({ width = 400, height = 600 }) {
  const canvasRef = useRef(null);
  const [position, setPosition] = useState({ x: 30, y: 50 });

  // Simulation: حركة اللاعب تلقائية
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => ({
        x: Math.min(Math.max(prev.x + (Math.random() * 6 - 3), 0), STADIUM_WIDTH),
        y: Math.min(Math.max(prev.y + (Math.random() * 6 - 3), 0), STADIUM_HEIGHT),
      }));
    }, 800); // كل 0.8 ثانية تتحرك النقطة

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      // الملعب
      ctx.fillStyle = "#0f3460";
      ctx.fillRect(0, 0, width, height);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.strokeRect(0, 0, width, height);

      // نصف الملعب
      ctx.beginPath();
      ctx.moveTo(width / 2, 0);
      ctx.lineTo(width / 2, height);
      ctx.stroke();

      // دائرة منتصف الملعب
      ctx.beginPath();
      ctx.arc(width / 2, height / 2, 50, 0, Math.PI * 2);
      ctx.stroke();

      // اللاعب
      const px = (position.x / STADIUM_WIDTH) * width;
      const py = (position.y / STADIUM_HEIGHT) * height;

      ctx.beginPath();
      ctx.arc(px, py, 10, 0, Math.PI * 2);
      ctx.fillStyle = "cyan";
      ctx.shadowColor = "cyan";
      ctx.shadowBlur = 15;
      ctx.fill();

      requestAnimationFrame(draw);
    };

    draw();
  }, [position, width, height]);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="rounded-xl border border-gray-700 shadow-lg"
    />
  );
}
