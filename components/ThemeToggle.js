'use client';

import { THEME_KEY } from '@/lib/theme';

// 테마는 <html data-theme="dark | light"> 값으로 정해진다.
// 처음 값은 layout.js의 인라인 스크립트가 넣어 두고, 이 버튼은 그 값을 뒤집어 저장만 한다.
// 아이콘과 설명 글자는 CSS가 data-theme을 보고 하나만 보여 주므로 state가 필요 없다.
// (서버와 브라우저가 똑같은 HTML을 그리므로 hydration 오류도 없다)
export default function ThemeToggle() {
  function toggleTheme() {
    const html = document.documentElement;
    const next = html.dataset.theme === 'light' ? 'dark' : 'light';
    html.dataset.theme = next;              // CSS 변수 값이 바뀌어 화면 색이 한 번에 바뀐다
    localStorage.setItem(THEME_KEY, next);  // 새로고침해도 유지
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="show-in-dark">
        <span aria-hidden="true">☀️</span>
        <span className="sr-only">라이트 테마로 바꾸기</span>
      </span>
      <span className="show-in-light">
        <span aria-hidden="true">🌙</span>
        <span className="sr-only">다크 테마로 바꾸기</span>
      </span>
    </button>
  );
}
