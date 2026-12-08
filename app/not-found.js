import Link from "next/link";

export default function NotFound() {
	return (
		<article className="page">
			<h1>Not found</h1>
			<p>There is nothing at this address. Some older articles were retired when the site was rebuilt in December 2026.</p>
			<p><Link href="/">Home</Link> · <Link href="/blog/">Blog</Link> · <Link href="/support/">Support</Link></p>
		</article>
	);
}
