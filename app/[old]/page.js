import { old_addresses } from "../../lib/posts.js";
import Moved from "../moved.js";

export const dynamicParams = false;

function top_level() {
	return old_addresses().filter((address) => !address.old_path.startsWith("/data/"));
}

export function generateStaticParams() {
	return top_level().map((address) => ({ old: address.old_path.split("/")[1] }));
}

export default async function OldAddress({ params }) {
	const { old } = await params;
	const address = top_level().find((candidate) => candidate.old_path === "/" + old + "/");
	return <Moved slug={address.slug} />;
}
