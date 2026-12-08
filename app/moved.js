import Link from "next/link";

// A page at an old address that sends the reader on to where the post lives now.
export default function Moved({ slug }) {
	const address = "/blog/" + slug + "/";
	return (
		<article className="page">
			<meta content={"0; url=" + address} httpEquiv="refresh" />
			<link href={"https://knockdata.com" + address} rel="canonical" />
			<p>This article has moved to <Link href={address}>{address}</Link>.</p>
		</article>
	);
}
