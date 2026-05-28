import React from "react";

function TodoItem({ todo, toggleTodo, deleteTodo }) {
  return (
    <li style={{ marginTop: "10px" }}>
      <span 
        onClick={() => toggleTodo(todo.id)} 
        style={{ 
          cursor: "pointer", 
          textDecoration: todo.completed ? "line-through" : "none" 
        }}
      >
        {todo.text}
      </span>
      <button 
        onClick={() => deleteTodo(todo.id)} 
        style={{ marginLeft: "10px" }}
      >
        x
      </button>
    </li>
  );
}

export default TodoItem;