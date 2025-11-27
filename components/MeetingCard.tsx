import { Meeting } from "@/types/index";
import { formatDate } from "@/lib/utils";

interface MeetingCardProps {
  meeting: Meeting;
}

export default function MeetingCard({ meeting }: MeetingCardProps) {
  return (
    <div className="border rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow cursor-pointer">
      <h3 className="text-xl font-semibold">{meeting.title}</h3>
      <p className="text-gray-600">{formatDate(meeting.date)}</p>
      <p>Participants: {meeting.participants.join(", ")}</p>
      {meeting.location && (
        <p className="text-gray-600">Location: {meeting.location}</p>
      )}
    </div>
  );
}
