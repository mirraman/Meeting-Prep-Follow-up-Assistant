export async function callLLM(prompt: string): Promise<string> {
	const apiKey = process.env.GEMINI_API_KEY;

	if (!apiKey) {
		throw new Error('Gemini API key is not configured')
	}
	
	const response = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=' + apiKey, {
		method: 'POST',
		headers: {
			'Content-Type': 'application/json',
		},
		body: JSON.stringify({
			contents: [{
				parts: [{
					text: prompt
				}]
			}]
		}),
	});

	if (!response.ok) {
		throw new Error(`Gemini API error: ${response.statusText}`);
	}

	const data = await response.json();
	
	if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
		throw new Error('Invalid response structure from Gemini API');
	}

	const text = data.candidates[0].content.parts?.[0]?.text;
	if (!text) {
		throw new Error('No text content in Gemini API response');
	}

	return text;
}