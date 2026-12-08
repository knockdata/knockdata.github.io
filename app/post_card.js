import Link from "next/link";

export default function PostCard({ post }) {
	return (
		<Link className="post-card" href={"/blog/" + post.slug + "/"}>
			{post.image ? <img alt="" className="post-card-image" src={post.image} /> : null}
			<div className="post-card-text">
				<div className="post-date">{post.date}</div>
				<h3>{post.title}</h3>
				<p>{post.summary}</p>
			</div>
		</Link>
	);
}
