import skills from '@/data/skills';

// GET /api/skills                   → 전체 기술
// GET /api/skills?category=frontend → 프론트엔드만
export async function GET(request) {
  const category = request.nextUrl.searchParams.get('category');

  const result = category
    ? skills.filter((skill) => skill.category === category)
    : skills;

  return Response.json(result);
}
