

import { Todo } from "./Todo";

export const TodoList = ({ todos, handleDeleteTodo, handleToggleTodo }) => {

  return (
    <section>
      <h2>Mostrar tareas</h2>

      <ul>
        {todos.map((item) => (
          <Todo
            key={item.id}
            item={item}
            handleDeleteTodo={handleDeleteTodo}
            handleToggleTodo={handleToggleTodo}
          />
        ))}
      </ul>
    </section>
  );
};
