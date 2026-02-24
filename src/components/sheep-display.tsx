"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { formatSeconds, getSheepDisplay } from "@/lib/sheep-utils";
import { api } from "../../convex/_generated/api";

export function SheepDisplay() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const sheep = useQuery(
		api.sheep.getTodaySheep,
		clerkId ? { clerkId } : "skip",
	);

	const stage = sheep?.stage ?? 0;
	const health = sheep?.health ?? "normal";
	const display = getSheepDisplay(stage, health);

	return (
		<div className="bg-white rounded-2xl p-6 shadow-md text-center">
			<h2 className="text-lg font-bold text-emerald-900 mb-2">今日のひつじ</h2>
			<div className="text-7xl mb-3 animate-bounce-slow">{display.emoji}</div>
			<p className="text-sm font-bold text-emerald-800 mb-1">{display.label}</p>
			<p className="text-xs text-emerald-600 mb-3">{display.description}</p>
			{sheep && (
				<div className="flex justify-center gap-4 text-xs text-emerald-700">
					<span>集中: {formatSeconds(sheep.totalFocusTime)}</span>
					<span>セッション: {sheep.sessionCount}回</span>
				</div>
			)}
		</div>
	);
}
