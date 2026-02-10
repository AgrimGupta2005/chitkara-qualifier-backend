require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const bfhlRoutes = require('./src/routes/bfhlRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// Security Middleware
app.use(helmet());

// Logging Middleware
app.use(morgan('combined'));

// Standard Middleware
app.use(cors());
app.use(bodyParser.json());

// Routes
// Note: The requirements imply /bfhl and /health
// If we use app.use('/', bfhlRoutes), then:
// GET /health -> works
// POST /bfhl -> works
app.use('/', bfhlRoutes);

// 404 Handler
app.use((req, res, next) => {
    res.status(404).json({
        "is_success": false,
        "error": "Not Found"
    });
});

// Error Handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        "is_success": false,
        "error": "Internal Server Error"
    });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
