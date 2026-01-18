import { createGlobalStyle } from 'styled-components';

const GlobalStyle = createGlobalStyle`
  /* Reset e base */
  * {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
  }

  body {
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    background-color: #f4f4f4;
    color: #333;
    display: flex;
    justify-content: center;
    align-items: flex-start;
    min-height: 100vh;
    padding: 40px 20px;
  }

  #root {
    width: 100%;
    max-width: 500px;
  }

  h1 {
    text-align: center;
    margin-bottom: 20px;
  }

  input {
    width: 100%;
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
  }

  /* Botões gerais */
  button {
    padding: 10px;
    margin: 5px;
    border: none;
    border-radius: 4px;
    background-color: #0077cc;
    color: white;
    cursor: pointer;
    transition: background-color 0.3s ease;
  }

  button:hover {
    background-color: #d8ca08;
  }

  /* Botões de filtro em linha */
  .filter-buttons {
    display: flex;
    justify-content: space-between;
    margin-bottom: 20px;
  }

  .filter-buttons button {
    flex: 1;
    margin: 0 5px;
  }

  ul {
    list-style: none;
    padding: 0;
  }

  li {
    background-color: white;
    padding: 10px;
    margin-bottom: 10px;
    border-radius: 6px;
    box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  }

  /* Botões de tarefa em linha */
  .task-buttons {
    display: flex;
    justify-content: flex-end;
    gap: 10px;
    margin-top: 10px;
  }

  @media (max-width: 600px) {
    body {
      padding: 20px 10px;
    }

    .filter-buttons {
      flex-direction: column;
    }

    .filter-buttons button {
      margin: 5px 0;
    }

    .task-buttons {
      flex-direction: column;
      align-items: stretch;
    }
  }
`;

export default GlobalStyle;
