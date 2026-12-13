import { getSkills } from '@/lib/skills';
import RoadmapBoardNoSSR from '@/components/RoadmapBoardNoSSR';

export default async function Home() {
  const skills = await getSkills();        // 데이터가 올 때까지 기다린다

  return (
    <main>
      {/* 화면 맨 위는 역명판이 맡으므로, 페이지 제목은 스크린 리더만 읽는다 (헤더 로고와 같은 글자가 두 번 보이지 않게) */}
      <h1 className="sr-only">나의 개발 공부 로드맵</h1>
      <RoadmapBoardNoSSR initialSkills={skills} />
    </main>
  );
}
