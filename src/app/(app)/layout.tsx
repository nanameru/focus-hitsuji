"use client";

import { useUser } from "@clerk/nextjs";
import { useMutation } from "convex/react";
import { useEffect } from "react";
import { Sidebar } from "@/components/sidebar";
import { api } from "../../../convex/_generated/api";

export default function AppLayout({ children }: { children: React.ReactNode }) {
	const { user, isLoaded } = useUser();
	const createOrUpdateUser = useMutation(api.users.createOrUpdateUser);

	useEffect(() => {
		if (isLoaded && user) {
			createOrUpdateUser({
				clerkId: user.id,
				name: user.fullName ?? user.firstName ?? "ユーザー",
				email: user.primaryEmailAddress?.emailAddress ?? "",
				imageUrl: user.imageUrl,
			}).catch(console.error);
		}
	}, [isLoaded, user, createOrUpdateUser]);

	return (
		<div className="flex min-h-screen bg-gradient-to-b from-emerald-50 to-green-50">
			<Sidebar />
			<main className="flex-1 p-6 overflow-auto">{children}</main>
		</div>
	);
}
