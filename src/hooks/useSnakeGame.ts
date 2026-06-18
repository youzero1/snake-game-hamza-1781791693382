import { useCallback, useEffect, useRef, useState } from 'react';
import type { Direction, GameStatus, Point } from '@/types';
import { getHighScore, setHighScore } from '@/lib/storage';

export const BOARD_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 9, y: 10 },
  { x: 8, y: 10 },
];

function randomFood(snake: Point[]): Point {
  while (true) {
    const p = {
      x: Math.floor(Math.random() * BOARD_SIZE),
      y: Math.floor(Math.random() * BOARD_SIZE),
    };
    if (!snake.some((s) => s.x === p.x && s.y === p.y)) return p;
  }
}

const OPPOSITE: Record<Direction, Direction> = {
  UP: 'DOWN',
  DOWN: 'UP',
  LEFT: 'RIGHT',
  RIGHT: 'LEFT',
};

function moveHead(head: Point, dir: Direction): Point {
  switch (dir) {
    case 'UP':
      return { x: head.x, y: head.y - 1 };
    case 'DOWN':
      return { x: head.x, y: head.y + 1 };
    case 'LEFT':
      return { x: head.x - 1, y: head.y };
    case 'RIGHT':
      return { x: head.x + 1, y: head.y };
  }
}

export type SnakeGameState = {
  snake: Point[];
  food: Point;
  direction: Direction;
  status: GameStatus;
  score: number;
  highScore: number;
  speed: number;
};

export type SnakeGameApi = SnakeGameState & {
  start: () => void;
  pause: () => void;
  resume: () => void;
  reset: () => void;
  changeDirection: (d: Direction) => void;
  setSpeed: (s: number) => void;
};

export function useSnakeGame(): SnakeGameApi {
  const [snake, setSnake] = useState<Point[]>(INITIAL_SNAKE);
  const [food, setFood] = useState<Point>({ x: 15, y: 10 });
  const [direction, setDirection] = useState<Direction>('RIGHT');
  const [status, setStatus] = useState<GameStatus>('idle');
  const [score, setScore] = useState<number>(0);
  const [highScore, setHighScoreState] = useState<number>(0);
  const [speed, setSpeed] = useState<number>(120);

  const directionRef = useRef<Direction>(direction);
  const queuedDirRef = useRef<Direction | null>(null);

  useEffect(() => {
    setHighScoreState(getHighScore());
  }, []);

  const reset = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood(randomFood(INITIAL_SNAKE));
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    queuedDirRef.current = null;
    setScore(0);
    setStatus('idle');
  }, []);

  const start = useCallback(() => {
    setSnake(INITIAL_SNAKE);
    setFood(randomFood(INITIAL_SNAKE));
    setDirection('RIGHT');
    directionRef.current = 'RIGHT';
    queuedDirRef.current = null;
    setScore(0);
    setStatus('playing');
  }, []);

  const pause = useCallback(() => {
    setStatus((s) => (s === 'playing' ? 'paused' : s));
  }, []);

  const resume = useCallback(() => {
    setStatus((s) => (s === 'paused' ? 'playing' : s));
  }, []);

  const changeDirection = useCallback((d: Direction) => {
    const current = directionRef.current;
    if (OPPOSITE[current] === d || current === d) return;
    queuedDirRef.current = d;
  }, []);

  // Game tick
  useEffect(() => {
    if (status !== 'playing') return;
    const id = window.setInterval(() => {
      setSnake((prev) => {
        const nextDir = queuedDirRef.current ?? directionRef.current;
        if (queuedDirRef.current && OPPOSITE[directionRef.current] !== queuedDirRef.current) {
          directionRef.current = queuedDirRef.current;
          setDirection(queuedDirRef.current);
        }
        queuedDirRef.current = null;

        const newHead = moveHead(prev[0], nextDir);

        // wall collision
        if (
          newHead.x < 0 ||
          newHead.y < 0 ||
          newHead.x >= BOARD_SIZE ||
          newHead.y >= BOARD_SIZE
        ) {
          setStatus('gameover');
          return prev;
        }

        // self collision
        if (prev.some((s, i) => i !== prev.length - 1 && s.x === newHead.x && s.y === newHead.y)) {
          setStatus('gameover');
          return prev;
        }

        const ate = newHead.x === food.x && newHead.y === food.y;
        const newSnake = ate ? [newHead, ...prev] : [newHead, ...prev.slice(0, -1)];

        if (ate) {
          setScore((sc) => sc + 10);
          setFood(randomFood(newSnake));
        }

        return newSnake;
      });
    }, speed);

    return () => window.clearInterval(id);
  }, [status, speed, food.x, food.y]);

  // High score tracking
  useEffect(() => {
    if (status === 'gameover') {
      if (score > highScore) {
        setHighScore(score);
        setHighScoreState(score);
      }
    }
  }, [status, score, highScore]);

  // Keyboard controls
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      const key = e.key;
      if (key === 'ArrowUp' || key === 'w' || key === 'W') {
        e.preventDefault();
        changeDirection('UP');
      } else if (key === 'ArrowDown' || key === 's' || key === 'S') {
        e.preventDefault();
        changeDirection('DOWN');
      } else if (key === 'ArrowLeft' || key === 'a' || key === 'A') {
        e.preventDefault();
        changeDirection('LEFT');
      } else if (key === 'ArrowRight' || key === 'd' || key === 'D') {
        e.preventDefault();
        changeDirection('RIGHT');
      } else if (key === ' ') {
        e.preventDefault();
        setStatus((s) => {
          if (s === 'playing') return 'paused';
          if (s === 'paused') return 'playing';
          return s;
        });
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [changeDirection]);

  return {
    snake,
    food,
    direction,
    status,
    score,
    highScore,
    speed,
    start,
    pause,
    resume,
    reset,
    changeDirection,
    setSpeed,
  };
}
