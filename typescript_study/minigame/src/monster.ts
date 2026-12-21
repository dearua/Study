import type { Monster } from "./types.ts";

export const monsters: Monster[] = [
  {
    name: "슬라임",
    hp: 30,
    maxHp: 30,
    attack: 5,
    expReward: 20,
    goldReward: 10,
  },
  {
    name: "고블린",
    hp: 50,
    maxHp: 50,
    attack: 10,
    expReward: 40,
    goldReward: 25,
  },
  {
    name: "스켈레톤",
    hp: 80,
    maxHp: 80,
    attack: 15,
    expReward: 60,
    goldReward: 40,
  },
];

export function getRandomMonster(level: number): Monster {
  const monster = { ...monsters[Math.floor(Math.random() * monsters.length)] };
  const bonus = level - 1;

  monster.maxHp += bonus * 15;
  monster.attack += bonus * 5;
  monster.expReward += bonus * 5;
  monster.goldReward += bonus * 5;
  monster.hp = monster.maxHp;

  return monster;
}
