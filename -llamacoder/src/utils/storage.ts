import { RotationState, DEFAULT_PLAYERS, DEFAULT_THEME_COLORS, PLAYER_COLORS } from "../types/rotation";

const STORAGE_KEY = "volleyball-rotation-state";

export function saveToStorage(state: RotationState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error("Failed to save state:", error);
  }
}

export function loadFromStorage(): RotationState {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      
      // Migration: Ensure players have colors
      if (parsed.players) {
        parsed.players = parsed.players.map((p: any, index: number) => {
          if (!p.color) {
            return {
              ...p,
              color: PLAYER_COLORS[index % PLAYER_COLORS.length]
            };
          }
          return p;
        });
      }

      // Migration: Ensure themeColors exist
      if (!parsed.themeColors) {
        parsed.themeColors = DEFAULT_THEME_COLORS;
      }
      
      return {
        players: parsed.players || DEFAULT_PLAYERS,
        rotationCount: parsed.rotationCount || 0,
        themeColors: parsed.themeColors || DEFAULT_THEME_COLORS,
      };
    }
  } catch (error) {
    console.error("Failed to load state:", error);
  }
  
  return {
    players: DEFAULT_PLAYERS,
    rotationCount: 0,
    themeColors: DEFAULT_THEME_COLORS,
  };
}