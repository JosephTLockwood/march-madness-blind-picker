import { useState, useEffect } from 'react';
import { Trophy } from 'lucide-react';
import BracketDisplay from './BracketDisplay';

export default function RevealModal({ bracketResults, funnyNames, onClose }) {
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setRevealed(true), 1000);
    return () => clearTimeout(timer);
  }, []);

  const champion = bracketResults[2]?.[0];

  return (
    <div className="fixed inset-0 bg-bg/95 backdrop-blur-sm z-50 overflow-y-auto">
      <div className="min-h-screen py-4 px-3 md:py-8 md:px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-4 md:mb-8 animate-in">
            <h2 className="text-xl md:text-3xl font-bold text-zinc-50 mb-1">Bracket Reveal</h2>
            <p className="text-zinc-400 text-sm">Let's see who you actually picked</p>
          </div>

          {champion && revealed && (
            <div className="text-center mb-4 md:mb-10 animate-in">
              <div className="bg-surface border border-accent rounded-xl p-3 md:p-6 inline-block">
                <div className="text-2xl md:text-4xl mb-1 md:mb-2">{funnyNames[champion.id]?.emoji}</div>
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Trophy className="w-5 h-5 text-accent" />
                  <p className="text-accent text-xs font-medium uppercase tracking-wider">Your Champion</p>
                </div>
                <p className="text-zinc-500 text-sm mb-1">{funnyNames[champion.id]?.name}</p>
                <p className="text-xl md:text-2xl font-bold text-zinc-50">
                  ({champion.seed}) {champion.name}
                </p>
              </div>
            </div>
          )}

          {revealed && (
            <div className="animate-in">
              <BracketDisplay bracketResults={bracketResults} />
            </div>
          )}

          {revealed && (
            <div className="mt-4 md:mt-8 animate-in">
              <SummaryStats bracketResults={bracketResults} />
              <div className="text-center mt-4 md:mt-6">
                <button
                  onClick={onClose}
                  className="bg-accent hover:bg-accent-hover text-zinc-950 font-medium py-2.5 px-6 rounded-lg text-sm transition-colors"
                >
                  Pick Again
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function SummaryStats({ bracketResults }) {
  let upsets = 0;
  let chalk = 0;
  let total = 0;

  for (const round of [64, 32, 16, 8, 4, 2]) {
    const winners = bracketResults[round] || [];
    const losers = bracketResults[`${round}_losers`] || [];
    for (let i = 0; i < winners.length; i++) {
      total++;
      if (losers[i] && winners[i].seed > losers[i].seed) {
        upsets++;
      } else {
        chalk++;
      }
    }
  }

  const madnessScore = Math.round((upsets / total) * 100);

  return (
    <div className="bg-surface rounded-xl p-4 md:p-6 border border-border">
      <h3 className="text-xs md:text-sm font-medium text-zinc-50 mb-3 md:mb-4 text-center uppercase tracking-wide">Your Bracket Summary</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-bold text-zinc-50">{chalk}</div>
          <div className="text-xs text-zinc-500 mt-1">Chalk Picks</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-zinc-50">{upsets}</div>
          <div className="text-xs text-zinc-500 mt-1">Upsets</div>
        </div>
        <div>
          <div className="text-2xl font-bold text-accent">{madnessScore}%</div>
          <div className="text-xs text-zinc-500 mt-1">Madness Score</div>
        </div>
      </div>
    </div>
  );
}
