import { mockMeetings } from '@/lib/pulseMockData';
import MeetingCard from '@/components/MeetingCard';
import Link from 'next/link';

export default function HomePage() {
	return (
		<main className="container mx-auto p-8">
			<h1 className="text-3xl font-bold mb-8">Upcoming Meetings</h1>
			<div className="grid gap-4">
				{mockMeetings.map((meeting) => (
					<Link key={meeting.id} href={`/meetings/${meeting.id}`}>
						<MeetingCard meeting={meeting} />
					</Link>
				))}
			</div>
		</main>
	)
}
