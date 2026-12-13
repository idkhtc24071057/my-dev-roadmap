// 테마 설정: app/layout.js(처음 적용)와 ThemeToggle(바꾸기)이 함께 쓴다
export const THEME_KEY = 'my-dev-roadmap-theme';
export const DEFAULT_THEME = 'light';   // 기본은 주간 운행: 대합실 벽에 붙은 인쇄 노선도처럼 밝게

// 화면이 그려지기 "전에" 실행되는 스크립트.
// 저장된 테마가 있으면 <html data-theme="...">에 먼저 넣어서, 새로고침할 때 색이 깜빡이지 않게 한다.
export const themeScript = `(function(){try{var t=localStorage.getItem("${THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.dataset.theme=t}catch(e){}})()`;
