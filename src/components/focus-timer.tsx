"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Pause, Play, RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { getRandomEncouragement } from "@/lib/sheep-utils";
import { api } from "../../convex/_generated/api";
import type { Id } from "../../convex/_generated/dataModel";

type TimerState = "idle" | "focus" | "break";

export function FocusTimer() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const userData = useQuery(api.users.getUser, clerkId ? { clerkId } : "skip");
	const tasks = useQuery(
		api.tasks.getUserTasks,
		clerkId ? { clerkId } : "skip",
	);
	const saveFocusSession = useMutation(api.focusSessions.saveFocusSession);

	const focusDuration = (userData?.focusDuration ?? 25) * 60;
	const breakDuration = (userData?.breakDuration ?? 5) * 60;

	const [timerState, setTimerState] = useState<TimerState>("idle");
	const [secondsLeft, setSecondsLeft] = useState(focusDuration);
	const [selectedTaskId, setSelectedTaskId] = useState<string>("");
	const [encouragement, setEncouragement] = useState("");
	const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

	useEffect(() => {
		if (timerState === "idle") {
			setSecondsLeft(focusDuration);
		}
	}, [focusDuration, timerState]);

	const stopTimer = useCallback(() => {
		if (intervalRef.current) {
			clearInterval(intervalRef.current);
			intervalRef.current = null;
		}
	}, []);

	const handleSessionComplete = useCallback(async () => {
		if (!clerkId) return;
		const task = tasks?.find((t) => t._id === selectedTaskId);
		try {
			await saveFocusSession({
				clerkId,
				taskId: selectedTaskId ? (selectedTaskId as Id<"tasks">) : undefined,
				duration: focusDuration,
				category: task?.category ?? "その他",
			});
			setEncouragement(getRandomEncouragement());
			setTimeout(() => setEncouragement(""), 3000);
		} catch (error) {
			console.error("セッション保存エラー:", error);
		}
	}, [clerkId, tasks, selectedTaskId, focusDuration, saveFocusSession]);

	useEffect(() => {
		if (timerState === "idle") {
			stopTimer();
			return;
		}

		intervalRef.current = setInterval(() => {
			setSecondsLeft((prev) => {
				if (prev <= 1) {
					if (timerState === "focus") {
						handleSessionComplete();
						setTimerState("break");
						return breakDuration;
					} else {
						setTimerState("idle");
						return focusDuration;
					}
				}
				return prev - 1;
			});
		}, 1000);

		return stopTimer;
	}, [
		timerState,
		focusDuration,
		breakDuration,
		stopTimer,
		handleSessionComplete,
	]);

	const totalSeconds = timerState === "break" ? breakDuration : focusDuration;
	const progress = ((totalSeconds - secondsLeft) / totalSeconds) * 100;
	const minutes = Math.floor(secondsLeft / 60);
	const seconds = secondsLeft % 60;

	const handleStartPause = () => {
		if (timerState === "idle") {
			setTimerState("focus");
		} else if (timerState === "focus") {
			setTimerState("idle");
			setSecondsLeft(focusDuration);
		} else {
			setTimerState("idle");
			setSecondsLeft(focusDuration);
		}
	};

	const handleReset = () => {
		stopTimer();
		setTimerState("idle");
		setSecondsLeft(focusDuration);
	};

	return (
		<div className="bg-white rounded-2xl p-6 shadow-md">
			<h2 className="text-lg font-bold text-emerald-900 mb-4">
				{timerState === "focus"
					? "🔥 集中中..."
					: timerState === "break"
						? "☕ 休憩中..."
						: "⏱️ フォーカスタイマー"}
			</h2>

			{/* Task selector */}
			{tasks && tasks.length > 0 && (
				<select
					value={selectedTaskId}
					onChange={(e) => setSelectedTaskId(e.target.value)}
					className="w-full mb-4 p-2 border border-emerald-200 rounded-lg text-sm text-emerald-800 bg-emerald-50"
					disabled={timerState !== "idle"}
				>
					<option value="">タスクを選択（任意）</option>
					{tasks
						.filter((t) => !t.isCompleted)
						.map((t) => (
							<option key={t._id} value={t._id}>
								{t.title}
							</option>
						))}
				</select>
			)}

			{/* Timer circle */}
			<div className="relative w-48 h-48 mx-auto mb-6">
				<svg
					className="w-full h-full -rotate-90"
					viewBox="0 0 100 100"
					role="img"
					aria-label="タイマープログレス"
				>
					<title>タイマープログレス</title>
					<circle
						cx="50"
						cy="50"
						r="45"
						fill="none"
						stroke="#d1fae5"
						strokeWidth="6"
					/>
					<circle
						cx="50"
						cy="50"
						r="45"
						fill="none"
						stroke={timerState === "break" ? "#60a5fa" : "#10b981"}
						strokeWidth="6"
						strokeLinecap="round"
						strokeDasharray={`${2 * Math.PI * 45}`}
						strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
						className="transition-all duration-1000"
					/>
				</svg>
				<div className="absolute inset-0 flex items-center justify-center">
					<span className="text-3xl font-bold text-emerald-900 tabular-nums">
						{String(minutes).padStart(2, "0")}:
						{String(seconds).padStart(2, "0")}
					</span>
				</div>
			</div>

			{/* Encouragement */}
			{encouragement && (
				<p className="text-center text-emerald-600 font-bold mb-4 animate-bounce">
					{encouragement}
				</p>
			)}

			{/* Controls */}
			<div className="flex justify-center gap-4">
				<button
					type="button"
					onClick={handleStartPause}
					className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-white transition shadow-md ${
						timerState === "idle"
							? "bg-emerald-600 hover:bg-emerald-700"
							: "bg-red-500 hover:bg-red-600"
					}`}
				>
					{timerState === "idle" ? (
						<>
							<Play className="w-5 h-5" /> 集中する
						</>
					) : (
						<>
							<Pause className="w-5 h-5" /> 停止
						</>
					)}
				</button>
				<button
					type="button"
					onClick={handleReset}
					className="flex items-center gap-2 px-4 py-3 rounded-xl font-medium text-emerald-600 bg-emerald-100 hover:bg-emerald-200 transition"
				>
					<RotateCcw className="w-5 h-5" /> リセット
				</button>
			</div>
		</div>
	);
}
