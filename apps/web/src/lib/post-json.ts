/**
 * POSTs JSON and throws on failure in the shape `useFormSubmission` reads:
 * `status` for the error copy and `response.data[field].message` per field.
 */
export const postJson = async (url: string, body: unknown): Promise<unknown> => {
	let response: Response;

	try {
		response = await fetch(url, {
			method: 'POST',
			headers: { 'Content-Type': 'application/json' },
			body: JSON.stringify(body),
		});
	} catch {
		throw { status: 0 };
	}

	const payload: unknown = await response.json().catch(() => null);

	if (!response.ok) {
		throw { status: response.status, response: payload };
	}

	return payload;
};
