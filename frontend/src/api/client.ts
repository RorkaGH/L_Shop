export async function apiFetch<TResponse, TBody = unknown>(
  input: string,
  init?: RequestInit & { body?: TBody },
): Promise<TResponse> {
  const response = await fetch(input, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
    },
    ...init,
    body: init?.body ? JSON.stringify(init.body) : undefined,
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(errorText || `Request failed with status ${response.status}`);
  }

  return (await response.json()) as TResponse;
}

