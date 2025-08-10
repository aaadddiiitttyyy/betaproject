import mongoose from 'mongoose';  // Import mongoose for MongoDB object modeling

// Define the schema for an Item document in MongoDB
const itemSchema = new mongoose.Schema({
  name: {
    type: String,         // Name must be a string
    required: true,       // Name is required (cannot be empty)
    trim: true,           // Trim whitespace from both ends before saving
    minlength: 3,         // Minimum length of 3 characters
    maxlength: 100        // Maximum length of 100 characters
  },
  description: {
    type: String,         // Description is a string
    maxlength: 500        // Max length allowed is 500 characters
  },
  price: {
    type: Number,         // Price must be a number
    required: true,       // Price is required
    min: 0                // Minimum value is 0 (no negative prices)
  },
  category: {
    type: String,         // Category is a string
    enum: ['sneakers', 'clothing', 'accessories', 'other'], // Allowed values only
    default: 'other'      // Default category if none provided
  },
  inStock: {
    type: Boolean,        // Boolean indicating if item is in stock
    default: true         // Defaults to true (available) if not specified
  },
  createdAt: {
    type: Date,           // Date type for creation timestamp
    default: Date.now     // Defaults to current date/time when created
  }
});

// Create the model "Item" from the schema and export it for use elsewhere
const Item = mongoose.model('Item', itemSchema);
export default Item;
