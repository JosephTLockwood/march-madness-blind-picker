// 2026 NCAA Tournament - 64 teams with blind star ratings
// Stars are pre-computed from KenPom/NET ratings, normalized to 1-5 scale

const teams = [
  // ===== EAST REGION (Duke #1) =====
  { id: 1, name: "Duke", seed: 1, region: "East", stars: { offense: 5, defense: 5, shooting: 4, rebounding: 5, schedule: 5, overall: 5 } },
  { id: 2, name: "Siena", seed: 16, region: "East", stars: { offense: 1, defense: 1, shooting: 1, rebounding: 1, schedule: 1, overall: 1 } },
  { id: 3, name: "Ohio State", seed: 8, region: "East", stars: { offense: 4, defense: 2, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 4, name: "TCU", seed: 9, region: "East", stars: { offense: 2, defense: 4, shooting: 2, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 5, name: "St. John's", seed: 5, region: "East", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 6, name: "Northern Iowa", seed: 12, region: "East", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 7, name: "Kansas", seed: 4, region: "East", stars: { offense: 2, defense: 5, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 8, name: "Cal Baptist", seed: 13, region: "East", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 9, name: "Louisville", seed: 6, region: "East", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 10, name: "South Florida", seed: 11, region: "East", stars: { offense: 3, defense: 3, shooting: 2, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 11, name: "Michigan State", seed: 3, region: "East", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 4, schedule: 5, overall: 4 } },
  { id: 12, name: "North Dakota State", seed: 14, region: "East", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 13, name: "UCLA", seed: 7, region: "East", stars: { offense: 4, defense: 2, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 14, name: "UCF", seed: 10, region: "East", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 2, schedule: 3, overall: 3 } },
  { id: 15, name: "UConn", seed: 2, region: "East", stars: { offense: 3, defense: 4, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 16, name: "Furman", seed: 15, region: "East", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },

  // ===== WEST REGION (Arizona #1) =====
  { id: 17, name: "Arizona", seed: 1, region: "West", stars: { offense: 5, defense: 5, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 18, name: "LIU", seed: 16, region: "West", stars: { offense: 1, defense: 1, shooting: 1, rebounding: 1, schedule: 1, overall: 1 } },
  { id: 19, name: "Villanova", seed: 8, region: "West", stars: { offense: 3, defense: 3, shooting: 4, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 20, name: "Utah State", seed: 9, region: "West", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 21, name: "Wisconsin", seed: 5, region: "West", stars: { offense: 4, defense: 2, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 22, name: "High Point", seed: 12, region: "West", stars: { offense: 3, defense: 1, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 23, name: "Arkansas", seed: 4, region: "West", stars: { offense: 5, defense: 2, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 24, name: "Hawaii", seed: 13, region: "West", stars: { offense: 2, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 25, name: "BYU", seed: 6, region: "West", stars: { offense: 5, defense: 2, shooting: 4, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 26, name: "Texas", seed: 11, region: "West", stars: { offense: 4, defense: 1, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 27, name: "Gonzaga", seed: 3, region: "West", stars: { offense: 3, defense: 4, shooting: 4, rebounding: 4, schedule: 3, overall: 4 } },
  { id: 28, name: "Kennesaw State", seed: 14, region: "West", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 29, name: "Miami FL", seed: 7, region: "West", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 30, name: "Missouri", seed: 10, region: "West", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 31, name: "Purdue", seed: 2, region: "West", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 5, schedule: 5, overall: 4 } },
  { id: 32, name: "Queens", seed: 15, region: "West", stars: { offense: 1, defense: 2, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },

  // ===== SOUTH REGION (Florida #1) =====
  { id: 33, name: "Florida", seed: 1, region: "South", stars: { offense: 4, defense: 5, shooting: 4, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 34, name: "Prairie View A&M", seed: 16, region: "South", stars: { offense: 1, defense: 1, shooting: 1, rebounding: 1, schedule: 1, overall: 1 } },
  { id: 35, name: "Clemson", seed: 8, region: "South", stars: { offense: 2, defense: 4, shooting: 2, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 36, name: "Iowa", seed: 9, region: "South", stars: { offense: 3, defense: 3, shooting: 4, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 37, name: "Vanderbilt", seed: 5, region: "South", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 3, schedule: 3, overall: 4 } },
  { id: 38, name: "McNeese", seed: 12, region: "South", stars: { offense: 2, defense: 3, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 39, name: "Nebraska", seed: 4, region: "South", stars: { offense: 2, defense: 5, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 40, name: "Troy", seed: 13, region: "South", stars: { offense: 2, defense: 2, shooting: 2, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 41, name: "North Carolina", seed: 6, region: "South", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 3 } },
  { id: 42, name: "VCU", seed: 11, region: "South", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 43, name: "Illinois", seed: 3, region: "South", stars: { offense: 5, defense: 3, shooting: 4, rebounding: 4, schedule: 5, overall: 4 } },
  { id: 44, name: "Penn", seed: 14, region: "South", stars: { offense: 2, defense: 2, shooting: 2, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 45, name: "Saint Mary's", seed: 7, region: "South", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 46, name: "Texas A&M", seed: 10, region: "South", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 3, overall: 3 } },
  { id: 47, name: "Houston", seed: 2, region: "South", stars: { offense: 4, defense: 5, shooting: 3, rebounding: 5, schedule: 5, overall: 5 } },
  { id: 48, name: "Idaho", seed: 15, region: "South", stars: { offense: 1, defense: 2, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },

  // ===== MIDWEST REGION (Michigan #1) =====
  { id: 49, name: "Michigan", seed: 1, region: "Midwest", stars: { offense: 4, defense: 5, shooting: 4, rebounding: 5, schedule: 5, overall: 5 } },
  { id: 50, name: "Howard", seed: 16, region: "Midwest", stars: { offense: 1, defense: 1, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },
  { id: 51, name: "Georgia", seed: 8, region: "Midwest", stars: { offense: 4, defense: 2, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 52, name: "Saint Louis", seed: 9, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 2, overall: 3 } },
  { id: 53, name: "Texas Tech", seed: 5, region: "Midwest", stars: { offense: 4, defense: 3, shooting: 3, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 54, name: "Akron", seed: 12, region: "Midwest", stars: { offense: 3, defense: 1, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 55, name: "Alabama", seed: 4, region: "Midwest", stars: { offense: 5, defense: 2, shooting: 4, rebounding: 3, schedule: 4, overall: 4 } },
  { id: 56, name: "Hofstra", seed: 13, region: "Midwest", stars: { offense: 2, defense: 2, shooting: 3, rebounding: 2, schedule: 1, overall: 2 } },
  { id: 57, name: "Tennessee", seed: 6, region: "Midwest", stars: { offense: 3, defense: 4, shooting: 2, rebounding: 4, schedule: 4, overall: 4 } },
  { id: 58, name: "Miami OH", seed: 11, region: "Midwest", stars: { offense: 3, defense: 2, shooting: 3, rebounding: 2, schedule: 2, overall: 2 } },
  { id: 59, name: "Virginia", seed: 3, region: "Midwest", stars: { offense: 3, defense: 4, shooting: 3, rebounding: 3, schedule: 5, overall: 4 } },
  { id: 60, name: "Wright State", seed: 14, region: "Midwest", stars: { offense: 2, defense: 1, shooting: 2, rebounding: 2, schedule: 1, overall: 1 } },
  { id: 61, name: "Kentucky", seed: 7, region: "Midwest", stars: { offense: 3, defense: 3, shooting: 3, rebounding: 3, schedule: 4, overall: 3 } },
  { id: 62, name: "Santa Clara", seed: 10, region: "Midwest", stars: { offense: 4, defense: 2, shooting: 4, rebounding: 2, schedule: 2, overall: 3 } },
  { id: 63, name: "Iowa State", seed: 2, region: "Midwest", stars: { offense: 3, defense: 5, shooting: 3, rebounding: 4, schedule: 5, overall: 5 } },
  { id: 64, name: "Tennessee State", seed: 15, region: "Midwest", stars: { offense: 1, defense: 2, shooting: 2, rebounding: 1, schedule: 1, overall: 1 } },
];

// Standard bracket matchup order: 1v16, 8v9, 5v12, 4v13, 6v11, 3v14, 7v10, 2v15
const MATCHUP_ORDER = [
  [1, 16], [8, 9], [5, 12], [4, 13], [6, 11], [3, 14], [7, 10], [2, 15]
];

export function getFirstRoundMatchups() {
  const regions = ["East", "West", "South", "Midwest"];
  const matchups = [];

  for (const region of regions) {
    const regionTeams = teams.filter(t => t.region === region);
    for (const [seedA, seedB] of MATCHUP_ORDER) {
      const teamA = regionTeams.find(t => t.seed === seedA);
      const teamB = regionTeams.find(t => t.seed === seedB);
      if (teamA && teamB) {
        const swap = Math.random() < 0.5;
        matchups.push({ teamA: swap ? teamB : teamA, teamB: swap ? teamA : teamB, region });
      }
    }
  }

  return matchups;
}

export function getTeamById(id) {
  return teams.find(t => t.id === id);
}

export const REGIONS = ["East", "West", "South", "Midwest"];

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
