import { IBM_Plex_Sans_KR } from 'next/font/google';
import './globals.css';
import Header from '@/components/Header';
import { DEFAULT_THEME, themeScript } from '@/lib/theme';

// 글꼴은 IBM Plex Sans KR 한 가족만 쓴다 (한글과 영어가 같은 목소리로 보이게)
// next/font가 빌드할 때 글꼴 파일을 내려받아 프로젝트 안에서 제공한다
const plex = IBM_Plex_Sans_KR({
  weight: ['400', '500', '700'],
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-plex',
});

export const metadata = {
  title: {
    default: '나의 개발 공부 로드맵',
    template: '%s | 개발 공부 로드맵',     // 하위 페이지 제목이 %s 자리에 들어간다
  },
  description: '배우고 싶은 기술을 모아 두고, 익힌 기술을 하나씩 체크하는 나만의 개발 공부 로드맵입니다.',
};

export default function RootLayout({ children }) {
  return (
    // suppressHydrationWarning: 인라인 스크립트가 data-theme을 미리 바꿔 두므로,
    // 서버가 만든 값(dark)과 달라도 경고하지 말고 브라우저의 값을 그대로 쓰라는 뜻
    <html lang="ko" className={plex.variable} data-theme={DEFAULT_THEME} suppressHydrationWarning>
      <head>
        {/* 저장된 테마를 화면이 그려지기 전에 적용 → 새로고침할 때 깜빡이지 않는다 */}
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
      </body>
    </html>
  );
}
