/* eslint-disable no-unused-vars */
import { useState } from "react";
import Header from "../components/Header";
import SidebarPlayers from "../components/SidebarPlayers";
import SpeedOnlyGauge from "../components/SpeedOnlyGauge";
import AccelGauge from "../components/AccelGauge";
import HeartRateChart from "../components/HeartRateChart";
import StatBar from "../components/VerticalStatBar";

function Box({ title, children }) {
  return (
    <div className="flex-1 rounded-2xl bg-[#0f3460]/30 p-4 flex flex-col shadow-inner">
      {title && <h3 className="text-cyan-400 text-sm mb-2">{title}</h3>}
      <div className="flex-1 flex items-center justify-center">{children}</div>
    </div>
  );
}

export default function Dashboard() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const [speedData, setSpeedData] = useState({
    current: 26,
    last_3_min: { min: 18, max: 34, avg: 26 },
  });
  const [accelData, setAccelData] = useState({
    current: 2.6,
    last_3_min: { min: 1.1, max: 4.2, avg: 2.6 },
  });

  // WebSocket connection
  // هنا لو عايز تشغل الداتا لايف
  /*
  useEffect(() => {
    const ws = new WebSocket("ws://127.0.0.1:8765");
    ws.onmessage = event => {
      const data = JSON.parse(event.data);
      setSpeedData({ current: data.speed.current, last_3_min: data.speed.last_3_min });
      setAccelData({ current: data.acceleration.current, last_3_min: data.acceleration.last_3_min });
    };
    return () => ws.close();
  }, []);
  */

  return (
    <>
      {/* الهيدر */}
      <Header selectedPlayer={selectedPlayer} />

      {/* Sidebar */}
      <SidebarPlayers selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} />

      {/* محتوى الداشبورد */}
      <div className="pt-[10vh] p-8  flex flex-col gap-4 h-[90vh]">
        {/* SPEED */}
        <div className="flex gap-4 flex-1">
          <Box>
            <SpeedOnlyGauge />
          </Box>
          <Box title="Max Speed">
            <StatBar
              current={speedData.current}
              min3={speedData.last_3_min.min}
              max3={speedData.last_3_min.max}
              avg3={speedData.last_3_min.avg}
            />
          </Box>
          <Box title="Min Speed">
            <StatBar
              current={speedData.current}
              min3={speedData.last_3_min.min}
              max3={speedData.last_3_min.max}
              avg3={speedData.last_3_min.avg}
            />
          </Box>
          <Box title="Avg Speed">
            <StatBar
              current={speedData.current}
              min3={speedData.last_3_min.min}
              max3={speedData.last_3_min.max}
              avg3={speedData.last_3_min.avg}
            />
          </Box>
        </div>

        {/* ACCEL */}
        <div className="flex gap-4 flex-1">
          <Box>
            <AccelGauge />
          </Box>
          <Box title="Max Accel">
            <StatBar
              current={accelData.current}
              min3={accelData.last_3_min.min}
              max3={accelData.last_3_min.max}
              avg3={accelData.last_3_min.avg}
              max={6}
              unit="m/s²"
            />
          </Box>
          <Box title="Min Accel">
            <StatBar
              current={accelData.current}
              min3={accelData.last_3_min.min}
              max3={accelData.last_3_min.max}
              avg3={accelData.last_3_min.avg}
              max={6}
              unit="m/s²"
            />
          </Box>
          <Box title="Avg Accel">
            <StatBar
              current={accelData.current}
              min3={accelData.last_3_min.min}
              max3={accelData.last_3_min.max}
              avg3={accelData.last_3_min.avg}
              max={6}
              unit="m/s²"
            />
          </Box>
        </div>

        {/* HEART RATE */}
        <div className="flex-1">
          <Box>
            <HeartRateChart />
          </Box>
        </div>
      </div>
    </>
  );
}
