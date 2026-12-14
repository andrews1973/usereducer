// Recibimos la tarea y las funciones del componente padre, las necesita porque aqui estan los botones eliminar y toogle.
export const Todo = ({ tarea, handleDeleteTodo, handleToggleTodo }) => {
  return (
    // Aplicamos una clase CSS dependiendo de si la tarea está completada.
    <li className={tarea.done ? 'grey' : 'black'}>

      <span>
        {/* Mostramos el título y la descripción de la tarea. */}
        <strong>{tarea.todo}</strong> - {tarea.description}
      </span>

      <span>
        {/* Al hacer clic, llamamos a la función para eliminar la tarea por su ID. */}
        <button onClick={() => handleDeleteTodo(tarea.id)}>
          Eliminar
        </button>

        {/* Al hacer clic, cambiamos el estado de la tarea. */}
        <button onClick={() => handleToggleTodo(tarea.id)}>
          {/* El texto cambia dependiendo de si está completada o pendiente. */}
          {tarea.done ? 'Marcar como pendiente' : 'Marcar como completada'}
        </button>
      </span>

    </li>
  );
};

