import { useState } from "react";
import { useSwipeable } from "react-swipeable";
import Header from "./components/Header";
import SidebarPlayers from "./components/SidebarPlayers";
import Dashboard from "./pages/Dashboard";
import Page2 from "./pages/Page2";

export default function App() {
  const [page, setPage] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState(null);

  // إعدادات السواب
  const handlers = useSwipeable({
    onSwipedLeft: () => setPage(prev => Math.min(prev + 1, 1)),  // السواب شمال => الصفحة الجاية
    onSwipedRight: () => setPage(prev => Math.max(prev - 1, 0)), // السواب يمين => الصفحة السابقة
    trackMouse: true, // لو عايز كمان على الماوس
  });

  return (
    <div
      {...handlers} // نضيف الهاندلرز هنا
      className="w-full h-full overflow-hidden relative bg-gradient-to-br from-[#1a1a2e] to-[#16213e] text-white touch-pan-y"
    >
      <SidebarPlayers
        selectedPlayer={selectedPlayer}
        setSelectedPlayer={setSelectedPlayer}
      />

      <Header selectedPlayer={selectedPlayer} />

      {/* محتوى الصفحات */}
      <div className="w-full h-full flex transition-transform duration-300 ease-out"
           style={{ transform: `translateX(-${page * 100}%)` }}>
        <div className="w-full h-full flex-shrink-0">
          <Dashboard selectedPlayer={selectedPlayer} />
        </div>
        <div className="w-full h-full flex-shrink-0">
          <Page2 />
        </div>
      </div>
    </div>
  );
}
