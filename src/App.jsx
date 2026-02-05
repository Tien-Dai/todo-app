import { useState } from "react";
import Header from "./components/Header";
import Tabs from "./components/Tabs";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";

function App() {
  const [todos, setTodos] = useState([]);
  const [tab, setTab] = useState("all");

  const addTodo = (text) => {
    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        active: true,
      },
    ]);
  };

  const toggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, active: !todo.active } : todo
      )
    );
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const deleteAllCompleted = () => {
    setTodos(todos.filter((todo) => todo.active));
  };

  const filteredTodos = todos.filter((todo) => {
    if (tab === "active") return todo.active;
    if (tab === "completed") return !todo.active;
    return true;
  });

  return (
    <div className="container">
      <Header />
      <Tabs tab={tab} setTab={setTab} />
      {(tab === "all" || tab === "active") && (
        <TodoForm addTodo={addTodo} />
      )}
      <TodoList
        todos={filteredTodos}
        tab={tab}
        toggleTodo={toggleTodo}
        deleteTodo={deleteTodo}
        deleteAllCompleted={deleteAllCompleted}
      />
    </div>
  );
}

export default App;
