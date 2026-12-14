
import { useReducer, useEffect } from "react";

import { todoReducer } from "../reduces/todoReducer";

import { Form } from "../componentes/Form";
import { TodoList } from "../componentes/TodoList";

// React ejecuta esta funcion init para recuperar las tareas de localStorage. Si no hay tareas devolvemos array vacio
const init = () => {
  return JSON.parse(localStorage.getItem('tareas')) || [];
};

const TodoPage = () => {

  // Inicializamos el estado, que es el array de tareas con un useReducer.
  // Recibe dos argumentos: el primero es el estado actual (state) y el segundo es la acción (action) que indica qué cambio se desea realizar.
  // la funcion useReducer tiene 3 parametros la llamada a la funcion todoReducer, el valor inicial, y la funcion inicializadora que inicializa el estado (tareas)
  // todoReducer es una funcion reducer. Gestiona las acciones y devuelve el nuevo estado. 
  // recibe dos argumentos: el primero es el estado actual (state) y el segundo es la acción (action) que indica qué cambio se desea realizar.
  // todoReducer = (state = [], { type, payload }) y hemos desestructurado action en type y payload
  // dispatch envia acciones (objetos que contienen propiedades como type y payload) al reducer, todoReducer(state, action), que devuelve el nuevo estado
  // leer abajo
  const [tareas, dispatch] = useReducer(todoReducer, [], init);

  // Guardamos los cambios en localStorage.
  useEffect(() => {
    localStorage.setItem('tareas', JSON.stringify(tareas));
  }, [tareas]);

  // Añadir tarea.

  const handleNewTodo = (nuevaTarea) => { // NUEVA TAREA LA CREAREMOS EN FORM
    // acciones que envia dispatch al reducer (todoReducer) 
    const action = {
      type: 'añadir tarea',
      payload: nuevaTarea,
    };

    dispatch(action); 
    // Estamos enviando la acción, un objeto que contiene dos propiedades type y payload a todoReducer que devuelve el nuevo estado al array tareas

  };

  // Eliminar tarea.
  const handleDeleteTodo = (id) => {

    const action = {
      type: 'borrar tarea',
      payload: id,
    };

    dispatch(action);

  };

  // Cambiar estado de la tarea.
  const handleToggleTodo = (id) => {

    const action = {
      type: 'toggle estado tarea',
      payload: id,
    };

    dispatch(action);

  };

  return (
    <main>
      <h1>Todo List</h1>

      <Form onNewTodo={handleNewTodo} />

      {/*<Form onNewTodo={(newTodo) => handleNewTodo(newTodo)} /> NO ES NECESARIO ENVIARLE EL PARAMETRO*/}

      <TodoList
        tareas={tareas}
        handleDeleteTodo={handleDeleteTodo}
        handleToggleTodo={handleToggleTodo}
      />

    </main>
  );
};

export default TodoPage;

/* 

useReducer es una alternativa a useState que permite tener centralizadas en un único lugar todas las acciones que modifican el estado de un componente o aplicación.
un reducer tiene que retornar un nuevo estado, dentro de un reducer sera habitual tener un CRUD agregar borrar actualizar...

Mientras que useState es ideal para estados simples e independientes (un booleano, un contador, un input), useReducer es recomendable cuando:

    El estado tiene una estructura compleja (objetos anidados o arrays de objetos).
    El siguiente estado depende estrechamente del anterior. elminar actualziar 
    Existen múltiples acciones distintas que modifican el mismo estado y queremos mantener la lógica de actualización organizada y fácil de testear.

    Es una función normal de JavaScript, pero no puede ser asíncrona. 
    Y TIENE QUE SER PURA, NO DEPENDER DE NADA EXTERNO NI EFECTOS SECUNDARIOS, NADA DE USEEFECT NI FETCH
    
Debe ser una función pura: dado un mismo estado y una misma acción, siempre debe devolver exactamente el mismo resultado, sin depender de factores externos:

    No debe tener efectos secundarios (nada de useEffect ni peticiones fetch).
    Se debe ejecutar de forma completamente síncrona.
    No debe leer ni escribir directamente en localStorage o sessionStorage (eso se considera un efecto secundario).
    Para modificar el state ESTADO, solo se puede hacer enviando una acción a través de DISPATCH.

Inmutabilidad: siempre debe retornar un nuevo estado y nunca mutar el estado anterior directamente (hay que usar .map(), .filter() o el operador spread ... en lugar de .push()).

Recibe dos argumentos: el primero es el estado actual (state) y el segundo es la acción (action) que indica qué cambio se desea realizar.
LA ACCION ES VOY A AÑADIR VOY A BORRAR VOY A ACTUALIZAR, AL HACER CLICK EN UN BOTON

EL ATION CONSTA DE DOS PARTES
EL ACTION RECIBE DOS COSAS EL TIPO DE ACCION (BORRAR, ELIMINIAR... que es UN STRING) Y OPCIONAL EL PAYLOAD QUE ES EL CONTENIDO
es decir lo dentro del payload lo  QUE NECESITO PARA ralizar esa accion, EL ID BORRAR, EL BODY EN CREAR, EL ID Y EL BODY (ACTUALIZAR)

Por convención, una action es un objeto con dos propiedades:

    type (obligatoria): un string que describe qué acción ha ocurrido (ej. 'añadir tarea').
    payload (opcional): los datos necesarios para ejecutar esa actualización (ej. el nuevo objeto tarea o el id a eliminar).

SIEMPRE TIENE QUE RETORNAR UN ESTADO
*/

/*
<Form onNewTodo={handleNewTodo} />
Estamos pasando una función al componente Form mediante una prop llamada onNewTodo.
- onNewTodo: nombre de la prop que recibirá el hijo.
- handleNewTodo: función que tenemos definida en el padre.
¿Qué conseguimos? Que Form pueda avisar a TodoPage cuando se crea una nueva tarea.

<TodoList tareas={tareas} handleDeleteTodo={handleDeleteTodo} handleToggleTodo={handleToggleTodo} />
tareas	Array de tareas para Mostrar las tareas.
handleDeleteTodo	Función	Eliminar una tarea.
handleToggleTodo	Función	Marcar una tarea como completada o pendiente.

1. Los datos y las funciones bajan: el padre pasa información y funciones a los hijos mediante props.
2. Las acciones suben: los hijos ejecutan las funciones recibidas para comunicar al padre qué acción quieren realizar.
Los hijos no necesitan conocer useReducer ni dispatch. Solamente necesitan recibir las funciones que les permiten solicitar cambios
*/
