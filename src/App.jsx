import { useReducer, useMemo } from 'react';
import MatchupCard from './components/MatchupCard';
import ProgressBar from './components/ProgressBar';
import RoundHeader from './components/RoundHeader';
import RevealModal from './components/RevealModal';
import { getFirstRoundMatchups, ROUND_NAMES, REGIONS } from './data/teams';
import { assignFunnyNames } from './utils/funnyNames';
import teams from './data/teams';

const SCREENS = { LANDING: 'landing', PICKING: 'picking', ROUND_TRANSITION: 'round_transition', REVEAL: 'reveal' };

function buildNextRoundMatchups(winners) {
  const matchups = [];
  for (let i = 0; i < winners.length; i += 2) {
    if (winners[i + 1]) {
      const swap = Math.random() < 0.5;
      matchups.push({ teamA: swap ? winners[i + 1] : winners[i], teamB: swap ? winners[i] : winners[i + 1] });
    }
  }
  return matchups;
}

function initState() {
  const firstRound = getFirstRoundMatchups();
  const funnyNames = assignFunnyNames(teams);
  return {
    screen: SCREENS.LANDING,
    currentRound: 64,
    matchupIndex: 0,
    matchups: { 64: firstRound },
    winners: { 64: [], 32: [], 16: [], 8: [], 4: [], 2: [] },
    losers: { 64: [], 32: [], 16: [], 8: [], 4: [], 2: [] },
    funnyNames,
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
        funnyNames={state.funnyNames}
        onClose={() => dispatch({ type: 'RESET' })}
      />
    );
  }

  return (
    <div className="h-dvh flex flex-col overflow-hidden">
      <header className="py-2 px-3 border-b border-border">
        <div className="max-w-3xl mx-auto flex items-center justify-between">
          <h1 className="text-lg font-bold text-zinc-50 flex items-center gap-2">
            <img src="/logo.png" alt="" className="w-7 h-7 rounded-full" />
            <span><span className="text-accent">Blind</span> Bracket</span>
          </h1>
          <div className="text-sm text-zinc-400">
            {totalPicks} / 63 picks
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col px-3 py-2 min-h-0">
        <div className="shrink-0 w-full max-w-3xl mx-auto">
          <ProgressBar
            current={state.matchupIndex + 1}
            total={totalInRound}
            roundName={roundName}
          />
        </div>

        {currentMatchup && (
          <div className="flex-1 min-h-0">
            <MatchupCard
              key={`${state.currentRound}-${state.matchupIndex}`}
              teamA={currentMatchup.teamA}
              teamB={currentMatchup.teamB}
              funnyNames={state.funnyNames}
              onPick={(winner) => {
                const loser = winner.id === currentMatchup.teamA.id
                  ? currentMatchup.teamB
                  : currentMatchup.teamA;
                dispatch({ type: 'PICK', winner, loser });
              }}
            />
          </div>
        )}

        <p className="shrink-0 mt-1 text-zinc-500 text-xs text-center">
          Pick the team with better stats. No names, no bias — just numbers.
        </p>
      </main>
    </div>
  );
}

function LandingScreen({ onStart }) {
  return (
    <div className="h-dvh flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <img src="/logo.png" alt="Blind Bracket" className="w-20 h-20 sm:w-40 sm:h-40 mx-auto mb-3 sm:mb-6 rounded-full" />
        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-zinc-50 mb-2 sm:mb-3">
          <span className="text-accent">Blind</span> Bracket
        </h1>
        <p className="text-zinc-400 mb-2">
          March Madness. No names. No bias.
        </p>
        <p className="text-zinc-500 text-xs sm:text-sm mb-4 sm:mb-8 leading-relaxed">
          You'll see two teams side-by-side with only their star ratings.
          Pick who you think is better. Build your entire bracket blind,
          then see who you actually chose.
        </p>
        <button
          onClick={onStart}
          className="bg-accent hover:bg-accent-hover text-zinc-950 font-medium py-2.5 px-6 rounded-lg text-sm transition-colors"
        >
          Start Picking
        </button>
        <p className="text-zinc-600 text-xs mt-3">Star ratings only · No names or seeds · Full reveal at the end</p>
      </div>
    </div>
  );
}
