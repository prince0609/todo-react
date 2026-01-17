import "../App.css";

const TodoForm = ({ hanndleSubmit, editTodo }) => {
  return (
    <form className="todoForm" onSubmit={hanndleSubmit}>
      <input type="text" name="todoInput" id="todoInput" />
      <button type="submit"> {editTodo ? "Update" : "Add"} </button>
    </form>
  );
};

export default TodoForm;
