import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

const posts_folder = path.join(process.cwd(), "posts");

function format_date(date) {
	return new Date(date).toISOString().slice(0, 10);
}

function read_post(file_name) {
	const text = fs.readFileSync(path.join(posts_folder, file_name), "utf8");
	const parsed = matter(text);
	return {
		date: format_date(parsed.data.date),
		html: marked.parse(parsed.content),
		image: parsed.data.image || "",
		old_paths: parsed.data.old_paths || [],
		slug: file_name.replace(/\.md$/, ""),
		summary: parsed.data.summary || "",
		title: parsed.data.title,
	};
}

export function all_posts() {
	const file_names = fs.readdirSync(posts_folder).filter((name) => name.endsWith(".md"));
	const posts = file_names.map(read_post);
	return posts.sort((first, second) => second.date.localeCompare(first.date));
}

export function post_by_slug(slug) {
	return all_posts().find((post) => post.slug === slug);
}

// The addresses the old sites used for a post: the Jekyll blog at the top (/Title-Of-Post/) and the 2025 site under /data/.
export function old_addresses() {
	const addresses = [];
	for (const post of all_posts()) {
		for (const old_path of post.old_paths) {
			addresses.push({ old_path: old_path, slug: post.slug });
		}
	}
	return addresses;
}
