import type { Player, Monster } from "./types.ts";

export const player: Player = {
  name: "김민주",
  level: 1,
  hp: 100,
  maxHp: 100,
  attack: 15,
  exp: 0,
  gold: 0,
  weaponLevel: 0,
  armorLevel: 0,
};

export function gainReward(player: Player, monster: Monster): void {
  player.exp += monster.expReward;
  player.gold += monster.goldReward;
  console.log(`${monster.expReward} EXP를 획득했습니다!`);
  console.log(`${monster.goldReward} G를 획득했습니다!`);
  console.log(`현재 경험치: ${player.exp}`);
  console.log(`현재 골드: ${player.gold}`);
  checkLevelUp(player);
}

export function checkLevelUp(player: Player): void {
  while (player.exp >= 100) {
    player.level += 1;
    player.exp -= 100;
    player.maxHp += 20;
    player.attack += 5;
    player.hp = player.maxHp;
    console.log(`${player.name}님이 레벨업 하였습니다!`);
  }
}

export function showPlayerStatus(player: Player): void {
  console.log(`이름: ${player.name}`);
  console.log(`레벨: ${player.level}`);
  console.log(`현재 체력: ${player.hp}`);
  console.log(`최대 체력: ${player.maxHp}`);
  console.log(`공격력: ${player.attack}`);
  console.log(`경험치: ${player.exp}`);
  console.log(`골드: ${player.gold}`);
}
