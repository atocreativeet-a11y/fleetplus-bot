export function calculateMatchScore(userA: any, userB: any) {
  let score = 0;

  if (userA.workArea === userB.workArea) {
    score += 40;
  }

  if (userA.commuteStart === userB.commuteStart) {
    score += 30;
  }

  if (userA.commuteEnd === userB.commuteEnd) {
    score += 20;
  }

  if (userA.homeArea === userB.homeArea) {
    score += 10;
  }

  return score;
}