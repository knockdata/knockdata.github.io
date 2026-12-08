import { all_posts } from "../../lib/posts.js";
import PostCard from "../post_card.js";

export const metadata = { title: "Blog" };

export default function Blog() {
	return (
		<section className="page-wide">
			<h1>Blog</h1>
			<p className="lead">Notes on data pipelines, the cloud bill, DevOps and the tools we build.</p>
			<div className="post-grid">
				{all_posts().map((post) => <PostCard key={post.slug} post={post} />)}
			</div>
		</section>
	);
}
