import { Summary } from '@/types/index';

interface SummaryCardProps {
	summary: Summary;
}

export default function SummaryCard({ summary }: SummaryCardProps) {
	return (
		<div className="border rounded-lg p-4">
			<h3 className="text-xl font-semibold mb-4">Meeting Summary</h3>
			
			<section className="mb-4">
				<h4 className="font-medium mb-2">Context</h4>
				<p className="text-gray-700">{summary.context || 'No context provided.'}</p>
			</section>
			
			<section className="mb-4">
				<h4 className="font-medium mb-2">Agenda</h4>
				{summary.agenda && summary.agenda.length > 0 ? (
					<ul className="list-disc list-inside text-gray-700">
						{summary.agenda.map((item, i) => (
							<li key={i}>{item}</li>
						))}
					</ul>
				) : (
					<p className="text-gray-500 italic">No agenda items</p>
				)}
			</section>
			
			<section className="mb-4">
				<h4 className="font-medium mb-2">Key Points</h4>
				{summary.keyPoints && summary.keyPoints.length > 0 ? (
					<ul className="list-disc list-inside text-gray-700">
						{summary.keyPoints.map((item, i) => (
							<li key={i}>{item}</li>
						))}
					</ul>
				) : (
					<p className="text-gray-500 italic">No key points</p>
				)}
			</section>
			
			<section className="mb-4">
				<h4 className="font-medium mb-2">Decisions</h4>
				{summary.decisions && summary.decisions.length > 0 ? (
					<ul className="list-disc list-inside text-gray-700">
						{summary.decisions.map((item, i) => (
							<li key={i}>{item}</li>
						))}
					</ul>
				) : (
					<p className="text-gray-500 italic">No decisions recorded</p>
				)}
			</section>
		</div>
	);
}