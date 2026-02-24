import { BarChart3, Heart, Timer } from "lucide-react";
import Link from "next/link";

export default function LandingPage() {
	return (
		<div className="min-h-screen bg-gradient-to-b from-emerald-50 via-green-50 to-emerald-100">
			{/* Header */}
			<header className="flex items-center justify-between px-6 py-4 max-w-6xl mx-auto">
				<div className="flex items-center gap-2">
					<span className="text-3xl">🐑</span>
					<span className="text-xl font-bold text-emerald-800">
						フォーカスひつじ
					</span>
				</div>
				<div className="flex gap-3">
					<Link
						href="/sign-in"
						className="px-4 py-2 text-emerald-700 hover:text-emerald-900 font-medium"
					>
						ログイン
					</Link>
					<Link
						href="/sign-up"
						className="px-4 py-2 bg-emerald-600 text-white rounded-lg hover:bg-emerald-700 font-medium transition"
					>
						無料ではじめる
					</Link>
				</div>
			</header>

			{/* Hero */}
			<main className="max-w-4xl mx-auto px-6 pt-20 pb-16 text-center">
				<div className="text-8xl mb-6 animate-bounce-slow">🐑</div>
				<h1 className="text-4xl md:text-5xl font-bold text-emerald-900 mb-4">
					集中を、見える化。
					<br />
					<span className="text-emerald-600">ひつじと一緒に。</span>
				</h1>
				<p className="text-lg text-emerald-700 mb-8 max-w-2xl mx-auto">
					ポモドーロタイマーで集中時間を記録。
					あなたの頑張りに応じて、バーチャルひつじが成長します。
					毎日の集中習慣を楽しく続けよう。
				</p>
				<Link
					href="/sign-up"
					className="inline-block px-8 py-4 bg-emerald-600 text-white text-lg rounded-xl hover:bg-emerald-700 font-bold transition shadow-lg hover:shadow-xl"
				>
					無料ではじめる 🐑
				</Link>
				<p className="mt-4 text-sm text-emerald-600">
					アカウント作成は30秒 • 完全無料
				</p>
			</main>

			{/* Features */}
			<section className="max-w-5xl mx-auto px-6 py-16">
				<h2 className="text-2xl font-bold text-center text-emerald-900 mb-12">
					3つの特徴
				</h2>
				<div className="grid md:grid-cols-3 gap-8">
					<FeatureCard
						icon={<Timer className="w-8 h-8 text-emerald-600" />}
						title="ポモドーロタイマー"
						description="25分集中→5分休憩のサイクルで、効率的に集中力を維持。カスタマイズも自由自在。"
					/>
					<FeatureCard
						icon={<BarChart3 className="w-8 h-8 text-emerald-600" />}
						title="詳細な分析"
						description="日別・週別の集中時間をグラフで可視化。自分の集中パターンを発見しよう。"
					/>
					<FeatureCard
						icon={<Heart className="w-8 h-8 text-emerald-600" />}
						title="ひつじ育成"
						description="毎日のひつじを育てよう。集中すればするほど、ひつじが元気に成長します。"
					/>
				</div>
			</section>

			{/* Footer */}
			<footer className="bg-emerald-900 text-emerald-200 py-8 text-center">
				<p className="text-sm">© 2026 フォーカスひつじ. All rights reserved.</p>
			</footer>
		</div>
	);
}

function FeatureCard({
	icon,
	title,
	description,
}: {
	icon: React.ReactNode;
	title: string;
	description: string;
}) {
	return (
		<article className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition">
			<div className="mb-4">{icon}</div>
			<h3 className="text-lg font-bold text-emerald-900 mb-2">{title}</h3>
			<p className="text-emerald-700 text-sm leading-relaxed">{description}</p>
		</article>
	);
}
