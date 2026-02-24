import { SignUp } from "@clerk/nextjs";
import type { Metadata } from "next";

export const metadata: Metadata = {
	title: "アカウント作成",
};

export default function SignUpPage() {
	return (
		<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 to-green-50">
			<SignUp afterSignUpUrl="/dashboard" />
		</div>
	);
}
