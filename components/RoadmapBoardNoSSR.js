'use client';

import dynamic from 'next/dynamic';

// ssr: false → 이 컴포넌트는 서버에서 그리지 않고 브라우저에서만 그린다 (localStorage 사용)
const RoadmapBoard = dynamic(() => import('@/components/RoadmapBoard'), {
  ssr: false,
  loading: () => <p className="empty">로드맵을 불러오는 중...</p>,
});

export default function RoadmapBoardNoSSR({ initialSkills }) {
  return <RoadmapBoard initialSkills={initialSkills} />;
}
