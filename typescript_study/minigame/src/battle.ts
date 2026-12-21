import type { Player, Monster } from "./types.ts";
import { gainReward } from "./player.ts";

export function playerAttack(player: Player, monster: Monster): void {
  monster.hp = Math.max(0, monster.hp - player.attack);
  console.log(
    `${player.name}님이 ${monster.name}에게 ${player.attack}의 피해를 입혔습니다!`,
  );
  console.log(`${monster.name}의 남은 체력: ${monster.hp}`);
}

export function monsterAttack(monster: Monster, player: Player): void {
  player.hp = Math.max(0, player.hp - monster.attack);
  console.log(
    `${monster.name}이 ${player.name}에게 ${monster.attack}의 피해를 입혔습니다!`,
  );
  console.log(`${player.name}의 남은 체력: ${player.hp}`);
}

export function startBattle(player: Player, monster: Monster): void {
  while (player.hp > 0 && monster.hp > 0) {
    playerAttack(player, monster);
    if (monster.hp <= 0) break;
    monsterAttack(monster, player);
  }
  if (monster.hp <= 0) {
    console.log("승리");
    gainReward(player, monster);
  } else {
    console.log("패배");
  }
}
