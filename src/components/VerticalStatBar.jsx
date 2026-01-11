import { useEffect, useRef } from "react";

export default function VerticalStatBar({
  current = 0,
  avg3 = 0,
  max = 40,
  unit = "km/h",
}) {
  const canvasRef = useRef(null);

  const getColor = v => {
    if (v < max * 0.4) return "#22c55e";
    if (v < max * 0.7) return "#38bdf8";
    return "#ef4444";
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");

    const draw = () => {
      const w = canvas.parentElement.clientWidth;
      const h = canvas.parentElement.clientHeight;
      canvas.width = w;
      canvas.height = h;

      ctx.clearRect(0, 0, w, h);

      const barWidth = w * 0.25;
      const spacing = w * 0.18;
      const bottom = h * 0.88;

      const bars = [
        { value: current, label: "Current", color: getColor(current) },
        { value: avg3, label: "Avg", color: "#60a5fa" },
      ];

      bars.forEach((b, i) => {
        const x = spacing + i * (barWidth + spacing);
        const barHeight = (b.value / max) * (h * 0.65);

        // bar
        ctx.fillStyle = b.color;
        ctx.shadowColor = b.color;
        ctx.shadowBlur = 10;
        ctx.fillRect(x, bottom - barHeight, barWidth, barHeight);
        ctx.shadowBlur = 0;

        // value
        ctx.fillStyle = "#fff";
        ctx.font = `${Math.round(h * 0.05)}px Segoe UI`;
        ctx.textAlign = "center";
        ctx.fillText(
          `${b.value.toFixed(1)} ${unit}`,
          x + barWidth / 2,
          bottom - barHeight - 10
        );

        // label
        ctx.fillStyle = "#94a3b8";
        ctx.font = `${Math.round(h * 0.04)}px Segoe UI`;
        ctx.fillText(b.label, x + barWidth / 2, bottom + 18);
      });
    };

    draw();
    window.addEventListener("resize", draw);
    return () => window.removeEventListener("resize", draw);
  }, [current, avg3, max]);

  return <canvas ref={canvasRef} className="w-full h-full" />;
}
