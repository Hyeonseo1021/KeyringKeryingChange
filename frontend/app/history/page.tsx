"use client";

import Link from "next/link";
import { useState } from "react";
import BottomNav from "@/app/components/BottomNav";
import { useStoredData } from "@/app/lib/useStoredData";
import {
  HISTORY_STORAGE_KEY,
  defaultHistory,
  type HistoryCategory,
} from "@/app/lib/mockCard";

const categories: HistoryCategory[] = ["프로젝트", "대외활동", "수상내역"];

export default function HistoryPage() {
  const [history] = useStoredData(HISTORY_STORAGE_KEY, defaultHistory);
  const [filter, setFilter] = useState<"전체" | HistoryCategory>("전체");

  const counts = Object.fromEntries(
    categories.map((c) => [c, history.filter((h) => h.category === c).length]),
  ) as Record<HistoryCategory, number>;

  const groups =
    filter === "전체"
      ? categories
      : categories.filter((c) => c === filter);

  return (
    <div className="min-h-screen bg-white pb-24">
      <main className="mx-auto flex max-w-sm flex-col gap-6 px-4 pt-6">
        {/* Top bar */}
        <div className="flex items-center justify-between">
          <p className="text-sm font-semibold text-zinc-900">이력</p>
          <Link
            href="/edit"
            className="rounded-full bg-zinc-100 px-2.5 py-1 text-xs text-zinc-500"
          >
            + 추가
          </Link>
        </div>

        {/* Hero */}
        <section className="rounded-2xl bg-zinc-950 p-5 text-white">
          <p className="text-lg font-semibold">쌓아온 경험</p>
          <p className="mt-1 text-sm text-zinc-400">
            프로젝트와 활동을 한곳에서 관리하세요.
          </p>
        </section>

        {/* Filter tabs */}
        <div className="flex gap-2 overflow-x-auto">
          {(["전체", ...categories] as const).map((c) => (
            <button
              key={c}
              onClick={() => setFilter(c)}
              className={`shrink-0 rounded-full px-3 py-1.5 text-xs font-medium ${
                filter === c
                  ? "bg-zinc-900 text-white"
                  : "bg-zinc-100 text-zinc-500"
              }`}
            >
              {c}
              {c !== "전체" && ` ${counts[c]}`}
            </button>
          ))}
        </div>

        {/* Grouped list */}
        <div className="flex flex-col gap-6">
          {groups.map((category) => {
            const items = history.filter((h) => h.category === category);
            if (items.length === 0) return null;
            return (
              <div key={category}>
                <h2 className="mb-2 text-sm font-semibold text-zinc-900">
                  {category}
                </h2>
                <div className="flex flex-col divide-y divide-zinc-100 rounded-2xl bg-zinc-50/60">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 px-4 py-3"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-lg">
                        {item.icon}
                      </span>
                      <span className="flex-1">
                        <span className="block text-sm font-medium text-zinc-900">
                          {item.title}
                        </span>
                        {item.subtitle && (
                          <span className="block text-xs text-zinc-500">
                            {item.subtitle}
                          </span>
                        )}
                      </span>
                      <span className="text-right text-xs text-zinc-400">
                        {item.date}
                      </span>
                      <span className="text-zinc-300">›</span>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
