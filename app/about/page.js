import { links } from "../../lib/links.js";

export const metadata = { title: "About" };

const experience = [
	{ what: "Media insight chat bot: customers ask their data questions and get charts back.", when: "2026", where: "MediaVision" },
	{ what: "Machine learning operations platform on Google Cloud's Vertex AI.", when: "2025", where: "Truecaller" },
	{ what: "Lead machine learning engineer: size prediction, moved from Azure to Google Cloud.", when: "2024–2025", where: "H&M" },
	{ what: "ChatDBT, a visual data pipeline designer with generative AI.", when: "2024", where: "Knock Data" },
	{ what: "Data engineer: DataHub on AWS and Snowflake, commission incentives, Customer 360 on a graph database.", when: "2020–2023", where: "Tele2" },
	{ what: "AI architect: dynamic sales discounts and the recommendation system, Hadoop to Databricks.", when: "2019–2020", where: "H&M" },
	{ what: "Senior data engineer: real-time bank fraud detection, AnalyticsOps on Kubernetes.", when: "2016–2019", where: "Think Big Analytics" },
	{ what: "Architect: the provisioning system.", when: "2006–2016", where: "Ericsson" },
	{ what: "Architect: radio network optimization.", when: "2005–2006", where: "ZTE" },
	{ what: "Embedded systems: CPU boards, signal processing and FPGA (programmable logic) control.", when: "2001–2005", where: "EI41" },
];

export default function About() {
	return (
		<article className="page">
			<h1>About</h1>
			<p className="lead">Knock Data AB is a Swedish software company, founded in 2019. Today it makes <a href={links.objectexplorer}>ObjectExplorer</a>.</p>

			<div className="person">
				<img alt="Rockie Yang" className="person-picture" src="/rockie-yang.jpg" />
				<div>
					<h2>Rockie Yang</h2>
					<p>Founder. A data and machine learning engineer who started in hardware, designing CPU boards and embedded systems, moved to software architecture at ZTE and Ericsson, and has since built data platforms and machine learning systems for banks, retail, telecom and media. He organized the <a href={links.meetup}>Knock Data Stockholm</a> meetup.</p>
					<p><a href={links.linkedin}>LinkedIn</a> · <a href={links.github}>GitHub</a> · <a href={links.twitter}>Twitter</a> · <a href={"mailto:" + links.email}>{links.email}</a></p>
				</div>
			</div>

			<h2>What we believe</h2>
			<ul>
				<li>The best way to learn is by teaching.</li>
				<li>A solution that cannot be explained clearly is not well designed.</li>
				<li>What has to be done more than twice by hand gets automated.</li>
				<li>Think big, act small.</li>
			</ul>

			<h2>What Rockie has done</h2>
			<table className="experience">
				<tbody>
					{experience.map((item) => (
						<tr key={item.when + item.where}>
							<td className="experience-when">{item.when}</td>
							<td><strong>{item.where}</strong><br />{item.what}</td>
						</tr>
					))}
				</tbody>
			</table>
		</article>
	);
}
