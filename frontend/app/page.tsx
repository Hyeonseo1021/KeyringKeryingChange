const profile = {
  name: "홍길동",
  role: "프론트엔드 개발자",
  phone: "010-1234-5678",
  email: "hello@example.com",
  website: "github.com/example",
};

const skills = [
  { name: "TypeScript", level: 85 },
  { name: "React", level: 80 },
  { name: "Next.js", level: 75 },
  { name: "Node.js", level: 60 },
];

const career = [
  {
    company: "키링 스튜디오",
    role: "프론트엔드 개발자",
    period: "2025.03 - 재직 중",
  },
];

const education = [
  {
    school: "OO대학교",
    detail: "학사 · 컴퓨터공학부 · 졸업",
    period: "2019.03 - 2025.02",
  },
];

const activities = [
  {
    category: "개인 프로젝트",
    title: "NFC 포트폴리오 키링",
    period: "2026.07 - 진행 중",
    description:
      "NFC 키링을 태그하면 개인 포트폴리오 페이지로 연결되는 서비스를 만들고 있습니다.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-indigo-50 via-white to-white py-10 px-4 sm:px-8">
      <main className="mx-auto flex max-w-4xl flex-col gap-6">
        {/* Profile header */}
        <section className="flex flex-col gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 sm:flex-row">
          <div className="flex h-40 w-full flex-col justify-end rounded-xl bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-400 p-4 text-white sm:w-40">
            <p className="text-lg font-semibold">{profile.name}</p>
            <p className="text-sm text-white/80">{profile.role}</p>
          </div>

          <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <h2 className="text-xs font-medium text-zinc-400">Contact</h2>
              <p className="mt-1 text-sm text-zinc-700">{profile.phone}</p>
              <p className="text-sm text-zinc-700">{profile.email}</p>
              <p className="text-sm text-zinc-700">{profile.website}</p>
            </div>

            <div>
              <h2 className="text-xs font-medium text-zinc-400">Skills</h2>
              <div className="mt-1 flex flex-col gap-2">
                {skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between text-xs text-zinc-500">
                      <span>{skill.name}</span>
                      <span>{skill.level}%</span>
                    </div>
                    <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-100">
                      <div
                        className="h-1.5 rounded-full bg-gradient-to-r from-indigo-400 to-purple-400"
                        style={{ width: `${skill.level}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Activities */}
        <section className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100">
          <h2 className="text-sm font-semibold text-zinc-900">
            활동 / 프로젝트
          </h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {activities.map((activity) => (
              <div
                key={activity.title}
                className="rounded-xl border border-zinc-100 bg-zinc-50/60 p-4"
              >
                <p className="text-xs font-medium text-indigo-500">
                  {activity.category}
                </p>
                <p className="mt-1 font-semibold text-zinc-900">
                  {activity.title}
                </p>
                <p className="text-xs text-zinc-400">{activity.period}</p>
                <p className="mt-2 text-sm text-zinc-600">
                  {activity.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Career & Education */}
        <section className="grid grid-cols-1 gap-6 rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-100 sm:grid-cols-2">
          <div>
            <h2 className="text-sm font-semibold text-zinc-900">경력</h2>
            <div className="mt-3 flex flex-col gap-3">
              {career.map((item) => (
                <div key={item.company} className="flex justify-between">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {item.company}
                    </p>
                    <p className="text-xs text-zinc-500">{item.role}</p>
                  </div>
                  <p className="text-xs text-zinc-400">{item.period}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-zinc-900">학력</h2>
            <div className="mt-3 flex flex-col gap-3">
              {education.map((item) => (
                <div key={item.school} className="flex justify-between">
                  <div>
                    <p className="text-sm font-medium text-zinc-900">
                      {item.school}
                    </p>
                    <p className="text-xs text-zinc-500">{item.detail}</p>
                  </div>
                  <p className="text-xs text-zinc-400">{item.period}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
