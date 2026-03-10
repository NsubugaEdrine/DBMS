require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware: Handle Cross-Origin Resource Sharing and JSON body parsing
app.use(cors());
app.use(express.json());

// Basic welcome route
app.get('/', (req, res) => {
  res.send('UCU Innovators Hub API is running...');
});

// Route Definitions: Centralize API endpoints
app.use('/api/auth', require('./routes/auth'));           // User authentication
app.use('/api/projects', require('./routes/projects'));   // Project submissions and gallery
app.use('/api/analytics', require('./routes/analytics')); // Dashboard stats

// Serve static files: Allow browsers to access uploaded project documents (PDFs)
app.use('/uploads', express.static(require('path').join(__dirname, 'uploads')));

// Start the Express server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
