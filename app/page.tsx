import Link from "next/link";

export default function Home() {
	return (
		<main>
			<Link href="/about">About</Link>
			<Link href="/works">Works</Link>
			<Link href="/resume">Resume</Link>
		</main>
	);
}
