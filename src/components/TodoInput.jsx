import { useState } from 'react';
import { useSetRecoilState } from 'recoil';
import { todoListState } from '../atoms/todoAtom';

export default function TodoInput() {
  const [text, setText] = useState('');
  const setTodoList = useSetRecoilState(todoListState);

  const addTodo = () => {
    if (text.trim() === '') return;
    setTodoList((oldTodos) => [
      ...oldTodos,
      { id: Date.now(), text, completed: false },
    ]);
    setText('');
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      addTodo();
    }
  };

  return (
    <div>
      <input
        type="text"
        value={text}
        placeholder="Digite uma tarefa..."
        onChange={(e) => setText(e.target.value)}
        onKeyDown={handleKeyDown}
      />
      <button onClick={addTodo}>Adicionar</button>
    </div>
  );
}
