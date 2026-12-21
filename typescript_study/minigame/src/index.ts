import { createInterface } from "node:readline/promises";
import { player, showPlayerStatus } from "./player.ts";
import { getRandomMonster } from "./monster.ts";
import { startBattle } from "./battle.ts";
import { buyPotion, upgradeWeapon } from "./shop.ts";

const rl = createInterface({
  input: process.stdin,
  output: process.stdout,
});

let isRunning: boolean = true;

while (isRunning) {
  console.log();
  console.log("========== TEXT RPG ==========");
  console.log("1. 몬스터 사냥");
  console.log("2. 플레이어 상태 확인");
  console.log("3. 회복 물약 구매");
  console.log("4. 무기 강화");
  console.log("5. 게임 종료");
  console.log("==============================");
  console.log();

  const answer = await rl.question("메뉴를 선택하세요: ");

  switch (answer) {
    case "1":
      startBattle(player, getRandomMonster(player.level));
      break;
    case "2":
      showPlayerStatus(player);
      break;
    case "3":
      buyPotion(player);
      break;
    case "4":
      upgradeWeapon(player);
      break;
    case "5":
      isRunning = false;
      break;
    default:
      console.log("잘못된 입력입니다.");
  }
  if (player.hp <= 0) break;
}

rl.close();
