"use client";

import Link from "next/link";
import { useStoredData } from "@/app/lib/useStoredData";
import {
  PROFILE_STORAGE_KEY,
  HISTORY_STORAGE_KEY,
  defaultProfile,
  defaultHistory,
  type HistoryCategory,
} from "@/app/lib/mockCard";

const categories: HistoryCategory[] = ["프로젝트", "대외활동", "수상내역"];

function Field({
  label,
  value,
  onChange,
  textarea,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  textarea?: boolean;
}) {
  return (
    <label className="flex flex-col gap-1">
      <span className="text-xs font-medium text-zinc-500">{label}</span>
      {textarea ? (
        <textarea
          className="min-h-20 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-800 outline-none focus:border-zinc-400"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      ) : (
        <input
          className="rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-800 outline-none focus:border-zinc-400"
          value={value}
          onChange={(e) => onChange(e.target.value)}
        />
      )}
    </label>
  );
}

export default function EditPage() {
  const [profile, setProfile] = useStoredData(PROFILE_STORAGE_KEY, defaultProfile);
  const [history, setHistory] = useStoredData(HISTORY_STORAGE_KEY, defaultHistory);

  const updateSkill = (index: number, key: "name" | "level", value: string) => {
    setProfile((p) => ({
      ...p,
      skills: p.skills.map((s, i) =>
        i === index ? { ...s, [key]: key === "level" ? Number(value) || 0 : value } : s,
      ),
    }));
  };

  const removeSkill = (index: number) => {
    setProfile((p) => ({ ...p, skills: p.skills.filter((_, i) => i !== index) }));
  };

  const addSkill = () => {
    setProfile((p) => ({ ...p, skills: [...p.skills, { name: "", level: 50 }] }));
  };

  const updateHistoryItem = (
    id: string,
    key: "category" | "icon" | "title" | "subtitle" | "date",
    value: string,
  ) => {
    setHistory((items) =>
      items.map((item) => (item.id === id ? { ...item, [key]: value } : item)),
    );
  };

  const removeHistoryItem = (id: string) => {
    setHistory((items) => items.filter((item) => item.id !== id));
  };

  const addHistoryItem = () => {
    setHistory((items) => [
      ...items,
      {
        id: crypto.randomUUID(),
        category: "프로젝트",
        icon: "✨",
        title: "",
        subtitle: "",
        date: "",
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-zinc-50 px-4 py-6">
      <main className="mx-auto flex max-w-sm flex-col gap-6">
        <div className="flex items-center justify-between">
          <h1 className="text-lg font-semibold text-zinc-900">편집</h1>
          <div className="flex gap-2 text-xs font-medium">
            <Link href="/profile" className="rounded-full bg-zinc-900 px-3 py-1.5 text-white">
              프로필 보기
            </Link>
            <Link href="/history" className="rounded-full bg-zinc-100 px-3 py-1.5 text-zinc-600">
              이력 보기
            </Link>
          </div>
        </div>

        {/* Basic info */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-zinc-100">
          <p className="text-xs font-medium text-zinc-400">기본 정보</p>
          <Field label="이름" value={profile.name} onChange={(v) => setProfile((p) => ({ ...p, name: v }))} />
          <Field label="직함" value={profile.role} onChange={(v) => setProfile((p) => ({ ...p, role: v }))} />
          <Field label="회사/소속" value={profile.company} onChange={(v) => setProfile((p) => ({ ...p, company: v }))} />
          <Field
            label="사업 분야 (쉼표로 구분)"
            value={profile.businessType.join(", ")}
            onChange={(v) =>
              setProfile((p) => ({
                ...p,
                businessType: v
                  .split(",")
                  .map((t) => t.trim())
                  .filter(Boolean),
              }))
            }
          />
          <Field
            label="한줄 소개"
            value={profile.tagline}
            onChange={(v) => setProfile((p) => ({ ...p, tagline: v }))}
          />
          <Field
            label="자기소개"
            value={profile.intro}
            textarea
            onChange={(v) => setProfile((p) => ({ ...p, intro: v }))}
          />
        </div>

        {/* Contact */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-zinc-100">
          <p className="text-xs font-medium text-zinc-400">연락처</p>
          <Field label="휴대전화" value={profile.phone} onChange={(v) => setProfile((p) => ({ ...p, phone: v }))} />
          <Field label="사무실 전화" value={profile.officePhone} onChange={(v) => setProfile((p) => ({ ...p, officePhone: v }))} />
          <Field label="팩스" value={profile.fax} onChange={(v) => setProfile((p) => ({ ...p, fax: v }))} />
          <Field label="이메일" value={profile.email} onChange={(v) => setProfile((p) => ({ ...p, email: v }))} />
          <Field label="웹사이트" value={profile.website} onChange={(v) => setProfile((p) => ({ ...p, website: v }))} />
          <Field label="주소" value={profile.address} onChange={(v) => setProfile((p) => ({ ...p, address: v }))} />
        </div>

        {/* Skills */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-zinc-100">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400">Skills</p>
            <button onClick={addSkill} className="text-xs font-medium text-zinc-500">
              + 추가
            </button>
          </div>
          {profile.skills.map((skill, i) => (
            <div key={i} className="flex items-center gap-2">
              <input
                className="flex-1 rounded-lg border border-zinc-200 px-3 py-2 text-sm text-zinc-800 outline-none focus:border-zinc-400"
                placeholder="스킬명"
                value={skill.name}
                onChange={(e) => updateSkill(i, "name", e.target.value)}
              />
              <input
                type="number"
                min={0}
                max={100}
                className="w-16 rounded-lg border border-zinc-200 px-2 py-2 text-sm text-zinc-800 outline-none focus:border-zinc-400"
                value={skill.level}
                onChange={(e) => updateSkill(i, "level", e.target.value)}
              />
              <button onClick={() => removeSkill(i)} className="text-xs text-zinc-400">
                삭제
              </button>
            </div>
          ))}
        </div>

        {/* History */}
        <div className="flex flex-col gap-3 rounded-2xl bg-white p-5 ring-1 ring-zinc-100">
          <div className="flex items-center justify-between">
            <p className="text-xs font-medium text-zinc-400">이력</p>
            <button onClick={addHistoryItem} className="text-xs font-medium text-zinc-500">
              + 추가
            </button>
          </div>
          {history.map((item) => (
            <div key={item.id} className="flex flex-col gap-2 rounded-xl border border-zinc-100 p-3">
              <div className="flex items-center gap-2">
                <select
                  className="rounded-lg border border-zinc-200 px-2 py-1.5 text-xs text-zinc-700"
                  value={item.category}
                  onChange={(e) => updateHistoryItem(item.id, "category", e.target.value)}
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
                <input
                  className="w-14 rounded-lg border border-zinc-200 px-2 py-1.5 text-center text-sm outline-none focus:border-zinc-400"
                  value={item.icon}
                  onChange={(e) => updateHistoryItem(item.id, "icon", e.target.value)}
                />
                <button onClick={() => removeHistoryItem(item.id)} className="ml-auto text-xs text-zinc-400">
                  삭제
                </button>
              </div>
              <input
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="제목"
                value={item.title}
                onChange={(e) => updateHistoryItem(item.id, "title", e.target.value)}
              />
              <input
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="설명"
                value={item.subtitle}
                onChange={(e) => updateHistoryItem(item.id, "subtitle", e.target.value)}
              />
              <input
                className="rounded-lg border border-zinc-200 px-3 py-2 text-sm outline-none focus:border-zinc-400"
                placeholder="기간"
                value={item.date}
                onChange={(e) => updateHistoryItem(item.id, "date", e.target.value)}
              />
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
