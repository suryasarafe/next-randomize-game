import { BattleStatus, EquipmentAttribute, Opponent, Player } from "../types/item";

const calculateAttributeDamage = (attributes: EquipmentAttribute[] = []): number => {
  let damage = 0;
  attributes.map((attr: EquipmentAttribute) => {
    if (attr.type == 'attack') {
      damage += attr.value
    }
  });
  return damage;
}

const calculateDamage = (player: Player): number => {
  let damage = 0;
  damage += player.stats.atk;
  damage += calculateAttributeDamage(player?.equipment.head?.attribute);
  damage += calculateAttributeDamage(player?.equipment.neck?.attribute);
  damage += calculateAttributeDamage(player?.equipment.chest?.attribute);
  damage += calculateAttributeDamage(player?.equipment.pants?.attribute);
  damage += calculateAttributeDamage(player?.equipment.left?.hand?.attribute);
  damage += calculateAttributeDamage(player?.equipment.left?.shoe?.attribute);
  damage += calculateAttributeDamage(player?.equipment.right?.hand?.attribute);
  damage += calculateAttributeDamage(player?.equipment.right?.shoe?.attribute);

  return damage;
}

export const playerAttack = (player: Player, enemy: Opponent): Opponent => {
  const damage = calculateDamage(player);
  return {
    ...enemy,
    hp: enemy.hp - damage
  };
}

export const enemyAttack = (player: Player, enemy: Opponent): Player => {
  const damage = Math.max(1, (2 + enemy.level * 2) - Math.floor(1 / 2));
  const stats = player.stats;
  stats.hp = stats.hp - damage;
  return {
    ...player,
    stats
  };
}

export const checkCondition = (player: Player, enemy: Opponent): BattleStatus => {
  if (enemy.hp <= 0) return 'Won';
  if (player.stats.hp <= 0) return 'Lost';
  return 'Battle';
}

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const calcMaxExperience = (level: number = 1): number => {
  const xpToLevel = Math.floor(50 * Math.pow(1.5, level - 1));
  return xpToLevel;
}

const saveGame = (player: Player) => {
  localStorage.setItem('save_game', JSON.stringify(player));
}

export const initializePlayer: Player = {
  id: '',
  class: 'warrior',
  gold: 0,
  level: 1,
  name: 'Player',
  xp: 30,
  inventory: [],
  stats: { atk: 5, def: 4, hp: 210, maxHp: 220 },
  equipment: { head: null, neck: null, chest: null, pants: null, left: { hand: null, shoe: null }, right: { hand: null, shoe: null } }
}

export const loadGame = (): Player => {
  const savedData = localStorage.getItem('save_game');
  if (!savedData) return initializePlayer;

  const parsedData = JSON.parse(savedData);
  if (parsedData && typeof parsedData === 'object' && 'hp' in parsedData) {
    return parsedData as Player;
  }
  return initializePlayer;
}

