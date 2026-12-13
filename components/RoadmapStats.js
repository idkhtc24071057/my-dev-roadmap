import RouteMap from '@/components/RouteMap';
import { lineClass, lineStyle } from '@/data/categories';

export default function RoadmapStats({ lines, skills, activeCategory, currentId }) {
  // 파생 데이터: 모두 skills로부터 계산한다 (state로 만들지 않는다)
  const doneSkills = skills.filter((skill) => skill.isDone);
  const percent = skills.length === 0
    ? 0
    : Math.round((doneSkills.length / skills.length) * 100);

  // 아직 못 익힌 기술들의 예상 공부 시간 합계: filter → reduce
  const remainHours = skills
    .filter((skill) => !skill.isDone)
    .reduce((sum, skill) => sum + skill.hours, 0);

  // 관심도 5점인 기술
  const topSkills = skills.filter((skill) => skill.interest === 5);

  // 게이지 칸: 역(기술) 하나 = 칸 하나. 노선(분야) 순서대로, 노선 안에서는 역 순서대로 → 노선도와 같은 순서
  const stations = lines.flatMap((line) =>
    skills
      .filter((skill) => skill.category === line.key)
      .map((skill) => ({ skill, line }))
  );

  // (기술이 하나도 없을 때의 안내는 맨 위 역명판이 맡는다)
  if (skills.length === 0) return null;

  const allDone = doneSkills.length === skills.length;

  return (
    <section className="overview" aria-label="공부 진행 상황">
      {/* 진행 상황 판: 문장 + 게이지 */}
      <div className="progress-panel">
        <div className="progress-head">
          <p className="progress-text">
            {allDone
              ? <><strong>{skills.length}개</strong>를 모두 익혔어요</>
              : <><strong>{skills.length}개 중 {doneSkills.length}개</strong>를 익혔어요</>}
          </p>
          {remainHours > 0 && (
            <p className="progress-remain">
              남은 공부 <strong>{remainHours.toLocaleString()}시간</strong>
            </p>
          )}
        </div>

        <div className="gauge-row">
          {/* 역이 많으면 칸 사이를 좁힌다 */}
          <div
            className={stations.length > 30 ? 'gauge dense' : 'gauge'}
            role="progressbar"
            aria-label="익힌 기술"
            aria-valuemin={0}
            aria-valuemax={skills.length}
            aria-valuenow={doneSkills.length}
            aria-valuetext={`${skills.length}개 중 ${doneSkills.length}개 익힘, ${percent}%`}
          >
            {stations.map(({ skill, line }) => {
              // 분야 탭을 고르면 노선도처럼 다른 노선의 칸은 흐리게
              const dimmed = activeCategory !== 'all' && activeCategory !== line.key;
              let className = `gauge-seg ${lineClass(line)}`;
              if (skill.isDone) className += ' done';
              if (dimmed) className += ' dimmed';
              return (
                <span
                  key={skill.id}
                  className={className}
                  style={lineStyle(line)}
                  title={skill.isDone ? `${skill.name} (익힘)` : skill.name}
                />
              );
            })}
          </div>
          <p className="gauge-percent" aria-hidden="true">{percent}%</p>
        </div>
      </div>

      {/* 노선도는 판(카드) 없이 벽에 붙은 지도처럼 놓는다. 화면이 좁으면 지도만 옆으로 밀어서 본다 */}
      <div className="map-scroll">
        <RouteMap lines={lines} skills={skills} activeCategory={activeCategory} currentId={currentId} />
      </div>

      <div className="map-foot">
        {/* 범례: 역 모양이 뜻하는 것 */}
        <ul className="map-legend">
          <li><span className="legend-stop done" aria-hidden="true" />익힘</li>
          <li><span className="legend-stop" aria-hidden="true" />아직</li>
          <li><span className="legend-stop focus" aria-hidden="true" />지금 집중</li>
          {currentId && <li><span className="legend-stop here" aria-hidden="true" />이번 역</li>}
        </ul>
        {topSkills.length > 0 && (
          <p className="progress-note">
            관심도 최고: {topSkills.map((skill) => skill.name).join(', ')}
          </p>
        )}
      </div>
    </section>
  );
}
