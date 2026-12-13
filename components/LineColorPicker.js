import { lineColors } from '@/data/categories';

// 노선 색 고르기: 추천 색 막대 5개 + '직접 고르기'(색 판)
// - 추천 색: 막대 하나 = 라디오 버튼 하나 (실제 라디오는 막대 위에 투명하게 겹쳐 둔다)
// - 직접 고르기: <input type="color">. 누르면 브라우저의 색 판(RGB · HEX 입력)이 뜬다
// value는 늘 '#RRGGBB'. '새 분야 만들기'(SkillForm)와 '노선 편집'(LineEditor)에서 함께 쓴다.
// name: 라디오 묶음 이름 (한 화면에 여러 개가 열려도 섞이지 않게 서로 달라야 한다)
export default function LineColorPicker({ name, value, onChange }) {
  const labelId = `${name}-label`;
  const current = value.toLowerCase();
  const isCustom = !lineColors.some((preset) => preset.hex.toLowerCase() === current);

  return (
    <div className="line-colors" role="group" aria-labelledby={labelId}>
      <span id={labelId} className="line-colors-label">노선 색</span>

      {lineColors.map((preset) => (
        <label
          key={preset.key}
          className="swatch cat-custom"
          style={{ '--line-color': preset.hex }}
          title={preset.label}
        >
          <input
            type="radio"
            name={name}
            value={preset.hex}
            checked={current === preset.hex.toLowerCase()}
            onChange={() => onChange(preset.hex)}
          />
          <span className="sr-only">{preset.label}</span>
        </label>
      ))}

      {/* 직접 고르기: 고른 색이 추천 색이 아니면 이 칸이 골라진 상태가 되고, 고른 색 막대를 보여 준다 */}
      <label
        className={isCustom ? 'swatch-custom cat-custom on' : 'swatch-custom'}
        style={isCustom ? { '--line-color': value } : undefined}
      >
        <input
          type="color"
          aria-label="노선 색 직접 고르기"
          value={value}
          onChange={(e) => onChange(e.target.value)}   // 색 판에서 움직이는 동안에도 바로바로 바뀐다
        />
        <span className="custom-mark" aria-hidden="true" />
        직접 고르기
      </label>
    </div>
  );
}
