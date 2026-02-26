import { useState, useEffect } from "react";
import { useTodoStore } from "@/store/useTodoStore";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Plus, Trash2, Loader2 } from "lucide-react";

const Index = () => {
  const [input, setInput] = useState("");
  const todos = useTodoStore((s) => s.todos);
  const loading = useTodoStore((s) => s.loading);
  const add = useTodoStore((s) => s.add);
  const toggle = useTodoStore((s) => s.toggle);
  const remove = useTodoStore((s) => s.remove);
  const fetchTodos = useTodoStore((s) => s.fetch);

  useEffect(() => {
    fetchTodos();
  }, [fetchTodos]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    add(input);
    setInput("");
  };

  const remaining = todos.filter((t) => !t.done).length;

  return (
    <div className="flex min-h-screen items-start justify-center bg-background px-4 pt-[12vh]">
      <div className="w-full max-w-md">
        <h1 className="mb-8 text-3xl font-bold tracking-tight text-foreground">
          할 일
        </h1>

        <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="새로운 할 일을 입력하세요"
            className="flex-1"
          />
          <Button type="submit" size="icon" disabled={!input.trim()}>
            <Plus />
          </Button>
        </form>

        <ul className="space-y-1">
          {todos.map((todo) => (
            <li
              key={todo.id}
              className="group flex items-center gap-3 rounded-lg px-3 py-2.5 transition-colors hover:bg-muted"
            >
              <Checkbox
                checked={todo.done}
                onCheckedChange={() => toggle(todo.id)}
              />
              <span
                className={`flex-1 text-sm transition-all ${
                  todo.done
                    ? "text-muted-foreground line-through"
                    : "text-foreground"
                }`}
              >
                {todo.text}
              </span>
              <button
                onClick={() => remove(todo.id)}
                className="text-muted-foreground opacity-0 transition-opacity hover:text-destructive group-hover:opacity-100"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </li>
          ))}
        </ul>

        {todos.length > 0 && (
          <p className="mt-4 text-xs text-muted-foreground">
            {remaining}개 남음
          </p>
        )}

        {loading && todos.length === 0 && (
          <div className="mt-12 flex justify-center text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
          </div>
        )}

        {!loading && todos.length === 0 && (
          <p className="mt-12 text-center text-sm text-muted-foreground">
            아직 할 일이 없습니다
          </p>
        )}
      </div>
    </div>
  );
};

export default Index;
