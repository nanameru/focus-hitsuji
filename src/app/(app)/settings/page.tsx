"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation, useQuery } from "convex/react";
import { Save } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";
import { api } from "../../../../convex/_generated/api";

export default function SettingsPage() {
	const { user } = useUser();
	const clerkId = user?.id ?? "";
	const userData = useQuery(api.users.getUser, clerkId ? { clerkId } : "skip");
	const updateSettings = useMutation(api.users.updateSettings);

	const [focusDuration, setFocusDuration] = useState(25);
	const [breakDuration, setBreakDuration] = useState(5);
	const [saved, setSaved] = useState(false);

	useEffect(() => {
		if (userData) {
			setFocusDuration(userData.focusDuration ?? 25);
			setBreakDuration(userData.breakDuration ?? 5);
		}
	}, [userData]);

	const handleSave = async () => {
		if (!clerkId) return;
		await updateSettings({
			clerkId,
			focusDuration,
			breakDuration,
		});
		setSaved(true);
		setTimeout(() => setSaved(false), 2000);
	};

	return (
		<div className="max-w-2xl mx-auto space-y-6">
			<h1 className="text-2xl font-bold text-emerald-900">⚙️ 設定</h1>

			<div className="bg-white rounded-2xl p-6 shadow-md space-y-6">
				{/* Profile */}
				<div>
					<h2 className="text-lg font-bold text-emerald-900 mb-2">
						プロフィール
					</h2>
					<div className="flex items-center gap-4">
						{user?.imageUrl && (
							<Image
								src={user.imageUrl}
								alt="プロフィール画像"
								width={48}
								height={48}
								className="w-12 h-12 rounded-full"
							/>
						)}
						<div>
							<p className="font-medium text-emerald-800">
								{user?.fullName ?? "ユーザー"}
							</p>
							<p className="text-sm text-emerald-600">
								{user?.primaryEmailAddress?.emailAddress}
							</p>
						</div>
					</div>
				</div>

				{/* Timer settings */}
				<div>
					<h2 className="text-lg font-bold text-emerald-900 mb-4">
						タイマー設定
					</h2>
					<div className="grid grid-cols-2 gap-4">
						<div>
							<label
								htmlFor="focus-duration"
								className="block text-sm font-medium text-emerald-700 mb-1"
							>
								集中時間（分）
							</label>
							<input
								id="focus-duration"
								type="number"
								min={1}
								max={120}
								value={focusDuration}
								onChange={(e) => setFocusDuration(Number(e.target.value))}
								className="w-full px-3 py-2 border border-emerald-200 rounded-lg bg-emerald-50 text-emerald-800"
							/>
						</div>
						<div>
							<label
								htmlFor="break-duration"
								className="block text-sm font-medium text-emerald-700 mb-1"
							>
								休憩時間（分）
							</label>
							<input
								id="break-duration"
								type="number"
								min={1}
								max={30}
								value={breakDuration}
								onChange={(e) => setBreakDuration(Number(e.target.value))}
								className="w-full px-3 py-2 border border-emerald-200 rounded-lg bg-emerald-50 text-emerald-800"
							/>
						</div>
					</div>
				</div>

				<button
					type="button"
					onClick={handleSave}
					className="flex items-center gap-2 px-6 py-3 bg-emerald-600 text-white rounded-xl font-bold hover:bg-emerald-700 transition"
				>
					<Save className="w-5 h-5" />
					{saved ? "保存しました！✨" : "設定を保存"}
				</button>
			</div>
		</div>
	);
}
