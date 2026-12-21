import type { Player } from "./types.ts";

export function buyPotion(player: Player): void {
  if (player.gold < 20 || player.hp === player.maxHp) {
    console.log("구매에 실패했습니다.");
  } else {
    player.gold -= 20;
    player.hp = Math.min(player.maxHp, player.hp + 30);
    console.log("구매에 성공했습니다.");
    console.log(`현재 체력: ${player.hp}`)
  }
}
