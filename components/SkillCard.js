import Link from 'next/link';
import InterestMeter from '@/components/InterestMeter';

// 포인터 아래에 있는 역(li)을 찾는다. 같은 노선의 다른 역일 때만 놓을 자리로 인정한다.
// 그 역의 위쪽 절반이면 앞(before), 아래쪽 절반이면 뒤(after)
function findDropTarget(x, y, id, category) {
  const row = document.elementFromPoint(x, y)?.closest('.station');
  if (!row || row.dataset.line !== category) return null;
  const targetId = Number(row.dataset.id);
  if (targetId === id) return null;
  const rect = row.getBoundingClientRect();
  return { id: targetId, place: y < rect.top + rect.height / 2 ? 'before' : 'after' };
}

// 끄는 중에 화면 위 · 아래 끝에 가까워지면 조금씩 스크롤한다 (긴 노선에서도 끝까지 옮길 수 있게)
function autoScroll(y) {
  const EDGE = 64;
  if (y < EDGE) window.scrollBy(0, -12);
  else if (y > window.innerHeight - EDGE) window.scrollBy(0, 12);
}

// 기술 하나 = 노선 위의 역 하나.
// 왼쪽 점이 역: 익힌 기술은 노선 색으로 채워지고, 지금 집중하는 기술은 테두리가 하나 더 생긴다
export default function SkillCard({
  id, name, kind, category, hours = 0,
  prereq = '',
  interest = 0,
  isDone = false,
  isFocus = false,
  isCustom = false,
  onToggleDone,
  onToggleFocus,
  onChangeInterest,
  onRemove,
  lineClass,             // 노선 색 class (예: cat-frontend). 직접 만든 분야는 고른 색
  dragState = null,      // 끄는 중일 때: 'dragging' | 'drop-before' | 'drop-after'
  onMoveStart,
  onMoveOver,
  onMoveEnd,
  onMoveStep,
}) {
  let className = isDone ? `station ${lineClass} done` : `station ${lineClass}`;
  if (dragState) className += ` ${dragState}`;

  // ----- 끌어서 순서 바꾸기 (오른쪽 끝 손잡이) -----
  // 포인터 이벤트 하나로 마우스와 터치를 함께 처리한다
  function handlePointerDown(e) {
    if (e.button !== 0) return;                          // 왼쪽 버튼(또는 손가락)만
    e.preventDefault();                                  // 끄는 동안 글자가 선택되지 않게
    e.currentTarget.setPointerCapture(e.pointerId);      // 손잡이 밖으로 나가도 계속 이벤트를 받는다
    onMoveStart();
  }

  function handlePointerMove(e) {
    if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;   // 누르고 있을 때만
    autoScroll(e.clientY);
    onMoveOver(findDropTarget(e.clientX, e.clientY, id, category));
  }

  // 놓은 자리가 같은 노선의 역 위면 옮기고, 아니면(null) 취소
  function handlePointerUp(e) {
    onMoveEnd(findDropTarget(e.clientX, e.clientY, id, category));
  }

  // 키보드: 손잡이를 고른 뒤 위 · 아래 방향키로 한 칸씩
  function handleKeyDown(e) {
    if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
    e.preventDefault();                                  // 화면이 스크롤되지 않게
    const handle = e.currentTarget;
    onMoveStep(e.key === 'ArrowUp' ? -1 : 1);
    requestAnimationFrame(() => handle.focus());         // 줄이 옮겨져도 손잡이에 포커스를 그대로 둔다
  }

  return (
    // data-id · data-line: 끄는 동안 포인터 아래의 역이 어느 노선의 몇 번 기술인지 알아내는 데 쓴다
    <li className={className} data-id={id} data-line={category}>
      <span className={isFocus ? 'station-dot focus' : 'station-dot'} aria-hidden="true" />

      {/* 흰 카드: 역(점)은 카드 밖 노선 위에 두고, 기술 내용은 카드 안에 [내용 | 관심도 | 조작] 세 칸으로 */}
      <div className="station-card">
        <div className="station-body">
          <div className="station-head">
            <h3 className="station-name">
              {/* 직접 추가한 기술은 서버 데이터에 없으므로 상세 페이지 링크를 걸지 않는다 */}
              {isCustom ? name : <Link href={`/skills/${id}`}>{name}</Link>}
            </h3>
            {isFocus && <span className="badge">지금 집중</span>}
            {isCustom && <span className="badge custom">내가 추가</span>}
          </div>

          <p className="station-meta">
            <span>{kind}</span>
            <span className="hours">예상 {hours.toLocaleString()}시간</span>
          </p>

          {/* 먼저 알면 좋은 것: 내용이 있을 때만 보여 준다 */}
          {prereq && (
            <p className="prereq">
              <span className="prereq-label">먼저 알면 좋은 것</span>
              {prereq}
            </p>
          )}
        </div>

        {/* 관심도: 글자 길이와 상관없이 모든 카드에서 같은 자리에 오도록 따로 한 칸 */}
        <InterestMeter interest={interest} onChangeInterest={onChangeInterest} />

        <div className="station-controls">
          {/* 지금 집중: 누를 때마다 지정 ↔ 해제. 켜지면 역에 테두리가 한 겹 더 생긴다 */}
          <button
            className={isFocus ? 'focus-btn on' : 'focus-btn'}
            aria-pressed={isFocus}
            onClick={onToggleFocus}
          >
            <span className="focus-icon" aria-hidden="true" />
            집중
          </button>

          {/* 체크박스처럼 동작하는 버튼: 누를 때마다 익힘 ↔ 아직 */}
          <button
            className={isDone ? 'done-btn done' : 'done-btn'}
            aria-pressed={isDone}
            onClick={onToggleDone}
          >
            <span className="check" aria-hidden="true" />
            익힘
          </button>

          <button className="remove" onClick={onRemove} aria-label={`${name} 삭제`}>
            삭제
          </button>

          {/* 순서 바꾸기 손잡이: 누른 채로 위아래로 끌거나, 고른 뒤 방향키 */}
          <button
            type="button"
            className="move-handle"
            aria-label={`${name} 순서 바꾸기`}
            aria-describedby="move-hint"
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerCancel={() => onMoveEnd(null)}
            onKeyDown={handleKeyDown}
          >
            <span className="grip" aria-hidden="true" />
          </button>
        </div>
      </div>
    </li>
  );
}
