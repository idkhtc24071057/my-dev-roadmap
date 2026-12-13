import StationSign from '@/components/StationSign';

// 첫 화면 맨 위의 역명판: 지금 집중하는 기술이 "이번 역"이다.
// 화면에 그리기만 하고, 무엇을 보여 줄지(current)는 부모(RoadmapBoard)가 정해서 내려 준다.
// lines: 기본 분야 + 직접 만든 분야 (이번 역이 직접 만든 분야에 있을 수도 있다)
export default function CurrentStation({ lines, skills, focusSkills, current, onSelectStation, onToggleFocus }) {
  // 이번 역이 없을 때: 상황에 맞는 안내와, 할 수 있는 다음 행동을 보여 준다
  if (!current) {
    const candidate = skills.find((skill) => !skill.isDone);   // 아직 안 익힌 첫 기술

    let title = '지금 집중하는 기술이 없어요';
    let guide = '공부할 기술 하나를 골라 이번 역으로 정해 보세요.';
    if (skills.length === 0) {
      title = '아직 등록한 기술이 없어요';
      guide = '맨 아래에서 첫 기술을 추가해 보세요.';
    } else if (!candidate) {
      title = '모든 역을 지났어요';
      guide = '맨 아래에서 새 기술을 추가해 노선을 이어 보세요.';
    }

    return (
      <section className="sign-band empty" aria-label="이번 역">
        <div className="sign-inner">
          <p className="sign-empty-title">{title}</p>
          <p className="sign-empty-guide">{guide}</p>
          {candidate && (
            <button type="button" className="sign-action" onClick={() => onToggleFocus(candidate.id)}>
              {candidate.name}에 집중
            </button>
          )}
        </div>
      </section>
    );
  }

  // 같은 노선(분야)의 역들 중에서 이번 역의 앞뒤를 찾는다
  const line = lines.find((item) => item.key === current.category);
  const stops = skills.filter((skill) => skill.category === current.category);
  const index = stops.findIndex((skill) => skill.id === current.id);

  return (
    <StationSign
      label="이번 역"
      line={line}
      skill={current}
      prev={stops[index - 1] ?? null}
      next={stops[index + 1] ?? null}
      linkName
      tag="이번 역"
      aside={
        // 집중하는 기술이 여러 개면 어느 역을 역명판에 띄울지 고른다
        focusSkills.length > 1 && (
          <div className="sign-switch" role="group" aria-label="역명판에 띄울 집중 기술">
            <span className="sign-switch-label">지금 집중 {focusSkills.length}개</span>
            {focusSkills.map((skill) => (
              <button
                key={skill.id}
                type="button"
                className={skill.id === current.id ? 'switch-btn on' : 'switch-btn'}
                aria-pressed={skill.id === current.id}
                onClick={() => onSelectStation(skill.id)}
              >
                {skill.name}
              </button>
            ))}
          </div>
        )
      }
    />
  );
}
