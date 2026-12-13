import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import skills from '@/data/skills';
import categories from '@/data/categories';
import { getSkill, getSkills } from '@/lib/skills';
import StationSign from '@/components/StationSign';

const LEVELS = [1, 2, 3, 4, 5];

// 빌드할 때 미리 만들어 둘 주소 목록: /skills/1 ~ /skills/8
export function generateStaticParams() {
  return skills.map((skill) => ({ id: String(skill.id) }));
}

// 기술마다 다른 탭 제목
export async function generateMetadata({ params }) {
  const { id } = await params;
  const skill = await getSkill(id);
  return { title: skill ? skill.name : '없는 기술' };
}

export default function SkillDetailPage({ params }) {
  return (
    <main>
      <Link href="/" className="back">← 로드맵으로</Link>

      {/* 기다리는 동안 fallback을 먼저 보여준다 */}
      <Suspense fallback={<p className="loading">기술 정보를 불러오는 중이에요</p>}>
        <SkillDetail params={params} />
      </Suspense>
    </main>
  );
}

async function SkillDetail({ params }) {
  const { id } = await params;                     // 주소의 [id] 부분 (문자열)
  const skill = await getSkill(id);

  if (!skill) notFound();                          // 없는 번호 → 404 화면

  const category = categories.find((item) => item.key === skill.category);

  // 같은 노선(분야)의 역들 중에서 이 역의 앞뒤를 찾는다 → 역명판 양옆에 링크로 단다
  const allSkills = await getSkills();
  const stops = allSkills.filter((item) => item.category === skill.category);
  const index = stops.findIndex((item) => item.id === skill.id);

  return (
    // Suspense는 HTML 요소를 만들지 않으므로, 역명판과 안내문이 main 바로 아래에 놓인다
    <>
      <StationSign
        label={`${category.label} 노선의 ${skill.name} 역명판`}
        line={category}
        skill={skill}
        prev={stops[index - 1] ?? null}
        next={stops[index + 1] ?? null}
        headingLevel="h1"
        aside={skill.isFocus && <span className="badge">지금 집중</span>}
      />

      <article className="detail">
        <p className="desc">{skill.desc}</p>

        <dl className="detail-meta">
          <div>
            <dt>종류</dt>
            <dd>{skill.kind}</dd>
          </div>
          <div>
            <dt>예상 공부 시간</dt>
            <dd>{skill.hours}시간</dd>
          </div>
          <div>
            <dt>관심도</dt>
            <dd>
              <span className="meter" aria-label={`5점 중 ${skill.interest}점`}>
                {LEVELS.map((n) => (
                  <span key={n} className={n <= skill.interest ? 'meter-cell on' : 'meter-cell'} />
                ))}
              </span>
            </dd>
          </div>
          <div>
            <dt>먼저 알면 좋은 것</dt>
            <dd>{skill.prereq}</dd>
          </div>
        </dl>

        <a className="docs-link" href={skill.docs} target="_blank" rel="noreferrer">
          공식 문서 열기<span className="sr-only"> (새 탭에서 열림)</span>
        </a>

        <p className="note">
          목록에서 바꾼 익힘, 지금 집중, 관심도는 내 브라우저(localStorage)에만 저장돼서, 이 페이지에는 처음 값이 보여요.
        </p>
      </article>
    </>
  );
}
