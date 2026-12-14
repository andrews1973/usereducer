// Sintaxis general:
// const [state, dispatch] = useReducer(reducer, initialArg, init);

import { useReducer } from 'react';
import { todoReducer } from '../reduces/todoReducer';


export const TodoPage = () => {
  const [todos, dispatch] = useReducer(todoReducer, []);

  const handleSubmit = (ev) => {
    ev.preventDefault();

    const value = ev.target.todo.value.trim();
    if (!value) return;

    const newTodo = {
      id: Date.now(),
      todo: value,
    };

    const action = {
      type: 'add todo',
      payload: newTodo,
    };

    dispatch(action);

    ev.target.reset();
  };

  const onDeleteTodo = (id) => {
    const action = {
      type: 'delete todo',
      payload: id,
    };

    dispatch(action);
  };

  return (
    <div>
      <h1>Todo List</h1>
      <hr />

      <form onSubmit={handleSubmit}>
        <input type="text" id="todo" name="todo" placeholder="Nueva tarea" />
        <button type="submit">Añadir</button>
      </form>

      <h2>Mostrar Tareas</h2>
      <ul>
        {todos.map((item) => (
          <li key={item.id}>
            {item.todo} -{' '}
            <button onClick={() => onDeleteTodo(item.id)}>Eliminar</button>
          </li>
        ))}
      </ul>
    </div>
  );
};