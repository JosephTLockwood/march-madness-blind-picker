import StatBar from './StatBar';
import { STAT_LABELS } from '../data/teams';

function TeamCard({ label, team, onPick, side }) {
  const statKeys = ['offense', 'defense', 'shooting', 'rebounding', 'schedule', 'overall'];

  return (
    <button
      onClick={onPick}
      className={`card-pick flex-1 bg-card rounded-2xl p-6 border-2 border-transparent
        hover:border-accent focus:border-accent focus:outline-none
        ${side === 'left' ? 'md:rounded-r-lg' : 'md:rounded-l-lg'}`}
    >
      <h3 className="text-xl font-bold mb-4 text-white">{label}</h3>
      <div className="space-y-1">
        {statKeys.map((key) => (
          <StatBar key={key} label={STAT_LABELS[key]} stars={team.stars[key]} />
        ))}
      </div>
      <div className="mt-5 bg-accent hover:bg-accent-hover text-white font-bold py-3 px-6 rounded-xl transition-colors text-sm uppercase tracking-wide">
        Pick This Team
      </div>
    </button>
  );
}

export default function MatchupCard({ teamA, teamB, onPick }) {
  return (
    <div className="animate-fade-in-up">
      <div className="flex flex-col md:flex-row gap-4 md:gap-6 items-stretch max-w-3xl mx-auto">
        <TeamCard label="Team A" team={teamA} onPick={() => onPick(teamA)} side="left" />

        <div className="flex items-center justify-center shrink-0">
          <div className="bg-court-light border-2 border-accent rounded-full w-14 h-14 flex items-center justify-center font-black text-accent text-lg">
            VS
          </div>
        </div>

        <TeamCard label="Team B" team={teamB} onPick={() => onPick(teamB)} side="right" />
      </div>
    </div>
  );
}
