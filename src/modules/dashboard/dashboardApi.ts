import type { DashboardData, Todo, User } from './dashboardTypes';

const API_BASE_URL = 'https://jsonplaceholder.typicode.com';

export async function fetchDashboardData(signal: AbortSignal): Promise<DashboardData> {
  const [usersResponse, todosResponse] = await Promise.all([
    fetch(`${API_BASE_URL}/users`, { signal }),
    fetch(`${API_BASE_URL}/todos`, { signal }),
  ]);

  if (!usersResponse.ok || !todosResponse.ok) {
    throw new Error('The mock API returned an unexpected response.');
  }

  const [users, todos] = await Promise.all([
    usersResponse.json() as Promise<User[]>,
    todosResponse.json() as Promise<Todo[]>,
  ]);

  return { users, todos };
}

