import { useState, useEffect } from "react";

export interface Todo {
  id: string;
  text: string;
  done: boolean;
}

const STORAGE_KEY = "todos";

export function useTodos() {
  const [todos, setTodos] = useState<Todo[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  }, [todos]);

  const add = (text: string) => {
    if (!text.trim()) return;
    setTodos((prev) => [{ id: crypto.randomUUID(), text: text.trim(), done: false }, ...prev]);
  };

  const toggle = (id: string) => {
    setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const remove = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id));
  };

  return { todos, add, toggle, remove };
}
