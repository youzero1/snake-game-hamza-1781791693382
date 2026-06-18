import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Direction } from '@/types';

type ControlsProps = {
  onMove: (d: Direction) => void;
};

export default function Controls({ onMove }: ControlsProps) {
  const btn =
    'flex items-center justify-center bg-slate-800 hover:bg-slate-700 active:bg-slate-600 border border-slate-700 rounded-lg p-4 text-white transition-colors select-none touch-manipulation';
  return (
    <div className="grid grid-cols-3 gap-2 w-48 mx-auto md:hidden">
      <div />
      <button className={btn} onClick={() => onMove('UP')} aria-label="Up">
        <ArrowUp className="w-5 h-5" />
      </button>
      <div />
      <button className={btn} onClick={() => onMove('LEFT')} aria-label="Left">
        <ArrowLeft className="w-5 h-5" />
      </button>
      <button className={btn} onClick={() => onMove('DOWN')} aria-label="Down">
        <ArrowDown className="w-5 h-5" />
      </button>
      <button className={btn} onClick={() => onMove('RIGHT')} aria-label="Right">
        <ArrowRight className="w-5 h-5" />
      </button>
    </div>
  );
}
