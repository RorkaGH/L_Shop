const API_BASE = '/api';

export async function apiFetch<TResponse, TBody = unknown>(
  input: string,
  init?: RequestInit & { body?: TBody },
): Promise<TResponse> {
  const url = input.startsWith('http') ? input : `${API_BASE}${input}`;
  const response = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...init,
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    let message = `Request failed: ${response.status}`;
    try {
      const json = JSON.parse(errorText) as { message?: string; error?: string };
      message = (json.message ?? json.error ?? errorText) || message;
    } catch {
      if (errorText) message = errorText;
    }
    throw new Error(message);
  }

  return (await response.json()) as TResponse;
}

