// 기본 분야 목록: 탭 · 추가 폼 · 상세 페이지에서 함께 쓴다
// 화면에서는 분야 하나가 지하철 노선 하나처럼 그려지고, 색은 globals.css의 --cat-{key}가 정한다
// (사용자가 직접 만든 분야는 RoadmapBoard가 따로 들고 있다: { key, label, color })
const categories = [
  { key: 'frontend', label: '프론트엔드' },
  { key: 'backend', label: '백엔드' },
  { key: 'database', label: '데이터베이스' },
  { key: 'tools', label: '개발 도구' },
  { key: 'deploy', label: '배포' },
];

// 직접 만드는 분야의 추천 노선 색 (색 판에서 아무 색이나 골라도 된다)
// 기본 5색과 겹치지 않게 골랐고, 노랑은 "이번 역" 표시 전용이라 넣지 않는다
export const lineColors = [
  { key: 'teal', label: '청록', hex: '#0E8C82' },
  { key: 'sky', label: '하늘', hex: '#1E94CF' },
  { key: 'olive', label: '올리브', hex: '#6F8A1A' },
  { key: 'brown', label: '갈색', hex: '#8D5B34' },
  { key: 'slate', label: '회청', hex: '#5E6B7A' },
];

const HEX_COLOR = /^#[0-9a-f]{6}$/i;

// 직접 만든 분야의 색을 #RRGGBB로. 예전에 추천 색 이름('teal')으로 저장된 값도 읽고, 잘못된 값이면 첫 추천 색
export function lineColorValue(color) {
  if (HEX_COLOR.test(color)) return color;
  return lineColors.find((preset) => preset.key === color)?.hex ?? lineColors[0].hex;
}

// 노선(분야) 하나의 색 class. 기본 분야는 key가 곧 색 이름(cat-frontend)이고,
// 직접 만든 분야는 cat-custom + style의 --line-color(lineStyle)로 색을 넣는다
export function lineClass(line) {
  return line.color ? 'cat-custom' : `cat-${line.key}`;
}

export function lineStyle(line) {
  return line.color ? { '--line-color': lineColorValue(line.color) } : undefined;
}

export default categories;
