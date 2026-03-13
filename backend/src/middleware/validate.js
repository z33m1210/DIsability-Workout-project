const { AppError } = require('./errorHandler');

function validate(schema, source = 'body') {
  return (req, res, next) => {
    const data = source === 'body' ? req.body :
                 source === 'query' ? req.query :
                 source === 'params' ? req.params : req.body;

    const result = schema.safeParse(data);
    if (!result.success) {
      const errors = result.error.issues.map(issue => ({
        field: issue.path.join('.'),
        message: issue.message,
      }));
      return next(new AppError('Validation failed.', 400, errors));
    }

    // Replace with parsed & sanitized data
    if (source === 'body') req.body = result.data;
    if (source === 'query') req.query = result.data;
    if (source === 'params') req.params = result.data;

    next();
  };
}

module.exports = { validate };
