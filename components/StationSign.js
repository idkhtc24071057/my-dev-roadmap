import Link from 'next/link';
import { lineClass, lineStyle } from '@/data/categories';

// 역명판: 가운데에 이번 역 이름을 크게, 양옆에 같은 노선의 이전 역 · 다음 역을 둔다.
// 아래쪽 굵은 띠가 이 역이 속한 노선의 색이다.
// 화면에 그리기만 하는 컴포넌트라서 첫 화면(Client)과 상세 페이지(Server) 양쪽에서 함께 쓴다.
export default function StationSign({
  label,                 // 스크린 리더가 읽는 이 영역의 이름
  line,                  // 노선(분야) { key, label }
  skill,                 // 이번 역(기술)
  prev = null,           // 이전 역 (없으면 첫 역)
  next = null,           // 다음 역 (없으면 종착역)
  headingLevel = 'h2',   // 상세 페이지에서는 역 이름이 페이지 제목(h1)
  linkName = false,      // 첫 화면에서는 역 이름을 상세 페이지로 잇는다
  tag = '',              // 이름 위의 노란 표지 (예: 이번 역)
  aside = null,          // 오른쪽 위에 둘 것 (예: 다른 집중 역 고르기)
}) {
  const Heading = headingLevel;
  const canLink = linkName && !skill.isCustom;   // 직접 추가한 기술은 상세 페이지가 없다

  return (
    <section className={`sign-band ${lineClass(line)}`} style={lineStyle(line)} aria-label={label}>
      <div className="sign-inner">
        <div className="sign-top">
          <p className="sign-line">{line.label} 노선</p>
          {aside}
        </div>

        <div className="sign-main">
          <Neighbor skill={prev} dir="prev" />

          <div className="sign-current">
            {tag && <p className="sign-tag">{tag}</p>}
            <Heading className="sign-name">
              {canLink ? <Link href={`/skills/${skill.id}`}>{skill.name}</Link> : skill.name}
            </Heading>
            <p className="sign-kind">
              <span>{skill.kind}</span>
              <span>예상 {skill.hours.toLocaleString()}시간</span>
              {skill.isDone && <span>익힘</span>}
            </p>
          </div>

          <Neighbor skill={next} dir="next" />
        </div>
      </div>
    </section>
  );
}

// 양옆의 이웃 역: 방향 화살표 + 역 이름. 이웃이 없으면 첫 역 · 종착역이라고 알려 준다
function Neighbor({ skill, dir }) {
  const isPrev = dir === 'prev';

  if (!skill) {
    return (
      <div className={`sign-side ${dir} end`}>
        <span className="sign-dir">{isPrev ? '이 노선의 첫 역이에요' : '종착역이에요'}</span>
      </div>
    );
  }

  return (
    <div className={`sign-side ${dir}`}>
      <span className="sign-dir">{isPrev ? '이전 역' : '다음 역'}</span>
      <span className="sign-side-name">
        {isPrev && <Arrow dir="prev" />}
        {skill.isCustom ? skill.name : <Link href={`/skills/${skill.id}`}>{skill.name}</Link>}
        {!isPrev && <Arrow dir="next" />}
      </span>
    </div>
  );
}

function Arrow({ dir }) {
  return (
    <svg className="sign-arrow" viewBox="0 0 24 24" aria-hidden="true">
      <path d={dir === 'prev' ? 'M15 4 L7 12 L15 20' : 'M9 4 L17 12 L9 20'} />
    </svg>
  );
}
