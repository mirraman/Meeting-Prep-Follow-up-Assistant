export function formatDate(dateString: string): string {
	const date = new Date(dateString);
	return date.toLocaleDateString('en-US', {
		weekday: 'short',
		year: 'numeric',
		month: 'short',
		day: 'numeric',
		hour: '2-digit',
		minute: '2-digit',
	});
}

export function extractJSON<T = unknown>(text: string): T {
	try {
		return JSON.parse(text.trim()) as T;
	} catch {
		const jsonMatch = text.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
		if (jsonMatch) {
			try {
				return JSON.parse(jsonMatch[1].trim()) as T;
			} catch {
				throw new Error('Could not parse JSON from markdown code block');
			}
		}
		throw new Error('Could not parse JSON from LLM response');
	}
}

