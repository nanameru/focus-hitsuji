import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getUser = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		return await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
	},
});

export const createOrUpdateUser = mutation({
	args: {
		clerkId: v.string(),
		name: v.string(),
		email: v.string(),
		imageUrl: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		const existing = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();

		if (existing) {
			await ctx.db.patch(existing._id, {
				name: args.name,
				email: args.email,
				imageUrl: args.imageUrl,
			});
			return existing._id;
		}

		return await ctx.db.insert("users", {
			clerkId: args.clerkId,
			name: args.name,
			email: args.email,
			imageUrl: args.imageUrl,
			focusDuration: 25,
			breakDuration: 5,
			theme: "light",
			streak: 0,
		});
	},
});

export const updateSettings = mutation({
	args: {
		clerkId: v.string(),
		focusDuration: v.optional(v.number()),
		breakDuration: v.optional(v.number()),
		theme: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();

		if (!user) throw new Error("ユーザーが見つかりません");

		const updates: Record<string, string | number> = {};
		if (args.focusDuration !== undefined)
			updates.focusDuration = args.focusDuration;
		if (args.breakDuration !== undefined)
			updates.breakDuration = args.breakDuration;
		if (args.theme !== undefined) updates.theme = args.theme;

		await ctx.db.patch(user._id, updates);
	},
});
