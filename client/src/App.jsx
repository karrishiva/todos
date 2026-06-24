import { useCallback, useEffect, useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import "./App.css";

import {
  createTodo,
  getTodos,
  updateTodo as updateTodoApi,
  deleteTodo as deleteTodoApi,
} from "./services/todoApi";

function App() {
  const [todos, setTodos] = useState([]);

  const getTodoList = useCallback(async () => {
    try {
      const response = await getTodos();
      setTodos(response.data);
    } catch (err) {
      console.error(err);
    }
  }, []);

  useEffect(() => {
    getTodoList();
  }, [getTodoList]);

  const addTodo = async (title) => {
    try {
      await createTodo({ title });
      getTodoList();
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await deleteTodoApi(id);
      getTodoList();
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (id) => {
    try {
      const currentTodo = todos.find(
        (todo) => todo.id === id
      );

      await updateTodoApi(id, {
        title: currentTodo.title,
        completed: !currentTodo.completed,
      });

      getTodoList();
    } catch (err) {
      console.error(err);
    }
  };

  const updateTodo = async (id, title) => {
    try {
      const currentTodo = todos.find(
        (todo) => todo.id === id
      );

      await updateTodoApi(id, {
        title,
        completed: currentTodo.completed,
      });

      getTodoList();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="container">
      <div className="todo-card">
        <h1>Todo Application</h1>

        <TodoForm addTodo={addTodo} />

        <TodoList
          todos={todos}
          deleteTodo={deleteTodo}
          toggleComplete={toggleComplete}
          updateTodo={updateTodo}
        />
      </div>
    </div>
  );
}

export default App;