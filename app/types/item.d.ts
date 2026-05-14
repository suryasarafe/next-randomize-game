export type EquipmentType = "head" | "armor" | "pants" | "weapon" | "ring" | "amulet" | "shoe";
export type AttributeType = 'attack' | 'deffense' | 'buff' | 'debuff';
export type PlayerClass = 'warrior' | 'thief' | 'assasin';
export type GameStatus = 'IDDLE' | 'EXPLORE' | 'BATTLE' | 'GAMEOVER';
export type GameAction = 'Attack' | 'Explore';
export type BattleStatus = 'FacingEnemy' | 'Battle' | 'Won' | 'Lost';

export type EquipmentAttribute = {
  type: AttributeType;
  value: number;
}

export type EquipmentItem = {
  id: string;
  type: EquipmentType
  name: string;
  value: number;
  attribute: EquipmentAttribute[];
}

export type Equipment = {
  head: EquipmentItem | null;
  chest: EquipmentItem | null;
  pants: EquipmentItem | null;
  neck: EquipmentItem | null;
  left: {
    hand: EquipmentItem | null;
    shoe: EquipmentItem | null;
  }
  right: {
    hand: EquipmentItem | null;
    shoe: EquipmentItem | null;
  }
}

export type Player = {
  id: string;
  class: PlayerClass;
  name: string;
  stats: Stats;
  gold: number;
  xp: number;
  level: number;
  equipment: Equipment;
  inventory: EquipmentItem[];
  damageTaken?: number;
}

export type Stats = {
  hp: number;
  maxHp: number;
  atk: number;
  def: number;
}

export type Opponent = {
  id: number;
  xp: number;
  gold: number;
  hp: number;
  maxHp: number;
  level: number;
  atk: number;
  damageTaken?: number;
}

export type GameVariable = {
  player: Player;
  xpToLevel: number;
  status: GameStatus;
  enemy: Opponent | null;
  action: (cmd: GameAction) => void;
  battleLog: string[];
}

export type GrowRate = {
  xpMultiplier: number;
  hpPerLevel: number;
  atkMultiplier: number;
  goldMultiplier?: number;
}
