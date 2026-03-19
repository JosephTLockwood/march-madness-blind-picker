import { useState, useEffect } from 'react';
import { REGIONS, ROUND_NAMES } from '../data/teams';

export default function RevealModal({ bracketResults, onClose }) {
  const [revealedRound, setRevealedRound] = useState(-1);

  const rounds = [64, 32, 16, 8, 4, 2];

  useEffect(() => {
    // Animate reveal round by round
    const timer = setTimeout(() => {
      if (revealedRound < rounds.length - 1) {
        setRevealedRound(r => r + 1);
      }
    }, revealedRound === -1 ? 500 : 800);
    return () => clearTimeout(timer);
  }, [revealedRound]);

  const champion = bracketResults[2]?.[0];

  return (
    <div className="fixed inset-0 bg-court/95 z-50 overflow-y-auto">
      <div className="min-h-screen py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 animate-scale-in">
            <div className="text-5xl mb-3">🏆</div>
            <h2 className="text-4xl md:text-5xl font-black text-white mb-2">Bracket Reveal</h2>
            <p className="text-gray-400 text-lg">Let's see who you actually picked!</p>
          </div>

          {champion && revealedRound >= rounds.length - 1 && (
            <div className="text-center mb-10 animate-scale-in">
              <div className="bg-gradient-to-r from-yellow-600/20 via-yellow-500/30 to-yellow-600/20 border-2 border-yellow-500/50 rounded-2xl p-6 inline-block">
                <p className="text-yellow-500 text-sm font-semibold uppercase tracking-wider mb-1">Your Champion</p>
                <p className="text-3xl md:text-4xl font-black text-white">
                  ({champion.seed}) {champion.name}
                </p>
              </div>
            </div>
          )}

          {rounds.map((round, roundIdx) => (
            <div
              key={round}
              className={`mb-8 transition-all duration-500 ${roundIdx <= revealedRound ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
            >
              <h3 className="text-xl font-bold text-accent mb-3 border-b border-gray-700 pb-2">
                {ROUND_NAMES[round]}
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-2">
                {(bracketResults[round] || []).map((winner, i) => {
                  const loser = bracketResults[`${round}_losers`]?.[i];
                  return (
                    <div key={i} className="animate-reveal bg-card rounded-lg p-3 text-sm"
                      style={{ animationDelay: `${i * 100}ms` }}>
                      <div className="text-white font-semibold">
                        <span className="text-accent">({winner.seed})</span> {winner.name}
                      </div>
                      {loser && (
                        <div className="text-gray-500 text-xs mt-0.5">
                          beat ({loser.seed}) {loser.name}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Stats summary */}
          {revealedRound >= rounds.length - 1 && (
            <div className="mt-8 animate-fade-in-up">
              <SummaryStats bracketResults={bracketResults} />
              <div className="text-center mt-6">
                <button
                  onClick={onClose}
                  className="bg-accent hover:bg-accent-hover text-white font-bold py-3 px-8 rounded-xl transition-colors"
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
    <div className="bg-court-light rounded-2xl p-6 border border-gray-700">
      <h3 className="text-lg font-bold text-white mb-4 text-center">Your Bracket Summary</h3>
      <div className="grid grid-cols-3 gap-4 text-center">
        <div>
          <div className="text-2xl font-black text-green-400">{chalk}</div>
          <div className="text-xs text-gray-400 mt-1">Chalk Picks</div>
        </div>
        <div>
          <div className="text-2xl font-black text-red-400">{upsets}</div>
          <div className="text-xs text-gray-400 mt-1">Upsets</div>
        </div>
        <div>
          <div className="text-2xl font-black text-accent">{madnessScore}%</div>
          <div className="text-xs text-gray-400 mt-1">Madness Score</div>
        </div>
      </div>
    </div>
  );
}
