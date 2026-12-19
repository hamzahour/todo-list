import { TodoProvider } from './contexts/TodoContext';
import TodoApp from './components/TodoApp';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <TodoProvider>
        <TodoApp />
      </TodoProvider>
    </div>
  );
}

export default App;