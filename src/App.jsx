import { TodoProvider } from './contexts/TodoContext';
import TodoList from './components/TodoList';
import './App.css';
import PageNotFound from './components/ErrorPages/PageNotFound';
import { PATHS } from './paths';
import { Route , Routes , Navigate} from 'react-router';

function App() {
  return (
    <div className="app-container">
      <TodoProvider>
        <Routes>
          <Route path={PATHS.TODOS.href} element={<TodoList />} />
              {/* Redirection de la racine vers /todos */}
          <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
          <Route path="/*" element={<PageNotFound />} />
        </Routes>
      </TodoProvider>
    </div>
  
  );
}

export default App;