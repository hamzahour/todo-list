import { useTodoContext } from '../contexts/TodoContext';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';

function TodoList() {
  const { state, actions, selectors } = useTodoContext();

  const filteredTodos = selectors.getTodos();
  const stats = selectors.getStats();

  return (
    <main className="todo-app">
      <h1>Gestionnaire de Tâches</h1>

      <div className="todo-controls">
        <div className="filter-buttons">
          <button
            type="button"
            className={`filter-btn ${state.filter === 'all' ? 'active' : ''}`}
            onClick={() => actions.setFilter('all')}
          >
            Toutes
          </button>
          <button
            type="button"
            className={`filter-btn ${state.filter === 'active' ? 'active' : ''}`}
            onClick={() => actions.setFilter('active')}
          >
            En cours
          </button>
          <button
            type="button"
            className={`filter-btn ${state.filter === 'completed' ? 'active' : ''}`}
            onClick={() => actions.setFilter('completed')}
          >
            Terminées
          </button>
        </div>

        <span className="todo-counter">
          {stats.completed} / {stats.total} tâches terminées
          {stats.active > 0 && ` • ${stats.active} restante${stats.active > 1 ? 's' : ''}`}
        </span>
      </div>

      <TodoForm />

      {state.todos.length === 0 ? (
        <div className="empty-state">
          <p>Aucune tâche pour le moment.</p>
        </div>
      ) : filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>Aucune tâche ne correspond à ce filtre.</p>
        </div>
      ) : (
        <ul className="todo-list">
          {filteredTodos.map((todo) => (
            <TodoItem key={todo.id} todo={todo} />
          ))}
        </ul>
      )}
    </main>
  );
}

export default TodoList;