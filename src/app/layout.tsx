import type { Metadata } from "next";
import { Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import { ConvexClerkProvider } from "@/lib/convex-provider";

const notoSansJP = Noto_Sans_JP({
	subsets: ["latin"],
	variable: "--font-noto-sans-jp",
	display: "swap",
});

export const metadata: Metadata = {
	title: {
		default: "フォーカスひつじ | 集中時間トラッカー",
		template: "%s | フォーカスひつじ",
	},
	description:
		"集中時間を記録して、ひつじを育てよう。ポモドーロタイマー搭載の生産性トラッカー。",
	keywords: [
		"ポモドーロ",
		"集中",
		"タイマー",
		"生産性",
		"時間管理",
		"フォーカス",
		"ひつじ",
		"働き方改革",
		"タスク管理",
	],
	openGraph: {
		title: "フォーカスひつじ | 集中時間トラッカー",
		description:
			"集中時間を記録して、ひつじを育てよう。ポモドーロタイマー搭載の生産性トラッカー。",
		locale: "ja_JP",
		type: "website",
	},
	twitter: {
		card: "summary_large_image",
		title: "フォーカスひつじ",
		description:
			"集中時間を記録して、ひつじを育てよう。ポモドーロタイマー搭載の生産性トラッカー。",
	},
	robots: { index: true, follow: true },
};

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="ja" className={notoSansJP.variable}>
			<body className="font-sans antialiased">
				<ConvexClerkProvider>{children}</ConvexClerkProvider>
			</body>
		</html>
	);
}
