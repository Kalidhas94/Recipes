# 🍳 Recipes CRUD API

A comprehensive Node.js application for managing recipes with full CRUD operations, built with Express.js and MongoDB using Mongoose.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Environment Setup](#environment-setup)
- [Running the Application](#running-the-application)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Error Handling](#error-handling)
- [Postman Documentation](#postman-documentation)
- [Contributing](#contributing)
- [License](#license)

## ✨ Features

- ✅ **Create Recipe** - Add new recipes with detailed information
- ✅ **Read Recipes** - Retrieve all recipes or search by ID
- ✅ **Update Recipe** - Modify existing recipes
- ✅ **Delete Recipe** - Remove recipes from the database
- ✅ **Advanced Filtering** - Filter by difficulty, cuisine type
- ✅ **Pagination** - Browse recipes with page and limit parameters
- ✅ **Data Validation** - Comprehensive input validation
- ✅ **Error Handling** - Detailed error messages and status codes
- ✅ **CORS Enabled** - Cross-Origin Resource Sharing support
- ✅ **MongoDB Integration** - Full Mongoose schema with validation

## 🛠 Tech Stack

- **Backend**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **ODM**: Mongoose
- **API Documentation**: Postman
- **Environment**: dotenv

## 📁 Project Structure

```
Recipes/
├── config/
│   └── database.js                # MongoDB connection configuration
├── controllers/
│   └── recipeController.js        # CRUD operation controllers
├── middleware/
│   └── errorMiddleware.js         # Error handling middleware
├── models/
│   └── Recipe.js                  # Recipe schema and model
├── routes/
│   └── recipeRoutes.js            # API endpoint routes
├── .env                           # Environment variables (local)
├── .env.example                   # Environment variables template
├── .gitignore                     # Git ignore configuration
├── app.js                         # Express app setup
├── server.js                      # Server entry point
├── package.json                   # Dependencies and scripts
└── README.md                      # This file
```

## 📦 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or cloud instance with Atlas)

## 🚀 Installation

1. **Clone the repository** (or navigate to the project directory)
   ```bash
   cd Recipes
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.example .env
   ```

## ⚙️ Environment Setup

Edit the `.env` file with your configuration:

```env
# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/recipes_db
MONGODB_USER=
MONGODB_PASSWORD=

# Server Configuration
PORT=5000
NODE_ENV=development

# Application
APP_NAME=Recipes API
```

### MongoDB Setup Options:

**Option 1: Local MongoDB**
- Install MongoDB locally
- Ensure MongoDB service is running
- Use: `MONGODB_URI=mongodb://localhost:27017/recipes_db`

**Option 2: MongoDB Atlas (Cloud)**
- Create an account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
- Create a cluster and database
- Get connection string: `mongodb+srv://<username>:<password>@cluster.mongodb.net/recipes_db`
- Update `MONGODB_URI` in `.env`

## ▶️ Running the Application

```bash
# Start the server (development mode)
npm start

# Expected output:
# ╔═══════════════════════════════════════╗
# ║     Recipes API Server Started        ║
# ║         Running on Port 5000          ║
# ║     Environment: development          ║
# ╚═══════════════════════════════════════╝
```

The API will be available at: `http://localhost:5000/api`

## 📡 API Endpoints

### 1. Create a Recipe
**POST** `/api/recipes`

Request Body:
```json
{
  "title": "Pasta Carbonara",
  "description": "Classic Italian pasta dish with eggs, cheese, and bacon",
  "ingredients": [
    {
      "name": "Spaghetti",
      "quantity": "400",
      "unit": "g"
    },
    {
      "name": "Eggs",
      "quantity": "3",
      "unit": "piece"
    },
    {
      "name": "Bacon",
      "quantity": "200",
      "unit": "g"
    },
    {
      "name": "Parmesan Cheese",
      "quantity": "100",
      "unit": "g"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "description": "Cook spaghetti in salted boiling water until al dente"
    },
    {
      "step": 2,
      "description": "Fry bacon until crispy"
    },
    {
      "step": 3,
      "description": "Mix eggs with grated parmesan cheese"
    },
    {
      "step": 4,
      "description": "Combine pasta with bacon and egg mixture"
    }
  ],
  "cookingTime": 30,
  "servings": 4,
  "difficulty": "easy",
  "cuisine": "Italian",
  "tags": ["pasta", "italian", "quick"]
}
```

Response (201 Created):
```json
{
  "success": true,
  "message": "Recipe created successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    "description": "Classic Italian pasta dish with eggs, cheese, and bacon",
    "ingredients": [...],
    "instructions": [...],
    "cookingTime": 30,
    "servings": 4,
    "difficulty": "easy",
    "cuisine": "Italian",
    "tags": ["pasta", "italian", "quick"],
    "createdAt": "2026-02-10T12:00:00.000Z",
    "updatedAt": "2026-02-10T12:00:00.000Z"
  }
}
```

### 2. Get All Recipes
**GET** `/api/recipes?page=1&limit=10&difficulty=easy&cuisine=Italian`

Query Parameters:
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `difficulty` - Filter by: easy, medium, hard
- `cuisine` - Filter by cuisine type
- `sort` - Sort by field, prefix with - for descending (default: -createdAt)

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipes retrieved successfully",
  "data": [...],
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

### 3. Get Recipe by ID
**GET** `/api/recipes/:id`

Path Parameters:
- `id` - Recipe MongoDB ObjectId

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe retrieved successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    ...
  }
}
```

### 4. Update a Recipe
**PUT** `/api/recipes/:id`

Path Parameters:
- `id` - Recipe MongoDB ObjectId

Request Body (partial update):
```json
{
  "title": "Updated Pasta Carbonara",
  "servings": 6,
  "cookingTime": 35
}
```

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe updated successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Updated Pasta Carbonara",
    "servings": 6,
    "cookingTime": 35,
    ...
  }
}
```

### 5. Delete a Recipe
**DELETE** `/api/recipes/:id`

Path Parameters:
- `id` - Recipe MongoDB ObjectId

Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe deleted successfully",
  "data": {
    "_id": "507f1f77bcf86cd799439011",
    "title": "Pasta Carbonara",
    ...
  }
}
```

### 6. Health Check
**GET** `/api/health`

Response (200 OK):
```json
{
  "success": true,
  "message": "Server is running successfully",
  "timestamp": "2026-02-10T12:00:00.000Z"
}
```

## 📊 Database Schema

### Recipe Model

| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| `title` | String | ✓ | 3-100 characters |
| `description` | String | ✓ | 10-500 characters |
| `ingredients` | Array | ✓ | Min 1 item required |
| `instructions` | Array | ✓ | Min 1 step required |
| `cookingTime` | Number | ✓ | 1-1440 minutes |
| `servings` | Number | ✓ | 1-100 servings |
| `difficulty` | String | ✗ | easy/medium/hard |
| `cuisine` | String | ✗ | Max 50 characters |
| `tags` | Array | ✗ | String array |
| `createdAt` | Date | Auto | Timestamp |
| `updatedAt` | Date | Auto | Timestamp |

## ❌ Error Handling

The API returns standardized error responses:

```json
{
  "success": false,
  "message": "Error description",
  "errors": ["field validation errors if applicable"]
}
```

### Common Status Codes:
- `200` - OK
- `201` - Created
- `400` - Bad Request (validation error)
- `404` - Not Found
- `500` - Internal Server Error

## 📮 Postman Documentation

### Setting up Postman Collection:

1. **Create a Collection**
   - Open Postman
   - Click "Create New" → "Collection"
   - Name it "Recipes API"

2. **Create Environment Variables**
   - Click "Environments" in top right
   - Create new environment "Recipes Dev"
   - Add variables:
     - `base_url`: `http://localhost:5000/api`
     - `recipe_id`: (will be populated after creating a recipe)

3. **Add Requests**

   **Request 1: POST - Create Recipe**
   - URL: `{{base_url}}/recipes`
   - Method: POST
   - Headers: `Content-Type: application/json`
   - Body: (use JSON from section above)

   **Request 2: GET - Get All Recipes**
   - URL: `{{base_url}}/recipes`
   - Method: GET

   **Request 3: GET - Get Recipe by ID**
   - URL: `{{base_url}}/recipes/{{recipe_id}}`
   - Method: GET

   **Request 4: PUT - Update Recipe**
   - URL: `{{base_url}}/recipes/{{recipe_id}}`
   - Method: PUT
   - Body: (partial JSON with fields to update)

   **Request 5: DELETE - Delete Recipe**
   - URL: `{{base_url}}/recipes/{{recipe_id}}`
   - Method: DELETE

4. **Testing Workflow**
   - Run Create Recipe first, copy the `_id` from response
   - Set environment variable: `recipe_id` = copied id
   - Run other requests using the variable

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License - see the LICENSE file for details.

---

**Happy Cooking! 🍽️**
