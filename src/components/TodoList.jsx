import TodoItem from './TodoItem';

function TodoList({
  todos,
  totalCount,
  remainingCount,
  filter,
  onFilterChange,
  onToggle,
  onDelete,
  onToggleAll,
  onDeleteAll,
  onStartEdit,
  onFinishEdit,
  onCancelEdit,
}) {
  return (
    <section className="todo-list-section">
      <div className="todo-controls">
        <div className="filter-buttons">
          <button
            type="button"
            className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            Toutes
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
            onClick={() => onFilterChange('active')}
          >
            En cours
          </button>
          <button
            type="button"
            className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
            onClick={() => onFilterChange('completed')}
          >
            Terminées
          </button>
        </div>

        <span className="todo-counter">
          {remainingCount} tâche{remainingCount > 1 ? 's' : ''} restante{remainingCount > 1 ? 's' : ''}
        </span>
      </div>

      {totalCount > 0 && (
        <div className="bulk-actions">
          <button type="button" className="btn-bulk" onClick={onToggleAll}>
            Tout cocher / décocher
          </button>
          <button type="button" className="btn-bulk btn-danger" onClick={onDeleteAll}>
            Tout supprimer
          </button>
        </div>
      )}

      {todos.length === 0 ? (
        <p className="empty-message">
          {totalCount === 0
            ? 'Aucune tâche pour le moment.'
            : 'Aucune tâche ne correspond à ce filtre.'}
        </p>
      ) : (
        <ul className="todo-list">
          {todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={onToggle}
              onDelete={onDelete}
              onStartEdit={onStartEdit}
              onFinishEdit={onFinishEdit}
              onCancelEdit={onCancelEdit}
            />
          ))}
        </ul>
      )}
    </section>
  );
}

export default TodoList;