import { useState } from 'react';
import { useTodoContext } from '../contexts/TodoContext';

function TodoForm() {
  const [inputText, setInputText] = useState('');
  const { state, actions } = useTodoContext();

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
          placeholder="Ajouter une nouvelle tâche..."
          aria-label="Nouvelle tâche"
        />
        <button
          type="submit"
          className="btn-add"
          disabled={!inputText.trim()}
        >
          Ajouter
        </button>
      </div>

      <div className="form-status">
        {state.loading && (
          <span className="status-loading">Chargement des données...</span>
        )}
        {state.error && (
          <span className="status-error">{state.error}</span>
        )}
      </div>
    </form>
  );
}

export default TodoForm;