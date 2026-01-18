import TodoInput from './components/TodoInput';
import TodoList from './components/TodoList';
import TodoFilters from './components/TodoFilters';
import GlobalStyle from './styles/global';

export default function App() {
  return (
    <>
      <GlobalStyle />
      <h1>Gerenciador de Tarefas</h1>
      <TodoInput />
      <TodoFilters />
      <TodoList />
    </>
  );
}
