"use client";

import Link from "next/link";
import { useState } from "react";
import BottomNav from "@/app/components/BottomNav";
import { contactIcons } from "@/app/components/ContactIcons";
import { useStoredData } from "@/app/lib/useStoredData";
import { PROFILE_STORAGE_KEY, defaultProfile } from "@/app/lib/mockCard";

export default function ProfilePage() {
  const [profile] = useStoredData(PROFILE_STORAGE_KEY, defaultProfile);
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // clipboard not available, ignore
    }
  };

  const contactRows = [
    { label: "전화", value: profile.phone, href: `tel:${profile.phone}` },
    { label: "이메일", value: profile.email, href: `mailto:${profile.email}` },
    { label: "웹사이트", value: profile.website, href: `https://${profile.website}` },
  ];

  return (
    <div className="min-h-screen bg-white pb-24">
      <main className="mx-auto flex max-w-sm flex-col gap-6 px-4 pt-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-zinc-900">프로필</p>
          <div className="flex items-center gap-3 text-xs text-zinc-500">
            <span className="rounded-full bg-zinc-100 px-2 py-1">NFC ))</span>
            <button
              onClick={handleShare}
              className="rounded-full bg-zinc-100 px-2 py-1"
            >
              {copied ? "복사됨" : "공유"}
            </button>
          </div>
        </div>

        {/* Hero card */}
        <section className="rounded-2xl bg-zinc-950 p-5 text-white">
          <div className="flex items-center gap-4">
            <div className="h-16 w-16 shrink-0 rounded-xl bg-gradient-to-br from-zinc-500 to-zinc-800" />
            <div>
              <p className="text-lg font-semibold">{profile.name}</p>
              <p className="text-sm text-zinc-300">{profile.role}</p>
            </div>
          </div>
          <p className="mt-3 text-sm text-zinc-400">{profile.tagline}</p>
          <Link
            href="/edit"
            className="mt-4 block rounded-xl bg-white/10 py-2.5 text-center text-sm font-medium text-white"
          >
            ✎ 프로필 편집
          </Link>
        </section>

        {/* Intro */}
        <section>
          <h2 className="text-sm font-semibold text-zinc-900">자기소개</h2>
          <p className="mt-2 whitespace-pre-line text-sm leading-6 text-zinc-600">
            {profile.intro}
          </p>
          <button className="mt-2 text-xs text-zinc-400">✦ AI로 다시 쓰기</button>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-sm font-semibold text-zinc-900">연락처</h2>
          <div className="mt-2 flex flex-col divide-y divide-zinc-100 rounded-2xl bg-zinc-50/60">
            {contactRows.map((row) => (
              <a
                key={row.label}
                href={row.href}
                target={row.label === "웹사이트" ? "_blank" : undefined}
                rel={row.label === "웹사이트" ? "noopener noreferrer" : undefined}
                className="flex items-center gap-3 px-4 py-3"
              >
                <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-600">
                  {contactIcons[row.label]}
                </span>
                <span className="flex-1">
                  <span className="block text-sm font-medium text-zinc-900">
                    {row.label}
                  </span>
                  <span className="block text-xs text-zinc-500">{row.value}</span>
                </span>
                <span className="text-zinc-300">›</span>
              </a>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section>
          <h2 className="text-sm font-semibold text-zinc-900">Skills</h2>
          <div className="mt-3 flex flex-col gap-3">
            {profile.skills.map((skill) => (
              <div key={skill.name}>
                <div className="flex justify-between text-xs text-zinc-500">
                  <span>{skill.name}</span>
                  <span>{skill.level}%</span>
                </div>
                <div className="mt-1 h-1.5 w-full rounded-full bg-zinc-100">
                  <div
                    className="h-1.5 rounded-full bg-zinc-900"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>

      <BottomNav />
    </div>
  );
}
