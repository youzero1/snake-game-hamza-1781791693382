import { Trophy, Apple, Zap } from 'lucide-react';

type ScoreBoardProps = {
  score: number;
  highScore: number;
  speed: number;
};

export default function ScoreBoard({ score, highScore, speed }: ScoreBoardProps) {
  return (
    <div className="grid grid-cols-3 gap-3 w-full">
      <div className="flex items-center gap-2 bg-slate-800/70 border border-slate-700 rounded-lg p-3">
        <Apple className="w-5 h-5 text-red-400" />
        <div>
          <div className="text-xs text-slate-400 uppercase">Score</div>
          <div className="text-xl font-bold text-white">{score}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-slate-800/70 border border-slate-700 rounded-lg p-3">
        <Trophy className="w-5 h-5 text-yellow-400" />
        <div>
          <div className="text-xs text-slate-400 uppercase">Best</div>
          <div className="text-xl font-bold text-white">{highScore}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 bg-slate-800/70 border border-slate-700 rounded-lg p-3">
        <Zap className="w-5 h-5 text-emerald-400" />
        <div>
          <div className="text-xs text-slate-400 uppercase">Speed</div>
          <div className="text-xl font-bold text-white">{Math.round(1000 / speed)}</div>
        </div>
      </div>
    </div>
  );
}
