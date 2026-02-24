"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const DAY_LABELS = ["月", "火", "水", "木", "金", "土", "日"];

export function WeeklyChart() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const weeklySessions = useQuery(
		api.focusSessions.getWeeklySessions,
		clerkId ? { clerkId } : "skip",
	);

	const data = weeklySessions ?? [];
	const maxSeconds = Math.max(...data.map((d) => d.totalSeconds), 1);

	return (
		<div className="bg-white rounded-2xl p-6 shadow-md">
			<h2 className="text-lg font-bold text-emerald-900 mb-4">
				📈 今週の集中時間
			</h2>
			<div className="flex items-end gap-2 h-40">
				{data.map((day, i) => {
					const height = (day.totalSeconds / maxSeconds) * 100;
					const minutes = Math.round(day.totalSeconds / 60);
					return (
						<div
							key={day.date}
							className="flex-1 flex flex-col items-center gap-1"
						>
							<span className="text-xs text-emerald-600 font-medium">
								{minutes > 0 ? `${minutes}分` : ""}
							</span>
							<div
								className="w-full bg-emerald-400 rounded-t-md transition-all duration-500 min-h-[4px]"
								style={{ height: `${Math.max(height, 3)}%` }}
							/>
							<span className="text-xs text-emerald-700 font-medium">
								{DAY_LABELS[i] ?? ""}
							</span>
						</div>
					);
				})}
				{data.length === 0 &&
					DAY_LABELS.map((label) => (
						<div
							key={label}
							className="flex-1 flex flex-col items-center gap-1"
						>
							<div className="w-full bg-emerald-100 rounded-t-md h-1" />
							<span className="text-xs text-emerald-400">{label}</span>
						</div>
					))}
			</div>
		</div>
	);
}
