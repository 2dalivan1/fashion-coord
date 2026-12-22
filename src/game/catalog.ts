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

export type Color = 'black' | 'white' | 'gray' | 'beige' | 'blue' | 'pink' | 'khaki' | 'camel' | 'green';

export const COLOR_HEX: Record<Color, string> = {
  black: '#2B2B2E',
  white: '#F7F5F0',
  gray: '#9A9AA3',
  beige: '#D8C3A5',
  blue: '#5B7DB1',
  pink: '#E8A0B4',
  khaki: '#8F8A5A',
  camel: '#B7835A',
  green: '#3E5A45',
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

// tag 는 미션 조건에 쓰는 종류 구분값이고, name 은 화면에 보이는 구체적인 이름이다.
export const ITEMS: Item[] = [
  // 아우터
  { id: 'outer-gray-coat', name: '그레이 롱코트', slot: 'outer', tag: 'coat', color: 'gray' },
  { id: 'outer-camel-trench', name: '카멜 트렌치코트', slot: 'outer', tag: 'coat', color: 'camel' },
  { id: 'outer-black-cardigan', name: '블랙 니트 가디건', slot: 'outer', tag: 'cardigan', color: 'black' },
  { id: 'outer-green-cardigan', name: '그린 케이블 가디건', slot: 'outer', tag: 'cardigan', color: 'green' },
  { id: 'outer-beige-cardigan', name: '베이지 오버핏 가디건', slot: 'outer', tag: 'cardigan', color: 'beige' },
  { id: 'outer-khaki-jacket', name: '카키 헌팅 자켓', slot: 'outer', tag: 'jacket', color: 'khaki' },
  { id: 'outer-blue-denim-jacket', name: '블루 데님 자켓', slot: 'outer', tag: 'jacket', color: 'blue' },
  { id: 'outer-beige-cropped-jacket', name: '베이지 크롭 자켓', slot: 'outer', tag: 'jacket', color: 'beige' },
  { id: 'outer-pink-tweed-jacket', name: '핑크 트위드 자켓', slot: 'outer', tag: 'jacket', color: 'pink' },

  // 상의: 니트
  { id: 'top-pink-knit', name: '핑크 라운드 니트', slot: 'top', tag: 'knit', color: 'pink' },
  { id: 'top-beige-cable-knit', name: '베이지 케이블 니트', slot: 'top', tag: 'knit', color: 'beige' },
  { id: 'top-black-turtle-knit', name: '블랙 터틀넥 니트', slot: 'top', tag: 'knit', color: 'black' },
  { id: 'top-green-knit', name: '그린 골지 니트', slot: 'top', tag: 'knit', color: 'green' },

  // 상의: 맨투맨
  { id: 'top-gray-sweatshirt', name: '그레이 기본 맨투맨', slot: 'top', tag: 'sweatshirt', color: 'gray' },
  { id: 'top-beige-sweatshirt', name: '베이지 오버핏 맨투맨', slot: 'top', tag: 'sweatshirt', color: 'beige' },
  { id: 'top-pink-sweatshirt', name: '핑크 프린팅 맨투맨', slot: 'top', tag: 'sweatshirt', color: 'pink' },
  { id: 'top-black-hoodie', name: '블랙 후드 맨투맨', slot: 'top', tag: 'hoodie', color: 'black' },

  // 상의: 셔츠, 블라우스, 티셔츠
  { id: 'top-white-shirt', name: '화이트 옥스포드 셔츠', slot: 'top', tag: 'shirt', color: 'white' },
  { id: 'top-blue-blouse', name: '블루 셔링 블라우스', slot: 'top', tag: 'blouse', color: 'blue' },
  { id: 'top-black-tee', name: '블랙 베이직 티셔츠', slot: 'top', tag: 'tee', color: 'black' },
  { id: 'top-white-tee', name: '화이트 로고 티셔츠', slot: 'top', tag: 'tee', color: 'white' },

  // 하의
  { id: 'bottom-white-pants', name: '화이트 와이드 팬츠', slot: 'bottom', tag: 'pants', color: 'white' },
  { id: 'bottom-black-wide', name: '블랙 와이드 슬랙스', slot: 'bottom', tag: 'wide', color: 'black' },
  { id: 'bottom-khaki-slacks', name: '카키 밴딩 슬랙스', slot: 'bottom', tag: 'pants', color: 'khaki' },
  { id: 'bottom-gray-jogger', name: '그레이 조거팬츠', slot: 'bottom', tag: 'jogger', color: 'gray' },
  { id: 'bottom-black-skirt', name: '블랙 A라인 스커트', slot: 'bottom', tag: 'skirt', color: 'black' },
  { id: 'bottom-blue-denim', name: '라이트 블루 데님팬츠', slot: 'bottom', tag: 'denim', color: 'blue' },
  { id: 'bottom-beige-shorts', name: '베이지 코튼 쇼츠', slot: 'bottom', tag: 'shorts', color: 'beige' },

  // 신발
  { id: 'shoes-black-long-boots', name: '블랙 롱부츠', slot: 'shoes', tag: 'boots', color: 'black' },
  { id: 'shoes-black-ankle-boots', name: '블랙 앵클부츠', slot: 'shoes', tag: 'boots', color: 'black' },
  { id: 'shoes-white-sneakers', name: '화이트 스니커즈', slot: 'shoes', tag: 'sneakers', color: 'white' },
  { id: 'shoes-beige-loafers', name: '베이지 로퍼', slot: 'shoes', tag: 'loafers', color: 'beige' },

  // 가방
  { id: 'bag-black-shoulder', name: '블랙 숄더백', slot: 'bag', tag: 'shoulder', color: 'black' },
  { id: 'bag-beige-tote', name: '베이지 토트백', slot: 'bag', tag: 'tote', color: 'beige' },
  { id: 'bag-gray-crossbody', name: '그레이 크로스백', slot: 'bag', tag: 'crossbody', color: 'gray' },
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
  {
    keyword: '니트 가디건에 맨투맨을 레이어드하고 쇼츠로 캐주얼하게',
    requirements: [
      { slot: 'outer', tag: 'cardigan', label: '니트 가디건 아우터' },
      { slot: 'top', tag: 'sweatshirt', label: '맨투맨 상의' },
      { slot: 'bottom', tag: 'shorts', label: '쇼츠 하의' },
    ],
  },
  {
    keyword: '스트릿 룩: 후드 맨투맨에 조거팬츠와 스니커즈',
    requirements: [
      { slot: 'top', tag: 'hoodie', label: '후드 맨투맨 상의' },
      { slot: 'bottom', tag: 'jogger', label: '조거팬츠 하의' },
      { slot: 'shoes', tag: 'sneakers', label: '스니커즈' },
    ],
  },
];
