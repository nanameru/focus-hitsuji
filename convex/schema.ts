import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
	users: defineTable({
		clerkId: v.string(),
		name: v.string(),
		email: v.string(),
		imageUrl: v.optional(v.string()),
		focusDuration: v.optional(v.number()),
		breakDuration: v.optional(v.number()),
		theme: v.optional(v.string()),
		streak: v.number(),
		lastActiveDate: v.optional(v.string()),
	}).index("by_clerk_id", ["clerkId"]),

	tasks: defineTable({
		userId: v.id("users"),
		title: v.string(),
		description: v.optional(v.string()),
		category: v.string(),
		isCompleted: v.boolean(),
		totalFocusTime: v.number(),
		createdAt: v.number(),
	}).index("by_user", ["userId"]),

	focusSessions: defineTable({
		userId: v.id("users"),
		taskId: v.optional(v.id("tasks")),
		duration: v.number(),
		category: v.string(),
		completedAt: v.number(),
		date: v.string(),
	})
		.index("by_user", ["userId"])
		.index("by_user_date", ["userId", "date"]),

	sheep: defineTable({
		userId: v.id("users"),
		date: v.string(),
		totalFocusTime: v.number(),
		sessionCount: v.number(),
		stage: v.number(),
		health: v.string(),
	})
		.index("by_user_date", ["userId", "date"])
		.index("by_user", ["userId"]),
});
