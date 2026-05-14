import { BattleStatus, Equipment, EquipmentAttribute, EquipmentItem, GrowRate, Opponent, Player, PlayerClass, Stats } from "../types/item";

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
    hp: clamp(enemy.hp - damage, 0, enemy.maxHp),
    damageTaken: damage
  };
}

export const enemyAttack = (player: Player, enemy: Opponent): Player => {
  const damage = enemy.atk;
  const stats = player.stats;
  stats.hp = clamp(stats.hp - damage, 0, stats.maxHp);
  return {
    ...player,
    stats,
    damageTaken: damage,
  };
}

export const checkCondition = (player: Player, enemy: Opponent): BattleStatus => {
  if (enemy.hp <= 0) return 'Won';
  if (player.stats.hp <= 0) return 'Lost';
  return 'Battle';
}

export const gainExperience = (player: Player, xp: number): Player => {
  const updatedPlayer: Player = {
    ...player,
    xp: player.xp + xp
  };
  return updatedPlayer;
};

export const gainGold = (player: Player, gold: number): Player => {
  const updatedPlayer: Player = {
    ...player,
    gold: player.gold + gold
  }
  return updatedPlayer;
}

export const sleep = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const calcMaxExperience = (level: number = 1): number => {
  const growRate = playerGrowRate();
  const baseRequiredXP = 50;
  const xpToLevel = Math.floor(baseRequiredXP * Math.pow(growRate.xpMultiplier, level - 1));
  return xpToLevel;
}
export const checkLeveledPlayer = (player: Player): Player => {
  const xpToLevel = calcMaxExperience(player.level);
  if (player.xp >= xpToLevel) {
    const leveledPlayer = playerLevelUp(player);
    return checkLeveledPlayer(leveledPlayer);
  } else {
    return { ...player };
  }
}

const playerLevelUp = (player: Player): Player => {
  const growRate = playerGrowRate();
  const maxHp = player.stats.maxHp + (growRate.hpPerLevel * (player.level));
  const leveledPlayer: Player = {
    ...player,
    level: player.level + 1,
    stats: {
      hp: maxHp,
      maxHp,
      atk: Math.floor(player.stats.atk + ((growRate.atkMultiplier * player.stats.atk) * player.level)),
      def: player.stats.def
    }
  };
  return leveledPlayer;
}

export const saveGame = (player: Player) => {
  localStorage.setItem('save_game', JSON.stringify(player));
}

export const initializePlayer: Player = {
  id: '',
  class: 'warrior',
  gold: 0,
  level: 1,
  name: 'Player',
  xp: 0,
  inventory: [],
  stats: { atk: 0, def: 0, hp: 0, maxHp: 0 },
  equipment: { head: null, neck: null, chest: null, pants: null, left: { hand: null, shoe: null }, right: { hand: null, shoe: null } }
}

const getRandomClass = (): PlayerClass => {
  const playerClasses: PlayerClass[] = ['assasin', 'thief', 'warrior'];
  const randomIndex = Math.floor(Math.random() * playerClasses.length);
  return playerClasses[randomIndex];
};

const getPlayerBaseStat = (playerClass: PlayerClass): Stats => {
  switch (playerClass) {
    case 'warrior':
      return { hp: 150, maxHp: 150, atk: 5, def: 5 };
    case 'assasin':
      return { hp: 80, maxHp: 80, atk: 8, def: 3 };
    case 'thief':
      return { hp: 120, maxHp: 120, atk: 6, def: 5 };
    default:
      return { hp: 0, maxHp: 0, atk: 0, def: 0 };
  }
};

export const spawnPlayer = (name: string, playerClass: PlayerClass): Player => {
  let player: Player = { ...initializePlayer };
  player.name = name;
  player.class = playerClass;
  player.stats = getPlayerBaseStat(playerClass);
  return player;
};

export const loadGame = (): Player => {
  const savedData = localStorage.getItem('save_game');
  if (!savedData) return spawnPlayer('player', getRandomClass());

  const parsedData: Player = JSON.parse(savedData);
  if (parsedData && typeof parsedData === 'object' && 'stats' in parsedData) {
    return {
      ...parsedData,
      stats: {
        ...parsedData.stats,
        hp: parsedData.stats.maxHp
      }
    };
  }

  return spawnPlayer('iplayer', getRandomClass());
}

const baseEnemyStat = (): Opponent => {
  const enemy: Opponent = {
    id: 0,
    maxHp: 100,
    hp: 100,
    atk: 3,
    level: 1,
    xp: 100,
    gold: 2,
  };
  return enemy;
}

const enemyGrowrate = (): GrowRate => {
  const growRate: GrowRate = {
    atkMultiplier: 0.55,
    hpPerLevel: 20,
    xpMultiplier: 0.60,
    goldMultiplier: 0.8
  }
  return growRate;
}

const playerGrowRate = (): GrowRate => {
  const growRate: GrowRate = {
    atkMultiplier: 0.30,
    hpPerLevel: 20,
    xpMultiplier: 7.5,
  };
  return growRate;
}
const getRandomRangedNumber = (value: number): number => {
  const minimalValue = 1;
  return clamp(Math.floor(Math.random() * value), minimalValue, value);
}

export const spawnEnemy = (level: number): Opponent => {
  const growRate = enemyGrowrate();
  const baseStat = baseEnemyStat();
  const hp = getRandomRangedNumber(baseStat.hp + (growRate.hpPerLevel * (level - 1)));
  const enemy: Opponent = {
    id: 0,
    atk: getRandomRangedNumber(baseStat.atk + (baseStat.atk * (growRate.atkMultiplier * (level - 1)))),
    maxHp: hp,
    hp,
    level: level,
    xp: getRandomRangedNumber(baseStat.xp + (baseStat.xp * (growRate.xpMultiplier * (level - 1)))),
    gold: getRandomRangedNumber(baseStat.gold + (baseStat.gold * (growRate.goldMultiplier! * (level - 1)))),
  }

  return enemy;
}

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(value, max));