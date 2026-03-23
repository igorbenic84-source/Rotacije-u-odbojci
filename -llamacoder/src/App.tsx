import { useState, useEffect } from "react";
import { CourtLayout } from "./components/CourtLayout";
import { Controls } from "./components/Controls";
import { ColorSettings } from "./components/ColorSettings";
import { RotationState, DEFAULT_PLAYERS, DEFAULT_THEME_COLORS, ThemeColors } from "./types/rotation";
import { saveToStorage, loadFromStorage } from "./utils/storage";

function App() {
  const [state, setState] = useState<RotationState>({
    players: DEFAULT_PLAYERS,
    rotationCount: 0,
    themeColors: DEFAULT_THEME_COLORS,
  });

  useEffect(() => {
    const savedState = loadFromStorage();
    setState(savedState);
  }, []);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  const handleNameChange = (id: string, name: string) => {
    setState((prev) => ({
      ...prev,
      players: prev.players.map((p) => (p.id === id ? { ...p, name } : p)),
    }));
  };

  const handleColorChange = (pair: keyof ThemeColors, color: string) => {
    setState((prev) => {
      const newThemeColors = { ...prev.themeColors, [pair]: color };
      
      const newPlayers = prev.players.map((p, index) => {
        if (pair === 'pair1' && (index === 0 || index === 3)) {
          return { ...p, color };
        }
        if (pair === 'pair2' && (index === 1 || index === 4)) {
          return { ...p, color };
        }
        if (pair === 'pair3' && (index === 2 || index === 5)) {
          return { ...p, color };
        }
        return p;
      });

      return {
        ...prev,
        themeColors: newThemeColors,
        players: newPlayers,
      };
    });
  };

  const handleRotate = () => {
    setState((prev) => {
      const newPlayers = [
        prev.players[1],
        prev.players[2],
        prev.players[3],
        prev.players[4],
        prev.players[5],
        prev.players[0],
      ];
      return {
        ...prev,
        players: newPlayers,
        rotationCount: prev.rotationCount + 1,
      };
    });
  };

  const handleReverseRotate = () => {
    setState((prev) => {
      const newPlayers = [
        prev.players[5],
        prev.players[0],
        prev.players[1],
        prev.players[2],
        prev.players[3],
        prev.players[4],
      ];
      return {
        ...prev,
        players: newPlayers,
        rotationCount: prev.rotationCount - 1,
      };
    });
  };

  const handleReset = () => {
    setState({
      players: DEFAULT_PLAYERS,
      rotationCount: 0,
      themeColors: DEFAULT_THEME_COLORS,
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center py-4 px-3 sm:py-8 sm:px-4">
      <header className="mb-4 sm:mb-6 text-center w-full max-w-lg">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-1 sm:mb-2">
          Volleyball Rotation
        </h1>
        <p className="text-slate-600 text-xs sm:text-sm">
          Assign players, customize colors, and track rotations
        </p>
      </header>

      <div className="flex flex-col lg:flex-row gap-4 lg:gap-8 items-start justify-center w-full max-w-6xl">
        {/* Left Column: Court & Controls */}
        <div className="w-full max-w-lg flex flex-col items-center">
          <div className="w-full">
            <CourtLayout players={state.players} onNameChange={handleNameChange} />
          </div>
          
          <div className="w-full mt-4 sm:mt-6">
            <Controls
              onRotate={handleRotate}
              onReverseRotate={handleReverseRotate}
              onReset={handleReset}
              rotationCount={state.rotationCount}
            />
          </div>
        </div>

        {/* Right Column: Color Settings */}
        <div className="w-full max-w-sm lg:mt-0">
          <ColorSettings 
            colors={state.themeColors} 
            onColorChange={handleColorChange} 
          />
        </div>
      </div>
    </div>
  );
}

export default App;