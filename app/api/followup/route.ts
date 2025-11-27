import { NextRequest, NextResponse } from 'next/server';
import { getMeetingById, getEmailsForMeeting } from '@/lib/pulseMockData';
import { callLLM } from '@/lib/llm';
import { extractJSON } from '@/lib/utils';
import { FollowUpResponse } from '@/types/index';

export async function POST(request: NextRequest) {
	try {
		const { meetingId } = await request.json();

		if (!meetingId || typeof meetingId !== "string") {
			return NextResponse.json({ error: "meetingId is required" }, { status: 400 });
		}

		const meeting = getMeetingById(meetingId)
		if (!meeting) {
			return NextResponse.json(
				{ error: 'Meeting not found' },
				{ status: 404 }
			)
		}

		const emails = getEmailsForMeeting(meetingId)

		const prompt = `Generate a follow-up email and a list of actionable tasks for: ${meeting.title}

Meeting Date: ${meeting.date}
Participants: ${meeting.participants.join(', ')}
${meeting.notes ? `\nNotes:\n${meeting.notes}` : ''}
${emails.length > 0 ? `\nRelated Emails:\n${emails.map(e => e.body).join('\n\n')}` : ''}

Please format your response as JSON with the following structure, including both tasks and the follow-up email:
	{
		"tasks": ["task1", "task2"],
		"followupEmail": "Follow-up email content here"
	}`;

	const llResponse = await callLLM(prompt)

	const followUp = extractJSON<FollowUpResponse>(llResponse);

	return NextResponse.json(followUp)
	} catch (error) {
		console.error('Error generating follow-up:', error);
		return NextResponse.json(
			{ error: 'Failed to generate follow-up' },
			{ status: 500 }
		)
	}
}