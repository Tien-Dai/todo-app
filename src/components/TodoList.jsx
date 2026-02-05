import TodoItem from "./TodoItem";

function TodoList({
  todos,
  tab,
  toggleTodo,
  deleteTodo,
  deleteAllCompleted,
}) {
  return (
    <div className="todo-list">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          tab={tab}
          toggleTodo={toggleTodo}
          deleteTodo={deleteTodo}
        />
      ))}

      {tab === "completed" && todos.length > 0 && (
        <button className="delete-all" onClick={deleteAllCompleted}>
          delete all
        </button>
      )}
    </div>
  );
}

export default TodoList;
