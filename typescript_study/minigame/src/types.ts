export interface Player {
  name: string;
  level: number;
  hp: number;
  maxHp: number;
  attack: number;
  exp: number;
  gold: number;
  weaponLevel: number;
  armorLevel: number;
}

export interface Monster {
  name: string;
  hp: number;
  maxHp: number;
  attack: number;
  expReward: number;
  goldReward: number;
}
