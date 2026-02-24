"use client";

import { useClerk } from "@clerk/nextjs";
import {
	BarChart3,
	LayoutDashboard,
	LogOut,
	Settings,
	TreePine,
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const navItems = [
	{ href: "/dashboard", label: "ダッシュボード", icon: LayoutDashboard },
	{ href: "/stats", label: "統計", icon: BarChart3 },
	{ href: "/farm", label: "牧場", icon: TreePine },
	{ href: "/settings", label: "設定", icon: Settings },
] as const;

export function Sidebar() {
	const pathname = usePathname();
	const { signOut } = useClerk();

	return (
		<aside className="w-64 bg-white border-r border-emerald-100 min-h-screen p-4 flex flex-col">
			<div className="flex items-center gap-2 mb-8 px-2">
				<span className="text-2xl">🐑</span>
				<span className="font-bold text-emerald-800">フォーカスひつじ</span>
			</div>

			<nav className="flex-1 space-y-1">
				{navItems.map((item) => {
					const isActive = pathname === item.href;
					const Icon = item.icon;
					return (
						<Link
							key={item.href}
							href={item.href}
							className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition ${
								isActive
									? "bg-emerald-100 text-emerald-900"
									: "text-emerald-600 hover:bg-emerald-50 hover:text-emerald-800"
							}`}
						>
							<Icon className="w-5 h-5" />
							{item.label}
						</Link>
					);
				})}
			</nav>

			<button
				type="button"
				onClick={() => signOut({ redirectUrl: "/" })}
				className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-500 hover:bg-red-50 transition mt-auto"
			>
				<LogOut className="w-5 h-5" />
				ログアウト
			</button>
		</aside>
	);
}
