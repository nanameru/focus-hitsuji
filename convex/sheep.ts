import { v } from "convex/values";
import { query } from "./_generated/server";

export const getTodaySheep = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) return null;

		const now = new Date();
		const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;

		return await ctx.db
			.query("sheep")
			.withIndex("by_user_date", (q) =>
				q.eq("userId", user._id).eq("date", today),
			)
			.first();
	},
});

export const getUserSheepCollection = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) return [];

		const allSheep = await ctx.db
			.query("sheep")
			.withIndex("by_user", (q) => q.eq("userId", user._id))
			.collect();

		return allSheep.sort((a, b) => b.date.localeCompare(a.date)).slice(0, 30);
	},
});
