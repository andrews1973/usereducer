
export const Todo = ({ item, handleDeleteTodo, handleToggleTodo }) => {
  return (
    <li className={item.done ? 'grey' : 'black'}>

      <span>
        {item.todo} - {item.description}
      </span>

      <span>
        <button onClick={() => handleDeleteTodo(item.id)}>
          Eliminar
        </button>

        <button onClick={() => handleToggleTodo(item.id)}>
          {item.done
            ? 'Marcar como pendiente'
            : 'Marcar como completada'}
        </button>
      </span>

    </li>
  );
};

