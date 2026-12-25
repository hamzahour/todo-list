import { Link } from 'react-router';
import { useTodoContext } from '../contexts/TodoContext';
import { PATHS } from '../paths';
import { Trans } from '@lingui/react/macro';

function ArchivedTaskList() {
  const { state, actions } = useTodoContext();

  const archivedTodos = (state?.todos || []).filter((t) => Boolean(t.archived));

  return (
    <main className="todo-app">
      <h1><Trans>Tâches Archivées</Trans></h1>

      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span><Trans>Total archivé : {archivedTodos.length}</Trans></span>
        <Link to={PATHS.TODOS.href} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>
          <Trans>← Retour aux tâches actives</Trans>
        </Link>
      </div>

      {archivedTodos.length === 0 ? (
        <div className="empty-state">
          <p><Trans>Aucune tâche archivée pour le moment.</Trans></p>
        </div>
      ) : (
        <ul className="todo-list">
          {archivedTodos.map((todo) => (
            <li key={todo.id} className={`todo-item ${todo.completed ? 'completed' : ''}`}>
              <span className="todo-text">{todo.text}</span>
              <div className="todo-actions">
                <button
                  type="button"
                  className="btn-save"
                  onClick={() => actions?.restoreTodo && actions.restoreTodo(todo.id)}
                >
                  <Trans>Restaurer</Trans>
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => actions?.deleteTodo && actions.deleteTodo(todo.id)}
                >
                  <Trans>Supprimer</Trans>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}

export default ArchivedTaskList;