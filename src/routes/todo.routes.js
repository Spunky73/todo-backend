const express = require('express');
const router = express.Router();

const { createTodo,getAllTodos } = require('../controllers/todo.controller');
const { validateCreateTodo } = require('../validations/todo.validation');
// POST - Create Todo
router.post('/', validateCreateTodo,createTodo);
router.get('/',getAllTodos)

module.exports = router;