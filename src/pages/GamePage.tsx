import { Play, Pause, RotateCcw, Gamepad2 } from 'lucide-react';
import Board from '@/components/Board';
import ScoreBoard from '@/components/ScoreBoard';
import Controls from '@/components/Controls';
import { useSnakeGame } from '@/hooks/useSnakeGame';

export default function GamePage() {
  const game = useSnakeGame();

  return (
    <div className="min-h-full flex items-center justify-center p-4">
      <div className="w-full max-w-2xl">
        <header className="flex items-center gap-3 mb-6 justify-center">
          <Gamepad2 className="w-8 h-8 text-emerald-400" />
          <h1 className="text-3xl md:text-4xl font-bold text-white tracking-tight">
            Snake <span className="text-emerald-400">Game</span>
          </h1>
        </header>

        <div className="mb-4">
          <ScoreBoard score={game.score} highScore={game.highScore} speed={game.speed} />
        </div>

        <div className="relative">
          <Board snake={game.snake} food={game.food} />

          {game.status === 'idle' && (
            <Overlay>
              <h2 className="text-2xl font-bold mb-2">Ready?</h2>
              <p className="text-slate-300 mb-4 text-sm text-center max-w-xs">
                Use arrow keys or WASD to control the snake. Press Space to pause.
              </p>
              <button
                onClick={game.start}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <Play className="w-5 h-5" /> Start Game
              </button>
            </Overlay>
          )}

          {game.status === 'paused' && (
            <Overlay>
              <h2 className="text-2xl font-bold mb-4">Paused</h2>
              <button
                onClick={game.resume}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <Play className="w-5 h-5" /> Resume
              </button>
            </Overlay>
          )}

          {game.status === 'gameover' && (
            <Overlay>
              <h2 className="text-3xl font-bold mb-2 text-red-400">Game Over</h2>
              <p className="text-slate-300 mb-1">Score: <span className="font-bold text-white">{game.score}</span></p>
              <p className="text-slate-400 mb-4 text-sm">Best: {game.highScore}</p>
              <button
                onClick={game.start}
                className="flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold px-6 py-3 rounded-lg transition-colors"
              >
                <RotateCcw className="w-5 h-5" /> Play Again
              </button>
            </Overlay>
          )}
        </div>

        <div className="mt-4 flex items-center justify-center gap-2 flex-wrap">
          {game.status === 'playing' && (
            <button
              onClick={game.pause}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <Pause className="w-4 h-4" /> Pause
            </button>
          )}
          {game.status !== 'idle' && (
            <button
              onClick={game.reset}
              className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white px-4 py-2 rounded-lg transition-colors"
            >
              <RotateCcw className="w-4 h-4" /> Reset
            </button>
          )}

          <div className="flex items-center gap-2 bg-slate-800/70 border border-slate-700 rounded-lg px-3 py-2">
            <label className="text-xs text-slate-400">Speed</label>
            <input
              type="range"
              min={60}
              max={220}
              step={10}
              value={260 - game.speed}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                game.setSpeed(260 - parseInt(e.target.value, 10))
              }
              className="accent-emerald-500"
            />
          </div>
        </div>

        <div className="mt-6">
          <Controls onMove={game.changeDirection} />
        </div>

        <p className="text-center text-slate-500 text-xs mt-6">
          Controls: Arrow Keys / WASD · Space to Pause
        </p>
      </div>
    </div>
  );
}

function Overlay({ children }: { children: any }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-slate-950/80 backdrop-blur-sm rounded-xl text-white">
      {children}
    </div>
  );
}
