const Joi = require('joi');

const createTodoSchema = Joi.object({
    title: Joi.string().trim().min(1).max(255).required(),
    description: Joi.string().allow('').optional()
});

const validateCreateTodo = (req, res, next) => {
    const { error, value } = createTodoSchema.validate(req.body, {
        abortEarly: false,
        stripUnknown: true
    });

    if (error) {
        return res.status(400).json({
            success: false,
            message: 'Validation failed',
            errors: error.details.map(detail => detail.message)
        });
    }

    req.body = value;
    next();
};

module.exports = { validateCreateTodo };