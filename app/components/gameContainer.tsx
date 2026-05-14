"use client"

import HUD from "./hud";
import GameLog from "./gameLog";
import { GameLogic } from "../hooks/gameLogic";
import Player from "./player";
import Enemy from "./enemy";

export default function GameContainer() {
  const { player, xpToLevel, status, enemy, action, battleLog } = GameLogic();
  return <>
    <HUD player={player} xpToLevel={xpToLevel} />
    <GameLog battleLog={battleLog} />

    <div className="w-full max-w-md h-32 bg-white overflow-hidden shadow-lg flex justify-between">
      <Player status={status} />
      <div className="flex flex-col gap-3 justify-center">
        <button className="border-1 border-zinc-300 p-2" onClick={() => action('Explore')}>explore</button>
        {status === 'IDDLE' && enemy && enemy.hp > 0 && (
          <button
            className="border border-zinc-300 p-2"
            onClick={() => action('Attack')}
          >
            attack
          </button>
        )}
      </div>
      <Enemy data={enemy} />
    </div>
  </>
}