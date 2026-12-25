import { useState, useEffect } from 'react';
import { useTodoContext } from '../contexts/TodoContext';
import { Trans, useLingui } from '@lingui/react/macro';

function TodoItem({ todo }) {
  const { actions } = useTodoContext();
  const { t } = useLingui();
  const [editText, setEditText] = useState(todo.text);

  useEffect(() => {
    setEditText(todo.text);
  }, [todo.text, todo.isEditing]);

  const handleSave = () => {
    const trimmed = editText.trim();
    if (trimmed) {
      actions.saveTodo(todo.id, trimmed);
    } else {
      actions.cancelEdit(todo.id);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      e.preventDefault();
      setEditText(todo.text);
      actions.cancelEdit(todo.id);
    }
  };

  return (
    <li className={`todo-item ${todo.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={todo.completed}
        onChange={() => actions.toggleTodo(todo.id)}
        aria-label={t`Marquer ${todo.text}`}
      />

      {todo.isEditing ? (
        <input
          type="text"
          className="todo-edit-input"
          value={editText}
          onChange={(e) => setEditText(e.target.value)}
          onKeyDown={handleKeyDown}
          onBlur={handleSave}
          autoFocus
        />
      ) : (
        <span
          className="todo-text"
          onDoubleClick={() => actions.startEdit(todo.id)}
        >
          {todo.text}
        </span>
      )}

      <div className="todo-actions">
        {!todo.isEditing && (
          <button
            type="button"
            className="btn-edit"
            onClick={() => actions.startEdit(todo.id)}
          >
            <Trans>Éditer</Trans>
          </button>
        )}
        <button
          type="button"
          className="btn-archive"
          onClick={() => actions.archiveTodo(todo.id)}
          titre={t`Archiver cette tâche`}
        >
          <Trans>Archiver</Trans>
        </button>
        <button
          type="button"
          className="btn-delete"
          onClick={() => actions.deleteTodo(todo.id)}
        >
          <Trans>Supprimer</Trans>
        </button>
      </div>
    </li>
  );
}

export default TodoItem;