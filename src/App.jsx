import { TodoProvider } from './contexts/TodoContext';
import Header from './components/Header/Header';
import TodoList from './components/TodoList';
import ArchivedTaskList from './components/ArchivedTaskList';
import PageNotFound from './components/ErrorPages/PageNotFound';
import { Route, Routes, Navigate } from 'react-router';
import { PATHS } from './paths';
import './App.css';

function App() {
  return (
    <>
      <Header />
      <div className="app-container">
        <TodoProvider>
          <Routes>
            <Route path={PATHS.TODOS.href} element={<TodoList />} />
            <Route path={PATHS.ARCHIVES.href} element={<ArchivedTaskList />} />
            <Route path="/" element={<Navigate to={PATHS.TODOS.href} replace />} />
            <Route path="/*" element={<PageNotFound />} />
            <Route path={PATHS.HOME.href} element={<Navigate to={PATHS.TODOS.href} replace />} />
          </Routes>
        </TodoProvider>
      </div>
    </>
  );
}

export default App;