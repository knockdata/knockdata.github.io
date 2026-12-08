import { old_addresses } from "../../../lib/posts.js";
import Moved from "../../moved.js";

export const dynamicParams = false;

function under_data() {
	return old_addresses().filter((address) => address.old_path.startsWith("/data/"));
}

export function generateStaticParams() {
	return under_data().map((address) => ({ name: address.old_path.split("/")[2] }));
}

export default async function OldDataAddress({ params }) {
	const { name } = await params;
	const address = under_data().find((candidate) => candidate.old_path === "/data/" + name + "/");
	return <Moved slug={address.slug} />;
}
