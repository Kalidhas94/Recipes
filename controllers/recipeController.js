const Recipe = require('../models/Recipe');

/**
 * Create a new recipe
 * POST /api/recipes
 */
const createRecipe = async (req, res) => {
  try {
    const { title, description, ingredients, instructions, cookingTime, servings, difficulty, cuisine, tags } = req.body;

    // Validate required fields
    if (!title || !description || !ingredients || !instructions || !cookingTime || !servings) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, description, ingredients, instructions, cookingTime, servings',
      });
    }

    // Create new recipe
    const recipe = new Recipe({
      title,
      description,
      ingredients,
      instructions,
      cookingTime,
      servings,
      difficulty,
      cuisine,
      tags,
    });

    // Save to database
    await recipe.save();

    res.status(201).json({
      success: true,
      message: 'Recipe created successfully',
      data: recipe,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error creating recipe',
      errors: error.errors ? Object.values(error.errors).map(e => e.message) : [],
    });
  }
};

/**
 * Get all recipes with optional filtering and pagination
 * GET /api/recipes?difficulty=easy&cuisine=Italian&page=1&limit=10
 */
const getAllRecipes = async (req, res) => {
  try {
    const { difficulty, cuisine, page = 1, limit = 10, sort = '-createdAt' } = req.query;

    // Build filter object
    const filter = {};
    if (difficulty) filter.difficulty = difficulty;
    if (cuisine) filter.cuisine = new RegExp(cuisine, 'i'); // Case-insensitive search

    // Calculate pagination
    const skip = (parseInt(page) - 1) * parseInt(limit);

    // Get total count for pagination
    const total = await Recipe.countDocuments(filter);

    // Fetch recipes
    const recipes = await Recipe.find(filter)
      .sort(sort)
      .skip(skip)
      .limit(parseInt(limit));

    res.status(200).json({
      success: true,
      message: 'Recipes retrieved successfully',
      data: recipes,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error retrieving recipes',
    });
  }
};

/**
 * Get a single recipe by ID
 * GET /api/recipes/:id
 */
const getRecipeById = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid recipe ID format',
      });
    }

    const recipe = await Recipe.findById(id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Recipe retrieved successfully',
      data: recipe,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error retrieving recipe',
    });
  }
};

/**
 * Update a recipe by ID
 * PUT /api/recipes/:id
 */
const updateRecipe = async (req, res) => {
  try {
    const { id } = req.params;
    const updateData = req.body;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid recipe ID format',
      });
    }

    // Find and update recipe
    const recipe = await Recipe.findByIdAndUpdate(id, updateData, {
      new: true, // Return updated document
      runValidators: true, // Run schema validations
    });

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Recipe updated successfully',
      data: recipe,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message || 'Error updating recipe',
      errors: error.errors ? Object.values(error.errors).map(e => e.message) : [],
    });
  }
};

/**
 * Delete a recipe by ID
 * DELETE /api/recipes/:id
 */
const deleteRecipe = async (req, res) => {
  try {
    const { id } = req.params;

    // Validate MongoDB ObjectId
    if (!id.match(/^[0-9a-fA-F]{24}$/)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid recipe ID format',
      });
    }

    const recipe = await Recipe.findByIdAndDelete(id);

    if (!recipe) {
      return res.status(404).json({
        success: false,
        message: 'Recipe not found',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Recipe deleted successfully',
      data: recipe,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message || 'Error deleting recipe',
    });
  }
};

module.exports = {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
};
