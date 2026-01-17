import React,{ useState} from 'react';
import './App.css';
import TodoForm from './components/TodoForm.jsx';
import TodoList from './components/TodoList.jsx';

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
        
        <TodoForm hanndleSubmit={hanndleSubmit} editTodo={editTodo} />

        <TodoList todos={todos} handleEdit={handleEdit} handleDelete={handleDelete} editTodo={editTodo} />

      </div>
    </div>
  );
};

export default App;