'use client';

import { useState } from 'react';
import { lineColors, lineColorValue } from '@/data/categories';
import LineColorPicker from '@/components/LineColorPicker';

const NEW_LINE = '__new__';   // 분야 목록 맨 끝의 "+ 새 분야 만들기"

// lines: 기본 분야 + 직접 만든 분야, customLines: 직접 만든 분야만 (이미 쓴 노선 색을 알아내는 데 쓴다)
export default function SkillForm({ lines, customLines, onAdd }) {
  // Controlled Input 5개: 입력창의 주인은 state
  const [name, setName] = useState('');
  const [kind, setKind] = useState('');
  const [category, setCategory] = useState('frontend');
  const [hours, setHours] = useState('');
  const [prereq, setPrereq] = useState('');     // 먼저 알면 좋은 것 (선택)
  // 새 분야를 만들 때만 쓰는 칸 2개
  const [lineName, setLineName] = useState('');
  const [lineColor, setLineColor] = useState('');   // 고르기 전에는 '' → 아직 안 쓴 첫 색을 쓴다

  // ----- 파생 데이터 -----
  // 골라 둔 분야가 사라졌으면(그 노선의 역을 모두 지움) 첫 분야를 고른 것으로 본다
  const selected = category === NEW_LINE || lines.some((line) => line.key === category)
    ? category
    : lines[0].key;
  const isNewLine = selected === NEW_LINE;

  // 노선 색('#RRGGBB'): 고르기 전에는 다른 분야가 아직 안 쓴 첫 추천 색
  const usedColors = customLines.map((line) => lineColorValue(line.color).toLowerCase());
  const chosenColor = lineColor
    || (lineColors.find((preset) => !usedColors.includes(preset.hex.toLowerCase())) ?? lineColors[0]).hex;

  const newLineName = lineName.trim();
  const sameNameLine = lines.find((line) => line.label === newLineName);   // 이미 있는 분야 이름인지

  // 이름과 종류가 모두 있어야 추가할 수 있다. 새 분야면 겹치지 않는 분야 이름도 있어야 한다
  const canSubmit = name.trim() !== '' && kind.trim() !== ''
    && (!isNewLine || (newLineName !== '' && !sameNameLine));

  function handleSubmit(e) {
    e.preventDefault();               // 페이지 새로고침(기본 동작) 막기
    if (!canSubmit) return;

    // 새 분야(노선): key는 Date.now()로 겹치지 않게 만든다
    const newLine = isNewLine
      ? { key: `line-${Date.now()}`, label: newLineName, color: chosenColor }
      : null;

    onAdd({
      name: name.trim(),
      kind: kind.trim(),
      category: newLine ? newLine.key : selected,
      hours: Number(hours),           // 입력값은 문자열 → 숫자로 바꾼다
      prereq: prereq.trim(),
      newLine,                        // 새 분야가 아니면 null
    });

    // 추가한 뒤 입력창 비우기
    setName('');
    setKind('');
    setHours('');
    setPrereq('');
    // 새 분야를 만들었으면, 다음 기술도 그 분야에 바로 넣을 수 있게 그 분야를 골라 둔다
    if (newLine) {
      setCategory(newLine.key);
      setLineName('');
      setLineColor('');
    }
  }

  return (
    <form className="skill-form" onSubmit={handleSubmit}>
      <h2>새 기술 추가</h2>
      <input
        type="text"
        name="name"
        aria-label="기술 이름"
        placeholder="기술 이름 (예: Vue)"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        name="kind"
        aria-label="종류"
        placeholder="종류 (예: 프레임워크)"
        value={kind}
        onChange={(e) => setKind(e.target.value)}
      />
      <select
        name="category"
        aria-label="분야"
        value={selected}
        onChange={(e) => setCategory(e.target.value)}
      >
        {lines.map((option) => (
          <option key={option.key} value={option.key}>{option.label}</option>
        ))}
        <option value={NEW_LINE}>+ 새 분야 만들기</option>
      </select>

      {/* 새 분야 만들기를 골랐을 때만: 분야 이름 + 노선 색 */}
      {isNewLine && (
        <div className="new-line">
          <input
            type="text"
            name="lineName"
            aria-label="새 분야 이름"
            placeholder="새 분야 이름 (예: 모바일)"
            value={lineName}
            onChange={(e) => setLineName(e.target.value)}
          />
          <LineColorPicker name="new-line-color" value={chosenColor} onChange={setLineColor} />
          {sameNameLine && (
            <p className="form-error" role="alert">
              ‘{sameNameLine.label}’ 분야는 이미 있어요. 분야 목록에서 골라 주세요.
            </p>
          )}
        </div>
      )}
      <input
        type="number"
        name="hours"
        aria-label="예상 공부 시간"
        placeholder="예상 공부 시간"
        min="0"
        step="1"
        value={hours}
        onChange={(e) => setHours(e.target.value)}
      />
      <input
        type="text"
        name="prereq"
        className="prereq-input"
        aria-label="먼저 알면 좋은 것"
        placeholder="먼저 알면 좋은 것 (선택, 예: JavaScript)"
        value={prereq}
        onChange={(e) => setPrereq(e.target.value)}
      />
      <button type="submit" disabled={!canSubmit}>추가</button>
    </form>
  );
}
