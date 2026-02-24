"use client";

import { useUser } from "@clerk/nextjs";
import { useQuery } from "convex/react";
import { formatDate, formatSeconds, getSheepDisplay } from "@/lib/sheep-utils";
import { api } from "../../../../convex/_generated/api";

export default function FarmPage() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const sheepCollection = useQuery(
		api.sheep.getUserSheepCollection,
		clerkId ? { clerkId } : "skip",
	);

	return (
		<div className="max-w-5xl mx-auto space-y-6">
			<h1 className="text-2xl font-bold text-emerald-900">🌿 ひつじ牧場</h1>
			<p className="text-emerald-600">
				過去30日間のひつじたちが暮らしています。
			</p>

			{sheepCollection && sheepCollection.length > 0 ? (
				<div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
					{sheepCollection.map((sheep) => {
						const display = getSheepDisplay(sheep.stage, sheep.health);
						return (
							<div
								key={sheep._id}
								className="bg-white rounded-2xl p-4 shadow-md text-center hover:shadow-lg transition cursor-default"
							>
								<div className="text-4xl mb-2">{display.emoji}</div>
								<p className="text-xs font-bold text-emerald-800 mb-1">
									{display.label}
								</p>
								<p className="text-xs text-emerald-600">
									{formatDate(sheep.date)}
								</p>
								<p className="text-xs text-emerald-500 mt-1">
									{formatSeconds(sheep.totalFocusTime)} • {sheep.sessionCount}回
								</p>
							</div>
						);
					})}
				</div>
			) : (
				<div className="bg-white rounded-2xl p-12 shadow-md text-center">
					<div className="text-6xl mb-4">🌱</div>
					<p className="text-emerald-600">
						まだひつじがいません。集中セッションを完了して、最初のひつじを育てましょう！
					</p>
				</div>
			)}
		</div>
	);
}
