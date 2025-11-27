import { Meeting, Email } from '@/types/index';

export const mockMeetings: Meeting[] = [
	{
		id: '1',
		title: 'Q4 Planning Session',
		date: '2025-12-15T14:00:00Z',
		participants: ['Alice Johnson', 'Bob Smith', 'Carol Williams'],
		location: 'Conference Room A',
		notes: 'Discussion about Q4 goals and resource allocation...'
	},
	{
		id: '2',
		title: 'Q3 Planning Session',
		date: '2025-12-05T14:00:00Z',
		participants: ['Emily Davis', 'John Doe', 'Jane Smith'],
		location: 'Conference Room C',
		notes: 'Discussion about Q3 goals and resource allocation...'
	},
	{
		id: '3',
		title: 'Q2 Planning Session',
		date: '2025-12-01T14:00:00Z',
		participants: ['Alice Johnson', 'John Doe'],
		location: 'Conference Room A',
		notes: 'Discussion about Q2 goals and resource allocation...'
	},
	{
		id: '4',
		title: 'Q1 Planning Session',
		date: '2025-12-20T14:00:00Z',
		participants: ['Alice Johnson', 'Bob Smith', 'Carol Williams'],
		location: 'Conference Room B',
		notes: 'Discussion about Q1 goals and resource allocation...'
	},
]

export const mockEmails: Email[] = [
	{
		id: '1',
		meetingId: '1',
		subject: 'Q4 Planning Session',
		from: 'Alice Johnson',
		to: ['Bob Smith', 'Carol Williams'],
		body: 'Hey Bob and Carol, just wanted to confirm the details for the Q4 planning session. We will be meeting in Conference Room A at 14:00 on December 15th. Please bring your notes and any other relevant information. Thanks!',
		date: '2025-12-15T14:00:00Z'
	},
	{
		id: '2',
		meetingId: '2',
		subject: 'Q3 Planning Session',
		from: 'Emily Davis',
		to: ['John Doe', 'Jane Smith'],
		body: 'Hey John and Jane, just wanted to confirm the details for the Q3 planning session. We will be meeting in Conference Room C at 14:00 on December 5th. Please bring your notes and any other relevant information. Thanks!',
		date: '2025-12-05T14:00:00Z'
	},
	{
		id: '3',
		meetingId: '3',
		subject: 'Q2 Planning Session',
		from: 'Alice Johnson',
		to: ['John Doe', 'Jane Smith'],
		body: 'Hey John and Jane, just wanted to confirm the details for the Q2 planning session. We will be meeting in Conference Room A at 14:00 on December 1st. Please bring your notes and any other relevant information. Thanks!',
		date: '2025-12-01T14:00:00Z'
	},
	{
		id: '4',
		meetingId: '4',
		subject: 'Q1 Planning Session',
		from: 'Bob Smith',
		to: ['John Doe'],
		body: 'Hey John, just wanted to confirm the details for the Q1 planning session. We will be meeting in Conference Room B at 14:00 on December 20th. Please bring your notes and any other relevant information. Thanks!',
		date: '2025-12-20T14:00:00Z'
	},
]

export function getMeetingById(id: string): Meeting | undefined {
	return mockMeetings.find(meeting => meeting.id === id)
}

export function getEmailsForMeeting(meetingId: string): Email[] {
	return mockEmails.filter(email => email.meetingId === meetingId)
}
