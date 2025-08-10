import express from 'express';              // Import Express framework for building the server
import dotenv from 'dotenv';                // Import dotenv to load environment variables from .env file
import connectDB from './config/db.js';    // Import the function to connect to the database
import itemRoutes from './routes/itemRoutes.js';  // Import routes related to "items"

dotenv.config();                           // Load environment variables from .env file
connectDB();                              // Connect to the database (e.g., MongoDB)

const app = express();                    // Initialize the Express app

app.use(express.json());                  // Middleware to parse JSON request bodies

// Root route: basic endpoint to check if the API is running
app.get('/', (req, res) => {
  res.send('API is running...');
});

// Use the imported item routes for any request starting with /api/items
app.use('/api/items', itemRoutes);

// Define the port from environment variable or default to 5000
const PORT = process.env.PORT || 5000;

// Start the server and listen on the defined port
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

