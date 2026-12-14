
export const Form = ({ onNewTodo }) => { // recibimos la funcion del padre (TodoPage)

    const handleSubmit = (ev) => {
        ev.preventDefault();

        const tarea = ev.target.todoInput.value.trim(); // recogemos la tarea y la descripcion para crear la nueveTarea
        const descripcion = ev.target.todoDesc.value.trim();

        if (!tarea) return;

        // Creamos el objeto de la nueva tarea cuando el usuario lo escribe en el formulario.
        const nuevaTarea = {
            id: Date.now(),
            todo: tarea,
            description: descripcion,
            done: false,
            date: new Date().toLocaleDateString(),
        };

        // Enviamos la nueva tarea al componente padre (TodoPage).
        // El padre ejecuta handleNewTodo(nuevaTarea), que utiliza dispatch
        // para enviar la acción al reducer. El reducer devuelve un nuevo
        // estado con la tarea añadida y React actualiza la lista de tareas.
        onNewTodo(nuevaTarea);

        // Limpiamos el formulario.
        ev.target.reset();
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" id="todoInput" name="todoInput" placeholder="Nueva tarea" />

            <textarea name="todoDesc" id="todoDesc" placeholder="Descripción de la tarea" />

            <button type="submit">Añadir</button>
        </form>
    );
};
