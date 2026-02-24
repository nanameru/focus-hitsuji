import { SignIn } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "ログイン",
};

export default function SignInPage() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 to-green-50">
			<SignIn afterSignInUrl="/dashboard" />
		</div>
	);
}
