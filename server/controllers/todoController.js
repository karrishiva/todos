const pool = require("../db");

const getTodos = async (req, res) => {
    try {
        const result = await pool.query(
            "SELECT * FROM todos ORDER BY id DESC"
        );

        res.status(200).json(result.rows);
    } catch (error) {
        res.status(500).json({
            message: "Failed to fetch todos",
        });
    }
};

const createTodo = async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                message: "Title is required",
            });
        }

        const result = await pool.query(
            `
      INSERT INTO todos(title)
      VALUES($1)
      RETURNING *
      `,
            [title]
        );

        res.status(201).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            message: "Failed to create todo",
        });
    }
};

const updateTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const { title, completed } = req.body;

        const result = await pool.query(
            `
      UPDATE todos
      SET title=$1,
          completed=$2
      WHERE id=$3
      RETURNING *
      `,
            [title, completed, id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Todo not found",
            });
        }

        res.status(200).json(result.rows[0]);
    } catch (error) {
        res.status(500).json({
            message: "Failed to update todo",
        });
    }
};

const deleteTodo = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `
      DELETE FROM todos
      WHERE id=$1
      RETURNING *
      `,
            [id]
        );

        if (result.rowCount === 0) {
            return res.status(404).json({
                message: "Todo not found",
            });
        }

        res.status(200).json({
            message: "Todo deleted successfully",
        });
    } catch (error) {
        res.status(500).json({
            message: "Failed to delete todo",
        });
    }
};

module.exports = {
    getTodos,
    createTodo,
    updateTodo,
    deleteTodo,
};