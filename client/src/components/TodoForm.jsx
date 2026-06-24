import { useState } from "react";

const TodoForm = ({ addTodo }) => {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!title.trim()) {
            return;
        }

        addTodo(title);
        setTitle("");
    };

    return (
        <form className="todo-form" onSubmit={handleSubmit}>
            <input
                data-testid="todo-input"
                type="text"
                placeholder="Enter Todo..."
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />

            <button data-testid="add-btn" type="submit">
                Add
            </button>
        </form>
    );
};

export default TodoForm;