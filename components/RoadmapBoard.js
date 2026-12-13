'use client';

import { useState, useEffect } from 'react';
import categories, { lineClass, lineStyle } from '@/data/categories';
import CurrentStation from '@/components/CurrentStation';
import RoadmapStats from '@/components/RoadmapStats';
import SkillForm from '@/components/SkillForm';
import SkillCard from '@/components/SkillCard';
import LineEditor from '@/components/LineEditor';

const STORAGE_KEY = 'my-dev-roadmap';
const LINES_KEY = 'my-dev-roadmap-lines';   // 직접 만든 분야(노선) 목록

// 끌어 놓을 자리 두 개가 같은지 (둘 다 없으면 같다고 본다)
function isSameTarget(a, b) {
  return a?.id === b?.id && a?.place === b?.place;
}

export default function RoadmapBoard({ initialSkills }) {
  const [keyword, setKeyword] = useState('');
  const [category, setCategory] = useState('all');
  // 역명판에 띄울 기술의 id. 집중하는 기술이 여러 개일 때 사용자가 고른다 (고르기 전에는 null)
  const [currentId, setCurrentId] = useState(null);
  // 끌어서 순서 바꾸기: 끄는 동안에만 값이 있다 → { id: 끄는 역, target: { id: 놓을 자리의 역, place: 'before' | 'after' } | null }
  const [drag, setDrag] = useState(null);
  // 이름 · 색을 바꾸는 중인 노선(직접 만든 분야)의 key. 편집 중이 아니면 null
  const [editingLine, setEditingLine] = useState(null);

  // ① 초기값 함수: 처음 한 번만 실행 → 저장된 목록이 있으면 불러오고, 없으면 서버에서 받은 목록
  const [skills, setSkills] = useState(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : initialSkills;
  });

  // 직접 만든 분야(노선): 기본 분야 뒤에 이어 붙는다. 저장된 것이 있으면 불러온다
  const [customLines, setCustomLines] = useState(() => {
    const saved = localStorage.getItem(LINES_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  // 전체 분야 목록(파생 데이터): 탭 · 노선도 · 목록 · 추가 폼이 모두 이 목록을 쓴다
  const lines = [...categories, ...customLines];
  // 탭 목록: '전체' + 분야 목록 (스프레드로 이어 붙이기)
  const categoryTabs = [{ key: 'all', label: '전체' }, ...lines];

  const doneCount = skills.filter((skill) => skill.isDone).length;

  // 이번 역(파생 데이터): 고른 기술이 아직 집중 중이면 그 기술, 아니면 집중하는 기술 중 첫 번째.
  // 집중을 해제해서 고른 기술이 목록에서 빠져도 알아서 다음 기술로 넘어간다
  const focusSkills = skills.filter((skill) => skill.isFocus);
  const current = focusSkills.find((skill) => skill.id === currentId) ?? focusSkills[0] ?? null;

  // ② skills가 바뀔 때마다 localStorage에 저장
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(skills));
  }, [skills]);

  // 직접 만든 분야도 바뀔 때마다 저장
  useEffect(() => {
    localStorage.setItem(LINES_KEY, JSON.stringify(customLines));
  }, [customLines]);

  // ③ 익힌 기술 수가 바뀔 때마다 브라우저 탭 제목 변경
  useEffect(() => {
    document.title = `(${doneCount}/${skills.length}) 나의 개발 공부 로드맵`;
  }, [doneCount, skills.length]);

  // 파생 데이터: state 2개(category, keyword)로부터 계산
  // 기술 이름은 영어라서 대소문자를 맞춰 비교한다 (react로 검색해도 React가 나오게)
  const search = keyword.trim().toLowerCase();
  const filtered = skills
    .filter((skill) => category === 'all' || skill.category === category)
    .filter((skill) => skill.name.toLowerCase().includes(search));

  // 화면에 그릴 때만 분야(노선)별로 묶는다. 저장된 skills 배열의 순서는 그대로다.
  const groups = lines
    .map((item) => ({
      ...item,
      skills: filtered.filter((skill) => skill.category === item.key),
    }))
    .filter((group) => group.skills.length > 0);

  // 직접 만든 분야인지 (기본 분야는 편집 · 자동 정리 대상이 아니다)
  function isCustomLine(key) {
    return customLines.some((line) => line.key === key);
  }

  // 노선 편집 저장: 그 노선만 새 객체로 바꾼 새 배열 (toggleDone과 같은 방식)
  // 기술들은 노선의 key로 이어져 있으므로, 이름 · 색만 바꾸면 목록 · 노선도 · 역명판이 함께 바뀐다
  function updateLine(key, changes) {
    setCustomLines(
      customLines.map((line) => (line.key === key ? { ...line, ...changes } : line))
    );
    setEditingLine(null);
  }

  // 공부할 것 ↔ 익힘: 그 항목만 새 객체로 바꾼 새 배열
  function toggleDone(id) {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, isDone: !skill.isDone } : skill
      )
    );
  }

  // 지금 집중 ↔ 해제: toggleDone과 같은 방식 (그 항목만 새 객체로 바꾼 새 배열)
  function toggleFocus(id) {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, isFocus: !skill.isFocus } : skill
      )
    );
  }

  // 관심도 변경: 누른 칸의 위치(newInterest)로 바꾼다
  function changeInterest(id, newInterest) {
    setSkills(
      skills.map((skill) =>
        skill.id === id ? { ...skill, interest: newInterest } : skill
      )
    );
  }

  // 새 기술 추가: id는 Date.now()로 겹치지 않게 만든다 (이벤트 핸들러 안에서 호출)
  // 폼에서 새 분야를 만들었으면(form.newLine) 그 분야(노선)를 먼저 깔고, 기술을 그 노선의 첫 역으로 넣는다
  function addSkill(form) {
    if (form.newLine) {
      setCustomLines([...customLines, form.newLine]);
    }

    const newSkill = {
      id: Date.now(),
      emoji: '📌',
      name: form.name,
      kind: form.kind,
      category: form.category,
      hours: form.hours,
      interest: 3,
      isDone: false,
      isFocus: false,
      isCustom: true,          // 직접 추가한 기술 → "내가 추가" 배지, 상세 링크 없음
      prereq: form.prereq,     // 비어 있으면 화면에 표시하지 않는다
      docs: '',
      desc: '',
    };
    setSkills([...skills, newSkill]);
  }

  function removeSkill(id) {
    const removed = skills.find((skill) => skill.id === id);
    const rest = skills.filter((skill) => skill.id !== id);
    setSkills(rest);

    // 직접 만든 분야에 역이 하나도 안 남으면 그 노선도 함께 없앤다 (기본 분야는 그대로 둔다)
    const lineKey = removed.category;
    if (isCustomLine(lineKey) && !rest.some((skill) => skill.category === lineKey)) {
      setCustomLines(customLines.filter((line) => line.key !== lineKey));
      if (category === lineKey) setCategory('all');   // 보고 있던 탭이 사라지면 '전체'로
    }
  }

  // 순서 바꾸기: 옮길 역을 빼낸 새 배열에서, 기준 역의 앞(before)이나 뒤(after)에 끼워 넣는다.
  // 목록 · 노선도 · 역명판이 모두 skills 배열의 순서로 그려지므로 한 번에 함께 바뀐다
  function moveSkill(id, targetId, place) {
    if (id === targetId) return;
    const moving = skills.find((skill) => skill.id === id);
    const rest = skills.filter((skill) => skill.id !== id);
    const targetIndex = rest.findIndex((skill) => skill.id === targetId);
    const insertAt = place === 'before' ? targetIndex : targetIndex + 1;
    setSkills([...rest.slice(0, insertAt), moving, ...rest.slice(insertAt)]);
  }

  // 방향키로 한 칸씩: 화면에 보이는 같은 노선의 바로 위(-1) · 아래(+1) 역을 기준으로 옮긴다
  function stepSkill(lineSkills, id, step) {
    const index = lineSkills.findIndex((skill) => skill.id === id);
    const target = lineSkills[index + step];
    if (!target) return;           // 첫 역에서 위로, 마지막 역에서 아래로는 못 간다
    moveSkill(id, target.id, step < 0 ? 'before' : 'after');
  }

  // 끄는 동안 각 역이 어떻게 보일지: 끌리는 역은 흐리게, 놓을 자리의 역에는 위나 아래에 선
  function dragStateOf(id) {
    if (!drag) return null;
    if (drag.id === id) return 'dragging';
    if (drag.target?.id === id) return `drop-${drag.target.place}`;
    return null;
  }

  return (
    <>
      {/* 맨 위 역명판: 지금 집중하는 기술이 이번 역 */}
      <CurrentStation
        lines={lines}
        skills={skills}
        focusSkills={focusSkills}
        current={current}
        onSelectStation={(id) => setCurrentId(id)}
        onToggleFocus={toggleFocus}
      />

      {/* 지금 고른 분야 탭도 넘겨서, 노선도에서 그 노선만 진하게 보이게 한다.
          이번 역 id도 넘겨서, 노선도에 같은 역을 노란 동그라미로 표시한다 */}
      <RoadmapStats lines={lines} skills={skills} activeCategory={category} currentId={current?.id} />

      <div className="toolbar">
        <input
          className="search"
          type="text"
          name="keyword"
          aria-label="기술 이름 검색"
          placeholder="기술 이름으로 검색 (예: react)"
          value={keyword}
          onChange={(e) => setKeyword(e.target.value)}
        />

        <div className="tabs" role="group" aria-label="분야">
          {categoryTabs.map((tab) => (
            <button
              key={tab.key}
              className={`tab ${tab.key === 'all' ? '' : lineClass(tab)}${category === tab.key ? ' active' : ''}`}
              style={lineStyle(tab)}
              aria-pressed={category === tab.key}
              onClick={() => setCategory(tab.key)}
            >
              {/* 분야 탭에는 그 노선의 색 막대를 붙인다 */}
              {tab.key !== 'all' && <span className="tab-line" aria-hidden="true" />}
              {tab.label}
            </button>
          ))}
        </div>

        <p className="result-count">검색 결과 {filtered.length}개</p>
      </div>

      {groups.length === 0 ? (
        <p className="empty">조건에 맞는 기술이 없어요. 검색어를 바꾸거나 다른 분야를 골라 보세요.</p>
      ) : (
        <div className="lines">
          {/* 손잡이를 고르면 스크린 리더가 읽어 주는 사용법 */}
          <p id="move-hint" className="sr-only">끌어서 옮기거나, 위아래 방향키로 같은 노선 안에서 순서를 바꿀 수 있어요.</p>
          {groups.map((group) => (
            // 분야 하나 = 노선 하나. 왼쪽 세로선이 역(기술)들을 잇는다
            // 직접 만든 분야는 style로 고른 색을 넣고, 안쪽 역 카드들이 이 값을 물려받는다
            <section
              key={group.key}
              className={`line ${lineClass(group)}`}
              style={lineStyle(group)}
              aria-labelledby={`line-${group.key}`}
            >
              <div className="line-head">
                <h2 id={`line-${group.key}`} className="line-name">
                  {group.label}
                  <span className="line-count">
                    {group.skills.length}개 중 {group.skills.filter((skill) => skill.isDone).length}개 익힘
                  </span>
                </h2>
                {/* 직접 만든 분야만 이름 · 색을 바꿀 수 있다 */}
                {isCustomLine(group.key) && editingLine !== group.key && (
                  <button
                    type="button"
                    className="line-edit-btn"
                    aria-label={`${group.label} 노선 편집`}
                    onClick={() => setEditingLine(group.key)}
                  >
                    노선 편집
                  </button>
                )}
              </div>
              {editingLine === group.key && (
                <LineEditor
                  line={group}
                  lines={lines}
                  onSave={(changes) => updateLine(group.key, changes)}
                  onCancel={() => setEditingLine(null)}
                />
              )}
              <ul className="stations">
                {group.skills.map((skill) => (
                  <SkillCard
                    key={skill.id}
                    {...skill}
                    lineClass={lineClass(group)}
                    onToggleDone={() => toggleDone(skill.id)}
                    onToggleFocus={() => toggleFocus(skill.id)}
                    onChangeInterest={(newInterest) => changeInterest(skill.id, newInterest)}
                    onRemove={() => removeSkill(skill.id)}
                    dragState={dragStateOf(skill.id)}
                    onMoveStart={() => setDrag({ id: skill.id, target: null })}
                    onMoveOver={(target) => {
                      // 포인터가 움직일 때마다 불리므로, 같은 자리면 이전 값을 그대로 돌려줘서 다시 그리지 않는다
                      setDrag((prev) => (isSameTarget(prev?.target, target) ? prev : { id: skill.id, target }));
                    }}
                    onMoveEnd={(target) => {
                      if (target) moveSkill(skill.id, target.id, target.place);
                      setDrag(null);
                    }}
                    onMoveStep={(step) => stepSkill(group.skills, skill.id, step)}
                  />
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}

      <SkillForm lines={lines} customLines={customLines} onAdd={addSkill} />
    </>
  );
}
