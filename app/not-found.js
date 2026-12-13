import Link from 'next/link';

export default function NotFound() {
  return (
    <main>
      <h1 className="page-title">찾는 페이지가 없어요</h1>
      <p className="page-sub">주소가 잘못되었거나 로드맵에 없는 기술이에요. 로드맵으로 돌아가서 다시 골라 보세요.</p>
      <Link href="/" className="back">← 로드맵으로 돌아가기</Link>
    </main>
  );
}
