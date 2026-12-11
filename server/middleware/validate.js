export const validate= (schema) =>(req, res, next)=>{
    const result= schema.safeParse({
        body: req.body,
        query: req.query,
        params: req.params

    });

      if (!result.success) {
    return res.status(400).json({
      success: false,
      message: 'Validation failed',
      errors: result.error.issues.map((issue) => ({
        field: issue.path.slice(1).join('.'),
        message: issue.message,
      })),
    });
  }

  if(result.data.body) req.body= result.data.body;
  if (result.data.query) req.query = result.data.query;
  if (result.data.params) req.params = result.data.params;

  next();
};

