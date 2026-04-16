const API_BASE = 'http://localhost:8001';

export async function extractRecipe(url) {
  const response = await fetch(`${API_BASE}/extract`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ url }),
  });
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.detail || 'Extraction failed');
  }
  return response.json();
}

export async function getHistory() {
  const response = await fetch(`${API_BASE}/recipes`);
  if (!response.ok) throw new Error('Failed to fetch history');
  return response.json();
}
