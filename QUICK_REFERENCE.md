# 🎯 Developer Quick Reference Card

## 🚀 Getting Started (2 minutes)

```powershell
# 1. Start MongoDB
mongod

# 2. Open new terminal, start API
cd "c:\Users\kalid\OneDrive\Desktop\Project\Recipes"
npm start

# 3. API is live at http://localhost:5000/api
```

---

## 📡 API Endpoints at a Glance

| Action | Method | Endpoint | Params | Body |
|--------|--------|----------|--------|------|
| **Health Check** | GET | `/health` | - | - |
| **Create** | POST | `/recipes` | - | ✅ Recipe object |
| **Read All** | GET | `/recipes` | page, limit | - |
| **Read One** | GET | `/recipes/:id` | - | - |
| **Update** | PUT | `/recipes/:id` | - | Partial recipe |
| **Delete** | DELETE | `/recipes/:id` | - | - |

---

## 🔍 Query Parameters

### Pagination
```
?page=1&limit=10
?page=2&limit=5
```

### Filtering
```
?difficulty=easy
?difficulty=medium
?difficulty=hard
?cuisine=Italian
?cuisine=French&difficulty=easy
```

### Sorting
```
?sort=title              # A-Z
?sort=-title             # Z-A
?sort=cookingTime        # Low to High
?sort=-cookingTime       # High to Low
?sort=-createdAt         # Newest first (default)
```

### Combined
```
?page=1&limit=10&difficulty=easy&sort=-createdAt
```

---

## 📝 Minimal Recipe JSON

```json
{
  "title": "Pizza",
  "description": "A delicious pizza with toppings",
  "ingredients": [
    {"name": "Dough", "quantity": "500", "unit": "g"},
    {"name": "Sauce", "quantity": "2", "unit": "cup"}
  ],
  "instructions": [
    {"step": 1, "description": "Preheat oven"},
    {"step": 2, "description": "Make pizza"}
  ],
  "cookingTime": 30,
  "servings": 2,
  "difficulty": "easy",
  "cuisine": "Italian",
  "tags": ["pizza", "italian"]
}
```

---

## ✅ Full Recipe JSON Template

```json
{
  "title": "Recipe Title",
  "description": "Detailed description of the recipe",
  "ingredients": [
    {
      "name": "Ingredient name",
      "quantity": "amount",
      "unit": "g|ml|cup|tbsp|tsp|piece|pinch|to taste"
    }
  ],
  "instructions": [
    {
      "step": 1,
      "description": "Step description"
    }
  ],
  "cookingTime": 30,
  "servings": 2,
  "difficulty": "easy|medium|hard",
  "cuisine": "Cuisine type",
  "tags": ["tag1", "tag2"]
}
```

---

## 🔐 Validation Rules

| Field | Type | Min | Max | Required |
|-------|------|-----|-----|----------|
| title | String | 3 | 100 | ✅ |
| description | String | 10 | 500 | ✅ |
| ingredients | Array | 1 | ∞ | ✅ |
| instructions | Array | 1 | ∞ | ✅ |
| cookingTime | Number | 1 | 1440 | ✅ |
| servings | Number | 1 | 100 | ✅ |
| difficulty | Enum | - | - | ❌ |
| cuisine | String | - | 50 | ❌ |
| tags | Array | - | ∞ | ❌ |

---

## 🧪 cURL Command Examples

### Create
```powershell
curl -X POST http://localhost:5000/api/recipes `
  -H "Content-Type: application/json" `
  -d '{...recipe json...}'
```

### Read All
```powershell
curl http://localhost:5000/api/recipes
curl http://localhost:5000/api/recipes?page=1&limit=10
curl http://localhost:5000/api/recipes?difficulty=easy
```

### Read One
```powershell
curl http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

### Update
```powershell
curl -X PUT http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6 `
  -H "Content-Type: application/json" `
  -d '{"servings": 4}'
```

### Delete
```powershell
curl -X DELETE http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6
```

---

## 📮 Postman Setup (30 seconds)

1. Open Postman
2. Click **Import**
3. Select **POSTMAN_COLLECTION.json**
4. Click **Import**
5. Select environment: **Recipes Development**
6. Click **Send** on any request

---

## 📁 File Structure

```
admin files            app.js, server.js, package.json, .env
database              config/database.js
models                models/Recipe.js (schema & validation)
controllers           controllers/recipeController.js (CRUD logic)
routes                routes/recipeRoutes.js (endpoints)
middleware            middleware/errorMiddleware.js (errors)
docs                  README.md, API_DOCUMENTATION.md, etc.
```

---

## 🔄 Request/Response Flow

```
Client Request
      ↓
Express Router (routes/recipeRoutes.js)
      ↓
Controller (controllers/recipeController.js)
      ↓
Model (models/Recipe.js)
      ↓
MongoDB (via Mongoose)
      ↓
Controller (process data)
      ↓
Standard Response {success, message, data}
      ↓
Client
```

---

## 💾 MongoDB Connection

Local:
```
mongodb://localhost:27017/recipes_db
```

Atlas:
```
mongodb+srv://username:password@cluster.mongodb.net/recipes_db
```

---

## 🎨 Standard Response Object

### Success
```json
{
  "success": true,
  "message": "Operation successful",
  "data": {...},
  "pagination": {
    "total": 25,
    "page": 1,
    "limit": 10,
    "pages": 3
  }
}
```

### Error
```json
{
  "success": false,
  "message": "Error description",
  "errors": ["error1", "error2"]
}
```

---

## 🚨 HTTP Status Codes

| Code | Meaning |
|------|---------|
| 200 | ✅ OK |
| 201 | ✅ Created |
| 400 | ❌ Bad Request |
| 404 | ❌ Not Found |
| 500 | ❌ Server Error |

---

## 🔧 npm Scripts

```bash
npm start          # Start server (PORT 5000)
npm install        # Install dependencies
```

---

## 📊 Environment Variables

```env
MONGODB_URI=mongodb://localhost:27017/recipes_db
PORT=5000
NODE_ENV=development
APP_NAME=Recipes API
```

---

## 🐛 Common Issues Quick Fix

| Issue | Fix |
|-------|-----|
| Connection refused | Start mongod |
| 404 on recipes | Check port 5000 |
| Module not found | Run npm install |
| Recipe ID invalid | Use 24-char hex string |
| 400 validation error | Check required fields |
| Can't import collection | Use POSTMAN_COLLECTION.json |
| Variable undefined | Select environment |

---

## 📖 Documentation Map

| File | When to Read |
|------|--------------|
| QUICKSTART.md | First 5 minutes |
| README.md | Project overview |
| API_DOCUMENTATION.md | API reference |
| POSTMAN_SETUP.md | Setting up tests |
| TROUBLESHOOTING.md | When something breaks |
| This file | Quick lookup |

---

## 🎯 Workflow Example

```
1. Start Server
   npm start

2. Open Postman
   Import POSTMAN_COLLECTION.json

3. Create Recipe
   POST /recipes with recipe data

4. Copy Recipe ID from response

5. Get Recipe
   GET /recipes/:id (use copied ID)

6. Update Recipe
   PUT /recipes/:id (partial JSON)

7. List All
   GET /recipes?page=1&limit=10

8. Delete Recipe
   DELETE /recipes/:id
```

---

## 🎓 Learn More

- [Express Docs](https://expressjs.com)
- [Mongoose Docs](https://mongoosejs.com)
- [REST Best Practices](https://restfulapi.net)
- [Postman Learning](https://learning.postman.com)

---

## 💡 Pro Tips

1. **Save IDs**: Copy recipe IDs immediately after creation
2. **Use Variables**: Reference {{recipe_id}} in Postman
3. **Test Chain**: Health → Create → Read → Update → Delete
4. **Check Logs**: Monitor server terminal for errors
5. **Read Errors**: Error messages are very descriptive
6. **Paginate**: Always use limits on large datasets
7. **Filter**: Use difficulty and cuisine for search
8. **Backup**: Export recipes regularly

---

## 🚀 Ready to Go!

You have a production-ready Recipes API with:
✅ 5 CRUD endpoints
✅ Data validation
✅ Error handling
✅ Postman collection
✅ Complete documentation

**Start with**: `npm start` then import collection to Postman!

---

**Questions?** See TROUBLESHOOTING.md | **More Details?** See README.md | **API Reference?** See API_DOCUMENTATION.md
