# 📮 Postman Setup Guide for Recipes API

This guide will help you set up and test the Recipes API using Postman, a powerful API testing tool.

## Table of Contents
1. [Installing Postman](#installing-postman)
2. [Importing the Collection](#importing-the-collection)
3. [Setting Up Environment Variables](#setting-up-environment-variables)
4. [Testing CRUD Operations](#testing-crud-operations)
5. [Tips and Tricks](#tips-and-tricks)

---

## Installing Postman

1. Visit [Postman Official Website](https://www.postman.com/downloads/)
2. Download the appropriate version for your OS (Windows, Mac, Linux)
3. Install and launch Postman
4. Create a free account (optional but recommended)

---

## Importing the Collection

### Method 1: Using Postman Collection File

1. Open Postman
2. Click **Import** button (top-left area)
3. Select **File** tab
4. Choose the `POSTMAN_COLLECTION.json` file from the project root
5. Click **Import**

### Method 2: Manual Collection Creation

If you prefer to create manually:

1. Click **Create New** → **Collection**
2. Name it "Recipes API"
3. Add the requests as described below

---

## Setting Up Environment Variables

Environment variables help you reuse values across requests.

### Creating an Environment:

1. Click the **Environments** icon (gear icon) in the top-right
2. Click **Create New** → **Environment**
3. Name it **"Recipes Development"**
4. Add the following variables:

| Variable Name | Initial Value | Current Value |
|--------------|---------------|---------------|
| `base_url` | http://localhost:5000/api | http://localhost:5000/api |
| `recipe_id` | (empty) | (will be filled after creating a recipe) |

5. Click **Save**
6. In the top-right dropdown, select **"Recipes Development"** environment

### Using Variables in Requests:

Variables are referenced using `{{variable_name}}` syntax.

Examples:
- Base URL: `{{base_url}}/recipes`
- Specific recipe: `{{base_url}}/recipes/{{recipe_id}}`

---

## Testing CRUD Operations

Follow this sequence to test all CRUD operations:

### Step 1: Health Check (Verify Server is Running)

1. Create a new request named **"1. Health Check"**
2. Set Method: **GET**
3. Set URL: `{{base_url}}/health`
4. Click **Send**
5. Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Server is running successfully",
  "timestamp": "2026-02-10T12:00:00.000Z"
}
```

---

### Step 2: Create a Recipe

1. Create a new request named **"2. Create Recipe"**
2. Set Method: **POST**
3. Set URL: `{{base_url}}/recipes`
4. Go to **Headers** tab:
   - Key: `Content-Type`
   - Value: `application/json`
5. Go to **Body** tab:
   - Select **raw**
   - Select **JSON** from dropdown
   - Paste the following:

```json
{
  "title": "Spaghetti Aglio e Olio",
  "description": "Simple yet delicious Italian pasta made with garlic, olive oil, and red chili flakes",
  "ingredients": [
    {
      "name": "Spaghetti",
      "quantity": "400",
      "unit": "g"
    },
    {
      "name": "Garlic",
      "quantity": "6",
      "unit": "piece"
    },
    {
      "name": "Olive Oil",
      "quantity": "100",
      "unit": "ml"
    },
    {
      "name": "Red Chili Flakes",
      "quantity": "1",
      "unit": "tsp"
    },
    {
      "name": "Salt",
      "quantity": "1",
      "unit": "tsp"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "description": "Cook spaghetti in salted boiling water until al dente"
    },
    {
      "step": 2,
      "description": "Slice garlic thinly"
    },
    {
      "step": 3,
      "description": "Heat olive oil in a large pan"
    },
    {
      "step": 4,
      "description": "Add garlic and red chili flakes, cook until fragrant"
    },
    {
      "step": 5,
      "description": "Drain pasta and add to the pan"
    },
    {
      "step": 6,
      "description": "Toss well and serve immediately"
    }
  ],
  "cookingTime": 25,
  "servings": 2,
  "difficulty": "easy",
  "cuisine": "Italian",
  "tags": ["pasta", "italian", "quick", "vegetarian"]
}
```

6. Click **Send**
7. Expected Response (201 Created):
```json
{
  "success": true,
  "message": "Recipe created successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Spaghetti Aglio e Olio",
    ...
  }
}
```

**Important:** Copy the `_id` value from the response and save it for later requests.

### Setting the recipe_id Variable:

There are two ways to do this:

**Method A: Manual**
1. Copy the `_id` from the response
2. Click on the environment dropdown (top-right)
3. Click on "Recipes Development" → "Edit"
4. Paste the ID into the `recipe_id` "Current Value" field
5. Click **Update** and close

**Method B: Automatic (Using Tests)**
1. In the "2. Create Recipe" request, go to **Tests** tab
2. Add the following script:
```javascript
if (pm.response.code === 201) {
    const responseData = pm.response.json();
    pm.environment.set("recipe_id", responseData.data._id);
}
```
3. Now every time you create a recipe, the ID is automatically saved

---

### Step 3: Get All Recipes

1. Create a new request named **"3. Get All Recipes"**
2. Set Method: **GET**
3. Set URL: `{{base_url}}/recipes`
4. Optional Query Parameters (click **Params**):
   - `page`: 1
   - `limit`: 10
   - `difficulty`: easy (optional)
   - `cuisine`: Italian (optional)
5. Click **Send**
6. Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Recipes retrieved successfully",
  "data": [
    {
      "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
      "title": "Spaghetti Aglio e Olio",
      ...
    }
  ],
  "pagination": {
    "total": 1,
    "page": 1,
    "limit": 10,
    "pages": 1
  }
}
```

---

### Step 4: Get Recipe by ID

1. Create a new request named **"4. Get Recipe by ID"**
2. Set Method: **GET**
3. Set URL: `{{base_url}}/recipes/{{recipe_id}}`
4. Click **Send**
5. Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe retrieved successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Spaghetti Aglio e Olio",
    ...
  }
}
```

---

### Step 5: Update Recipe

1. Create a new request named **"5. Update Recipe"**
2. Set Method: **PUT**
3. Set URL: `{{base_url}}/recipes/{{recipe_id}}`
4. Go to **Headers**:
   - Key: `Content-Type`
   - Value: `application/json`
5. Go to **Body** → **raw** → **JSON**
6. Paste a partial update (only fields you want to change):

```json
{
  "title": "Authentic Spaghetti Aglio e Olio",
  "servings": 4,
  "cookingTime": 30,
  "tags": ["pasta", "italian", "quick", "vegetarian", "authentic"]
}
```

7. Click **Send**
8. Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe updated successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Authentic Spaghetti Aglio e Olio",
    "servings": 4,
    "cookingTime": 30,
    ...
  }
}
```

---

### Step 6: Delete Recipe

1. Create a new request named **"6. Delete Recipe"**
2. Set Method: **DELETE**
3. Set URL: `{{base_url}}/recipes/{{recipe_id}}`
4. Click **Send**
5. Expected Response (200 OK):
```json
{
  "success": true,
  "message": "Recipe deleted successfully",
  "data": {
    "_id": "65c6b5e8f2c9d1a2e3b4c5d6",
    "title": "Authentic Spaghetti Aglio e Olio",
    ...
  }
}
```

---

## Creating Multiple Test Recipes

To test filtering and pagination, create multiple recipes:

### Recipe 2: Margherita Pizza (Medium Difficulty)
```json
{
  "title": "Margherita Pizza",
  "description": "Traditional Italian pizza with fresh mozzarella and basil",
  "ingredients": [
    {"name": "Pizza Dough", "quantity": "500", "unit": "g"},
    {"name": "Tomato Sauce", "quantity": "250", "unit": "ml"},
    {"name": "Fresh Mozzarella", "quantity": "200", "unit": "g"},
    {"name": "Fresh Basil", "quantity": "10", "unit": "piece"}
  ],
  "instructions": [
    {"step": 1, "description": "Preheat oven to 220°C"},
    {"step": 2, "description": "Stretch pizza dough"},
    {"step": 3, "description": "Spread tomato sauce"},
    {"step": 4, "description": "Add mozzarella cheese"},
    {"step": 5, "description": "Bake for 15-20 minutes"},
    {"step": 6, "description": "Add fresh basil before serving"}
  ],
  "cookingTime": 45,
  "servings": 2,
  "difficulty": "medium",
  "cuisine": "Italian",
  "tags": ["pizza", "italian", "vegetarian"]
}
```

### Recipe 3: Beef Bourguignon (Hard Difficulty)
```json
{
  "title": "Beef Bourguignon",
  "description": "Classic French stew with beef and red wine",
  "ingredients": [
    {"name": "Beef Chuck", "quantity": "1500", "unit": "g"},
    {"name": "Red Wine", "quantity": "750", "unit": "ml"},
    {"name": "Beef Broth", "quantity": "500", "unit": "ml"},
    {"name": "Pearl Onions", "quantity": "300", "unit": "g"},
    {"name": "Mushrooms", "quantity": "250", "unit": "g"},
    {"name": "Bacon", "quantity": "100", "unit": "g"}
  ],
  "instructions": [
    {"step": 1, "description": "Cut beef into chunks"},
    {"step": 2, "description": "Brown beef in bacon fat"},
    {"step": 3, "description": "Add wine and broth"},
    {"step": 4, "description": "Simmer for 3 hours"},
    {"step": 5, "description": "Add vegetables in last hour"},
    {"step": 6, "description": "Serve over noodles or with bread"}
  ],
  "cookingTime": 200,
  "servings": 6,
  "difficulty": "hard",
  "cuisine": "French",
  "tags": ["beef", "french", "stew"]
}
```

---

## Tips and Tricks

### 1. Save Requests in Collections

Group related requests:
- Create a folder "CRUD Operations"
- Move all requests into it
- Organize by operation (Create, Read, Update, Delete)

### 2. Use Pre-request Scripts

Add dynamic data before sending requests:

```javascript
pm.environment.set("timestamp", new Date().toISOString());
```

### 3. Use Test Scripts

Validate responses:

```javascript
pm.test("Response status code is 200", function () {
    pm.response.to.have.status(200);
});

pm.test("Response contains success field", function () {
    const jsonData = pm.response.json();
    pm.expect(jsonData.success).to.be.true;
});
```

### 4. Generate Collection Documentation

1. Open your collection
2. Click **View more actions** (...)
3. Select **Publish docs**
4. Generate and share HTML documentation

### 5. Export Collection

1. Click on collection name
2. Click **View more actions** (...)
3. Select **Export**
4. Choose JSON format
5. Share with team members

### 6. Run Collections with Runner

Test multiple requests in sequence:

1. Click **Runner** button
2. Select your collection
3. Select environment
4. Click **Run**
5. View results and logs

### 7. Monitor API Response Times

Postman shows response time in milliseconds - use this to:
- Identify slow endpoints
- Monitor performance during development
- Optimize database queries

### 8. Pretty Print Responses

- Response automatically formats JSON
- Use pretty-printing to read complex structures
- Copy formatted JSON for documentation

---

## Troubleshooting

### Issue: Connection Refused
**Solution:** Make sure the server is running with `npm start`

### Issue: 404 Not Found
**Solution:** Check that `base_url` environment variable is correctly set

### Issue: Invalid ObjectId Error
**Solution:** Ensure you're using the exact `_id` from the create response

### Issue: Validation Errors
**Solution:** Check that all required fields are present and valid according to the schema

### Issue: CORS Errors
**Solution:** The API has CORS enabled, but ensure Postman's CORS settings allow requests

---

## Additional Resources

- [Postman Official Documentation](https://learning.postman.com/)
- [Postman API Documentation Guide](https://learning.postman.com/docs/publishing-your-api/documenting-your-api/)
- [REST API Best Practices](https://restfulapi.net/)
- [MongoDB Documentation](https://docs.mongodb.com/)

---

**Happy Testing! 🚀**
