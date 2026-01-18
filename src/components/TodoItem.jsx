import { useSetRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoAtom';

export default function TodoItem({ todo }) {
  const setTodoList = useSetRecoilState(todoListState);

  const toggleComplete = () => {
    setTodoList((oldTodos) =>
      oldTodos.map((t) =>
        t.id === todo.id ? { ...t, completed: !t.completed } : t
      )
    );
  };

  const removeTodo = () => {
    setTodoList((oldTodos) => oldTodos.filter((t) => t.id !== todo.id));
  };

  return (
  <li>
    <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
      {todo.text}
    </span>
    <div className="task-buttons">
      <button onClick={toggleComplete}>
        {todo.completed ? 'Desmarcar' : 'Concluir'}
      </button>
      <button onClick={removeTodo}>Remover</button>
    </div>
  </li>
);

}
