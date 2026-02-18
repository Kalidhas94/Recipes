# 📚 Recipes API - Complete Documentation

## Overview

The Recipes API is a RESTful web service built with Node.js and Express that allows you to manage a collection of recipes. It supports full CRUD operations (Create, Read, Update, Delete) with comprehensive error handling and data validation.

---

## Base URL

```
http://localhost:5000/api
```

## Authentication

Currently, the API does not require authentication. All endpoints are public.

---

## Response Format

All responses follow a consistent JSON format:

### Success Response
```json
{
  "success": true,
  "message": "Description of the operation",
  "data": {},
  "pagination": {}
}
```

### Error Response
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["field error 1", "field error 2"]
}
```

---

## Endpoints

### 1. Health Check

**Endpoint:** `GET /health`

**Description:** Check if the API server is running and responding.

**Example Request:**
```bash
curl -X GET http://localhost:5000/api/health
```

**Example Response:**
```json
{
  "success": true,
  "message": "Server is running successfully",
  "timestamp": "2026-02-10T12:00:00.000Z"
}
```

---

### 2. Create Recipe

**Endpoint:** `POST /recipes`

**Description:** Create a new recipe in the database.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "Margherita Pizza",
  "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
  "ingredients": [
    {
      "name": "Flour",
      "quantity": "500",
      "unit": "g"
    },
    {
      "name": "Tomato Sauce",
      "quantity": "2",
      "unit": "cup"
    },
    {
      "name": "Fresh Mozzarella",
      "quantity": "250",
      "unit": "g"
    },
    {
      "name": "Fresh Basil",
      "quantity": "1",
      "unit": "bunch"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "description": "Prepare pizza dough and let it rise for 2 hours"
    },
    {
      "step": 2,
      "description": "Preheat oven to 220°C (425°F)"
    },
    {
      "step": 3,
      "description": "Stretch dough and spread tomato sauce"
    },
    {
      "step": 4,
      "description": "Add mozzarella cheese and bake for 15 minutes"
    },
    {
      "step": 5,
      "description": "Add fresh basil and serve hot"
    }
  ],
  "cookingTime": 90,
  "servings": 2,
  "difficulty": "medium",
  "cuisine": "Italian",
  "tags": ["pizza", "italian", "vegetarian"]
}
```

**Required Fields:**
- `title` (string, 3-100 characters)
- `description` (string, 10-500 characters)
- `ingredients` (array, minimum 1 item)
- `instructions` (array, minimum 1 step)
- `cookingTime` (number, 1-1440 minutes)
- `servings` (number, 1-100)

**Optional Fields:**
- `difficulty` (string: easy/medium/hard, default: medium)
- `cuisine` (string, max 50 characters)
- `tags` (array of strings)

**Response Status:** `201 Created`

**Example Response:**
```json
{
  "success": true,
  "message": "Recipe created successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Margherita Pizza",
    "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
    "ingredients": [...],
    "instructions": [...],
    "cookingTime": 90,
    "servings": 2,
    "difficulty": "medium",
    "cuisine": "Italian",
    "tags": ["pizza", "italian", "vegetarian"],
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:00:00.000Z"
  }
}
```

**Error Cases:**

1. Missing required field:
```json
{
  "success": false,
  "message": "Please provide all required fields: title, description, ingredients, instructions, cookingTime, servings",
  "errors": []
}
```

2. Validation error:
```json
{
  "success": false,
  "message": "Recipe validation failed",
  "errors": [
    "Recipe title must be at least 3 characters long",
    "Description must be at least 10 characters long"
  ]
}
```

---

### 3. Get All Recipes

**Endpoint:** `GET /recipes`

**Description:** Retrieve all recipes with optional filtering and pagination.

**Query Parameters:**

| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| `page` | number | 1 | Page number for pagination |
| `limit` | number | 10 | Number of recipes per page |
| `difficulty` | string | - | Filter by difficulty: easy, medium, hard |
| `cuisine` | string | - | Filter by cuisine (case-insensitive) |
| `sort` | string | -createdAt | Sort field with +/- prefix (e.g., -cookingTime, title) |

**Example Requests:**

Basic request:
```bash
curl -X GET http://localhost:5000/api/recipes
```

With pagination:
```bash
curl -X GET "http://localhost:5000/api/recipes?page=2&limit=5"
```

With filtering:
```bash
curl -X GET "http://localhost:5000/api/recipes?difficulty=easy&cuisine=Italian"
```

With sorting:
```bash
curl -X GET "http://localhost:5000/api/recipes?sort=cookingTime"
```

Combined:
```bash
curl -X GET "http://localhost:5000/api/recipes?page=1&limit=10&difficulty=medium&cuisine=Italian&sort=-cookingTime"
```

**Response Status:** `200 OK`

**Example Response:**
```json
{
  "success": true,
  "message": "Recipes retrieved successfully",
  "data": [
    {
      "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
      "title": "Margherita Pizza",
      "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
      "ingredients": [...],
      "instructions": [...],
      "cookingTime": 90,
      "servings": 2,
      "difficulty": "medium",
      "cuisine": "Italian",
      "tags": ["pizza", "italian", "vegetarian"],
      "createdAt": "2026-02-10T12:00:00.000Z",
      "updatedAt": "2026-02-10T12:00:00.000Z"
    },
    {
      "_id": "65c6b5e8f2c9d1a2e3b4c5d7",
      "title": "Pasta Carbonara",
      ...
    }
  ],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

---

### 4. Get Recipe by ID

**Endpoint:** `GET /recipes/:id`

**Description:** Retrieve a single recipe by its MongoDB ObjectId.

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Recipe MongoDB ObjectId (24-character hex string) |

**Example Request:**
```bash
curl -X GET http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

**Response Status:** `200 OK`

**Example Response:**
```json
{
  "success": true,
  "message": "Recipe retrieved successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Margherita Pizza",
    "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
    "ingredients": [...],
    "instructions": [...],
    "cookingTime": 90,
    "servings": 2,
    "difficulty": "medium",
    "cuisine": "Italian",
    "tags": ["pizza", "italian", "vegetarian"],
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:00:00.000Z"
  }
}
```

**Error Cases:**

1. Invalid ID format:
```json
{
  "success": false,
  "message": "Invalid recipe ID format"
}
```

2. Recipe not found:
```json
{
  "success": false,
  "message": "Recipe not found"
}
```

---

### 5. Update Recipe

**Endpoint:** `PUT /recipes/:id`

**Description:** Update an existing recipe. You can update one or multiple fields (partial update).

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Recipe MongoDB ObjectId |

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:** (any field to update)
```json
{
  "title": "Updated Margherita Pizza",
  "servings": 4,
  "difficulty": "hard",
  "tags": ["pizza", "italian", "vegetarian", "classic"]
}
```

**Example Request:**
```bash
curl -X PUT http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6 \
  -H "Content-Type: application/json" \
  -d '{
    "servings": 4,
    "cookingTime": 120
  }'
```

**Response Status:** `200 OK`

**Example Response:**
```json
{
  "success": true,
  "message": "Recipe updated successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Margherita Pizza",
    "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
    "ingredients": [...],
    "instructions": [...],
    "cookingTime": 120,
    "servings": 4,
    "difficulty": "medium",
    "cuisine": "Italian",
    "tags": ["pizza", "italian", "vegetarian"],
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:02:00.000Z"
  }
}
```

**Error Cases:**

1. Invalid ID format:
```json
{
  "success": false,
  "message": "Invalid recipe ID format"
}
```

2. Recipe not found:
```json
{
  "success": false,
  "message": "Recipe not found"
}
```

3. Validation error:
```json
{
  "success": false,
  "message": "Error updating recipe",
  "errors": [
    "Cooking time must be at least 1 minute",
    "Servings must be at least 1"
  ]
}
```

---

### 6. Delete Recipe

**Endpoint:** `DELETE /recipes/:id`

**Description:** Delete a recipe from the database.

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | string | Recipe MongoDB ObjectId |

**Example Request:**
```bash
curl -X DELETE http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

**Response Status:** `200 OK`

**Example Response:**
```json
{
  "success": true,
  "message": "Recipe deleted successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Margherita Pizza",
    "description": "Traditional Italian pizza with tomato, mozzarella, and basil",
    ...
  }
}
```

**Error Cases:**

1. Invalid ID format:
```json
{
  "success": false,
  "message": "Invalid recipe ID format"
}
```

2. Recipe not found:
```json
{
  "success": false,
  "message": "Recipe not found"
}
```

---

## Data Models

### Ingredient Object

```json
{
  "name": "string (required)",
  "quantity": "string (required, e.g., '2', '500')",
  "unit": "string (required, enum: g, ml, cup, tbsp, tsp, piece, pinch, to taste)"
}
```

### Instruction Object

```json
{
  "step": "number (required)",
  "description": "string (required, minimum 5 characters)"
}
```

### Recipe Object

```json
{
  "_id": "MongoDB ObjectId",
  "title": "string (3-100 characters)",
  "description": "string (10-500 characters)",
  "ingredients": "array of Ingredient objects (minimum 1)",
  "instructions": "array of Instruction objects (minimum 1)",
  "cookingTime": "number (1-1440 minutes)",
  "servings": "number (1-100)",
  "difficulty": "string (easy, medium, hard)",
  "cuisine": "string (max 50 characters)",
  "tags": "array of strings",
  "createdAt": "ISO 8601 timestamp",
  "updatedAt": "ISO 8601 timestamp"
}
```

---

## HTTP Status Codes

| Code | Meaning | Description |
|------|---------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid input or validation error |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error |

---

## Error Handling

The API provides detailed error messages to help with debugging. Common error scenarios:

### 1. Invalid Request Body
**Status:** 400
```json
{
  "success": false,
  "message": "Error creating recipe",
  "errors": ["Recipe title must be at least 3 characters long"]
}
```

### 2. Missing Required Fields
**Status:** 400
```json
{
  "success": false,
  "message": "Please provide all required fields: title, description, ingredients, instructions, cookingTime, servings"
}
```

### 3. Resource Not Found
**Status:** 404
```json
{
  "success": false,
  "message": "Recipe not found"
}
```

### 4. Invalid ID Format
**Status:** 400
```json
{
  "success": false,
  "message": "Invalid recipe ID format"
}
```

---

## Testing with cURL

### Create a Recipe
```bash
curl -X POST http://localhost:5000/api/recipes \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Simple Salad",
    "description": "A fresh and healthy salad perfect for lunch",
    "ingredients": [
      {"name": "Lettuce", "quantity": "100", "unit": "g"},
      {"name": "Tomato", "quantity": "2", "unit": "piece"},
      {"name": "Olive Oil", "quantity": "3", "unit": "tbsp"}
    ],
    "instructions": [
      {"step": 1, "description": "Wash and chop the lettuce"},
      {"step": 2, "description": "Cut tomatoes into chunks"},
      {"step": 3, "description": "Mix and dress with olive oil"}
    ],
    "cookingTime": 10,
    "servings": 2,
    "difficulty": "easy",
    "cuisine": "Mediterranean",
    "tags": ["salad", "healthy", "quick"]
  }'
```

### Get All Recipes
```bash
curl -X GET http://localhost:5000/api/recipes
```

### Get Recipe by ID
```bash
curl -X GET http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

### Update Recipe
```bash
curl -X PUT http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6 \
  -H "Content-Type: application/json" \
  -d '{"servings": 4}'
```

### Delete Recipe
```bash
curl -X DELETE http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

---

## Best Practices

1. **Always validate input** - Check request body before sending
2. **Use appropriate HTTP methods** - POST for create, GET for read, PUT for update, DELETE for delete
3. **Handle paginated results** - Use `page` and `limit` for large datasets
4. **Store IDs** - Save recipe IDs from create responses for later operations
5. **Error handling** - Check `success` field and handle error responses appropriately

---

## Support

For issues or questions, please refer to the README.md file or check the project documentation.
