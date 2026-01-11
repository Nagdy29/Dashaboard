export default function Header({ selectedPlayer }) {
  return (
    <div className="fixed top-0 left-0 right-0 h-[10vh] z-50
                    bg-gradient-to-br from-[#0f3460] to-[#16213e]
                    flex items-center shadow-2xl px-4">

      {/* Player info */}
      <div className="w-[18%] flex items-center justify-center border-r border-white/20">
        <div className="flex items-center gap-2">
          <img
            src={selectedPlayer?.img_url || "https://via.placeholder.com/50"}
            alt={selectedPlayer?.name || "J. Smith"}
            className="w-12 h-12 rounded-full border-2 border-white/40 shadow-lg"
          />
          <div className="text-white">
            <div className="font-semibold text-sm">
              {selectedPlayer?.name || "J. Smith"}
            </div>
            <div className="text-cyan-400 text-xs">
              {selectedPlayer ? `${selectedPlayer.position} • #${selectedPlayer.number}` : "FWD • #10"}
            </div>
          </div>
        </div>
      </div>

      {/* Energy Bars */}
      <div className="w-[64%] px-6 flex flex-col justify-center gap-2">
        <Energy label="Real Energy" value={68} colors={["#00FFFF", "#00BFFF"]} />
        <Energy label="Explode Power" value={82} colors={["#7CFC00", "#32CD32"]} />
      </div>

      {/* Timer */}
      <div className="w-[18%] flex flex-col items-center border-l border-white/20">
        <span className="text-cyan-400 text-xs tracking-widest">MATCH TIME</span>
        <span className="text-2xl font-mono font-bold bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent mt-1">
          45:32
        </span>
      </div>
    </div>
  );
}

function Energy({ label, value, colors }) {
  return (
    <div className="flex items-center gap-3">
      <span className="w-28 text-right font-semibold text-white/80">{label}</span>
      <div className="flex-1 h-4 bg-black/30 rounded-full overflow-hidden shadow-inner">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{
            width: `${value}%`,
            background: `linear-gradient(to right, ${colors[0]}, ${colors[1]})`,
          }}
        />
      </div>
    </div>
  );
}
