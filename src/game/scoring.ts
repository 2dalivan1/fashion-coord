import { NEUTRALS, SLOTS, type Item, type Mission, type Requirement, type Slot } from './catalog';

export type Outfit = Partial<Record<Slot, Item>>;

export interface ScoreResult {
  total: number;
  // 미션 조건별 달성 여부 (mission.requirements 와 같은 순서)
  met: boolean[];
  filledCount: number;
}

// 조건 하나를 아이템이 만족하는지 확인
export function matches(req: Requirement, item: Item | undefined): boolean {
  if (!item || item.slot !== req.slot) return false;
  if (req.tag !== undefined && item.tag !== req.tag) return false;
  if (req.color !== undefined && item.color !== req.color) return false;
  if (req.neutral && !NEUTRALS.includes(item.color)) return false;
  return true;
}

// 미션 달성 점수 75점 (조건당 25점) + 다섯 칸을 모두 채운 완성도 25점 = 최대 100점
export function scoreOutfit(outfit: Outfit, mission: Mission): ScoreResult {
  const met = mission.requirements.map((req) => matches(req, outfit[req.slot]));
  const filledCount = SLOTS.filter((s) => outfit[s] !== undefined).length;
  const requirementScore = met.filter(Boolean).length * 25;
  const completionScore = Math.round((filledCount / SLOTS.length) * 25);
  return { total: requirementScore + completionScore, met, filledCount };
}
