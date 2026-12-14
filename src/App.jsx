import { useState } from 'react'
import './App.css'
import { TodoPage } from './pages/TodoPage'

function App() {

  return (
    <>
      <header>Cabecer</header>
      <main>
        <TodoPage/>
      </main>
      <footer>Pie depagina</footer>
    </>
  )
}

export default App

/* 

useReducer es una alternativa a useState que permite tener centralizadas en un único lugar todas las acciones que modifican el estado de un componente o aplicación.
un reducer tiene que retornar un nuevo estado
dentro de reducer agregar borrar actualizar CRUD4

Mientras que useState es ideal para estados simples e independientes (un booleano, un contador, un input), useReducer es recomendable cuando:
error, contador...

    El estado tiene una estructura compleja (objetos anidados o arrays de objetos).
    El siguiente estado depende estrechamente del anterior. elminar actualziar 
    Existen múltiples acciones distintas que modifican el mismo estado y queremos mantener la lógica de actualización organizada y fácil de testear.

    NO PUEDE SER ASICRONA Y TIENE QUE SER PURA NO DEPENDER DE NADA EXTERNO NI EFECTOS SECUNDARIOS NADA DE USEEFECT NI FETCH
    Es una función normal de JavaScript, pero no puede ser asíncrona.
Debe ser una función pura: dado un mismo estado y una misma acción, siempre debe devolver exactamente el mismo resultado, sin depender de factores externos:

    No debe tener efectos secundarios (nada de useEffect ni peticiones fetch).
    Se debe ejecutar de forma completamente síncrona.
    No debe leer ni escribir directamente en localStorage o sessionStorage (eso se considera un efecto secundario).
    Para modificar el state ESTADO, solo se puede hacer enviando una acción a través de DISPATCH.

Inmutabilidad: siempre debe retornar un nuevo estado y nunca mutar el estado anterior directamente (por ejemplo, usando .map(), .filter() o el operador spread ... en lugar de .push()).

Recibe dos argumentos: el primero es el estado actual (state) y el segundo es la acción (action) que indica qué cambio se desea realizar.
LA ACCION ES VOY A AÑADIR VOY A BORRAR VOY A ACTUALIZAR, AL HACER CLICK EN UN BOTON

EL ATION CONSTA DE DOS PARTES
EL ACTION RECIBE DOS COSAS EL TIPO DE ACCION (BORRAR, ELIMINIAR... UN STRING) Y OPCIONAL EL PAYLOAD QUE ES EL CONTENIDO
QUE NECESITO PARA MODIFICAR ESO, EL ID BORRAR, EL BODY EN CREAR, EL ID Y EL BODY (ACTUALIZAR)

Por convención, una action es un objeto con dos propiedades:

    type (obligatoria): un string que describe qué acción ha ocurrido (ej. 'add todo').
    payload (opcional): los datos necesarios para ejecutar esa actualización (ej. el nuevo objeto tarea o el id a eliminar).

SIEMPRE TIENE QUE RETORNAR UN ESTADO
*/
