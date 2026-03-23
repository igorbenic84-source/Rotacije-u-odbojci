import { motion } from "framer-motion";
import { Input } from "../components/ui/input";
import { User } from "lucide-react";

interface PlayerSlotProps {
  player: { id: string; name: string };
  positionNumber: number;
  isServer: boolean;
  onNameChange: (id: string, name: string) => void;
  label: string;
  description: string;
  backgroundColor: string;
  borderColor: string;
  positionStyle: { top: string; left: string };
}

export function PlayerSlot({
  player,
  positionNumber,
  isServer,
  onNameChange,
  label,
  description,
  backgroundColor,
  borderColor,
  positionStyle,
}: PlayerSlotProps) {
  return (
    <motion.div
      className="absolute w-[22%] aspect-square"
      layout
      style={{
        top: positionStyle.top,
        left: positionStyle.left,
        marginTop: "-11%",
      }}
      transition={{
        layout: {
          type: "spring",
          stiffness: 350,
          damping: 30,
        },
      }}
    >
      <div
        className={`relative w-full h-full rounded-xl border-2 ${borderColor} shadow-md flex flex-col items-center justify-center p-1 sm:p-1.5 transition-all duration-300 hover:shadow-lg ${
          isServer ? "ring-2 ring-amber-400 ring-offset-2" : ""
        }`}
        style={{ backgroundColor }}
      >
        {/* Position Number Badge */}
        <div className="absolute -top-2 -left-2 w-6 h-6 bg-slate-800 text-white rounded-full flex items-center justify-center text-[10px] sm:text-xs font-bold shadow-sm z-10">
          {positionNumber}
        </div>

        {/* Server Icon */}
        {isServer && (
          <div className="absolute -top-2 -right-2 animate-pulse">
            <div className="w-6 h-6 bg-amber-400 rounded-full flex items-center justify-center shadow-sm border-2 border-white">
              <User className="w-3 h-3 text-white" />
            </div>
          </div>
        )}

        {/* Player Name Input - Optimized for touch */}
        <Input
          type="text"
          value={player.name}
          onChange={(e) => onNameChange(player.id, e.target.value)}
          className="w-full h-8 sm:h-8 text-center text-[10px] sm:text-xs font-semibold bg-white/90 border-slate-200 focus-visible:ring-2 focus-visible:ring-blue-500 px-1"
          placeholder={`P${positionNumber}`}
        />

        {/* Position Label */}
        <div className="mt-0.5 sm:mt-1 text-[8px] sm:text-[9px] font-medium text-slate-600 leading-tight text-center px-0.5">
          {label}
        </div>
      </div>
    </motion.div>
  );
}