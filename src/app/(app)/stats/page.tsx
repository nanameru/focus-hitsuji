"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { Clock, Flame, Trophy, Zap } from "lucide-react";
import { WeeklyChart } from "@/components/weekly-chart";
import { formatSeconds } from "@/lib/sheep-utils";
import { api } from "../../../../convex/_generated/api";

export default function StatsPage() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const stats = useQuery(
		api.focusSessions.getStats,
		clerkId ? { clerkId } : "skip",
	);

	return (
		<div className="max-w-5xl mx-auto space-y-6">
			<h1 className="text-2xl font-bold text-emerald-900">統計</h1>

			{/* Overview cards */}
			<div className="grid grid-cols-2 md:grid-cols-4 gap-4">
				<StatCard
					icon={<Clock className="w-6 h-6 text-emerald-600" />}
					label="合計集中時間"
					value={formatSeconds(stats?.totalSeconds ?? 0)}
				/>
				<StatCard
					icon={<Zap className="w-6 h-6 text-amber-500" />}
					label="合計セッション"
					value={`${stats?.totalSessions ?? 0}回`}
				/>
				<StatCard
					icon={<Trophy className="w-6 h-6 text-yellow-500" />}
					label="ベストデイ"
					value={formatSeconds(stats?.bestDaySeconds ?? 0)}
				/>
				<StatCard
					icon={<Flame className="w-6 h-6 text-red-500" />}
					label="現在のストリーク"
					value={`${stats?.streak ?? 0}日`}
				/>
			</div>

			<WeeklyChart />

			{/* Average session */}
			<div className="bg-white rounded-2xl p-6 shadow-md">
				<h2 className="text-lg font-bold text-emerald-900 mb-2">
					📊 平均セッション時間
				</h2>
				<p className="text-3xl font-bold text-emerald-600">
					{formatSeconds(stats?.averageSeconds ?? 0)}
				</p>
			</div>
		</div>
	);
}

function StatCard({
	icon,
	label,
	value,
}: {
	icon: React.ReactNode;
	label: string;
	value: string;
}) {
	return (
		<div className="bg-white rounded-2xl p-4 shadow-md text-center">
			<div className="flex justify-center mb-2">{icon}</div>
			<p className="text-xl font-bold text-emerald-900">{value}</p>
			<p className="text-xs text-emerald-600">{label}</p>
		</div>
	);
}
