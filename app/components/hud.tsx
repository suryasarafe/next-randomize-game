import { Player } from "../types/item";

export default function HUD({ player, xpToLevel }: { player: Player, xpToLevel: number }) {
  const widthHP = Math.floor((player.stats.hp / player.stats.maxHp) * 100);
  const textHPColor = widthHP > 50 ? 'text-white' : 'text-slate-600';

  const widthXP = Math.floor((player.xp / xpToLevel) * 100);
  const textXPColor = widthXP > 50 ? 'text-white' : 'text-slate-600';

  return <>
    <div className="max-h-[250] w-full max-w-md p-3 shadow-lg bg-white">

      <div className="flex">
        <div className="px-2 w-full">
          <p>Name: <span className="capitalize">{player.name}</span> <span className="capitalize text-[10px]">({player.class})</span></p>
          <p>Lv: {player.level}</p>
        </div>
        <div className="px-2 w-full text-right">
          <p>Gold: {player.gold}</p>

        </div>
      </div>

      <div className="relative w-full h-5 bg-gray-300 mt-2 overflow-hidden">
        <div
          className="h-full bg-red-500 transition-all duration-[500ms]"
          style={{ width: `${widthHP}%` }}
        />
        <div className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${textHPColor}`}>
          HP: {player.stats.hp} / {player.stats.maxHp}
        </div>
      </div>

      <div className="relative w-full h-3 bg-gray-300 mt-2 overflow-hidden">
        <div
          className="h-full bg-blue-300 transition-all duration-[500ms]"
          style={{ width: `${widthXP}%` }}
        />
        <div className={`absolute inset-0 flex items-center justify-center text-[10px] font-bold ${textXPColor}`}>
          Exp: {player.xp} / {xpToLevel}
        </div>
      </div>
    </div>

  </>
}