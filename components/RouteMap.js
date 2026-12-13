import { lineClass, lineStyle } from '@/data/categories';

// 노선도 치수 (SVG 좌표, 단위 px)
const TOP = 52;            // 첫 노선의 y
const ROW_GAP = 72;        // 노선 사이 간격
const HUB_X = 30;          // 출발역(노선들이 다발로 모여 있는 환승역)의 가운데 x
const BUNDLE_GAP = 11;     // 출발역에서 노선끼리 붙어 달리는 간격 (선 굵기 7 + 틈 4)
const SPLIT_X = 86;        // 다발이 갈라지기 시작하는 x
const STOP_MARGIN = 46;    // 갈라진 뒤 첫 역까지의 여유
const MAX_STOP_GAP = 180;  // 역 사이 최대 간격
const MIN_STOP_GAP = 86;   // 역이 많을 때 줄어드는 최소 간격
const END_PADDING = 44;    // 마지막 역과 노선 끝 사이 여유
const LABEL_ROOM = 140;    // 오른쪽 행선지 표지 자리
const BASE_WIDTH = 960;

// 공부 노선도: 출발역에서 다발로 나온 노선(분야)들이 45°로 갈라져 각자 달리고, 노선 위에 기술(역)이 놓인다.
// 화면에 그리기만 하는 컴포넌트라 state가 없다. skills가 바뀌면 지도도 다시 그려진다.
// lines: 기본 분야 + 직접 만든 분야 (부모가 넘겨준다)
export default function RouteMap({ lines: allLines, skills, activeCategory, currentId }) {
  // 기술이 하나라도 있는 분야만 노선으로 그린다
  const lines = allLines
    .map((item) => ({
      ...item,
      stops: skills.filter((skill) => skill.category === item.key),
    }))
    .filter((line) => line.stops.length > 0);

  if (lines.length === 0) return null;

  // 출발역에서 노선 i가 나오는 높이: 다발의 가운데를 기준으로 BUNDLE_GAP씩 떨어진다
  const middle = (lines.length - 1) / 2;
  const centerY = TOP + ROW_GAP * middle;
  const startYOf = (i) => centerY + (i - middle) * BUNDLE_GAP;
  const rowYOf = (i) => TOP + ROW_GAP * i;

  // 45° 대각선은 가로로 간 거리 = 세로로 간 거리. 가장 멀리 꺾이는 노선이 다 꺾인 뒤에 첫 역을 둔다
  const maxRise = Math.abs(rowYOf(0) - startYOf(0));
  const firstStopX = SPLIT_X + maxRise + STOP_MARGIN;

  // 가장 긴 노선이 지도 폭을 고르게 채우도록 역 간격을 정한다.
  // 역이 너무 많아 최소 간격으로도 넘치면 지도를 넓힌다 (가로 스크롤)
  const maxStops = Math.max(...lines.map((line) => line.stops.length));
  const fitGap = maxStops > 1
    ? (BASE_WIDTH - LABEL_ROOM - END_PADDING - firstStopX) / (maxStops - 1)
    : MAX_STOP_GAP;
  const gap = Math.max(MIN_STOP_GAP, Math.min(MAX_STOP_GAP, fitGap));
  const width = Math.max(BASE_WIDTH, firstStopX + gap * (maxStops - 1) + END_PADDING + LABEL_ROOM);
  const endX = width - LABEL_ROOM;   // 모든 노선이 끝나는 x (행선지 표지가 한 줄로 맞춰진다)
  const height = rowYOf(lines.length - 1) + 56;
  const crowded = gap < 110;   // 역 사이가 좁으면 역 이름을 위 · 아래로 번갈아 단다

  // 출발역: 다발을 감싸는 짧은 세로 캡슐
  const hubTop = startYOf(0) - 13;
  const hubHeight = BUNDLE_GAP * (lines.length - 1) + 26;

  // 스크린 리더용 요약
  const summary = lines
    .map((line) => `${line.label} ${line.stops.length}개 중 ${line.stops.filter((s) => s.isDone).length}개 익힘`)
    .join(', ');

  return (
    <svg
      className="route-map"
      viewBox={`0 0 ${width} ${height}`}
      style={{ minWidth: Math.round(width * 0.8) }}
      role="img"
      aria-labelledby="route-map-title route-map-desc"
    >
      <title id="route-map-title">공부 노선도</title>
      <desc id="route-map-desc">{summary}</desc>

      <text className="map-hub-label" x={HUB_X} y={hubTop - 10} textAnchor="middle">출발</text>

      {lines.map((line, i) => {
        const startY = startYOf(i);
        const y = rowYOf(i);
        const bendEndX = SPLIT_X + Math.abs(y - startY);   // 45°로 다 꺾인 지점
        const lastX = firstStopX + gap * (line.stops.length - 1);
        // 분야 탭을 고르면 그 노선만 진하게, 나머지는 흐리게
        const dimmed = activeCategory !== 'all' && activeCategory !== line.key;

        return (
          <g
            key={line.key}
            className={dimmed ? `map-line ${lineClass(line)} dimmed` : `map-line ${lineClass(line)}`}
            style={lineStyle(line)}
          >
            {/* 출발역 → (다발로 나란히) → 45° 대각선 → 가로로 마지막 역까지.
                pathLength="1": 선 길이를 1로 보고, 처음 열릴 때 0 → 1로 그려지는 애니메이션에 쓴다 */}
            <path
              className="map-track"
              d={`M ${HUB_X} ${startY} H ${SPLIT_X} L ${bendEndX} ${y} H ${lastX}`}
              pathLength="1"
              style={{ animationDelay: `${i * 0.12}s` }}
            />
            {/* 마지막 역 뒤 점선: 앞으로 더 깔 구간 (새 기술을 추가하면 역이 이어진다) */}
            <path
              className="map-track-future"
              d={`M ${lastX} ${y} H ${endX}`}
              style={{ animationDelay: `${0.6 + i * 0.12}s` }}
            />

            {line.stops.map((skill, j) => {
              const x = firstStopX + gap * j;
              const above = crowded && j % 2 === 1;
              return (
                <g key={skill.id}>
                  {/* 이번 역(맨 위 역명판에 뜬 역): 노란 동그라미로 "지금 여기"를 표시 */}
                  {skill.id === currentId && <circle className="map-here" cx={x} cy={y} r={20} />}
                  {skill.isFocus && <circle className="map-focus" cx={x} cy={y} r={14} />}
                  <circle className={skill.isDone ? 'map-stop done' : 'map-stop'} cx={x} cy={y} r={8} />
                  <text className="map-stop-name" x={x} y={above ? y - 24 : y + 34} textAnchor="middle">
                    {skill.name}
                  </text>
                </g>
              );
            })}

            {/* 노선 끝의 행선지 표지: 모든 노선이 같은 x에서 끝나서 한 줄로 맞는다 */}
            <circle className="map-terminal" cx={endX} cy={y} r={5} />
            <text className="map-line-name" x={endX + 18} y={y + 5}>{line.label}</text>
          </g>
        );
      })}

      {/* 출발역: 노선들이 다발로 모여 나오는 환승역 (노선보다 위에 그린다) */}
      <rect className="map-hub" x={HUB_X - 11} y={hubTop} width={22} height={hubHeight} rx={11} />
    </svg>
  );
}
