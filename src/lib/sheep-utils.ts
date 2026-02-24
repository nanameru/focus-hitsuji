export interface SheepDisplay {
	emoji: string;
	label: string;
	description: string;
}

export function getSheepDisplay(stage: number, health: string): SheepDisplay {
	const stages: Record<number, SheepDisplay> = {
		0: { emoji: "🥚", label: "たまご", description: "まだ集中していません" },
		1: {
			emoji: "🐣",
			label: "ひよこひつじ",
			description: "集中し始めました！",
		},
		2: { emoji: "🐑", label: "ひつじ", description: "順調に成長中！" },
		3: { emoji: "🐏", label: "もこもこひつじ", description: "すごい集中力！" },
		4: {
			emoji: "✨🐑✨",
			label: "ゴールデンひつじ",
			description: "今日のチャンピオン！",
		},
	};

	const display = stages[stage] ?? stages[0];

	if (health === "tired" && stage > 0) {
		return { ...display, description: "ちょっとお疲れ気味..." };
	}
	if (health === "genki" && stage > 0) {
		return { ...display, description: `${display.description} 元気いっぱい！` };
	}

	return display;
}

export function formatSeconds(seconds: number): string {
	const hours = Math.floor(seconds / 3600);
	const minutes = Math.floor((seconds % 3600) / 60);
	if (hours > 0) {
		return `${hours}時間${minutes}分`;
	}
	return `${minutes}分`;
}

export function formatDate(dateStr: string): string {
	const [year, month, day] = dateStr.split("-");
	return `${year}年${Number(month)}月${Number(day)}日`;
}

export const CATEGORIES = [
	"仕事",
	"勉強",
	"個人プロジェクト",
	"その他",
] as const;
export type Category = (typeof CATEGORIES)[number];

export const ENCOURAGEMENTS = [
	"おつかれさま！🎉",
	"すごい集中力！💪",
	"今日もがんばろう！🌟",
	"ひつじが喜んでいます！🐑",
	"素晴らしい！その調子！✨",
	"集中力バツグン！🔥",
] as const;

export function getRandomEncouragement(): string {
	return ENCOURAGEMENTS[Math.floor(Math.random() * ENCOURAGEMENTS.length)];
}
