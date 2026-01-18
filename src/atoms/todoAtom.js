import { atom } from 'recoil';

export const todoListState = atom({
  key: 'todoListState',
  default: [], // lista de tarefas começa vazia
});
