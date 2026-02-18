const express = require('express');
const {
  createRecipe,
  getAllRecipes,
  getRecipeById,
  updateRecipe,
  deleteRecipe,
} = require('../controllers/recipeController');

const router = express.Router();

/**
 * @route   POST /api/recipes
 * @desc    Create a new recipe
 * @access  Public
 */
router.post('/', createRecipe);

/**
 * @route   GET /api/recipes
 * @desc    Get all recipes with optional filtering and pagination
 * @query   difficulty - Filter by difficulty level (easy/medium/hard)
 * @query   cuisine - Filter by cuisine type
 * @query   page - Page number for pagination (default: 1)
 * @query   limit - Number of recipes per page (default: 10)
 * @query   sort - Sort field with +/- prefix (default: -createdAt)
 * @access  Public
 */
router.get('/', getAllRecipes);

/**
 * @route   GET /api/recipes/:id
 * @desc    Get a single recipe by ID
 * @param   id - Recipe ID
 * @access  Public
 */
router.get('/:id', getRecipeById);

/**
 * @route   PUT /api/recipes/:id
 * @desc    Update a recipe by ID
 * @param   id - Recipe ID
 * @access  Public
 */
router.put('/:id', updateRecipe);

/**
 * @route   DELETE /api/recipes/:id
 * @desc    Delete a recipe by ID
 * @param   id - Recipe ID
 * @access  Public
 */
router.delete('/:id', deleteRecipe);

module.exports = router;
