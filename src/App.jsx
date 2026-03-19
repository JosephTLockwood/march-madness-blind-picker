import { useReducer, useMemo } from 'react';
import MatchupCard from './components/MatchupCard';
import ProgressBar from './components/ProgressBar';
import RoundHeader from './components/RoundHeader';
import RevealModal from './components/RevealModal';
import { getFirstRoundMatchups, ROUND_NAMES, REGIONS } from './data/teams';

const SCREENS = { LANDING: 'landing', PICKING: 'picking', ROUND_TRANSITION: 'round_transition', REVEAL: 'reveal' };

function buildNextRoundMatchups(winners) {
  const matchups = [];
  for (let i = 0; i < winners.length; i += 2) {
    if (winners[i + 1]) {
      matchups.push({ teamA: winners[i], teamB: winners[i + 1] });
    }
  }
  return matchups;
}

function initState() {
  const firstRound = getFirstRoundMatchups();
  return {
    screen: SCREENS.LANDING,
    currentRound: 64,
    matchupIndex: 0,
    matchups: { 64: firstRound },
    winners: { 64: [], 32: [], 16: [], 8: [], 4: [], 2: [] },
    losers: { 64: [], 32: [], 16: [], 8: [], 4: [], 2: [] },
  };
}

function reducer(state, action) {
  switch (action.type) {
    case 'START':
      return { ...state, screen: SCREENS.PICKING };

    case 'PICK': {
      const { winner, loser } = action;
      const round = state.currentRound;
      const newWinners = { ...state.winners, [round]: [...state.winners[round], winner] };
      const newLosers = { ...state.losers, [round]: [...state.losers[round], loser] };
      const nextIdx = state.matchupIndex + 1;
      const roundMatchups = state.matchups[round];

      // Still more matchups in this round
      if (nextIdx < roundMatchups.length) {
        return { ...state, matchupIndex: nextIdx, winners: newWinners, losers: newLosers };
      }

      // Round complete
      const nextRound = round / 2;

      // Championship decided — go to reveal
      if (nextRound < 2) {
        return {
          ...state,
          screen: SCREENS.REVEAL,
          winners: newWinners,
          losers: newLosers,
        };
      }

      // Build next round matchups
      const nextMatchups = buildNextRoundMatchups(newWinners[round]);

      return {
        ...state,
        screen: SCREENS.ROUND_TRANSITION,
        currentRound: nextRound,
        matchupIndex: 0,
        matchups: { ...state.matchups, [nextRound]: nextMatchups },
        winners: newWinners,
        losers: newLosers,
      };
    }

    case 'CONTINUE_ROUND':
      return { ...state, screen: SCREENS.PICKING };

    case 'RESET':
      return initState();

    default:
      return state;
  }
}

export default function App() {
  const [state, dispatch] = useReducer(reducer, null, initState);

  const currentMatchup = state.matchups[state.currentRound]?.[state.matchupIndex];
  const totalInRound = state.matchups[state.currentRound]?.length || 0;
  const roundName = ROUND_NAMES[state.currentRound];

  // Count total picks made
  const totalPicks = Object.values(state.winners).reduce((sum, arr) => sum + arr.length, 0);

  // Build reveal data
  const bracketResults = useMemo(() => {
    const results = {};
    for (const round of [64, 32, 16, 8, 4, 2]) {
      results[round] = state.winners[round];
      results[`${round}_losers`] = state.losers[round];
    }
    return results;
  }, [state.winners, state.losers]);

  if (state.screen === SCREENS.LANDING) {
    return <LandingScreen onStart={() => dispatch({ type: 'START' })} />;
  }

  if (state.screen === SCREENS.ROUND_TRANSITION) {
    return (
      <RoundHeader
        roundName={ROUND_NAMES[state.currentRound]}
        onContinue={() => dispatch({ type: 'CONTINUE_ROUND' })}
      />
    );
  }

  if (state.screen === SCREENS.REVEAL) {
    return (
      <RevealModal
        bracketResults={bracketResults}
        onClose={() => dispatch({ type: 'RESET' })}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="py-4 px-4 border-b border-gray-800">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-bold text-white">
            <span className="text-accent">Blind</span> Bracket
          </h1>
          <div className="text-sm text-gray-400">
            {totalPicks} / 63 picks
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <ProgressBar
          current={state.matchupIndex + 1}
          total={totalInRound}
          roundName={roundName}
        />

        {currentMatchup && (
          <MatchupCard
            key={`${state.currentRound}-${state.matchupIndex}`}
            teamA={currentMatchup.teamA}
            teamB={currentMatchup.teamB}
            onPick={(winner) => {
              const loser = winner.id === currentMatchup.teamA.id
                ? currentMatchup.teamB
                : currentMatchup.teamA;
              dispatch({ type: 'PICK', winner, loser });
            }}
          />
        )}

        <div className="mt-6 text-gray-500 text-sm max-w-md text-center">
          Pick the team with better stats. No names, no bias — just numbers.
        </div>
      </main>
    </div>
  );
}

function LandingScreen({ onStart }) {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-lg animate-fade-in-up">
        <div className="text-7xl mb-6">🏀</div>
        <h1 className="text-5xl md:text-6xl font-black text-white mb-4">
          <span className="text-accent">Blind</span> Bracket
        </h1>
        <p className="text-gray-400 text-lg mb-2">
          March Madness. No names. No bias.
        </p>
        <p className="text-gray-500 mb-8 leading-relaxed">
          You'll see two teams side-by-side with only their star ratings.
          Pick who you think is better. Build your entire bracket blind,
          then see who you actually chose.
        </p>
        <div className="space-y-3">
          <button
            onClick={onStart}
            className="bg-accent hover:bg-accent-hover text-white font-bold py-4 px-12 rounded-xl text-lg transition-colors w-full sm:w-auto"
          >
            Start Picking
          </button>
          <div className="text-gray-600 text-sm">63 games to fill your bracket</div>
        </div>

        <div className="mt-10 grid grid-cols-3 gap-4 text-center text-sm">
          <div className="bg-card rounded-xl p-4">
            <div className="text-2xl mb-1">★</div>
            <div className="text-gray-400">Star ratings<br />1 to 5</div>
          </div>
          <div className="bg-card rounded-xl p-4">
            <div className="text-2xl mb-1">🙈</div>
            <div className="text-gray-400">No team names<br />or seeds</div>
          </div>
          <div className="bg-card rounded-xl p-4">
            <div className="text-2xl mb-1">🏆</div>
            <div className="text-gray-400">Big reveal<br />at the end</div>
          </div>
        </div>
      </div>
    </div>
  );
}
