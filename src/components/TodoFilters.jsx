import React from 'react';
import { useRecoilState } from 'recoil';
import { filterState } from '../atoms/filterAtom';

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(filterState);

  return (
  <div className="filter-buttons">
    <button onClick={() => setFilter('all')}>Todas</button>
    <button onClick={() => setFilter('completed')}>Concluídas</button>
    <button onClick={() => setFilter('pending')}>Pendentes</button>
  </div>
);

};
