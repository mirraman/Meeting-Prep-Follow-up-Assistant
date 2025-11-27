import { Summary } from '@/types/index';

interface SummaryCardProps {
	summary: Summary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
	return (
		<div className="border rounded-lg p-4">
			<h3 className="text-xl font-semibold mb-4">Meeting Summary</h3>
			<section className="mb-4">
				<h4 className="font-medium">Context</h4>
				<p>{summary.context}</p>
			</section>
			<section className="mb-4">
				<h4 className="font-medium">Agenda</h4>
				<ul className="list-disc list-inside">
				{summary.agenda.map((item, i) => (
					<li key={i}>{item}</li>
				))}
				</ul>
			</section>
			<section className="mb-4">
				<h4 className="font-medium">Key Points</h4>
				<ul className="list-disc list-inside">
				{summary.keyPoints.map((item, i) => (
					<li key={i}>{item}</li>
				))}
				</ul>
			</section>
			<section className="mb-4">
				<h4 className="font-medium">Decisions</h4>
				<ul className="list-disc list-inside">
				{summary.decisions.map((item, i) => (
					<li key={i}>{item}</li>
				))}
				</ul>
			</section>
		</div>
	)
}