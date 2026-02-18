const mongoose = require('mongoose');

const RecipeSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Recipe title is required'],
      trim: true,
      minlength: [3, 'Recipe title must be at least 3 characters long'],
      maxlength: [100, 'Recipe title cannot exceed 100 characters'],
    },
    description: {
      type: String,
      required: [true, 'Recipe description is required'],
      minlength: [10, 'Description must be at least 10 characters long'],
      maxlength: [500, 'Description cannot exceed 500 characters'],
    },
    ingredients: {
      type: [
        {
          name: {
            type: String,
            required: true,
            trim: true,
          },
          quantity: {
            type: String,
            required: true,
          },
          unit: {
            type: String,
            enum: ['g', 'ml', 'cup', 'tbsp', 'tsp', 'piece', 'pinch', 'to taste'],
            required: true,
          },
        },
      ],
      required: [true, 'At least one ingredient is required'],
      validate: {
        validator: function (v) {
          return v.length > 0;
        },
        message: 'Recipe must have at least one ingredient',
      },
    },
    instructions: {
      type: [
        {
          step: Number,
          description: {
            type: String,
            required: true,
            minlength: [5, 'Step description must be at least 5 characters'],
          },
        },
      ],
      required: [true, 'Recipe instructions are required'],
      validate: {
        validator: function (v) {
          return v.length > 0;
        },
        message: 'Recipe must have at least one instruction step',
      },
    },
    cookingTime: {
      type: Number,
      required: [true, 'Cooking time is required'],
      min: [1, 'Cooking time must be at least 1 minute'],
      max: [1440, 'Cooking time cannot exceed 24 hours'],
    },
    servings: {
      type: Number,
      required: [true, 'Servings is required'],
      min: [1, 'Servings must be at least 1'],
      max: [100, 'Servings cannot exceed 100'],
    },
    difficulty: {
      type: String,
      enum: ['easy', 'medium', 'hard'],
      default: 'medium',
    },
    cuisine: {
      type: String,
      trim: true,
      maxlength: [50, 'Cuisine name cannot exceed 50 characters'],
    },
    tags: {
      type: [String],
      default: [],
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model('Recipe', RecipeSchema);
