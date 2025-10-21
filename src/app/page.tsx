"use client";

import { useState, useEffect } from "react";
import { Todo } from "@/types/todo";
import TodoForm from "@/components/TodoForm";
import TodoItem from "@/components/TodoItem";

export default function Home() {
  const [todos, setTodos] = useState<Todo[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem("todos");
    if (saved) setTodos(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  const addTodo = (task: string, deadline: string) => {
    const newTodo: Todo = { id: Date.now(), task, deadline, done: false };
    setTodos([newTodo, ...todos]);
  };



  const toggleTodo = (id: number) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, done: !todo.done } : todo
      )
    );
  };

  const deleteTodo = (id: number) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  return (
    <div className="w-full max-w-3xl">
      <div className="bg-white shadow-md rounded-2xl p-8 transition-all duration-300 hover:shadow-lg">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">Daftar Tugas</h2>
          <span className="text-sm text-gray-500">
            {todos.filter(t => !t.done).length} tugas belum selesai
          </span>
        </div>

        <TodoForm onAdd={addTodo} />

        <ul className="mt-6 space-y-3">
          {todos.length > 0 ? (
            todos.map((todo) => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
              />
            ))
          ) : (
            <p className="text-gray-400 text-center mt-10">
               Semua tugas sudah selesai atau belum ada tugas.
            </p>
          )}
        </ul>
      </div>
    </div>
  );
}
