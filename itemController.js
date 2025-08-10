import Item from '../models/itemModel.js';  // Import the Mongoose model for "Item"

export const createItem = async (req, res) => {
  try {
    // Create a new item in the database using data sent in the request body
    const item = await Item.create(req.body);
    
    // Send back the newly created item with HTTP status 201 (Created)
    res.status(201).json(item);
  } catch (error) {
    // If there is an error (e.g., validation failure), respond with status 400 (Bad Request)
    // and send the error message in JSON format
    res.status(400).json({ message: error.message });
  }
};
