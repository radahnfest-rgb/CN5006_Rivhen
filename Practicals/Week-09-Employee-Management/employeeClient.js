const base = '/api/persons';

export async function employeeRequest(path = '', { method = 'GET', data, signal } = {}) {
  const response = await fetch(base + path, {
    method, signal, headers: data && { 'Content-Type': 'application/json' },
    body: data && JSON.stringify(data)
  });
  const payload = await response.json();
  if (!response.ok) throw new Error(payload.error || 'Employee request failed.');
  return payload;
}

export const readEmployees = (path, signal) => employeeRequest(path, { signal });
