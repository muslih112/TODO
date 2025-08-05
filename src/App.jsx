import { useState } from 'react'
import './App.css'
import { FaRegTrashAlt } from "react-icons/fa";

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState(localStorage.getItem('todos') ? JSON.parse(localStorage.getItem('todos')) : [])

  const controlAddtodo = () => {
    setTodos((prev) => {
      const alltodos = [{ id: prev.length + 1, text, completed: false }, ...prev]
      localStorage.setItem("todos", JSON.stringify(alltodos));


      return alltodos;

    })
    setText('')
  }

  const todocompleted = (e, id) => {
    setTodos((prevTodos) => {
      const alltodos = prevTodos.map((prevTodo) => {
        if (prevTodo.id === id) {
          prevTodo.completed = e.target.checked
        }
        return prevTodo
      })

      localStorage.setItem("todos", JSON.stringify(alltodos));
      return alltodos;
    })
  }

  const removecheck = () => {
    setTodos((prevTodos) => {
      const removechecked = prevTodos.filter((prevTodo) => !prevTodo.completed)

      localStorage.setItem("todos", JSON.stringify(removechecked));
      return removechecked
    })
  }

  const remove = (id) => {
    setTodos((prevTodos) => {
      const removebtn = prevTodos.filter((prevTodo) => {
        return prevTodo.id !== id;
      })

      localStorage.setItem("todos", JSON.stringify(removebtn));
      return removebtn
    })
  }


  return (
    <section className='big-container'>
      <section className='header'>
        <div className='head'>TODO</div>
      </section>
      <section className='main'>
        <input type='text' className='todo' value={text} placeholder='what would you like to do today' onChange={(e) => setText(e.target.value)} />
        <button className='adtodo' onClick={controlAddtodo}>+Add</button>
      </section>
      {todos.length > 0 && (
        <div className='remove-check'>
          <button className='remove-check-button' onClick={removecheck}>
            <FaRegTrashAlt color='red' />
            <span> checked</span>
          </button>
        </div>
      )}
      <ul className='container'>
        {todos.map((todo) => (
          <li className='ctodo' key={`todo-${todo.id}`} style={{ textDecoration: todo.completed ? 'line-through' : '' }}>
            <div>
              <input className='checkbox' type='checkbox' checked={todo.completed} onChange={(e) => todocompleted(e, todo.id)} />
              {todo.text}
            </div>

            <button className='remove' onClick={() => remove(todo.id)}>
              <FaRegTrashAlt color='red' />
            </button>
          </li>

        ))}
      </ul>
    </section>
  )
}


//<AllTodo key={`todo-${todo.id}`} />

export default App
