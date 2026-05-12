"use client"

import { useEffect, useState } from "react";
import { BattleStatus, GameAction, GameStatus, GameVariable, Opponent, Player } from "../types/item";
import { calcMaxExperience, checkCondition, checkLeveledPlayer, enemyAttack, gainExperience, initializePlayer, loadGame, playerAttack, playerLevelUp, sleep, spawnEnemy } from "../utils/action";
import { BattleLogging } from "../utils/log";

export function GameLogic(): GameVariable {

  const [player, setPlayer] = useState<Player>(initializePlayer);
  const [xpToLevel, setXPToLevel] = useState<number>(0);
  const [status, setStatus] = useState<GameStatus>('IDDLE');
  const [enemy, setEnemy] = useState<Opponent | null>(null);
  const [battleStatus, setBattleStatus] = useState<BattleStatus>('Won');

  const { battleLog, writeLog, clearLog } = BattleLogging();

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
    let attackedPlayer: Player = player;
    let attackedEnemy: Opponent = enemy;
    if (status === 'Battle') {
      attackedEnemy = playerAttack(player, enemy);
      writeLog(`Enemy take ${attackedEnemy.damageTaken} dmg, become ${attackedEnemy.hp}`);
      status = checkCondition(player, attackedEnemy);
      setEnemy(attackedEnemy);
      if (status === 'Battle') {
        attackedPlayer = enemyAttack(player, attackedEnemy);
        writeLog(`Player take ${attackedPlayer.damageTaken} dmg, become ${attackedPlayer.stats.hp}`);
        status = checkCondition(attackedPlayer, attackedEnemy);
        setPlayer(attackedPlayer);
      }
    }

    await sleep(1000);
    if (status === 'Battle') {
      autoBattle(status, attackedPlayer!, attackedEnemy!);
    } else {
      setBattleStatus(status);

      if (status === 'Won') {
        writeLog(`Player Won and gain ${attackedEnemy.xp} xp`)
        setStatus('IDDLE');
        const updatedPlayer = gainExperience(attackedPlayer!, attackedEnemy?.xp!);
        setPlayer(updatedPlayer);
        if (updatedPlayer.xp >= xpToLevel) {
          const leveledPlayer = checkLeveledPlayer(updatedPlayer);
          writeLog(`${leveledPlayer.name} Leveled up to ${leveledPlayer.level}`);
          setPlayer(leveledPlayer);
          setXPToLevel(calcMaxExperience(leveledPlayer.level));
        }
      } else {
        setStatus('GAMEOVER');
        writeLog(`${player.name} Deafeated`);
      }
    }
  }

  const startExplore = async () => {
    writeLog(`${player.name} Start Exploring`);
    await sleep(2000);
    const enemy = spawnEnemy(player.level);
    writeLog(`${player.name} face with Enemy ${enemy.level} with Power ${enemy.atk}`);
    setEnemy(enemy);
    await sleep(300);
    setStatus('BATTLE');
    setBattleStatus('Battle');
  }

  useEffect(() => {
    setPlayer(loadGame());
    setXPToLevel(calcMaxExperience(player.level));
  }, []);

  useEffect(() => {
    if (battleStatus === 'Battle') {
      autoBattle(battleStatus, player, enemy!);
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
    battleLog,
  };
}