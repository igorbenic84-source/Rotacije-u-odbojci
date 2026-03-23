export interface Player {
  id: string;
  name: string;
  color: string;
}

export interface ThemeColors {
  pair1: string; // Positions 1 & 4
  pair2: string; // Positions 2 & 5
  pair3: string; // Positions 3 & 6
}

export interface RotationState {
  players: Player[];
  rotationCount: number;
  themeColors: ThemeColors;
}

export const PLAYER_COLORS = [
  "#fecaca", // Red
  "#bfdbfe", // Blue
  "#bbf7d0", // Green
  "#fde68a", // Yellow
  "#e9d5ff", // Purple
  "#fbcfe8", // Pink
];

export const DEFAULT_THEME_COLORS: ThemeColors = {
  pair1: PLAYER_COLORS[0], // Red
  pair2: PLAYER_COLORS[1], // Blue
  pair3: PLAYER_COLORS[2], // Green
};

export const DEFAULT_PLAYERS: Player[] = [
  { id: "p1", name: "Player 1", color: DEFAULT_THEME_COLORS.pair1 },
  { id: "p2", name: "Player 2", color: DEFAULT_THEME_COLORS.pair2 },
  { id: "p3", name: "Player 3", color: DEFAULT_THEME_COLORS.pair3 },
  { id: "p4", name: "Player 4", color: DEFAULT_THEME_COLORS.pair1 },
  { id: "p5", name: "Player 5", color: DEFAULT_THEME_COLORS.pair2 },
  { id: "p6", name: "Player 6", color: DEFAULT_THEME_COLORS.pair3 },
];

export const POSITION_LABELS = [
  { number: 1, label: "Right Back", description: "Server" },
  { number: 2, label: "Right Front", description: "" },
  { number: 3, label: "Middle Front", description: "" },
  { number: 4, label: "Left Front", description: "" },
  { number: 5, label: "Left Back", description: "" },
  { number: 6, label: "Middle Back", description: "" },
];

// Coordinates for absolute positioning (percentages)
export const POSITION_COORDS = [
  { top: "75%", left: "74%" },  // Position 1 (Right Back)
  { top: "20%", left: "74%" },  // Position 2 (Right Front)
  { top: "20%", left: "38%" },  // Position 3 (Middle Front)
  { top: "20%", left: "4%" },   // Position 4 (Left Front)
  { top: "75%", left: "4%" },   // Position 5 (Left Back)
  { top: "75%", left: "38%" },  // Position 6 (Middle Back)
];