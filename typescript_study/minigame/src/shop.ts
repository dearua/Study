import type { Player } from "./types.ts";

export function buyPotion(player: Player): void {
  if (player.gold < 20 || player.hp === player.maxHp) {
    console.log("구매에 실패했습니다.");
  } else {
    player.gold -= 20;
    player.hp = Math.min(player.maxHp, player.hp + 30);
    console.log("구매에 성공했습니다.");
    console.log(`현재 체력: ${player.hp}`);
    console.log(`남은 골드: ${player.gold}`);
  }
}

export function upgradeWeapon(player: Player): void {
  if (player.gold > 100 + player.weaponLevel * 50) {
    player.gold -= 100 + player.weaponLevel * 50;
    player.attack += 5;
    console.log("강화에 성공했습니다!");
    console.log(`현재 공격력: ${player.attack}`);
    console.log(`남은 골드: ${player.gold}`);
  } else {
    console.log("강화에 실패했습니다")
  }
}
