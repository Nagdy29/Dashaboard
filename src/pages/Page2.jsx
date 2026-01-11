import { useState } from "react";
import Header from "../components/Header";
import SidebarPlayers from "../components/SidebarPlayers";
import PlayerHeatmap from "../components/PlayerHeatmap";
import PlayerPosition from "../components/PlayerPosition";
import Player3D from "../components/Player3D";

export default function Page2() {
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  const history = [
    { heatmap_update: { add: [10, 22, 45, 67, 123, 200], remove: [] }, position: { x: 20, y: 40 } },
  ];

  // مثال بيانات 3D
  const playerData = {
    name: selectedPlayer?.name || "J. Smith",
    number: selectedPlayer?.number || 10,
    position: selectedPlayer?.position || { x: 20, y: 40 },
    rotation: 0,
  };

  return (
    <div className="h-full w-full bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white flex">
      
      {/* Sidebar */}
      <SidebarPlayers selectedPlayer={selectedPlayer} setSelectedPlayer={setSelectedPlayer} />

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <Header selectedPlayer={selectedPlayer} />

        {/* Body */}
        <div className="pt-[10vh] p-4 flex gap-4 flex-1 overflow-auto">
          {/* Section 1 - الملعب */}
          <div className="flex-1 rounded-2xl bg-[#0f3460]/30 p-4 shadow-inner flex flex-col min-w-[300px]">
            <h2 className="text-cyan-400 text-xl mb-2 ps-2">الملعب</h2>
            <div className="flex-1 flex items-center justify-center">
              <PlayerHeatmap history={history} width={400} height={600} />
            </div>
          </div>

          {/* Section 2 - بوزيشن اللاعب */}
          <div className="flex-1 rounded-2xl bg-[#0f3460]/30 p-4 shadow-inner flex flex-col min-w-[300px]">
            <h2 className="text-cyan-400 text-xl mb-2">بوزيشن اللاعب</h2>
            <div className="flex-1 flex items-center justify-center">
              <PlayerPosition width={400} height={600} />
            </div>
          </div>

          {/* Section 3 - موديل 3D */}
          <div className="flex-1 rounded-2xl bg-[#0f3460]/30 p-4 shadow-inner flex flex-col min-w-[300px]">
            <h2 className="text-cyan-400 text-xl mb-2">موديل 3D</h2>
            <div className="flex-1 flex items-center justify-center">
              <Player3D playerData={playerData} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
