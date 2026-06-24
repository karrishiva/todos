import { useState } from "react";

const TodoItem = ({
    todo,
    deleteTodo,
    toggleComplete,
    updateTodo,
}) => {
    const [isEditing, setIsEditing] = useState(false);
    const [editValue, setEditValue] = useState(todo.title);

    const saveEdit = () => {
        updateTodo(todo.id, editValue);
        setIsEditing(false);
    };

    return (
        <div className="todo-item">
            <div className="todo-content">
                <input
                    data-testid="complete-checkbox"
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleComplete(todo.id)}
                />

                {isEditing ? (
                    <input
                        data-testid="edit-input"
                        value={editValue}
                        onChange={(e) =>
                            setEditValue(e.target.value)
                        }
                    />
                ) : (
                    <span
                        className={
                            todo.completed ? "completed" : ""
                        }
                    >
                        {todo.title}
                    </span>
                )}
            </div>

            <div className="actions">
                {isEditing ? (
                    <button
                        data-testid="save-btn"
                        onClick={saveEdit}
                    >
                        Save
                    </button>
                ) : (
                    <button
                        data-testid="edit-btn"
                        onClick={() => setIsEditing(true)}
                    >
                        Edit
                    </button>
                )}

                <button
                    data-testid="delete-btn"
                    onClick={() => deleteTodo(todo.id)}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default TodoItem;