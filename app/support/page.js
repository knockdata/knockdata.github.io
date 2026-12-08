import { links } from "../../lib/links.js";

export const metadata = { title: "Support" };

export default function Support() {
	return (
		<article className="page">
			<h1>Support</h1>
			<p className="lead">Help with ObjectExplorer and anything else from Knock Data.</p>

			<h2>Start here</h2>
			<ul>
				<li><a href={links.objectexplorer_getting_started}>Getting started</a>: installing on macOS, Windows and Linux, and the first run.</li>
				<li><a href={links.objectexplorer_what}>What is ObjectExplorer</a>: what it does and how it fits together, with links to every part of the documentation.</li>
				<li><a href={links.objectexplorer_pricing}>Pricing</a>: the Free plan and Pro.</li>
			</ul>

			<h2>Report a problem or ask for a feature</h2>
			<p>Open an issue on GitHub: <a href={links.objectexplorer_issues}>github.com/knockdata/objectexplorer/issues</a>. Everyone can see it and follow the answer.</p>
			<p>Please include:</p>
			<ul>
				<li>the version, shown in <strong>Settings → About</strong>,</li>
				<li>your operating system, and the storage provider if it is about a bucket or a drive,</li>
				<li>what you did, what you expected and what happened; a screenshot helps,</li>
				<li>the error code if one is shown, such as <code>E_FORMAT_TRUNCATED</code>.</li>
			</ul>
			<p>Leave out keys, passwords and anything private from your files.</p>

			<h2>Write to us</h2>
			<p>For licenses, invoices, a question you would rather not ask in public, or anything else: <a href={"mailto:" + links.email}>{links.email}</a>.</p>

			<h2>Security</h2>
			<p>Report a security problem privately to <a href={"mailto:" + links.email}>{links.email}</a>; see <a href={links.objectexplorer_security}>security.txt</a>.</p>

			<h2>Your data</h2>
			<p>ObjectExplorer runs on your own machine and talks to your storage directly; your files never pass through our servers. Read <a href={links.objectexplorer_privacy}>privacy</a> and the <a href={links.objectexplorer_terms}>terms of use</a>.</p>

			<h2>Company</h2>
			<table className="facts">
				<tbody>
					<tr><td>Company name</td><td>Knock Data AB</td></tr>
					<tr><td>Organization number</td><td>559229-1867</td></tr>
					<tr><td>VAT number</td><td>SE559229186701</td></tr>
					<tr><td>Registered in</td><td>Sweden</td></tr>
					<tr><td>Contact</td><td><a href={"mailto:" + links.email}>{links.email}</a></td></tr>
				</tbody>
			</table>
		</article>
	);
}
