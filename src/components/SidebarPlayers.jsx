import { useState } from "react";

const PLAYERS = {
  1: { name: "El-Shenawy", number: 1, position: "GK", img_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/46/Mohamed_El_Shenawy.jpg/250px-Mohamed_El_Shenawy.jpg" },
  2: { name: "Hegazi", number: 2, position: "DF", img_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Ahmed_Hegazi_2018.jpg/250px-Ahmed_Hegazi_2018.jpg" },
  3: { name: "Salah", number: 10, position: "FW", img_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4a/Mohamed_Salah_2018.jpg/250px-Mohamed_Salah_2018.jpg" },
  4: { name: "Trezeguet", number: 7, position: "FW", img_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Mahmoud_Tr%C3%A9z%C3%A9guet_in_world_cup_2018.jpg/250px-Mahmoud_Tr%C3%A9z%C3%A9guet_in_world_cup_2018.jpg" },
  5: { name: "Emam", number: 8, position: "MF", img_url: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/Emam22.jpg/250px-Emam22.jpg" },
};

export default function SidebarPlayers({ selectedPlayer, setSelectedPlayer }) {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* زرار الفتح */}
      <button
        onClick={() => setOpen(true)}
        className="
          fixed bottom-5 left-1/2 -translate-x-1/2 z-[100]
          w-14 h-14 rounded-xl
          bg-gradient-to-br from-cyan-400 to-blue-600
          shadow-xl shadow-cyan-500/40
          flex items-center justify-center
          hover:scale-110 transition
        "
      >
        ⚽
      </button>

      {/* Overlay */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-[99]"
        />
      )}

      {/* Bottom Drawer */}
      <div
        className={`
          fixed left-0 right-0 bottom-0 z-[100]
          bg-gradient-to-br from-[#0f3460] to-[#16213e]
          rounded-t-2xl shadow-2xl
          transition-all duration-300
          ${open ? "h-[30vh]" : "h-0"}
        `}
      >
        {/* Handle */}
        <div className="flex justify-center py-2">
          <div
            onClick={() => setOpen(false)}
            className="w-10 h-1 rounded-full bg-white/40 cursor-pointer"
          />
        </div>

        {/* Players Grid */}
        <div className="px-4 pb-4 grid grid-cols-4 gap-3">
          {Object.entries(PLAYERS).map(([id, player]) => (
            <div
              key={id}
              onClick={() => {
                setSelectedPlayer({ id, ...player });
                setOpen(false);
              }}
              className={`
                flex flex-col items-center gap-1 p-2 rounded-xl
                cursor-pointer transition
                ${
                  selectedPlayer?.id === id
                    ? "bg-cyan-500/30 scale-105 shadow-lg"
                    : "hover:bg-white/10"
                }
              `}
            >
              <img
                src={player.img_url}
                alt={player.name}
                className="w-12 h-12 rounded-full border border-white/30 shadow"
              />
              <span className="text-xs font-semibold">{player.name}</span>
              <span className="text-[10px] text-cyan-400">
                #{player.number}
              </span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
