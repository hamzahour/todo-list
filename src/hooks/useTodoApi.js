import { useState, useEffect } from "react";
import { t } from "@lingui/core/macro";

const BASE_URL = "https://dummyjson.com";
export const USER_ID = 1;

const adaptTodo = (todo) => ({
  id: todo.id,
  text: todo.todo,
  completed: todo.completed,
  isEditing: false,
  userId: todo.userId,
});


const request = async (path, options) => {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) {
    const error = new Error(t`Erreur HTTP : ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.json();
};

const JSON_HEADERS = { "Content-Type": "application/json" };

const useTodoApi = () => {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Recuperer tous les todos
  const fetchTodos = async (limit = 10) => {
    try {
      setLoading(true);
      setError(null);
      const data = await request(`/todos?limit=${limit}`);
      setTodos(data.todos.map(adaptTodo));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  
  const addTodo = async (text) => {
    try {
      setLoading(true);
      setError(null);
      const created = await request("/todos/add", {
        method: "POST",
        headers: JSON_HEADERS,
        body: JSON.stringify({ todo: text, completed: false, userId: USER_ID }),
      });
      
      const newId = Math.max(0, ...todos.map((t) => t.id)) + 1;
      const newTodo = { ...adaptTodo(created), id: newId };
      setTodos((prev) => [...prev, newTodo]);
      return newTodo;
    } catch (err) {
      setError(err.message);
      throw err; 
    } finally {
      setLoading(false);
    }
  };

  const updateTodo = async (id, updates) => {
    try {
      setLoading(true);
      setError(null);
      const body = {};
      if (updates.text !== undefined) body.todo = updates.text;
      if (updates.completed !== undefined) body.completed = updates.completed;
      try {
        await request(`/todos/${id}`, {
          method: "PATCH",
          headers: JSON_HEADERS,
          body: JSON.stringify(body),
        });
      } catch (err) {

        if (err.status !== 404) throw err;
      }
      setTodos((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...updates } : t)),
      );
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  
  const deleteTodo = async (id) => {
    try {
      setLoading(true);
      setError(null);
      try {
        await request(`/todos/${id}`, { method: "DELETE" });
      } catch (err) {
        if (err.status !== 404) throw err;
      }
      setTodos((prev) => prev.filter((t) => t.id !== id));
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchTodos();
  }, []);

  return {
    todos,
    loading,
    error,
    addTodo,
    updateTodo,
    deleteTodo,
    refetch: fetchTodos,
  };
};

export default useTodoApi;