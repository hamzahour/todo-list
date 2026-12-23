import { createContext, useContext, useEffect, useReducer } from "react";
import {
  TODO_ACTIONS,
  todoReducer,
  initialState as todoInitialState,
} from "../reducers/TodoReducer";
import useTodoApi from "../hooks/useTodoApi";

const TodoContext = createContext();

// eslint-disable-next-line react-refresh/only-export-components
export const useTodoContext = () => {
  const context = useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within TodoProvider");
  }
  return context;
};

export const TodoProvider = ({ children }) => {
  const [state, dispatch] = useReducer(todoReducer, todoInitialState);

  const {
    todos: apiTodos,
    loading: apiLoading,
    error: apiError,
    addTodo,
    updateTodo,
    deleteTodo: apiDeleteTodo,
    refetch,
  } = useTodoApi();

  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
  }, [apiTodos]);

  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: apiLoading });
  }, [apiLoading]);

  useEffect(() => {
    dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: apiError });
  }, [apiError]);

  const runApiCall = async (optimisticAction, apiCall) => {
    dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: null });
    dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: true });
    dispatch(optimisticAction);
    try {
      await apiCall();
    } catch (err) {
      dispatch({ type: TODO_ACTIONS.SET_ERROR, payload: err.message });
      
      dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: apiTodos });
    } finally {
      dispatch({ type: TODO_ACTIONS.SET_LOADING, payload: false });
    }
  };

  const actions = {
    addTodo: (text) => {
      const newTodo = {
        id: Math.max(0, ...state.todos.map((todo) => todo.id)) + 1,
        text,
        isEditing: false,
        completed: false,
      };
      return runApiCall({ type: TODO_ACTIONS.ADD, payload: newTodo }, () =>
        addTodo(text),
      );
    },

    toggleTodo: (id) => {
      const todo = state.todos.find((t) => t.id === id);
      if (!todo) return;
      return runApiCall({ type: TODO_ACTIONS.TOGGLE, payload: id }, () =>
        updateTodo(id, { completed: !todo.completed }),
      );
    },

    saveTodo: (id, text) =>
      runApiCall({ type: TODO_ACTIONS.UPDATE, payload: { id, text } }, () =>
        updateTodo(id, { text }),
      ),

    deleteTodo: (id) => {
      dispatch({ type: TODO_ACTIONS.DELETE, payload: id });
    },

    startEdit: (id) => dispatch({ type: TODO_ACTIONS.START_EDIT, payload: id }),
    cancelEdit: (id) =>
      dispatch({ type: TODO_ACTIONS.CANCEL_EDIT, payload: id }),
    setTodos: (todos) =>
      dispatch({ type: TODO_ACTIONS.SET_TODOS, payload: todos }),
    setFilter: (filter) =>
      dispatch({ type: TODO_ACTIONS.SET_FILTER, payload: filter }),
    archiveTodo: (id) => {
      dispatch({ type: TODO_ACTIONS.ARCHIVE, payload: id });},
    restoreTodo: (id) => {
      dispatch({ type: TODO_ACTIONS.RESTORE, payload: id });},

    refetch: () => refetch(),
  };

  const selectors = {
    getTodos: () => {
      const nonArchived = (state.todos || []).filter((t) => !t.archived);
      switch (state.filter) {
        case "active":
          return nonArchived.filter((todo) => !todo.completed);
        case "completed":
          return nonArchived.filter((todo) => todo.completed);
        default:
          return nonArchived;
      }
    },

    getArchivedTodos: () => {
      return (state.todos || []).filter((t) => Boolean(t.archived));
    },

    getStats: () => {
      const nonArchived = (state.todos || []).filter((t) => !t.archived);
      const total = nonArchived.length;
      const completed = nonArchived.filter((todo) => todo.completed).length;
      return { total, active: total - completed, completed };
    },
  };
  const value = { state, actions, selectors };

  return <TodoContext.Provider value={value}>{children}</TodoContext.Provider>;
};