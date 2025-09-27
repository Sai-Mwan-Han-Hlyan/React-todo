import { useState } from "react";

function App() {
  const [todoText, setTodoText] = useState("");
  const [todos, setTodos] = useState([]);
  const [currentEdit, setCurrentEdit] = useState(null);
  const [currentEditText, setCurrentEditText] = useState("");

  const handledAddTodo = () => {
    const removedSpaceText = todoText.trim();
    if (removedSpaceText == "") return;

    const todo = {
      text: removedSpaceText,
      isCompleted: false,
    };

    setTodos([...todos, todo]);
    setTodoText("");
  };

  const handleToggleTodo = (i) => {
    const newTodos = [...todos];
    const currentTodo = newTodos[i];

    if (currentTodo.isCompleted) {
      currentTodo.isCompleted = false;
    } else {
      currentTodo.isCompleted = true;
    }

    newTodos[i] = currentTodo;

    setTodos(newTodos);
  };

  const updateTodo = (i) => {
    const newTodos = [...todos];
    const currentTodo = newTodos[i];

    currentTodo.text = currentEditText;
    setTodos(newTodos);
    setCurrentEdit(null);
  };

  const deleteTodo = (deleteIndex) => {
    const deletedTodos = todos.filter((todo, i) => deleteIndex !== i);
    setTodos(deletedTodos);
  };

  return (
    <div class="container">
      <h1>Todo App</h1>
      <form class="add-todo">
        <input
          value={todoText}
          onChange={(e) => setTodoText(e.target.value)}
          type="text"
          id="input"
          placeholder="Add a new task..."
        />
        <button onClick={handledAddTodo} type="button" id="button">
          Add
        </button>
      </form>
      <ul id="todo-list" className="todo-list">
        {todos.map(function (todo, i) {
          return (
            <li
              class={`todo-item ${todo.isCompleted ? "completed" : ""}`}
              style={{ justifyContent: "space-between" }}
            >
              {currentEdit == i ? (
                <input
                  type="text"
                  onChange={(e) => setCurrentEditText(e.target.value)}
                  placeholder="Edit todo"
                  value={currentEditText}
                />
              ) : (
                <div style={{ display: "flex", alignItems: "center" }}>
                  <input
                    type="checkbox"
                    onChange={() => handleToggleTodo(i)}
                    class="todo-checkbox"
                    checked={todo.isCompleted}
                  />
                  <span class="todo-text">{todo.text}</span>
                </div>
              )}

              <div class="todo-actions">
                {currentEdit == i ? (
                  <button
                    class="edit"
                    title="Edit"
                    onClick={() => updateTodo(i)}
                  >
                    ✅
                  </button>
                ) : (
                  <button
                    onClick={() => {
                      setCurrentEdit(i);
                      setCurrentEditText(todos[i].text);
                    }}
                    class="edit"
                    title="Edit"
                  >
                    ✏️
                  </button>
                )}

                <button
                  class="delete"
                  title="Delete"
                  onClick={() => deleteTodo(i)}
                >
                  🗑️
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default App;
