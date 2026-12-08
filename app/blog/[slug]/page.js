import Link from "next/link";
import { all_posts, post_by_slug } from "../../../lib/posts.js";

export const dynamicParams = false;

export function generateStaticParams() {
	return all_posts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
	const { slug } = await params;
	const post = post_by_slug(slug);
	return { description: post.summary, title: post.title };
}

export default async function Post({ params }) {
	const { slug } = await params;
	const post = post_by_slug(slug);
	return (
		<article className="page post">
			<p><Link href="/blog/">← Blog</Link></p>
			<h1>{post.title}</h1>
			<div className="post-date">{post.date}</div>
			<div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
		</article>
	);
}
