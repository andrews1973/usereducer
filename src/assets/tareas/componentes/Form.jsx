
export const Form = ({ onNewTodo }) => {

  const handleSubmit = (ev) => {
    ev.preventDefault();

    const tarea = ev.target.todoInput.value.trim();
    const descripcion = ev.target.todoDesc.value.trim();

    if (!tarea) return;

    // Creamos el objeto de la nueva tarea.
    const nuevaTarea = {
      id: Date.now(),
      todo: tarea,
      description: descripcion,
      done: false,
      date: new Date().toLocaleDateString(),
    };

    // Enviamos la tarea al componente padre.
    onNewTodo(nuevaTarea);

    // Limpiamos el formulario.
    ev.target.reset();
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        id="todoInput"
        name="todoInput"
        placeholder="Nueva tarea"
      />

      <textarea
        name="todoDesc"
        id="todoDesc"
        placeholder="Descripción de la tarea"
      />

      <button type="submit">Añadir</button>
    </form>
  );
};
