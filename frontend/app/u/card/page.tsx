"use client";

import Link from "next/link";
import { useStoredData } from "@/app/lib/useStoredData";
import { PROFILE_STORAGE_KEY, defaultProfile } from "@/app/lib/mockCard";

function ContactRow({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  if (!value) return null;
  const content = (
    <>
      <span className="w-5 shrink-0 font-semibold text-zinc-400">
        {label}
      </span>
      <span className="text-zinc-800">{value}</span>
    </>
  );
  return href ? (
    <a href={href} className="flex gap-3 py-1 font-mono text-sm">
      {content}
    </a>
  ) : (
    <div className="flex gap-3 py-1 font-mono text-sm">{content}</div>
  );
}

export default function ClassicCardPage() {
  const [profile] = useStoredData(PROFILE_STORAGE_KEY, defaultProfile);

  return (
    <div className="flex min-h-screen flex-col items-center gap-3 bg-zinc-100 px-4 py-10">
      <main className="w-full max-w-sm rounded-xl bg-white p-7 shadow-sm ring-1 ring-zinc-200">
        {/* Logo mark + company */}
        <div className="flex items-center gap-2">
          <svg width="28" height="28" viewBox="0 0 28 28">
            <circle
              cx="11"
              cy="11"
              r="7"
              fill="none"
              stroke="#6366f1"
              strokeWidth="3"
            />
            <circle
              cx="18"
              cy="18"
              r="7"
              fill="none"
              stroke="#ec4899"
              strokeWidth="3"
            />
          </svg>
          <span className="text-sm font-semibold text-zinc-700">
            {profile.company}
          </span>
        </div>

        <div className="my-4 h-px bg-gradient-to-r from-indigo-400 to-pink-400" />

        {/* Name */}
        <p className="text-2xl font-bold text-zinc-900">{profile.name}</p>
        <p className="mt-1 text-sm text-zinc-500">{profile.role}</p>

        {/* Business type */}
        <ul className="mt-3 flex flex-col gap-0.5">
          {profile.businessType.map((item) => (
            <li key={item} className="text-xs text-zinc-500">
              · {item}
            </li>
          ))}
        </ul>

        <div className="my-4 h-px bg-zinc-200" />

        {/* Contact rows, card-style */}
        <div className="flex flex-col">
          <ContactRow label="M" value={profile.phone} href={`tel:${profile.phone}`} />
          <ContactRow label="A" value={profile.address} />
          <ContactRow label="E" value={profile.email} href={`mailto:${profile.email}`} />
          <ContactRow label="T" value={profile.officePhone} href={`tel:${profile.officePhone}`} />
          <ContactRow label="F" value={profile.fax} />
          <ContactRow
            label="H"
            value={profile.website}
            href={`https://${profile.website}`}
          />
        </div>
      </main>

      <Link href="/profile" className="text-xs text-zinc-400">
        전체 프로필 보기 →
      </Link>
    </div>
  );
}
