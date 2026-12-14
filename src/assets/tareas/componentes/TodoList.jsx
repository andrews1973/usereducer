import { Todo } from "./Todo";

// Recibimos las tareas y las funciones del componente padre.
export const TodoList = ({ tareas, handleDeleteTodo, handleToggleTodo }) => {

  return (
    <section>
      <h2>Mostrar tareas</h2>

      <ul>
        {/* Recorremos el array para mostrar cada tarea. */}
        {tareas.map((tarea) => (
          <Todo
            key={tarea.id} // Identificador único de cada tarea.
            tarea={tarea} // Pasamos el objeto tarea con sus datos
            handleDeleteTodo={handleDeleteTodo} // Función para eliminarla.
            handleToggleTodo={handleToggleTodo} // Función para cambiar su estado.
          />
        ))}
      </ul>
    </section>
  );
};
