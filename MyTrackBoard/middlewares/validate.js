// Returns an Express middleware that validates req.body against a zod schema.
// On failure it responds 400 with the list of issues; on success it replaces
// req.body with the parsed (and coerced) data.
const validate = (schema) => (req, res, next) => {
  const result = schema.safeParse(req.body);
  if (!result.success) {
    return res.status(400).json({
      success: false,
      message: "validation failed",
      errors: result.error.issues.map((i) => ({
        field: i.path.join("."),
        message: i.message,
      })),
      data: null,
    });
  }
  req.body = result.data;
  next();
};

module.exports = validate;
