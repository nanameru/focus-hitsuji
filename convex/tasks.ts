import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const getUserTasks = query({
	args: { clerkId: v.string() },
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) return [];

		const tasks = await ctx.db
			.query("tasks")
			.withIndex("by_user", (q) => q.eq("userId", user._id))
			.collect();

		return tasks.sort((a, b) => {
			if (a.isCompleted !== b.isCompleted) return a.isCompleted ? 1 : -1;
			return b.createdAt - a.createdAt;
		});
	},
});

export const createTask = mutation({
	args: {
		clerkId: v.string(),
		title: v.string(),
		category: v.string(),
		description: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		const user = await ctx.db
			.query("users")
			.withIndex("by_clerk_id", (q) => q.eq("clerkId", args.clerkId))
			.first();
		if (!user) throw new Error("ユーザーが見つかりません");

		return await ctx.db.insert("tasks", {
			userId: user._id,
			title: args.title,
			description: args.description,
			category: args.category,
			isCompleted: false,
			totalFocusTime: 0,
			createdAt: Date.now(),
		});
	},
});

export const updateTask = mutation({
	args: {
		taskId: v.id("tasks"),
		title: v.optional(v.string()),
		description: v.optional(v.string()),
		category: v.optional(v.string()),
	},
	handler: async (ctx, args) => {
		const updates: Record<string, string> = {};
		if (args.title !== undefined) updates.title = args.title;
		if (args.description !== undefined) updates.description = args.description;
		if (args.category !== undefined) updates.category = args.category;
		await ctx.db.patch(args.taskId, updates);
	},
});

export const deleteTask = mutation({
	args: { taskId: v.id("tasks") },
	handler: async (ctx, args) => {
		await ctx.db.delete(args.taskId);
	},
});

export const toggleComplete = mutation({
	args: { taskId: v.id("tasks") },
	handler: async (ctx, args) => {
		const task = await ctx.db.get(args.taskId);
		if (!task) throw new Error("タスクが見つかりません");
		await ctx.db.patch(args.taskId, { isCompleted: !task.isCompleted });
	},
});
