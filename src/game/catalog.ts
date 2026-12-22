// 옷장 아이템과 미션 데이터.

export type Slot = 'outer' | 'top' | 'bottom' | 'shoes' | 'bag';

export const SLOTS: Slot[] = ['outer', 'top', 'bottom', 'shoes', 'bag'];

export const SLOT_LABEL: Record<Slot, string> = {
  outer: '아우터',
  top: '상의',
  bottom: '하의',
  shoes: '신발',
  bag: '가방',
};

export type Color = 'black' | 'white' | 'gray' | 'beige' | 'blue' | 'pink' | 'khaki' | 'camel';

export const COLOR_HEX: Record<Color, string> = {
  black: '#2B2B2E',
  white: '#F7F5F0',
  gray: '#9A9AA3',
  beige: '#D8C3A5',
  blue: '#5B7DB1',
  pink: '#E8A0B4',
  khaki: '#8F8A5A',
  camel: '#B7835A',
};

// 무채색은 어떤 색과도 잘 어울리는 기본 색으로 본다.
export const NEUTRALS: Color[] = ['black', 'white', 'gray', 'beige'];

export interface Item {
  id: string;
  name: string;
  slot: Slot;
  // 종류 태그 (예: knit, coat, denim). 미션 조건에서 사용한다.
  tag: string;
  color: Color;
}

export const ITEMS: Item[] = [
  { id: 'outer-gray-coat', name: '그레이 롱코트', slot: 'outer', tag: 'coat', color: 'gray' },
  { id: 'outer-camel-coat', name: '카멜 트렌치코트', slot: 'outer', tag: 'coat', color: 'camel' },
  { id: 'outer-black-cardigan', name: '블랙 가디건', slot: 'outer', tag: 'cardigan', color: 'black' },
  { id: 'outer-khaki-jacket', name: '카키 자켓', slot: 'outer', tag: 'jacket', color: 'khaki' },

  { id: 'top-pink-knit', name: '핑크 니트', slot: 'top', tag: 'knit', color: 'pink' },
  { id: 'top-beige-knit', name: '베이지 니트', slot: 'top', tag: 'knit', color: 'beige' },
  { id: 'top-white-shirt', name: '화이트 셔츠', slot: 'top', tag: 'shirt', color: 'white' },
  { id: 'top-blue-blouse', name: '블루 블라우스', slot: 'top', tag: 'blouse', color: 'blue' },
  { id: 'top-black-tee', name: '블랙 티셔츠', slot: 'top', tag: 'tee', color: 'black' },

  { id: 'bottom-white-pants', name: '화이트 팬츠', slot: 'bottom', tag: 'pants', color: 'white' },
  { id: 'bottom-black-skirt', name: '블랙 스커트', slot: 'bottom', tag: 'skirt', color: 'black' },
  { id: 'bottom-blue-denim', name: '블루 데님', slot: 'bottom', tag: 'denim', color: 'blue' },
  { id: 'bottom-khaki-slacks', name: '카키 슬랙스', slot: 'bottom', tag: 'pants', color: 'khaki' },

  { id: 'shoes-black-boots', name: '블랙 부츠', slot: 'shoes', tag: 'boots', color: 'black' },
  { id: 'shoes-white-sneakers', name: '화이트 스니커즈', slot: 'shoes', tag: 'sneakers', color: 'white' },
  { id: 'shoes-beige-loafers', name: '베이지 로퍼', slot: 'shoes', tag: 'loafers', color: 'beige' },

  { id: 'bag-black-shoulder', name: '블랙 숄더백', slot: 'bag', tag: 'shoulder', color: 'black' },
  { id: 'bag-beige-tote', name: '베이지 토트백', slot: 'bag', tag: 'tote', color: 'beige' },
];

// 미션 조건. slot 의 아이템이 tag 또는 color 조건을 만족하면 달성.
export interface Requirement {
  slot: Slot;
  tag?: string;
  color?: Color;
  // 무채색 중 하나이면 충족 (모노톤 미션용)
  neutral?: boolean;
  // 설명 (화면에 보여줄 조건 문구)
  label: string;
}

export interface Mission {
  keyword: string;
  requirements: Requirement[];
}

export const MISSIONS: Mission[] = [
  {
    keyword: '트렌디한 컬러 니트와 화이트팬츠를 매치하고 핏이 좋은 코트로 스타일링',
    requirements: [
      { slot: 'top', tag: 'knit', label: '니트 상의' },
      { slot: 'bottom', color: 'white', label: '화이트 하의' },
      { slot: 'outer', tag: 'coat', label: '코트 아우터' },
    ],
  },
  {
    keyword: '미니멀한 모노톤 룩: 상의, 하의, 아우터를 무채색으로 맞추기',
    requirements: [
      { slot: 'top', neutral: true, label: '무채색 상의' },
      { slot: 'bottom', neutral: true, label: '무채색 하의' },
      { slot: 'outer', neutral: true, label: '무채색 아우터' },
    ],
  },
  {
    keyword: '데일리 캐주얼: 셔츠와 데님에 스니커즈를 신기',
    requirements: [
      { slot: 'top', tag: 'shirt', label: '셔츠 상의' },
      { slot: 'bottom', tag: 'denim', label: '데님 하의' },
      { slot: 'shoes', tag: 'sneakers', label: '스니커즈' },
    ],
  },
];
