import { type Todo } from '../types/todo';

const API_URL = 'http://localhost:8080/todos';

export async function getTodos(): Promise<Todo[]> {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addTodo(task: string): Promise<Todo> {
  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ task, done: false }),
  });
  return res.json();
}

export async function toggleTodo(id: number): Promise<Todo> {
  const res = await fetch(`${API_URL}/${id}/toggle`, {
    method: 'PATCH',
  });
  return res.json();
}

export async function deleteTodo(id: number): Promise<void> {
  await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
}
