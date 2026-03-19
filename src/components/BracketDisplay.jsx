import { useState } from 'react';
import { REGIONS, ROUND_NAMES } from '../data/teams';

const REGION_ROUNDS = [64, 32, 16, 8];
const TABS = [...REGIONS, 'Final Four'];

function extractRegionData(bracketResults, regionIndex) {
  const perRegion = { 64: 8, 32: 4, 16: 2, 8: 1 };
  const rounds = [];

  // R64: lower seed on top (bracket order)
  const r64Count = perRegion[64];
  const r64Offset = regionIndex * r64Count;
  const r64Matchups = [];
  for (let i = 0; i < r64Count; i++) {
    const winner = bracketResults[64]?.[r64Offset + i];
    const loser = bracketResults['64_losers']?.[r64Offset + i];
    if (winner && loser) {
      const favoriteOnTop = winner.seed <= loser.seed;
      r64Matchups.push({
        top: favoriteOnTop ? winner : loser,
        bottom: favoriteOnTop ? loser : winner,
        winnerId: winner.id,
      });
    }
  }
  rounds.push({ round: 64, matchups: r64Matchups });

  // R32, S16, E8: top = winner from upper feeder matchup, bottom = from lower
  const prevRoundMap = { 32: 64, 16: 32, 8: 16 };
  for (const round of [32, 16, 8]) {
    const count = perRegion[round];
    const offset = regionIndex * count;
    const prevRound = prevRoundMap[round];
    const prevOffset = regionIndex * perRegion[prevRound];
    const matchups = [];

    for (let i = 0; i < count; i++) {
      const winner = bracketResults[round]?.[offset + i];
      // Top = winner from feeder matchup 2i, Bottom = winner from feeder matchup 2i+1
      const top = bracketResults[prevRound]?.[prevOffset + 2 * i];
      const bottom = bracketResults[prevRound]?.[prevOffset + 2 * i + 1];

      if (top && bottom && winner) {
        matchups.push({ top, bottom, winnerId: winner.id });
      }
    }
    rounds.push({ round, matchups });
  }

  return rounds;
}

function extractFinalFourData(bracketResults) {
  const semis = [
    {
      top: bracketResults[8]?.[0],
      bottom: bracketResults[8]?.[1],
      winnerId: bracketResults[4]?.[0]?.id,
    },
    {
      top: bracketResults[8]?.[2],
      bottom: bracketResults[8]?.[3],
      winnerId: bracketResults[4]?.[1]?.id,
    },
  ];

  const championship = {
    top: bracketResults[4]?.[0],
    bottom: bracketResults[4]?.[1],
    winnerId: bracketResults[2]?.[0]?.id,
  };

  return {
    semis,
    championship,
    regionWinners: [
      bracketResults[8]?.[0],
      bracketResults[8]?.[1],
      bracketResults[8]?.[2],
      bracketResults[8]?.[3],
    ],
  };
}

function MatchupCell({ top, bottom, winnerId }) {
  if (!top || !bottom) return null;
  const topWon = top.id === winnerId;
  const bottomWon = bottom.id === winnerId;
  return (
    <div className="bg-surface rounded border border-border text-xs min-w-[110px]">
      <div className="flex items-center gap-1 px-1.5 py-[3px] border-b border-border">
        <span className={`w-4 text-right shrink-0 ${topWon ? 'text-zinc-500' : 'text-zinc-700'}`}>{top.seed}</span>
        <span className={`truncate ${topWon ? 'font-medium text-accent' : 'text-zinc-600'}`}>{top.name}</span>
      </div>
      <div className="flex items-center gap-1 px-1.5 py-[3px]">
        <span className={`w-4 text-right shrink-0 ${bottomWon ? 'text-zinc-500' : 'text-zinc-700'}`}>{bottom.seed}</span>
        <span className={`truncate ${bottomWon ? 'font-medium text-accent' : 'text-zinc-600'}`}>{bottom.name}</span>
      </div>
    </div>
  );
}

/* ── Mobile: compact grid list view ── */

function MobileRegionList({ bracketResults, regionIndex }) {
  const rounds = extractRegionData(bracketResults, regionIndex);
  return (
    <div className="space-y-3">
      {rounds.map((roundData) => (
        <div key={roundData.round}>
          <h4 className="text-[10px] text-zinc-500 uppercase tracking-wide mb-1">
            {ROUND_NAMES[roundData.round]}
          </h4>
          <div className="grid grid-cols-2 gap-1.5">
            {roundData.matchups.map((m, i) => (
              <MatchupCell key={i} top={m.top} bottom={m.bottom} winnerId={m.winnerId} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

function MobileFinalFourList({ bracketResults }) {
  const data = extractFinalFourData(bracketResults);
  return (
    <div className="space-y-3">
      <div>
        <h4 className="text-[10px] text-zinc-500 uppercase tracking-wide mb-1">Semifinals</h4>
        <div className="grid grid-cols-2 gap-1.5">
          {data.semis.map((s, i) => (
            <MatchupCell key={i} top={s.top} bottom={s.bottom} winnerId={s.winnerId} />
          ))}
        </div>
      </div>
      <div>
        <h4 className="text-[10px] text-zinc-500 uppercase tracking-wide mb-1">Championship</h4>
        <MatchupCell top={data.championship.top} bottom={data.championship.bottom} winnerId={data.championship.winnerId} />
      </div>
    </div>
  );
}

/* ── Desktop: original bracket tree view ── */

function ConnectorColumn({ pairCount, reverse }) {
  const bdr = reverse ? 'border-l-2 rounded-bl-sm' : 'border-r-2 rounded-br-sm';
  const bdr2 = reverse ? 'border-l-2 rounded-tl-sm' : 'border-r-2 rounded-tr-sm';
  return (
    <div className="flex flex-col w-5 shrink-0">
      {Array.from({ length: pairCount }).map((_, i) => (
        <div key={i} className="flex-1 flex flex-col">
          <div className={`flex-1 border-b-2 border-zinc-700 ${bdr}`} />
          <div className={`flex-1 border-t-2 border-zinc-700 ${bdr2}`} />
        </div>
      ))}
    </div>
  );
}

function RoundColumn({ matchups }) {
  return (
    <div className="flex flex-col justify-around w-[120px] shrink-0">
      {matchups.map((m, i) => (
        <div key={i} className="flex items-center">
          <MatchupCell top={m.top} bottom={m.bottom} winnerId={m.winnerId} />
        </div>
      ))}
    </div>
  );
}

function RegionBracket({ bracketResults, regionIndex }) {
  const rounds = extractRegionData(bracketResults, regionIndex);

  return (
    <div className="overflow-x-auto bracket-scroll -mx-4 px-4 pb-2">
      <div className="flex items-stretch min-w-[480px] mx-auto w-fit" style={{ height: rounds[0].matchups.length * 50 }}>
        {rounds.map((roundData, rIdx) => (
          <div key={roundData.round} className="contents">
            <RoundColumn matchups={roundData.matchups} />
            {rIdx < rounds.length - 1 && (
              <ConnectorColumn pairCount={roundData.matchups.length / 2} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function SingleTeamCell({ team, label }) {
  if (!team) return null;
  return (
    <div className="bg-surface rounded border border-border text-xs min-w-[110px]">
      <div className="flex items-center gap-1 px-1.5 py-[3px]">
        <span className="text-zinc-500 w-4 text-right shrink-0">{team.seed}</span>
        <span className="truncate font-medium text-zinc-300">{team.name}</span>
        <span className="text-zinc-600 text-[10px] ml-auto shrink-0">{label}</span>
      </div>
    </div>
  );
}

function HorizontalLine() {
  return (
    <div className="flex flex-col justify-center w-5 shrink-0">
      <div className="border-t-2 border-zinc-700" />
    </div>
  );
}

function FinalFourBracket({ bracketResults }) {
  const data = extractFinalFourData(bracketResults);

  return (
    <div className="overflow-x-auto bracket-scroll -mx-4 px-4 pb-2">
      <div className="flex items-stretch justify-center min-w-[600px]" style={{ height: 160 }}>
        {/* Left: East/West winners */}
        <div className="flex flex-col justify-around w-[120px] shrink-0">
          <SingleTeamCell team={data.regionWinners[0]} label="East" />
          <SingleTeamCell team={data.regionWinners[1]} label="West" />
        </div>
        <ConnectorColumn pairCount={1} />

        {/* Semi 1 */}
        <div className="flex flex-col justify-center w-[120px] shrink-0">
          <MatchupCell top={data.semis[0].top} bottom={data.semis[0].bottom} winnerId={data.semis[0].winnerId} />
        </div>
        <HorizontalLine />

        {/* Championship */}
        <div className="flex flex-col justify-center w-[120px] shrink-0">
          <MatchupCell top={data.championship.top} bottom={data.championship.bottom} winnerId={data.championship.winnerId} />
        </div>
        <HorizontalLine />

        {/* Semi 2 */}
        <div className="flex flex-col justify-center w-[120px] shrink-0">
          <MatchupCell top={data.semis[1].top} bottom={data.semis[1].bottom} winnerId={data.semis[1].winnerId} />
        </div>

        {/* Right: South/Midwest winners */}
        <ConnectorColumn pairCount={1} reverse />
        <div className="flex flex-col justify-around w-[120px] shrink-0">
          <SingleTeamCell team={data.regionWinners[2]} label="South" />
          <SingleTeamCell team={data.regionWinners[3]} label="Midwest" />
        </div>
      </div>
    </div>
  );
}

/* ── Main component ── */

export default function BracketDisplay({ bracketResults }) {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <div>
      {/* Tab bar */}
      <div className="flex justify-center gap-1 mb-3 overflow-x-auto bracket-scroll pb-1">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-colors ${
              activeTab === i
                ? 'bg-accent text-zinc-950'
                : 'bg-surface text-zinc-400 hover:text-zinc-200'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Mobile: compact grid list */}
      <div className="md:hidden">
        {activeTab < 4 ? (
          <MobileRegionList
            key={activeTab}
            bracketResults={bracketResults}
            regionIndex={activeTab}
          />
        ) : (
          <MobileFinalFourList bracketResults={bracketResults} />
        )}
      </div>

      {/* Desktop: bracket tree */}
      <div className="hidden md:block">
        {activeTab < 4 && (
          <div className="flex gap-0 mb-2 overflow-x-auto bracket-scroll -mx-4 px-4">
            <div className="min-w-[480px] flex mx-auto w-fit">
              {REGION_ROUNDS.map((round, i) => (
                <div key={round} className="flex">
                  <div className="w-[120px] shrink-0">
                    <span className="text-[10px] text-zinc-500 uppercase tracking-wide">{ROUND_NAMES[round]}</span>
                  </div>
                  {i < REGION_ROUNDS.length - 1 && <div className="w-5 shrink-0" />}
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab < 4 ? (
          <RegionBracket
            key={activeTab}
            bracketResults={bracketResults}
            regionIndex={activeTab}
          />
        ) : (
          <FinalFourBracket bracketResults={bracketResults} />
        )}
      </div>
    </div>
  );
}
