import { BOARD_SIZE } from '@/hooks/useSnakeGame';
import type { Point } from '@/types';
import clsx from 'clsx';

type BoardProps = {
  snake: Point[];
  food: Point;
};

export default function Board({ snake, food }: BoardProps) {
  const snakeSet = new Set(snake.map((s) => `${s.x},${s.y}`));
  const headKey = `${snake[0]?.x},${snake[0]?.y}`;
  const foodKey = `${food.x},${food.y}`;

  const cells: any[] = [];
  for (let y = 0; y < BOARD_SIZE; y++) {
    for (let x = 0; x < BOARD_SIZE; x++) {
      const key = `${x},${y}`;
      const isHead = key === headKey;
      const isSnake = snakeSet.has(key) && !isHead;
      const isFood = key === foodKey;
      cells.push(
        <div
          key={key}
          className={clsx(
            'aspect-square rounded-[3px] transition-colors',
            isHead && 'bg-emerald-300 shadow-[0_0_8px_rgba(74,222,128,0.8)]',
            isSnake && 'bg-emerald-500',
            isFood && 'bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.9)] animate-pulse',
            !isHead && !isSnake && !isFood && ((x + y) % 2 === 0 ? 'bg-slate-900/60' : 'bg-slate-900/40')
          )}
        />
      );
    }
  }

  return (
    <div
      className="grid gap-[2px] p-2 rounded-xl bg-slate-950/80 border border-slate-700 shadow-2xl"
      style={{ gridTemplateColumns: `repeat(${BOARD_SIZE}, minmax(0, 1fr))` }}
    >
      {cells}
    </div>
  );
}
