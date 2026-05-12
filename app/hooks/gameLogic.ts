"use client"

import { useEffect, useState } from "react";
import { BattleStatus, GameAction, GameStatus, GameVariable, Opponent, Player } from "../types/item";
import { calcMaxExperience, checkCondition, enemyAttack, initializePlayer, loadGame, playerAttack, sleep } from "../utils/action";

export function GameLogic(): GameVariable {

  const [player, setPlayer] = useState<Player>(initializePlayer);
  const [xpToLevel, setXPToLevel] = useState<number>(0);
  const [status, setStatus] = useState<GameStatus>('IDDLE');
  const [enemy, setEnemy] = useState<Opponent>({ hp: 100, id: 2, level: 1, maxHp: 100, position: 170 });
  const [battleStatus, setBattleStatus] = useState<BattleStatus>('Won');

  const handleAction = (action: GameAction) => {
    switch (action) {
      case 'Attack':
        setBattleStatus('Battle');
        break;
      case 'Explore':
        setStatus('EXPLORE');
        break;
    }
  }

  const autoBattle = async (status: BattleStatus, player: Player, enemy: Opponent) => {

    if (status === 'Battle') {
      enemy = playerAttack(player, enemy);
      status = checkCondition(player, enemy);
      setEnemy(enemy);
      if (status === 'Battle') {
        player = enemyAttack(player, enemy);
        setPlayer(player);
        status = checkCondition(player, enemy);
      }
    }

    await sleep(1000);
    if (status === 'Battle') {
      autoBattle(status, player, enemy);
    } else {
      setBattleStatus(status);
      status === 'Won' ? setStatus('IDDLE') : setStatus('GAMEOVER');
    }
  }

  const startExplore = async () => {
    await sleep(2000);
    setStatus('BATTLE');
    setBattleStatus('Battle');
  }

  useEffect(() => {
    setPlayer(loadGame());
    setXPToLevel(calcMaxExperience(player.level));
  }, []);

  useEffect(() => {
    if (battleStatus === 'Battle') {
      autoBattle(battleStatus, player, enemy);
    }
  }, [battleStatus]);

  useEffect(() => {
    if (status === 'EXPLORE') {
      startExplore();
    }
  }, [status]);

  return {
    player,
    xpToLevel,
    status,
    enemy,
    action: handleAction,
  };
}