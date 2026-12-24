import { TodoProvider } from './contexts/TodoContext';
import Header from './components/Header/Header';
import TodoList from './components/TodoList';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <div className="app-container">
        <TodoProvider>
          <TodoList />
        </TodoProvider>
      </div>
    </>
  );
}

export default App;