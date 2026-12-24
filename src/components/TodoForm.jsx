import { useState } from 'react';
import { useTodoContext } from '../contexts/TodoContext';
import { Trans, useLingui } from '@lingui/react/macro';

function TodoForm() {
  const [inputText, setInputText] = useState('');
  const { state, actions } = useTodoContext();
  const { t } = useLingui();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = inputText.trim();
    if (!trimmed) return;

    actions.addTodo(trimmed);
    setInputText('');
  };

  return (
    <form className="todo-form" onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="todo-input"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder={t`Ajouter une nouvelle tâche...`}
          aria-label={t`Nouvelle tâche`}
        />
        <button
          type="submit"
          className="btn-add"
          disabled={!inputText.trim()}
        >
          <Trans>Ajouter</Trans>
        </button>
      </div>

      <div className="form-status">
        {state.loading && (
          <span className="status-loading">
            <Trans>Chargement des données...</Trans>
            </span>
        )}
        {state.error && (
          <span className="status-error">{state.error}</span>
        )}
      </div>
    </form>
  );
}

export default TodoForm;