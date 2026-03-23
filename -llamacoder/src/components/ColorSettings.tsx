import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { ThemeColors } from "../types/rotation";

interface ColorSettingsProps {
  colors: ThemeColors;
  onColorChange: (pair: keyof ThemeColors, color: string) => void;
}

export function ColorSettings({ colors, onColorChange }: ColorSettingsProps) {
  return (
    <Card className="w-full bg-white border-slate-200 shadow-md">
      <CardHeader className="pb-2 sm:pb-3">
        <CardTitle className="text-base sm:text-lg font-bold text-slate-800">
          Customize Colors
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3 sm:space-y-4 px-4 pb-4">
        {/* Pair 1 */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <Label className="text-xs sm:text-sm font-semibold text-slate-700">
              Positions 1 & 4
            </Label>
            <span className="text-[10px] sm:text-xs text-slate-500">Right Back / Left Front</span>
          </div>
          <div className="flex items-center gap-2">
            <div 
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-slate-300 shadow-sm"
              style={{ backgroundColor: colors.pair1 }}
            />
            <input
              type="color"
              value={colors.pair1}
              onChange={(e) => onColorChange('pair1', e.target.value)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
          </div>
        </div>

        {/* Pair 2 */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <Label className="text-xs sm:text-sm font-semibold text-slate-700">
              Positions 2 & 5
            </Label>
            <span className="text-[10px] sm:text-xs text-slate-500">Right Front / Left Back</span>
          </div>
          <div className="flex items-center gap-2">
            <div 
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-slate-300 shadow-sm"
              style={{ backgroundColor: colors.pair2 }}
            />
            <input
              type="color"
              value={colors.pair2}
              onChange={(e) => onColorChange('pair2', e.target.value)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
          </div>
        </div>

        {/* Pair 3 */}
        <div className="flex items-center justify-between">
          <div className="flex flex-col">
            <Label className="text-xs sm:text-sm font-semibold text-slate-700">
              Positions 3 & 6
            </Label>
            <span className="text-[10px] sm:text-xs text-slate-500">Middle Front / Middle Back</span>
          </div>
          <div className="flex items-center gap-2">
            <div 
              className="w-6 h-6 sm:w-8 sm:h-8 rounded-full border-2 border-slate-300 shadow-sm"
              style={{ backgroundColor: colors.pair3 }}
            />
            <input
              type="color"
              value={colors.pair3}
              onChange={(e) => onColorChange('pair3', e.target.value)}
              className="w-8 h-8 sm:w-10 sm:h-10 rounded cursor-pointer border-0 p-0 bg-transparent"
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}