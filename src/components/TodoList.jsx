import { useTodoContext } from '../contexts/TodoContext';
import TodoForm from './TodoForm';
import TodoItem from './TodoItem';
import { Plural, Trans } from '@lingui/react/macro';

function TodoList() {
  const { state, actions, selectors } = useTodoContext();

  const filteredTodos = selectors.getTodos();
  const stats = selectors.getStats();

  return (
    <main className="todo-app">
      <h1>
        <Trans>Gestionnaire de Tâches</Trans>
      </h1>

      <div className="todo-controls">
        <div className="filter-buttons">
          <button
            type="button"
            className={`filter-btn ${state.filter === 'all' ? 'active' : ''}`}
            onClick={() => actions.setFilter('all')}
          >
            <Trans>Toutes</Trans>
          </button>
          <button
            type="button"
            className={`filter-btn ${state.filter === 'active' ? 'active' : ''}`}
            onClick={() => actions.setFilter('active')}
          >
            <Trans>En cours</Trans>
          </button>
          <button
            type="button"
            className={`filter-btn ${state.filter === 'completed' ? 'active' : ''}`}
            onClick={() => actions.setFilter('completed')}
          >
            <Trans>Terminées</Trans>
          </button>
        </div>

        <span className="todo-counter">
          <Trans>
            {stats.completed} / {stats.total} tâches terminées
          </Trans>
          {stats.active > 0 && (
            <>
              {' • '}
              <Plural value={stats.active} one="# restante" other="# restantes" />
            </>
          )}
        </span>
      </div>

      <TodoForm />

      {state.todos.length === 0 ? (
        <div className="empty-state">
          <p>
            <Trans>Aucune tâche pour le moment.</Trans>
          </p>
        </div>
      ) : filteredTodos.length === 0 ? (
        <div className="empty-state">
          <p>
            <Trans>Aucune tâche ne correspond à ce filtre.</Trans>
            </p>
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