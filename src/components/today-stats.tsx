"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { Clock, Flame, Zap } from "lucide-react";
import { formatSeconds } from "@/lib/sheep-utils";
import { api } from "../../convex/_generated/api";

export function TodayStats() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const todaySessions = useQuery(
		api.focusSessions.getTodaySessions,
		clerkId ? { clerkId } : "skip",
	);
	const userData = useQuery(api.users.getUser, clerkId ? { clerkId } : "skip");

	const totalSeconds =
		todaySessions?.reduce((sum, s) => sum + s.duration, 0) ?? 0;
	const sessionCount = todaySessions?.length ?? 0;
	const streak = userData?.streak ?? 0;

	return (
		<div className="bg-white rounded-2xl p-6 shadow-md">
			<h2 className="text-lg font-bold text-emerald-900 mb-4">📊 今日の記録</h2>
			<div className="grid grid-cols-3 gap-4">
				<StatItem
					icon={<Clock className="w-5 h-5 text-emerald-600" />}
					label="集中時間"
					value={formatSeconds(totalSeconds)}
				/>
				<StatItem
					icon={<Zap className="w-5 h-5 text-amber-500" />}
					label="セッション"
					value={`${sessionCount}回`}
				/>
				<StatItem
					icon={<Flame className="w-5 h-5 text-red-500" />}
					label="ストリーク"
					value={`${streak}日`}
				/>
			</div>
		</div>
	);
}

function StatItem({
	icon,
	label,
	value,
}: {
	icon: React.ReactNode;
	label: string;
	value: string;
}) {
	return (
		<div className="text-center">
			<div className="flex justify-center mb-1">{icon}</div>
			<p className="text-lg font-bold text-emerald-900">{value}</p>
			<p className="text-xs text-emerald-600">{label}</p>
		</div>
	);
}
