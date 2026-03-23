import { Button } from "../components/ui/button";
import { RotateCw, RotateCcw, RefreshCcw } from "lucide-react";

interface ControlsProps {
  onRotate: () => void;
  onReverseRotate: () => void;
  onReset: () => void;
  rotationCount: number;
}

export function Controls({
  onRotate,
  onReverseRotate,
  onReset,
  rotationCount,
}: ControlsProps) {
  return (
    <div className="w-full space-y-3 sm:space-y-4">
      {/* Rotation Counter */}
      <div className="text-center">
        <span className="text-xs sm:text-sm font-semibold text-slate-500 uppercase tracking-wide">
          Rotation Count
        </span>
        <div className="text-3xl sm:text-4xl font-bold text-slate-800 mt-1">
          {rotationCount}
        </div>
      </div>

      {/* Action Buttons - Full width on mobile for easier tapping */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          onClick={onReverseRotate}
          variant="outline"
          size="lg"
          className="bg-white border-slate-300 hover:bg-slate-50 h-12 sm:h-auto"
        >
          <RotateCcw className="mr-2 h-4 w-4" />
          Reverse
        </Button>

        <Button
          onClick={onRotate}
          size="lg"
          className="bg-blue-600 hover:bg-blue-700 text-white h-12 sm:h-auto"
        >
          <RotateCw className="mr-2 h-4 w-4" />
          Rotate
        </Button>
      </div>

      {/* Reset Button */}
      <div className="flex justify-center">
        <Button
          onClick={onReset}
          variant="ghost"
          size="sm"
          className="text-slate-500 hover:text-slate-700 hover:bg-slate-100 h-10 px-4"
        >
          <RefreshCcw className="mr-2 h-4 w-4" />
          Reset All
        </Button>
      </div>
    </div>
  );
}