import '../App.css';

const TodoList = ({ todos, handleEdit, handleDelete, editTodo }) => {
    return (
        <ul className='todoList'>
        {
        todos.length === 0 ? 
        <p>No todos available. Please add some todos.</p> : 
        
        todos.map((todo) => (
          
            <li className='singleTodo' style={{color: todo.id == editTodo ? "red" : "white"}}>
              <span className='todoText' key={todo.id}> {todo.text} </span>
              <button onClick={() => handleEdit(todo.id)}> Edit </button>
              <button onClick={() => handleDelete(todo.id)}> Delete </button>
            </li>
        
        ))
        }
        </ul>
    )
}

export default TodoList;