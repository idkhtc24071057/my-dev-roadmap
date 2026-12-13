'use client';

export default function Error({ error, retry }) {
  return (
    <main>
      <h1 className="page-title">로드맵을 불러오지 못했어요</h1>
      <p className="page-sub">{error.message}</p>
      <button className="retry-btn" onClick={() => retry()}>다시 불러오기</button>
    </main>
  );
}
