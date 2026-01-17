import React,{ useState} from 'react';
import './App.css';

const App = () => {

  const [todos, setTodos] = useState([]);
  const [editTodo, setEditTodo] = useState(null);

  const hanndleSubmit = (e) => {
    e.preventDefault();

    if(editTodo) {
      const updatedTodos = todos.map((todo) => {
        if(todo.id === editTodo) {
          return { ...todo, text: e.target.todoInput.value };
        }
        return todo;
      });
      setTodos(updatedTodos);
      setEditTodo(null);
      e.target.todoInput.value = "";
      return;
    }

    if(e.target.todoInput.value === "") {
      alert("Please enter a todo");
      return;
    }

    const newTodo = {
      id: `${Date.now()}`,
      text: e.target.todoInput.value,
    };

    setTodos([newTodo, ...todos]);
    e.target.todoInput.value = "";
  }

  const handleDelete = (id) => {
    const filteredTodos = todos.filter((todo) => todo.id !== id);
    setTodos(filteredTodos);
  }

  const handleEdit = (id) => {
    const todoToEdit = todos.find(todo => todo.id === id);
    document.getElementById('todoInput').value = todoToEdit.text;
    setEditTodo(id);
  }

  return (
    <div className='App'>
      <div className="container">
        <h1>Todo List App</h1>
        <form className='todoForm' onSubmit={hanndleSubmit} >
          <input type="text" name="todoInput" id="todoInput" />
          <button type='submit'> {editTodo ? "Update" : "Add"} </button>
        </form>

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

      </div>
    </div>
  );
};

export default App;