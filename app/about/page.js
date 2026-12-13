export const metadata = {
  title: '소개',                         // → "소개 | 개발 공부 로드맵"
};

export default function About() {
  return (
    <main>
      <h1 className="page-title">로드맵 소개</h1>
      <p className="page-sub">배우고 싶은 기술을 모아 두고, 익힌 기술을 하나씩 체크하는 나만의 개발 공부 로드맵이에요.</p>

      <section className="panel">
        {/* 보는 법: 지도 범례처럼 실제 기호와 뜻을 짝지어 둔다 (첫 화면 범례와 같은 기호를 쓴다) */}
        <h2>보는 법</h2>
        <dl className="map-key">
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="key-line cat-frontend" /></span>노선</dt>
            <dd>분야 하나. 분야마다 색이 달라요.</dd>
          </div>
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="key-future" /></span>점선</dt>
            <dd>앞으로 더 깔 구간. 기술을 추가하면 여기에 역이 생겨요.</dd>
          </div>
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="legend-stop" /></span>빈 역</dt>
            <dd>아직 배울 기술</dd>
          </div>
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="legend-stop done" /></span>채워진 역</dt>
            <dd>익힌 기술</dd>
          </div>
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="legend-stop focus" /></span>겹테두리 역</dt>
            <dd>지금 집중하는 기술</dd>
          </div>
          <div>
            <dt><span className="key-mark" aria-hidden="true"><span className="legend-stop here" /></span>노란 동그라미</dt>
            <dd>맨 위 역명판에 띄운 기술</dd>
          </div>
        </dl>

        <p className="guide-note">
          맨 위 역명판에는 지금 집중하는 기술이 크게 뜨고, 양옆에 같은 노선의 이전 역과 다음 역이 붙어요.
          집중하는 기술이 여러 개면 역명판 오른쪽 위에서 바꿔 볼 수 있어요.
        </p>
        <p className="guide-note">
          검색창 아래 분야 탭을 고르면 노선도에서 그 노선만 진하게 남아요.
        </p>

        {/* 쓰는 순서를 짧은 노선으로: 역 모양이 그 단계의 상태와 같다 (빈 역 → 지금 집중 → 익힘) */}
        <h2>쓰는 순서</h2>
        <ol className="guide-route">
          <li className="guide-stop">
            <span className="guide-dot" aria-hidden="true" />
            <div>
              <h3>배우고 싶은 기술 추가</h3>
              <p>맨 아래 폼에 이름과 종류를 적으면, 고른 분야 노선의 끝에 새 역이 생겨요.</p>
            </div>
          </li>
          <li className="guide-stop">
            <span className="guide-dot focus" aria-hidden="true" />
            <div>
              <h3>지금 공부할 기술에 집중</h3>
              <p>목록에서 집중을 누르면 역에 테두리가 한 겹 생기고 맨 위 역명판에 올라가요. 여러 개를 같이 켜 둘 수도 있어요.</p>
            </div>
          </li>
          <li className="guide-stop">
            <span className="guide-dot done" aria-hidden="true" />
            <div>
              <h3>다 배웠으면 익힘</h3>
              <p>역이 노선 색으로 채워지고, 진행 게이지의 칸도 하나 채워지면서 남은 공부 시간이 그만큼 줄어요.</p>
            </div>
          </li>
        </ol>

        <p className="guide-note">
          원하는 분야가 없으면 추가 폼의 분야 목록에서 ‘+ 새 분야 만들기’를 고르고, 분야 이름과 노선 색을 정하면 돼요.
          노선 색은 추천 색에서 고르거나, ‘직접 고르기’를 눌러 색 판에서 아무 색이나 고를 수 있어요.
          기술을 추가하는 순간 새 노선이 깔리고, 그 노선의 역을 모두 지우면 노선도 함께 없어져요.
          직접 만든 분야는 목록의 분야 이름 오른쪽 ‘노선 편집’에서 이름과 색을 바꿀 수 있어요.
        </p>
        <p className="guide-note">
          역 순서는 줄 오른쪽 끝의 손잡이를 위아래로 끌어서 바꿔요. 같은 노선 안에서만 옮길 수 있고,
          손잡이를 고른 뒤 위아래 방향키로도 한 칸씩 옮길 수 있어요.
        </p>
        <p className="guide-note">
          관심도 막대는 얼마나 끌리는지 적어 두는 칸이에요. 다섯 칸을 다 채운 기술은 노선도 아래에 따로 모여요.
        </p>
        <p className="guide-note">
          바꾼 내용은 지금 쓰는 브라우저에만 저장돼요. 다른 기기나 다른 브라우저에서 열면 처음 상태로 보여요.
        </p>

        <h2>데이터 API</h2>
        <ul>
          <li><a href="/api/skills">/api/skills</a>: 전체 기술</li>
          <li><a href="/api/skills?category=frontend">/api/skills?category=frontend</a>: 프론트엔드만</li>
        </ul>
      </section>
    </main>
  );
}
