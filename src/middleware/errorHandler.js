export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err.stack)
  
  res.status(err.status || 500).json({
    success: false,
    error: {
      message: err.message || 'Internal Server Error',
      status: err.status || 500,
      path: req.originalUrl
    }
  })
}

// Add to your index.js after routes
app.use(errorHandler)