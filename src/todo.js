import { FaRegTrashAlt } from "react-icons/fa";

export const AllTodo = [
  <li className='ctodo' style={{ textDecoration: todo.completed ? 'line-through' : '' }}>
    <div>
      <input className='checkbox' type='checkbox' checked={todo.completed} onChange={(e) => todocompleted(e, todo.id)} />
      {todo.text}
    </div>

    <button className='remove' onClick={() => remove(todo.id)}>
      <FaRegTrashAlt color='red' />
    </button>

  </li>
]