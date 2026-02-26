import { create } from "zustand";
import { supabase } from "@/integrations/supabase/client";

export interface Todo {
  id: string;
  text: string;
  done: boolean;
  created_at?: string;
}

interface TodoState {
  todos: Todo[];
  loading: boolean;
  error: string | null;
  fetch: () => Promise<void>;
  add: (text: string) => Promise<void>;
  toggle: (id: string) => Promise<void>;
  remove: (id: string) => Promise<void>;
}

export const useTodoStore = create<TodoState>()((set, get) => ({
  todos: [],
  loading: false,
  error: null,

  fetch: async () => {
    set({ loading: true, error: null });
    const { data, error } = await supabase
      .from("todos")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      set({ error: error.message, loading: false });
      return;
    }
    set({ todos: data ?? [], loading: false });
  },

  add: async (text) => {
    if (!text.trim()) return;
    const newTodo: Omit<Todo, "created_at"> = {
      id: crypto.randomUUID(),
      text: text.trim(),
      done: false,
    };

    set((state) => ({ todos: [newTodo, ...state.todos] }));

    const { error } = await supabase.from("todos").insert(newTodo);
    if (error) {
      set((state) => ({
        todos: state.todos.filter((t) => t.id !== newTodo.id),
        error: error.message,
      }));
    }
  },

  toggle: async (id) => {
    const todo = get().todos.find((t) => t.id === id);
    if (!todo) return;
    const newDone = !todo.done;

    set((state) => ({
      todos: state.todos.map((t) =>
        t.id === id ? { ...t, done: newDone } : t
      ),
    }));

    const { error } = await supabase
      .from("todos")
      .update({ done: newDone })
      .eq("id", id);

    if (error) {
      set((state) => ({
        todos: state.todos.map((t) =>
          t.id === id ? { ...t, done: !newDone } : t
        ),
        error: error.message,
      }));
    }
  },

  remove: async (id) => {
    const prev = get().todos;

    set((state) => ({
      todos: state.todos.filter((t) => t.id !== id),
    }));

    const { error } = await supabase.from("todos").delete().eq("id", id);
    if (error) {
      set({ todos: prev, error: error.message });
    }
  },
}));
