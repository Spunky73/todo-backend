const pool = require('../config/database');

// Create Todo
const createTodo = async (req, res, next) => {
    try {
        const { title, description } = req.body;

        if (!title || !title.trim()) {
            return res.status(400).json({
                success: false,
                message: 'Title is required'
            });
        }

        const sql = `
            INSERT INTO tasks (title, description)
            VALUES (?, ?)
        `;

        const [result] = await pool.execute(sql, [
            title.trim(),
            description || null
        ]);

        res.status(201).json({
            success: true,
            message: 'Todo created successfully',
            data: {
                id: result.insertId,
                title: title.trim(),
                description: description || null,
                status: 'pending'
            }
        });

    } catch (error) {
        next(error);
    }
};


// Get All Todos
const getAllTodos = async (req, res, next) => {
    try {
        const sql = `
            SELECT * FROM tasks
            ORDER BY id DESC
        `;

        const [rows] = await pool.execute(sql);

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    } catch (error) {
        next(error);
    }
};


module.exports = {
    createTodo,getAllTodos
};