'use client';

import { useState } from 'react';
import LineColorPicker from '@/components/LineColorPicker';
import { lineColorValue } from '@/data/categories';

// 직접 만든 분야(노선)의 이름 · 색 바꾸기.
// 열릴 때의 값으로 시작하고, '저장'을 눌러야 부모(RoadmapBoard)에 알린다. Esc나 '취소'로 닫는다
export default function LineEditor({ line, lines, onSave, onCancel }) {
  const [label, setLabel] = useState(line.label);
  const [color, setColor] = useState(lineColorValue(line.color));   // 늘 '#RRGGBB'

  // 파생 데이터: 자기 자신을 뺀 다른 분야와 이름이 겹치는지
  const newLabel = label.trim();
  const sameNameLine = lines.find((item) => item.key !== line.key && item.label === newLabel);
  const canSave = newLabel !== '' && !sameNameLine;

  function handleSubmit(e) {
    e.preventDefault();
    if (!canSave) return;
    onSave({ label: newLabel, color });
  }

  function handleKeyDown(e) {
    if (e.key === 'Escape') onCancel();
  }

  return (
    <form className="line-editor" onSubmit={handleSubmit} onKeyDown={handleKeyDown}>
      <input
        className="line-editor-name"
        type="text"
        name="lineLabel"
        aria-label="분야 이름"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        autoFocus
      />
      <LineColorPicker name={`line-color-${line.key}`} value={color} onChange={setColor} />
      <div className="line-editor-actions">
        <button type="submit" className="line-save" disabled={!canSave}>저장</button>
        <button type="button" className="line-cancel" onClick={onCancel}>취소</button>
      </div>
      {sameNameLine && (
        <p className="form-error" role="alert">
          ‘{sameNameLine.label}’ 분야는 이미 있어요. 다른 이름을 적어 주세요.
        </p>
      )}
    </form>
  );
}
