import Link from 'next/link';
import ThemeToggle from '@/components/ThemeToggle';

export default function Header() {
  return (
    <header className="site-header">
      <Link href="/" className="logo">
        {/* 다섯 분야(노선)의 색을 이어 붙인 작은 선 */}
        <span className="logo-mark" aria-hidden="true" />
        개발 공부 로드맵
      </Link>
      <nav>
        <Link href="/">로드맵</Link>
        <Link href="/about">소개</Link>
        <ThemeToggle />
      </nav>
    </header>
  );
}
