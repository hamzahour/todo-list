import { useState } from 'react'
import { useTodos } from './hooks/useTodos'
import { TODO_ACTIONS } from './reducers/TodoReducer'
import TodoForm from './components/TodoForm'
import TodoList from './components/TodoList'


function TodoApp() {
  const { todos, dispatch } = useTodos();
  const [filter, setFilter] = useState('all');

  const remainingCount = todos.filter((todo) => !todo.completed).length;

  const filteredTodos = todos.filter((todo) => {
    if (filter === 'active') return !todo.completed;
    if (filter === 'completed') return todo.completed;
    return true;
  });

  const handleAddTodo = (text) => {
    dispatch({ type: TODO_ACTIONS.ADD, payload: text });
  };

  const handleToggle = (id) => {
    dispatch({ type: TODO_ACTIONS.TOGGLE, payload: id });
  };

  const handleDelete = (id) => {
    dispatch({ type: TODO_ACTIONS.DELETE, payload: id });
  };

  const handleToggleAll = () => {
    dispatch({ type: TODO_ACTIONS.TOGGLE_ALL });
  };

  const handleDeleteAll = () => {
    dispatch({ type: TODO_ACTIONS.DELETE_ALL });
  };
  
  const handleStartEdit = (id) => {
    dispatch({ type: TODO_ACTIONS.START_EDIT, payload: id });
  };

  const handleFinishEdit = (id, text) => {
    dispatch({ type: TODO_ACTIONS.FINISH_EDIT, payload: { id, text } });
  };

  const handleCancelEdit = (id) => {
    dispatch({ type: TODO_ACTIONS.CANCEL_EDIT, payload: id });
  };

  return (
    <main className="todo-app">
      <h1 className="app-title">Ma Todo List</h1>
      <TodoForm onAddTodo={handleAddTodo} />
      <TodoList
        todos={filteredTodos}
        totalCount={todos.length}
        remainingCount={remainingCount}
        filter={filter}
        onFilterChange={setFilter}
        onToggle={handleToggle}
        onDelete={handleDelete}
        onToggleAll={handleToggleAll}
        onDeleteAll={handleDeleteAll}
        onStartEdit={handleStartEdit}
        onFinishEdit={handleFinishEdit}
        onCancelEdit={handleCancelEdit}
      />
    </main>
  );
}

export default TodoApp;