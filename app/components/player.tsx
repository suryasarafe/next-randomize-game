import { GameStatus } from "../types/item";

export default function Player({ status }: { status: GameStatus }) {
  const character = (status: GameStatus): string => {
    switch (status) {
      case 'BATTLE': return '⚔️';
      case 'EXPLORE': return '🔎';
      case 'GAMEOVER': return '💀'
      case 'IDDLE': return '🧍';
      default: return '🧎';
    }
  }

  const animation = (status: GameStatus): string => {
    switch (status) {
      case 'BATTLE': return 'animate-ping';
      case 'EXPLORE' : return 'animate-pulse';
      default: return '';
    }
  }

  return <>
    <div className="flex items-center justify-center m-2">
      <div className={`text-4xl ${animation(status)}`}>
        {character(status)}
      </div>
    </div>
  </>
}