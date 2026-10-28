const API_BASE = 'http://127.0.0.1:8000';

export interface ContactPayload {
  name: string;
  email: string;
  subject?: string;
  message: string;
}

export async function submitContactMessage(payload: ContactPayload): Promise<{ success: boolean; message?: string }> {
  const response = await fetch(`${API_BASE}/api/public/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error('Failed to submit message');
  }

  return response.json();
}
