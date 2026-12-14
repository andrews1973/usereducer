import { todoReducer } from "../reduces/todoReducer"

const init= ()=>{ // accion pesada
    return localStorage.getItem(JSON.parse('todos') || [])

}

const [todos, dispatch] = useReducer(todoReducer, [], init) // se va a reinicializr con la funcion init ponemos en el segundo parametro un []array vacio pero la init sobrescribe con lo que inidique
// state el estado y dispatch la funcion actualizadora y luego 3 parametros en el estado inicial
// la llamada al hook, el estado inicial y funcion inicializadora
// disptach recibe como argumento el action y el action es lo tiene type y payload

// cuando tarea esta finalizada cambiar el color de la tarea a gris

export const TodoList = () => {
  return (
    <div>TodoList</div>
    // crear todos
    // todos
  )
}

export default TodoList