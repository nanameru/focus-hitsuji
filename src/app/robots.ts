import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
	const baseUrl =
		process.env.NEXT_PUBLIC_BASE_URL ?? "https://focus-hitsuji.vercel.app";

	return {
		rules: {
			userAgent: "*",
			allow: "/",
			disallow: ["/dashboard", "/stats", "/farm", "/settings"],
		},
		sitemap: `${baseUrl}/sitemap.xml`,
	};
}
