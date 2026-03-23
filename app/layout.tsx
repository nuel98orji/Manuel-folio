import Navigations from "@/app/_components/Navigations";
import Logo from "@/app/_components/Logo";
import "./globals.css";

import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";

const geistSans = Geist({
	variable: "--font-geist-sans",
	subsets: ["latin"],
});

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
});

export const metadata: Metadata = {
	title: "Create Next App",
	description: "My portfolio website",
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="en">
			<body
				className={`${geistSans.variable} ${geistMono.variable} antialiased`}
			>
				<header className="flex items-center gap-4 ">
					<Logo />
					<Navigations />
				</header>
				<main>{children}</main>
				<footer>copyright manuel-folio 2026</footer>
			</body>
		</html>
	);
}
