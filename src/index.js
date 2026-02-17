const express = require('express');
const app = express();

// Middleware
app.use(express.json());

// Import the posts router
const postsRouter = require('./src/routes/posts.routes');

// Mount the router at /api/v1/posts
app.use('/api/v1/posts', postsRouter);

// Start the server
app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});

module.exports = app;