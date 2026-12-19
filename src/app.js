require('dotenv').config();

const express = require('express');
const cors = require('cors');
const pool = require('./config/database');
const todoRoutes = require('./routes/todo.routes');
const todoRecordsRoutes = require('./routes/todo.routes')
const errorMiddleware = require('./middleware/error.middleware');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// todo routes
app.use('/api/todos', todoRoutes);
//app.use('/api/todos',todoRecordsRoutes);

// Health-check API
app.get('/health', async (req, res) => {
    try {
        await pool.query('SELECT 1');

        res.status(200).json({
            success: true,
            message: 'Todo API and MySQL are working!'
        });

    } catch (error) {
        console.error('Database connection failed:', error.message);

        res.status(500).json({
            success: false,
            message: 'Database connection failed'
        });
    }
});
//Error Handling
app.use(errorMiddleware);
// Start server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});