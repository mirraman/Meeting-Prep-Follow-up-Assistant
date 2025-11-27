import { Meeting } from '@/types/index';
import ActionButton from './ActionButton';

interface MeetingCardProps {
	meeting: Meeting;
	onGenerateSummary?: () => void;
	onGenerateFollowUp?: () => void;
	loadingSummary?: boolean;
	loadingFollowUp?: boolean;
}

export default function MeetingCard({ meeting, onGenerateSummary, onGenerateFollowUp, loadingSummary, loadingFollowUp }: MeetingCardProps) {
	return (
		<div className= "border rounded-lg p-4 shadow-sm">
			<h3 className="text-xl font-semibold">{meeting.title}</h3>
			<p className="text-gray-600">{new Date(meeting.date).toLocaleString()}</p>
			<p>Participants: {meeting.participants.join(', ')}</p>
			<ActionButton
				onClick={onGenerateSummary ?? (() => {})}
				loading={loadingSummary}
			>
				Generate Summary
			</ActionButton>
			<ActionButton
				onClick={onGenerateFollowUp ?? (() => {})}
				loading={loadingFollowUp}
			>
				Generate Follow-Up
			</ActionButton>
		</div>
	)
}