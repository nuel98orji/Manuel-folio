"use client";

import Link from "next/link";

const Navigations = () => {
	return (
		<nav className="flex items-center gap-4 justify-between">
			<Link href="/">Home</Link>
			<Link href="/about">About</Link>
			<Link href="/works">Works</Link>
			<Link href="/resume">Resume</Link>
		</nav>
	);
};

export default Navigations;
