import { NextRequest, NextResponse } from 'next/server';
import { getMeetingById, getEmailsForMeeting } from '@/lib/pulseMockData';
import { callLLM } from '@/lib/llm';
import { extractJSON } from '@/lib/utils';
import { Summary } from '@/types/index';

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

		const prompt = `Generate a meeting summary for: ${meeting.title}

Meeting Date: ${meeting.date}
Participants: ${meeting.participants.join(', ')}
${meeting.notes ? `\nNotes:\n${meeting.notes}` : ''}
${emails.length > 0 ? `\nRelated Emails:\n${emails.map(e => e.body).join('\n\n')}` : ''}

Please format your response as JSON with the following structure:
	{
		"context": "Brief context about the meeting",
		"agenda": ["item1", "item2"],
		"keyPoints": ["point1", "point2"],
		"decisions": ["decision1", "decision2"]
	}`;

	const llResponse = await callLLM(prompt)

	const summary = extractJSON<Summary>(llResponse);

	return NextResponse.json(summary)
	} catch (error) {
		console.error('Error generating summary:', error);
		return NextResponse.json(
			{ error: 'Failed to generate summary' },
			{ status: 500 }
		)
	}
}