import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

function getTodayDateString(): string {
	const now = new Date();
	return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function getWeekDates(): string[] {
	const dates: string[] = [];
	const now = new Date();
	const dayOfWeek = now.getDay();
	const monday = new Date(now);
	monday.setDate(now.getDate() - ((dayOfWeek + 6) % 7));

	for (let i = 0; i < 7; i++) {
		const d = new Date(monday);
		d.setDate(monday.getDate() + i);
		dates.push(
			`${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`,
		);
	}
	return dates;
}

export const getTodaySessions = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) return [];

		const today = getTodayDateString();
		return await ctx.db
			.query("focusSessions")
			.withIndex("by_user_date", (q) =>
				q.eq("userId", user._id).eq("date", today),
			)
			.collect();
	},
});

export const getWeeklySessions = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) return [];

		const weekDates = getWeekDates();
		const sessions = [];
		for (const date of weekDates) {
			const daySessions = await ctx.db
				.query("focusSessions")
				.withIndex("by_user_date", (q) =>
					q.eq("userId", user._id).eq("date", date),
				)
				.collect();
			const totalSeconds = daySessions.reduce((sum, s) => sum + s.duration, 0);
			sessions.push({ date, totalSeconds, sessionCount: daySessions.length });
		}
		return sessions;
	},
});

export const getStats = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user)
			return {
				totalSessions: 0,
				totalSeconds: 0,
				averageSeconds: 0,
				bestDaySeconds: 0,
				bestDayDate: "",
				streak: 0,
			};

		const allSessions = await ctx.db
			.query("focusSessions")
			.withIndex("by_user", (q) => q.eq("userId", user._id))
			.collect();

		const totalSessions = allSessions.length;
		const totalSeconds = allSessions.reduce((sum, s) => sum + s.duration, 0);
		const averageSeconds =
			totalSessions > 0 ? Math.round(totalSeconds / totalSessions) : 0;

		const byDate = new Map<string, number>();
		for (const s of allSessions) {
			byDate.set(s.date, (byDate.get(s.date) ?? 0) + s.duration);
		}

		let bestDaySeconds = 0;
		let bestDayDate = "";
		for (const [date, seconds] of byDate) {
			if (seconds > bestDaySeconds) {
				bestDaySeconds = seconds;
				bestDayDate = date;
			}
		}

		return {
			totalSessions,
			totalSeconds,
			averageSeconds,
			bestDaySeconds,
			bestDayDate,
			streak: user.streak,
		};
	},
});

export const saveFocusSession = mutation({
	args: {
		clerkId: v.string(),
		taskId: v.optional(v.id("tasks")),
		duration: v.number(),
		category: v.string(),
	},
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) throw new Error("ユーザーが見つかりません");

		const today = getTodayDateString();
		const now = Date.now();

		await ctx.db.insert("focusSessions", {
			userId: user._id,
			taskId: args.taskId,
			duration: args.duration,
			category: args.category,
			completedAt: now,
			date: today,
		});

		// Update task total focus time
		if (args.taskId) {
			const task = await ctx.db.get(args.taskId);
			if (task) {
				await ctx.db.patch(args.taskId, {
					totalFocusTime: task.totalFocusTime + args.duration,
				});
			}
		}

		// Update streak
		const yesterday = new Date();
		yesterday.setDate(yesterday.getDate() - 1);
		const yesterdayStr = `${yesterday.getFullYear()}-${String(yesterday.getMonth() + 1).padStart(2, "0")}-${String(yesterday.getDate()).padStart(2, "0")}`;

		let newStreak = user.streak;
		if (user.lastActiveDate === today) {
			// Already active today, no change
		} else if (user.lastActiveDate === yesterdayStr) {
			newStreak = user.streak + 1;
		} else {
			newStreak = 1;
		}

		await ctx.db.patch(user._id, {
			streak: newStreak,
			lastActiveDate: today,
		});

		// Update sheep
		const todaySessions = await ctx.db
			.query("focusSessions")
			.withIndex("by_user_date", (q) =>
				q.eq("userId", user._id).eq("date", today),
			)
			.collect();

		const totalFocusTime = todaySessions.reduce(
			(sum, s) => sum + s.duration,
			0,
		);
		const sessionCount = todaySessions.length;
		const totalMinutes = Math.floor(totalFocusTime / 60);

		let stage = 0;
		if (totalMinutes >= 120) stage = 4;
		else if (totalMinutes >= 61) stage = 3;
		else if (totalMinutes >= 31) stage = 2;
		else if (totalMinutes >= 1) stage = 1;

		const health =
			sessionCount >= 4 ? "genki" : sessionCount >= 2 ? "normal" : "tired";

		const existingSheep = await ctx.db
			.query("sheep")
			.withIndex("by_user_date", (q) =>
				q.eq("userId", user._id).eq("date", today),
			)
			.first();

		if (existingSheep) {
			await ctx.db.patch(existingSheep._id, {
				totalFocusTime,
				sessionCount,
				stage,
				health,
			});
		} else {
			await ctx.db.insert("sheep", {
				userId: user._id,
				date: today,
				totalFocusTime,
				sessionCount,
				stage,
				health,
			});
		}
	},
});
