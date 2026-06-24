import TodoItem from "./TodoItem";

const TodoList = ({
    todos,
    deleteTodo,
    toggleComplete,
    updateTodo,
}) => {
    if (todos?.length === 0) {
        return (
            <div className="empty-state">
                No Todos Found
            </div>
        );
    }

    return (
        <>
            {todos?.map((todo) => (
                <TodoItem
                    key={todo.id}
                    todo={todo}
                    deleteTodo={deleteTodo}
                    toggleComplete={toggleComplete}
                    updateTodo={updateTodo}
                />
            ))}
        </>
    );
};

export default TodoList;