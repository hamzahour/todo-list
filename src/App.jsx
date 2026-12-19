import { TodoProvider } from './contexts/TodoContext';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <TodoProvider>
        <TodoList />
      </TodoProvider>
    </div>
  );
}

export default App;