export interface Email {
	id: string;
	subject: string;
	from: string;
	to: string[];
	body: string;
	date: string;
	meetingId: string;
}

export interface FollowUpResponse {
	tasks: string[];
	followupEmail: string;
}