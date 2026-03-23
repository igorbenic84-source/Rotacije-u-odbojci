import { PlayerSlot } from "./PlayerSlot";
import { POSITION_LABELS, POSITION_COORDS } from "../types/rotation";

interface CourtLayoutProps {
  players: Array<{ id: string; name: string; color: string }>;
  onNameChange: (id: string, name: string) => void;
}

export function CourtLayout({ players, onNameChange }: CourtLayoutProps) {
  return (
    <div className="relative w-full aspect-square bg-blue-50 rounded-xl sm:rounded-2xl border-4 border-slate-800 overflow-hidden shadow-inner">
      {/* Net */}
      <div className="absolute top-0 left-0 right-0 h-2 sm:h-3 bg-red-600 flex items-center justify-center z-20">
        <span className="text-white text-[8px] sm:text-[10px] font-bold tracking-widest uppercase">Net</span>
      </div>

      {/* Attack Line */}
      <div className="absolute top-[33%] left-0 right-0 border-t-2 border-dashed border-slate-400 z-10" />

      {/* Court Markings */}
      <div className="absolute top-0 bottom-0 left-0 w-1 bg-slate-800" />
      <div className="absolute top-0 bottom-0 right-0 w-1 bg-slate-800" />
      <div className="absolute bottom-0 left-0 right-0 h-1 bg-slate-800" />

      {/* Render Players */}
      {players.map((player, index) => {
        const positionNumber = index + 1;
        const isServer = positionNumber === 1;
        const positionInfo = POSITION_LABELS[index];
        const coords = POSITION_COORDS[index];

        return (
          <PlayerSlot
            key={player.id}
            player={player}
            positionNumber={positionNumber}
            isServer={isServer}
            onNameChange={onNameChange}
            label={positionInfo.label}
            description={positionInfo.description}
            backgroundColor={player.color}
            borderColor="border-slate-300"
            positionStyle={coords}
          />
        );
      })}
    </div>
  );
}