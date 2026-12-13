# 💻 나의 개발 공부 로드맵

배우고 싶은 기술을 모아 두고, 익힌 기술을 하나씩 체크하는 Next.js(App Router · JavaScript) 프로젝트입니다.
「루나 카페 메뉴판」 실습(입문 ~ 3주차)에서 배운 내용을 다른 주제에 그대로 적용했습니다.

## 실행

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # 배포 전 점검
```

## 폴더 구조

```
my-dev-roadmap/
├─ app/
│  ├─ layout.js            # 공통 틀 + Header, metadata(default + template)
│  ├─ page.js              # / : async Server Component, await getSkills()
│  ├─ loading.js           # 기다리는 동안
│  ├─ error.js             # 오류가 났을 때 ('use client', retry)
│  ├─ not-found.js         # 없는 주소
│  ├─ icon.svg             # 파비콘
│  ├─ about/page.js        # /about
│  ├─ skills/[id]/page.js  # /skills/1 ... 동적 라우트 상세 페이지
│  └─ api/skills/route.js  # /api/skills?category=frontend
├─ components/
│  ├─ Header.js            # 로고 + Link 메뉴 + 테마 버튼
│  ├─ ThemeToggle.js       # 다크 ↔ 라이트 전환 ('use client')
│  ├─ RoadmapBoardNoSSR.js # dynamic(..., { ssr: false })
│  ├─ RoadmapBoard.js      # ★ skills state의 주인 (검색 · 탭 · 추가 · 삭제 · 저장 · 이번 역 고르기)
│  ├─ CurrentStation.js    # 첫 화면 역명판: 지금 집중하는 기술 = 이번 역 (없을 때 안내 포함)
│  ├─ StationSign.js       # 역명판 모양 (첫 화면 · 상세 페이지가 함께 씀, state 없음)
│  ├─ RoadmapStats.js      # 진행 상황 문장 + 노선도 + 범례 (파생 데이터: filter · reduce)
│  ├─ RouteMap.js          # 공부 노선도 SVG (데이터로 직접 그림)
│  ├─ SkillForm.js         # 추가 폼 (Controlled Input 5개 + 새 분야 만들기)
│  ├─ LineEditor.js        # 직접 만든 분야의 이름 · 색 바꾸기
│  ├─ LineColorPicker.js   # 노선 색 고르기 (새 분야 만들기 · 노선 편집이 함께 씀)
│  ├─ SkillCard.js         # 기술 한 줄 = 노선 위의 역 (Props + 조건부 렌더링)
│  └─ InterestMeter.js     # 관심도 막대 5개
├─ data/
│  ├─ skills.js            # 기술 8개
│  └─ categories.js        # 기본 분야 목록 { key, label } + 새 노선 색(lineColors) + lineClass()
└─ lib/
   ├─ skills.js            # getSkills() · getSkill(id) — 느린 서버 + 'use cache'
   └─ theme.js             # 테마 저장 키 + 깜빡임 방지 스크립트
```

## 기능과 강의 내용 연결

| 단계 | 기능 | 쓰인 개념 | 참고 실습 |
|---|---|---|---|
| 입문 | 기술 한 줄(역), 지금 집중 배지, 익힘 체크, 먼저 알면 좋은 것(있을 때만) | 컴포넌트 분리, Props 구조분해 · 기본값, `&&` · `? :` | 실습2~4 |
| 입문 | 데이터 배열 → 분야(노선)별 목록 | `map` + `key={skill.id}`, `{...skill}`, `filter`로 묶기 | 실습5 |
| 1주차 | 기술 이름 검색 (대소문자 구분 없이) | Controlled Input, `includes`, `trim`, `toLowerCase` | 실습10 |
| 1주차 | 분야 탭 (전체/프론트엔드/백엔드/데이터베이스/개발 도구/배포) | state 2개 + filter 체이닝, `'tab active'` | 실습11 |
| 2주차 | 익힘 버튼 → 위쪽 통계가 함께 바뀜 | State 끌어올리기, `onToggleDone` | 실습12 |
| 2주차 | 집중 버튼으로 지금 집중 지정 · 해제 | `map` + `{ ...skill, isFocus: !skill.isFocus }`, `onToggleFocus` | 실습13 |
| 2주차 | 관심도 칸을 눌러 변경 | `map` + `{ ...skill, interest: newInterest }` | 실습13 |
| 2주차 | 추가 폼(먼저 알면 좋은 것은 선택 입력) · 삭제 | `[...skills, newSkill]`, `filter`, `Date.now()`, `e.preventDefault()` | 실습12·13 |
| 2주차 | 전체 · 익힌 기술 · 달성률 · 남은 공부 시간 | 파생 데이터, `filter` → `reduce` | 실습13 |
| 2주차 | 역명판: 집중하는 기술이 이번 역, 여러 개면 골라 보기 → 노선도에도 같은 역 표시 | State 끌어올리기(`currentId`), 파생 데이터(`??`), `findIndex`로 이전 · 다음 역 | 실습12·13 |
| 2주차 | 새로고침해도 유지, 탭 제목에 `(3/8)` 표시 | 초기값 함수, `useEffect` 2개, `ssr: false` | 실습14 |
| 더 해 보기 | 추가 폼에서 새 분야(노선) 만들기: 이름 + 노선 색, 역이 0개가 되면 노선도 정리 | state 2개(`skills`, `customLines`) + 파생 데이터 `lines`, 라디오 버튼, `find` · `some`으로 이름 겹침 확인 | - |
| 더 해 보기 | 손잡이를 끌거나 방향키로 같은 노선 안에서 역 순서 바꾸기 | `filter`로 빼고 `slice` + 스프레드로 끼워 넣기, 포인터 이벤트(`setPointerCapture`), `elementFromPoint`, `data-*` 속성 | - |
| 3주차 | 공통 헤더, 소개 페이지 | `layout.js`, `Link` | 실습15 |
| 3주차 | 상세 페이지 `/skills/[id]`, 없는 번호는 404 | `await params`, `Number(id)`, `Suspense`, `notFound()` | 실습16 |
| 3주차 | `/api/skills?category=frontend` | Route Handler, `searchParams` | 실습17 |
| 3주차 | 1.5초 느린 서버, 로딩 · 오류 화면 | async Server Component, `loading.js`, `error.js` | 실습18 |
| 3주차 | 페이지별 탭 제목, 미리 만들기 | `metadata`, `generateMetadata`, `generateStaticParams`, `'use cache'` | 실습19 |

## 이름 짓기 규칙 (교안과 같게)

| 종류 | 규칙 | 이 프로젝트의 예 |
|---|---|---|
| 컴포넌트 | 대문자로 시작 | `SkillCard`, `RoadmapBoard`, `SkillDetailPage` |
| state | `[값, set값]` | `[skills, setSkills]`, `[keyword, setKeyword]` |
| 이벤트 핸들러 | `handle` + 이벤트 이름 | `handleSubmit` |
| Props로 내려주는 함수 | `on`으로 시작 | `onAdd`, `onRemove`, `onToggleDone`, `onToggleFocus`, `onChangeInterest` |
| 실제 구현 함수 | 동작을 설명하는 이름 | `addSkill`, `removeSkill`, `toggleDone`, `toggleFocus`, `changeInterest` |
| 데이터 함수 | `get` + 이름 | `getSkills()`, `getSkill(id)` |
| 상수 | 대문자 + 밑줄 | `STORAGE_KEY`, `LEVELS` |

## 디자인

**지하철 역명판과 노선도**를 바탕으로 했습니다. 분야 하나가 노선 하나, 기술 하나가 그 노선 위의 역 하나입니다.

- **역명판(첫 화면의 주인공)**: 지금 집중하는 기술이 "이번 역"입니다. 화면 끝까지 닿는 흰 띠 가운데에 역 이름을 아주 크게 쓰고, 양옆에 같은 노선의 이전 역 · 다음 역을 화살표와 함께 둡니다. 띠 아래쪽의 굵은 선은 승강장 벽처럼 그 노선의 색입니다. 집중하는 기술이 여러 개면 오른쪽 위에서 띄울 역을 고르고, 하나도 없으면 아직 안 익힌 첫 기술에 바로 집중할 수 있는 버튼을 보여 줍니다. 상세 페이지도 같은 역명판(`StationSign`)으로 시작하고, 이전 역 · 다음 역을 눌러 노선을 따라 이동할 수 있습니다.
- **역 카드**: 기술 하나는 흰 카드 하나입니다. 역 점은 카드 밖 노선 위에 두어 노선 모양을 유지하고, 카드 안은 [내용 | 관심도 | 조작] 세 칸이라 관심도와 버튼이 모든 카드에서 같은 세로줄에 맞습니다. 좁은 화면에서는 카드 안을 세 줄로 쌓습니다.
- **역**: 속이 채워진 역은 익힌 기술, 빈 역은 아직 배울 기술, 테두리가 한 겹 더 있는 역은 지금 집중하는 기술입니다.
- **노선**: 목록 왼쪽의 세로선이 같은 분야의 역들을 잇습니다. 첫 역에서 시작해 마지막 역(종착역)에서 끝납니다.
- **새 분야(노선)**: 추가 폼의 분야 목록 맨 끝 "+ 새 분야 만들기"를 고르면 점선 테두리 칸(아직 깔리지 않은 노선)에 분야 이름과 노선 색을 정합니다. 노선 색은 추천 5색(청록 · 하늘 · 올리브 · 갈색 · 회청, `data/categories.js`의 `lineColors`. 노랑은 "이번 역" 전용이라 뺐습니다) 중에서 고르거나, "직접 고르기"(`<input type="color">`)로 브라우저의 색 판(RGB · HEX)을 열어 아무 색이나 고릅니다. 색은 늘 `#RRGGBB`로 저장됩니다. 직접 만든 분야는 `localStorage`의 `my-dev-roadmap-lines`에 따로 저장되고, 역을 모두 지우면 노선도 함께 없어집니다. 목록의 분야 이름 오른쪽 "노선 편집"(`LineEditor`)에서 이름 · 색을 바꾸고, 색 고르기(`LineColorPicker`)는 새 분야 만들기와 함께 씁니다. 기술은 노선의 `key`로 이어져 있어서 이름 · 색만 바꿔도 목록 · 노선도 · 역명판이 함께 바뀝니다. 색은 `lineClass(line)` · `lineStyle(line)`이 정합니다. 기본 분야는 class `cat-{key}`, 직접 만든 분야는 class `cat-custom`에 style로 `--line-color`를 넣고, 다크 테마에서는 `color-mix`로 흰색을 조금 섞어 밝힙니다.
- **순서 바꾸기**: 줄 오른쪽 끝의 점 6개 손잡이를 끌면 같은 노선 안에서 역을 옮길 수 있습니다. 끄는 동안 옮기는 역은 흐려지고, 놓을 자리에 노선 색 선이 그어집니다. 다른 노선 위에서 놓으면 취소됩니다. 바꾼 순서는 목록 · 노선도 · 역명판의 이전 역/다음 역에 함께 반영되고 localStorage에 저장됩니다(상세 페이지는 서버 데이터라 처음 순서).
- **노선도**: `RouteMap`이 데이터로 SVG 노선도를 그립니다. 왼쪽 "출발" 환승역에서 노선들이 다발로 나란히 나온 뒤 45°로 갈라져 각자 달립니다. 마지막 역 뒤 점선(앞으로 더 깔 구간)은 오른쪽 행선지 표지까지 이어집니다. 판(카드) 없이 대합실 벽에 붙은 인쇄 지도처럼 놓고, 아래에 범례(익힘 · 아직 · 지금 집중 · 이번 역)를 둡니다. 분야 탭을 고르면 그 노선만 진하게 남고, 화면이 좁으면 지도만 옆으로 밀어서 봅니다.
- **진행 상황**: 역명판 아래 흰 판에 "8개 중 3개를 익혔어요"와 "남은 공부 175시간"을 양쪽에 두고(숫자만 굵게), 그 아래에 게이지와 퍼센트를 둡니다. 게이지는 지하철 문 위 노선 안내 전광판처럼 역(기술) 하나가 칸 하나이고, 노선도와 같은 순서로 놓입니다. 익힌 역의 칸은 그 노선 색으로 채우고 아직인 역은 노선 색을 옅게 칠해서, 분야마다 얼마나 왔는지도 함께 보입니다. 분야 탭을 고르면 다른 노선의 칸이 흐려지고, 스크린 리더에는 `role="progressbar"`로 "8개 중 3개 익힘, 38%"를 알려 줍니다.
- **색**: 기본은 주간 운행(라이트)으로, 차가운 회색 대합실 벽(`#E9EDF0`) 위에 흰 역명판을 둡니다. 다크는 야간 운행입니다. 노선 색은 분야를 구분할 때만 쓰고, 그 밖에는 노랑(`--here`) 하나만 "이번 역"을 표시하는 데 씁니다(역명판의 표지, 고른 집중 역, 노선도의 노란 동그라미). 모든 색은 `app/globals.css` 맨 위의 CSS 변수에 모여 있고, 요소에 `cat-frontend`처럼 분야 class를 붙이면 그 안에서 `--cat` 하나로 노선 색을 씁니다.
- **글꼴**: IBM Plex Sans KR 한 가족만 씁니다(`next/font/google`, `layout.js`). 크기는 13 / 15 / 17 / 22 / 36px 다섯 단계에, 역명판의 역 이름 하나만 화면 폭에 따라 44~84px로 크게 씁니다.
- **배치**: `main`을 [여백 | 내용 | 여백] 세 칸 grid로 나눠 내용은 가운데 960px 칸에 놓고, 역명판만 세 칸을 모두 차지해 화면 끝까지 닿게 합니다.
- **움직임**: 페이지가 열릴 때 노선도의 노선들이 출발역에서 차례로 한 번 그려지는 장면 하나만 둡니다. 그 밖에는 사람이 누른 결과만 움직입니다(익힘을 누르면 역이 채워지고, 탭을 고르면 다른 노선이 흐려짐). 운영체제에서 "움직임 줄이기"를 켜면 모두 꺼집니다.
- **모서리**: 조작 요소 `--radius-control`(6px), 판 `--radius-panel`(10px), 알약 모양(배지 · 탭 · 이번 역 표지)만 끝까지 둥글게.

## 다크 · 라이트 테마 전환

1. `<html data-theme="light">`의 값에 따라 CSS 변수 묶음(`:root` / `:root[data-theme='dark']`)이 바뀌고, 화면 전체 색이 한 번에 바뀝니다.
2. 버튼(`ThemeToggle`)은 `data-theme` 값을 뒤집고 localStorage에 저장만 합니다. 아이콘(☀️ / 🌙)은 CSS가 `data-theme`을 보고 골라서 보여 주므로 state가 필요 없습니다.
3. 새로고침할 때 서버가 만든 기본값(라이트)이 잠깐 보였다가 바뀌는 깜빡임을 막기 위해, `layout.js`의 `<head>`에 넣은 짧은 스크립트(`lib/theme.js`의 `themeScript`)가 화면이 그려지기 **전에** 저장된 테마를 적용합니다. 그래서 `<html>`에 `suppressHydrationWarning`을 붙였습니다.
   (Next.js 문서: `node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md`)

## 생각해 볼 점

- 익힘 여부, 지금 집중, 관심도, 직접 추가한 기술은 **내 브라우저의 localStorage**에만 저장됩니다.
  상세 페이지는 서버의 `data/skills.js`를 보고 만들기 때문에, 목록에서 바꾼 값이 아니라 처음 값이 보입니다.
- 직접 추가한 기술은 서버가 알 수 없으므로 "내가 추가" 배지를 달고 상세 링크를 걸지 않았습니다.
  근본적으로 해결하려면 서버 데이터베이스가 필요합니다.
