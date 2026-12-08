import Link from "next/link";
import { links } from "../lib/links.js";
import { all_posts } from "../lib/posts.js";
import PostCard from "./post_card.js";

const features = [
	{ text: "Amazon S3 and every S3 compatible provider, Google Cloud Storage, Azure Blob, OneLake, Google Drive, Dropbox, OneDrive, Box, FTP and SFTP servers and the folders on your disk, in one tree.", title: "One tree for every storage" },
	{ text: "More than 1000 file extensions opened as what they are: tables, office files, PDFs, pictures, audio and video, CAD parts, 3D models, maps, mailboxes and archives.", title: "Every file opened as itself" },
	{ text: "The app's own engine queries a Parquet, CSV, sheet or database file where it lives. Nothing is imported first.", title: "SQL over the object" },
	{ text: "A table opens with a query and a chart already written, with SQL, Chart, Python, JavaScript and Markdown cells beside it.", title: "A notebook per object" },
	{ text: "Delta, Iceberg and Hudi read to their own specifications, with deletes, schema changes and time travel.", title: "Lake tables as tables" },
	{ text: "Every bucket priced on one disc, and the commands that move data to a cheaper class or clean up old versions.", title: "The bill, and how to cut it" },
];

export default function Home() {
	const posts = all_posts().slice(0, 3);
	return (
		<>
			<section className="hero">
				<div className="eyebrow">Knock Data AB, Sweden</div>
				<h1>We make ObjectExplorer</h1>
				<p className="lead">The VS Code for cloud storage. Every bucket, drive and folder in one window, and every object in them opened, queried and modelled in place, on your own machine.</p>
				<div className="buttons">
					<a className="button button-primary" href={links.objectexplorer}>Visit objectexplorer.com</a>
					<a className="button" href={links.objectexplorer_app}>Open it in a browser</a>
					<a className="button" href={links.objectexplorer_download}>Download</a>
				</div>
				<img alt="ObjectExplorer: a Parquet file in an S3 bucket, queried with SQL and drawn as a chart" className="hero-picture" src="/objectexplorer.jpg" />
			</section>

			<section className="section">
				<h2>What ObjectExplorer does</h2>
				<div className="features">
					{features.map((feature) => (
						<div className="feature" key={feature.title}>
							<h3>{feature.title}</h3>
							<p>{feature.text}</p>
						</div>
					))}
				</div>
				<p className="note">One native program for macOS, Windows and Linux. No Electron and no server of ours between you and your bucket: it talks to your storage with your own credentials. The Free plan is a real tool, not a trial; see <a href={links.objectexplorer_pricing}>pricing</a>.</p>
				<pre className="install"><code>{"brew install --cask knockdata/tap/objectexplorer-app\nnpx @knockdata/objectexplorer"}</code></pre>
			</section>

			<section className="section">
				<h2>Writing</h2>
				<div className="post-grid">
					{posts.map((post) => <PostCard key={post.slug} post={post} />)}
				</div>
				<p><Link href="/blog/">All articles</Link></p>
			</section>

			<section className="section">
				<h2>Who we are</h2>
				<p>Knock Data AB is a small Swedish software company, founded in 2019 by Rockie Yang, a data and machine learning engineer with twenty-five years of building systems from embedded boards to data platforms. Before ObjectExplorer it was a consultancy and the home of the Knock Data Stockholm meetup. <Link href="/about/">More about us</Link>.</p>
			</section>
		</>
	);
}
