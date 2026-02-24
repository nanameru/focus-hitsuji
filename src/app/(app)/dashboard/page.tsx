"use client";

import { FocusTimer } from "@/components/focus-timer";
import { SheepDisplay } from "@/components/sheep-display";
import { TaskList } from "@/components/task-list";
import { TodayStats } from "@/components/today-stats";
import { WeeklyChart } from "@/components/weekly-chart";

export default function DashboardPage() {
	return (
		<div className="max-w-5xl mx-auto space-y-6">
			<h1 className="text-2xl font-bold text-emerald-900">ダッシュボード</h1>

			<div className="grid md:grid-cols-2 gap-6">
				<SheepDisplay />
				<FocusTimer />
			</div>

			<TodayStats />

			<div className="grid md:grid-cols-2 gap-6">
				<WeeklyChart />
				<TaskList />
			</div>
		</div>
	);
}
