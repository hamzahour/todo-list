import { Link } from 'react-router';
import { useTodoContext } from '../contexts/TodoContext';
import { PATHS } from '../paths';

function ArchivedTaskList() {
  const { state, actions } = useTodoContext();

  const archivedTodos = (state?.todos || []).filter((t) => Boolean(t.archived));

  return (
    <main className="todo-app">
      <h1>Tâches Archivées</h1>

      <div style={{ marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <span>Total archivé : {archivedTodos.length}</span>
        <Link to={PATHS.TODOS.href} style={{ color: '#2563eb', textDecoration: 'none', fontWeight: '500' }}>
          ← Retour aux tâches actives
        </Link>
      </div>

      {archivedTodos.length === 0 ? (
        <div className="empty-state">
          <p>Aucune tâche archivée pour le moment.</p>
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
                  Restaurer
                </button>
                <button
                  type="button"
                  className="btn-delete"
                  onClick={() => actions?.deleteTodo && actions.deleteTodo(todo.id)}
                >
                  Supprimer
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