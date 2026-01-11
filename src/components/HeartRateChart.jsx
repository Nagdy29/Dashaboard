import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";
import streamingPlugin from "chartjs-plugin-streaming";
import "chartjs-adapter-luxon";

Chart.register(streamingPlugin);

export default function HeartRateChart() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;

    // نجعل الـ canvas ياخد الحجم الكامل
    canvas.width = canvas.parentElement.clientWidth;
    canvas.height = canvas.parentElement.clientHeight;

    const chart = new Chart(canvas, {
      type: "line",
      data: {
        datasets: [
          {
            label: "Heart Rate",
            borderColor: "#ff6b81",
            backgroundColor: "rgba(255,107,129,0.15)", // أخف من قبل
            fill: true,
            tension: 0.4, // الموجة تبقى ناعمة أكتر
            pointRadius: 0,
            borderWidth: 2.5,
            data: [],
          },
        ],
      },
      options: {
        maintainAspectRatio: false,
        animation: { duration: 200, easing: "easeOutCubic" },
        plugins: {
          legend: { display: false },
          tooltip: {
            mode: "nearest",
            intersect: false,
            callbacks: { label: ctx => `${ctx.parsed.y.toFixed(0)} bpm` },
          },
        },
        scales: {
          x: {
            type: "realtime",
            realtime: {
              duration: 60000, // آخر دقيقة
              refresh: 1000,
              delay: 500,
              onRefresh: chart => {
                const fakeHR = 70 + Math.random() * 60;
                chart.data.datasets[0].data.push({
                  x: Date.now(),
                  y: fakeHR,
                });
              },
            },
            grid: { color: "rgba(255,255,255,0.05)", borderColor: "rgba(255,255,255,0.2)" },
            ticks: { display: false }, // الغينا قيم X
            border: { display: false },
          },
          y: {
            min: 40,
            max: 200,
            grid: { color: "rgba(255,255,255,0.15)", borderColor: "rgba(255,255,255,0.3)" },
            ticks: {
              color: "#fff",
              stepSize: 20, // تظهر كل 20 bpm
            },
          },
        },
      },
    });

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth;
      canvas.height = canvas.parentElement.clientHeight;
      chart.resize();
    };

    window.addEventListener("resize", resize);
    return () => {
      chart.destroy();
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      className="w-full h-full rounded-2xl"
      style={{ backgroundColor: "rgba(15,52,96,0.25)" }} // هادي شوي
    />
  );
}
