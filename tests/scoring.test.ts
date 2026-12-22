import { describe, expect, it } from 'vitest';
import { ITEMS, MISSIONS, type Item } from '../src/game/catalog';
import { matches, scoreOutfit, type Outfit } from '../src/game/scoring';

const find = (id: string): Item => {
  const item = ITEMS.find((i) => i.id === id);
  if (!item) throw new Error(`no item ${id}`);
  return item;
};

describe('scoreOutfit', () => {
  const knitWhiteCoat = MISSIONS[0];

  it('미션 조건을 모두 맞추고 다섯 칸을 채우면 100점', () => {
    const outfit: Outfit = {
      top: find('top-pink-knit'),
      bottom: find('bottom-white-pants'),
      outer: find('outer-gray-coat'),
      shoes: find('shoes-black-long-boots'),
      bag: find('bag-black-shoulder'),
    };
    const result = scoreOutfit(outfit, knitWhiteCoat);
    expect(result.met).toEqual([true, true, true]);
    expect(result.total).toBe(100);
  });

  it('조건을 못 맞춘 칸은 점수를 받지 못하고, 빈 칸도 완성도에서 빠진다', () => {
    const outfit: Outfit = {
      top: find('top-white-shirt'),
      bottom: find('bottom-white-pants'),
    };
    const result = scoreOutfit(outfit, knitWhiteCoat);
    expect(result.met).toEqual([false, true, false]);
    expect(result.filledCount).toBe(2);
    expect(result.total).toBe(25 + 10);
  });
});

describe('matches', () => {
  it('무채색 조건은 검정, 흰색, 회색, 베이지만 통과한다', () => {
    const monotone = MISSIONS[1].requirements[0];
    expect(matches(monotone, find('top-black-tee'))).toBe(true);
    expect(matches(monotone, find('top-blue-blouse'))).toBe(false);
  });

  it('다른 칸의 아이템은 조건을 만족하지 않는다', () => {
    const knit = MISSIONS[0].requirements[0];
    expect(matches(knit, find('bottom-white-pants'))).toBe(false);
  });
});

describe('MISSIONS', () => {
  it('모든 미션 조건은 최소 하나의 아이템으로 달성할 수 있다', () => {
    for (const mission of MISSIONS) {
      for (const req of mission.requirements) {
        expect(ITEMS.some((item) => matches(req, item)), `${mission.keyword} / ${req.label}`).toBe(true);
      }
    }
  });
});
