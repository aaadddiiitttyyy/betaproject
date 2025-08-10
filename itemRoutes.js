import express from 'express';                 // Import Express framework
import { createItem } from '../controllers/itemController.js';  // Import the controller function to handle item creation

const router = express.Router();               // Create a new router instance

// Define a POST route on '/' that calls createItem controller to add a new item
router.post('/', createItem);

// Export the router to be used in the main app
export default router;
