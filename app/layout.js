import Link from "next/link";
import { links } from "../lib/links.js";
import "./site.css";

export const metadata = {
	description: "Knock Data AB, Sweden. We make ObjectExplorer, one window for every cloud storage and every file in it.",
	icons: { apple: "/apple-touch-icon.png", icon: "/favicon.png" },
	metadataBase: new URL("https://knockdata.com"),
	title: { default: "Knock Data", template: "%s · Knock Data" },
};

function Header() {
	return (
		<header className="header">
			<Link className="brand" href="/">
				<img alt="" className="brand-logo" src="/logo.png" />
				<span>Knock Data</span>
			</Link>
			<nav className="navigation">
				<a href={links.objectexplorer}>ObjectExplorer</a>
				<Link href="/blog/">Blog</Link>
				<Link href="/about/">About</Link>
				<Link href="/support/">Support</Link>
			</nav>
		</header>
	);
}

function Footer() {
	return (
		<footer className="footer">
			<div>Knock Data AB, Sweden · <a href={"mailto:" + links.email}>{links.email}</a></div>
			<div className="footer-links">
				<a href={links.linkedin}>LinkedIn</a>
				<a href={links.github}>GitHub</a>
				<a href={links.twitter}>Twitter</a>
				<a href={links.objectexplorer_privacy}>Privacy</a>
				<a href={links.objectexplorer_terms}>Terms</a>
			</div>
		</footer>
	);
}

export default function RootLayout({ children }) {
	return (
		<html lang="en">
			<body>
				<Header />
				<main className="main">{children}</main>
				<Footer />
			</body>
		</html>
	);
}
