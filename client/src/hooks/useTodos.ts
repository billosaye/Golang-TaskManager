import { useEffect, useState } from 'react';
import { type Todo } from '../types/todo';
import * as api from '../api/todoApi';

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    api.getTodos().then(data => {
      setTodos(data);
      setLoading(false);
    });
  }, []);

  const add = async (task: string) => {
    const newTodo = await api.addTodo(task);
    setTodos(prev => [...prev, newTodo]);
  };

  const toggle = async (id: number) => {
    const updated = await api.toggleTodo(id);
    setTodos(prev => prev.map(t => t.id === id ? updated : t));
  };

  const remove = async (id: number) => {
    await api.deleteTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  };

  return { todos, loading, add, toggle, remove };
}
