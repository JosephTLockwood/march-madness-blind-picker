// 2025 NCAA Tournament - 64 teams with blind star ratings
// Stars are pre-computed from KenPom/NET ratings, normalized to 1-5 scale

const teams = [
  // ===== SOUTH REGION (Houston #1) =====
  { id: 1, name: "Houston", seed: 1, region: "South", stars: { offense: 4, defense: 5, shooting: 3, rebounding: 5, schedule: 5, overall: 5 } },
  { id: 2, name: "SIU Edwardsville", seed: 16, region: "South", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 3, name: "Louisville", seed: 8, region: "South", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 4, name: "Creighton", seed: 9, region: "South", stars: { offense: 4, defense: 3, shooting: 4, rebounding: 2, schedule: 3, overall: 3 } },
  { id: 5, name: "Clemson", seed: 5, region: "South", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 6, name: "McNeese", seed: 12, region: "South", stars: { offense: 4, defense: 2, shooting: 4, rebounding: 3, schedule: 1, overall: 2 } },
  { id: 7, name: "Purdue", seed: 4, region: "South", stars: { offense: 5, defense: 3, shooting: 3, rebounding: 5, schedule: 4, overall: 4 } },
  { id: 8, name: "High Point", seed: 13, region: "South", stars: { offense: 3, defense: 1, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 9, name: "Illinois", seed: 6, region: "South", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 10, name: "Texas", seed: 11, region: "South", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 11, name: "Kentucky", seed: 3, region: "South", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 12, name: "Troy", seed: 14, region: "South", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 13, name: "UCLA", seed: 7, region: "South", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 14, name: "UC San Diego", seed: 10, region: "South", stars: { offense: 3, defense: 3, shooting: 4, rebounding: 2, schedule: 2, overall: 3 } },
  { id: 15, name: "Tennessee", seed: 2, region: "South", stars: { offense: 4, defense: 5, shooting: 3, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 16, name: "Lipscomb", seed: 15, region: "South", stars: { offense: 2, defense: 2, shooting: 3, rebounding: 1, schedule: 1, overall: 1 } },

  // ===== EAST REGION (Duke #1) =====
  { id: 17, name: "Duke", seed: 1, region: "East", stars: { offense: 5, defense: 4, shooting: 4, rebounding: 5, schedule: 5, overall: 5 } },
  { id: 18, name: "American", seed: 16, region: "East", stars: { offense: 1, defense: 2, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },
  { id: 19, name: "UConn", seed: 8, region: "East", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 20, name: "Oklahoma", seed: 9, region: "East", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 4, schedule: 3, overall: 3 } },
  { id: 21, name: "Oregon", seed: 5, region: "East", stars: { offense: 4, defense: 3, shooting: 4, rebounding: 3, schedule: 3, overall: 4 } },
  { id: 22, name: "Liberty", seed: 12, region: "East", stars: { offense: 3, defense: 3, shooting: 4, rebounding: 3, schedule: 1, overall: 2 } },
  { id: 23, name: "Arizona", seed: 4, region: "East", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 24, name: "Akron", seed: 13, region: "East", stars: { offense: 2, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 25, name: "BYU", seed: 6, region: "East", stars: { offense: 4, defense: 3, shooting: 4, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 26, name: "VCU", seed: 11, region: "East", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 27, name: "Wisconsin", seed: 3, region: "East", stars: { offense: 4, defense: 4, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 28, name: "Montana", seed: 14, region: "East", stars: { offense: 3, defense: 1, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 29, name: "St. John's", seed: 7, region: "East", stars: { offense: 4, defense: 4, shooting: 3, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 30, name: "Arkansas", seed: 10, region: "East", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 31, name: "Alabama", seed: 2, region: "East", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 32, name: "Robert Morris", seed: 15, region: "East", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },

  // ===== MIDWEST REGION (Auburn #1) =====
  { id: 33, name: "Auburn", seed: 1, region: "Midwest", stars: { offense: 5, defense: 5, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 34, name: "Yale", seed: 16, region: "Midwest", stars: { offense: 2, defense: 2, shooting: 3, rebounding: 1, schedule: 1, overall: 2 } },
  { id: 35, name: "Louisville", seed: 8, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 36, name: "Baylor", seed: 9, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 3 } },
  { id: 37, name: "Drake", seed: 5, region: "Midwest", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 38, name: "Grand Canyon", seed: 12, region: "Midwest", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 3, schedule: 1, overall: 2 } },
  { id: 39, name: "Maryland", seed: 4, region: "Midwest", stars: { offense: 4, defense: 4, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 40, name: "Colgate", seed: 13, region: "Midwest", stars: { offense: 3, defense: 2, shooting: 4, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 41, name: "Missouri", seed: 6, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 3 } },
  { id: 42, name: "NC State", seed: 11, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 43, name: "Iowa State", seed: 3, region: "Midwest", stars: { offense: 3, defense: 5, shooting: 3, rebounding: 3, schedule: 5, overall: 4 } },
  { id: 44, name: "Lipscomb", seed: 14, region: "Midwest", stars: { offense: 2, defense: 2, shooting: 2, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 45, name: "Kansas", seed: 7, region: "Midwest", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 46, name: "Vanderbilt", seed: 10, region: "Midwest", stars: { offense: 3, defense: 2, shooting: 4, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 47, name: "Michigan State", seed: 2, region: "Midwest", stars: { offense: 4, defense: 4, shooting: 3, rebounding: 5, schedule: 5, overall: 4 } },
  { id: 48, name: "Bryant", seed: 15, region: "Midwest", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },

  // ===== WEST REGION (Florida #1) =====
  { id: 49, name: "Florida", seed: 1, region: "West", stars: { offense: 5, defense: 4, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 50, name: "Norfolk State", seed: 16, region: "West", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 51, name: "UConn", seed: 8, region: "West", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 52, name: "SMU", seed: 9, region: "West", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 53, name: "Memphis", seed: 5, region: "West", stars: { offense: 4, defense: 4, shooting: 3, rebounding: 4, schedule: 3, overall: 4 } },
  { id: 54, name: "Colorado State", seed: 12, region: "West", stars: { offense: 3, defense: 2, shooting: 4, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 55, name: "Texas Tech", seed: 4, region: "West", stars: { offense: 3, defense: 5, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 56, name: "UNC Wilmington", seed: 13, region: "West", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 57, name: "Mississippi State", seed: 6, region: "West", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 4, schedule: 3, overall: 3 } },
  { id: 58, name: "San Diego State", seed: 11, region: "West", stars: { offense: 3, defense: 4, shooting: 2, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 59, name: "Marquette", seed: 3, region: "West", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 60, name: "New Mexico", seed: 14, region: "West", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 3, schedule: 1, overall: 2 } },
  { id: 61, name: "Gonzaga", seed: 7, region: "West", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 3, schedule: 3, overall: 4 } },
  { id: 62, name: "Georgia", seed: 10, region: "West", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 63, name: "St. John's", seed: 2, region: "West", stars: { offense: 4, defense: 4, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 64, name: "Omaha", seed: 15, region: "West", stars: { offense: 1, defense: 2, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },
];

// Standard bracket matchup order: 1v16, 8v9, 5v12, 4v13, 6v11, 3v14, 7v10, 2v15
const MATCHUP_ORDER = [
  [1, 16], [8, 9], [5, 12], [4, 13], [6, 11], [3, 14], [7, 10], [2, 15]
];

export function getFirstRoundMatchups() {
  const regions = ["South", "East", "Midwest", "West"];
  const matchups = [];

  for (const region of regions) {
    const regionTeams = teams.filter(t => t.region === region);
    for (const [seedA, seedB] of MATCHUP_ORDER) {
      const teamA = regionTeams.find(t => t.seed === seedA);
      const teamB = regionTeams.find(t => t.seed === seedB);
      if (teamA && teamB) {
        matchups.push({ teamA, teamB, region });
      }
    }
  }

  return matchups;
}

export function getTeamById(id) {
  return teams.find(t => t.id === id);
}

export const REGIONS = ["South", "East", "Midwest", "West"];

export const ROUND_NAMES = {
  64: "Round of 64",
  32: "Round of 32",
  16: "Sweet 16",
  8: "Elite Eight",
  4: "Final Four",
  2: "Championship",
};

export const STAT_LABELS = {
  offense: "Offense",
  defense: "Defense",
  shooting: "Shooting",
  rebounding: "Rebounding",
  schedule: "Strength of Schedule",
  overall: "Overall",
};

export default teams;
