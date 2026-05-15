const API_URL = 'http://localhost:3002/requests';

export async function getRequests() {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Can not get requests');
  return response.json();
}
export async function getRequest(id) {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) throw new Error('No request found!');
  return response.json();
}

export async function createRequest(request) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('Can not create request!');
  return response.json();
}

export async function updateRequest(id, request) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(request),
  });
  if (!response.ok) throw new Error('Can not update request');
  return response.json();
}

export async function deleteRequest(id) {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok) throw new Error('Can not delete request');
}
