import skills from '@/data/skills';

// 실제 서비스라면 여기서 DB나 외부 API를 호출한다.
// 연습을 위해 "느린 서버"를 흉내 낸다.
function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function getSkills() {
  'use cache';                // 결과를 캐시 → 다음부터는 기다리지 않는다
  await delay(1500);          // 1.5초 걸리는 척
  return skills;
}

export async function getSkill(id) {
  'use cache';
  await delay(1000);
  return skills.find((skill) => skill.id === Number(id));
}
