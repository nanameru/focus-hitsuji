"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Check, Plus, Trash2 } from "lucide-react";
import { useState } from "react";
import { CATEGORIES, type Category } from "@/lib/sheep-utils";
import { api } from "../../convex/_generated/api";

export function TaskList() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const tasks = useQuery(
		api.tasks.getUserTasks,
		clerkId ? { clerkId } : "skip",
	);
	const createTask = useMutation(api.tasks.createTask);
	const toggleComplete = useMutation(api.tasks.toggleComplete);
	const deleteTask = useMutation(api.tasks.deleteTask);

	const [title, setTitle] = useState("");
	const [category, setCategory] = useState<Category>("仕事");

	const handleAdd = async () => {
		if (!title.trim() || !clerkId) return;
		await createTask({ clerkId, title: title.trim(), category });
		setTitle("");
	};

	return (
		<div className="bg-white rounded-2xl p-6 shadow-md">
			<h2 className="text-lg font-bold text-emerald-900 mb-4">📋 タスク</h2>

			{/* Add form */}
			<div className="flex gap-2 mb-4">
				<input
					type="text"
					value={title}
					onChange={(e) => setTitle(e.target.value)}
					onKeyDown={(e) => e.key === "Enter" && handleAdd()}
					placeholder="タスクを追加..."
					className="flex-1 px-3 py-2 border border-emerald-200 rounded-lg text-sm bg-emerald-50 text-emerald-800 placeholder:text-emerald-400"
				/>
				<select
					value={category}
					onChange={(e) => setCategory(e.target.value as Category)}
					className="px-2 py-2 border border-emerald-200 rounded-lg text-sm bg-emerald-50 text-emerald-800"
				>
					{CATEGORIES.map((c) => (
						<option key={c} value={c}>
							{c}
						</option>
					))}
				</select>
				<button
					type="button"
					onClick={handleAdd}
					className="p-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 transition"
				>
					<Plus className="w-5 h-5" />
				</button>
			</div>

			{/* Task list */}
			<ul className="space-y-2 max-h-60 overflow-y-auto">
				{tasks?.map((task) => (
					<li
						key={task._id}
						className="flex items-center gap-2 p-2 rounded-lg hover:bg-emerald-50 transition"
					>
						<button
							type="button"
							onClick={() => toggleComplete({ taskId: task._id })}
							className={`w-5 h-5 rounded border-2 flex items-center justify-center transition ${
								task.isCompleted
									? "bg-emerald-500 border-emerald-500"
									: "border-emerald-300 hover:border-emerald-500"
							}`}
						>
							{task.isCompleted && <Check className="w-3 h-3 text-white" />}
						</button>
						<span
							className={`flex-1 text-sm ${
								task.isCompleted
									? "line-through text-emerald-400"
									: "text-emerald-800"
							}`}
						>
							{task.title}
						</span>
						<span className="text-xs text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded">
							{task.category}
						</span>
						<button
							type="button"
							onClick={() => deleteTask({ taskId: task._id })}
							className="p-1 text-red-400 hover:text-red-600 transition"
						>
							<Trash2 className="w-4 h-4" />
						</button>
					</li>
				))}
				{(!tasks || tasks.length === 0) && (
					<li className="text-sm text-emerald-400 text-center py-4">
						タスクがありません。追加してみましょう！
					</li>
				)}
			</ul>
		</div>
	);
}
