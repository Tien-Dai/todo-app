function TodoItem({ todo, tab, toggleTodo, deleteTodo }) {
  return (
    <div className="todo-item">
      <label className={!todo.active ? "done" : ""}>
        <input
          type="checkbox"
          checked={!todo.active}
          onChange={() => toggleTodo(todo.id)}
        />
        {todo.text}
      </label>

      {tab === "completed" && (
        <button className="delete" onClick={() => deleteTodo(todo.id)}>
          🗑
        </button>
      )}
    </div>
  );
}

export default TodoItem;
