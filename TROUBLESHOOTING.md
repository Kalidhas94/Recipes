# 🐛 Troubleshooting & FAQ Guide

## Common Issues and Solutions

### 🔴 Server Won't Start

#### Issue: `Error: connect ECONNREFUSED 127.0.0.1:27017`

**Cause**: MongoDB is not running

**Solution**:
```powershell
# Option 1: Start local MongoDB
mongod

# Option 2: Use MongoDB Atlas (cloud)
# 1. Go to mongodb.com/cloud/atlas
# 2. Create account and cluster
# 3. Get connection string
# 4. Update MONGODB_URI in .env
```

---

#### Issue: `Port 5000 is already in use`

**Cause**: Another process is using port 5000

**Solution**:
```powershell
# Option 1: Change port
# Edit .env and change PORT=5001 (or any free port)

# Option 2: Kill process using port 5000 (Windows)
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Option 3: Use different port from command line
# Edit server.js: const PORT = process.env.PORT || 3000
```

---

#### Issue: `Cannot find module 'express'`

**Cause**: Dependencies not installed

**Solution**:
```powershell
# Install all dependencies
npm install

# Verify installation
npm list
```

---

### 🔴 API Errors

#### Issue: `GET /recipes returns 404`

**Cause**: Wrong URL or server not running

**Solution**:
1. Verify server is running: `npm start`
2. Check URL: `http://localhost:5000/api/recipes`
3. Verify MONGODB_URI is correct in .env

---

#### Issue: `POST /recipes returns 400 (Bad Request)`

**Cause**: Missing required fields or validation error

**Solution**:
```powershell
# Check request body has all required fields:
# - title (string, 3-100 chars)
# - description (string, 10-500 chars)
# - ingredients (array, min 1)
# - instructions (array, min 1)
# - cookingTime (number, 1-1440)
# - servings (number, 1-100)

# Example curl:
curl -X POST http://localhost:5000/api/recipes `
  -H "Content-Type: application/json" `
  -d '{
    "title": "Test Recipe",
    "description": "A test recipe with detailed description",
    "ingredients": [{"name": "Ingredient", "quantity": "1", "unit": "cup"}],
    "instructions": [{"step": 1, "description": "Do something"}],
    "cookingTime": 30,
    "servings": 2
  }'
```

---

#### Issue: `DELETE returns "Recipe not found"`

**Cause**: Invalid or non-existent recipe ID

**Solution**:
1. Verify ID is correct (24-character hex string)
2. Check recipe exists: `GET /api/recipes/:id`
3. For new recipes, copy ID immediately after creation

---

#### Issue: `PUT/UPDATE doesn't work`

**Cause**: Invalid update data or wrong Content-Type

**Solution**:
1. Set header: `Content-Type: application/json`
2. Send valid JSON in body
3. Ensure fields match schema requirements

```powershell
# Correct PUT request
curl -X PUT http://localhost:5000/api/recipes/65c6b5e8f2c9d1a2e3b4c5d6 `
  -H "Content-Type: application/json" `
  -d '{"servings": 4}'
```

---

### 🔴 Postman Issues

#### Issue: Postman shows "Could not get any response"

**Cause**: Server not running or wrong URL

**Solution**:
1. Start server: `npm start`
2. Check URL in Postman matches exactly
3. Verify port is correct (5000 by default)
4. Test with curl: `curl http://localhost:5000/api/health`

---

#### Issue: `{{base_url}}` variable undefined

**Cause**: Environment not selected or variable not set

**Solution**:
1. Create environment "Recipes Development"
2. Add variable: `base_url` = `http://localhost:5000/api`
3. Select environment in top-right dropdown
4. Refresh and retry request

---

#### Issue: `{{recipe_id}}` is empty

**Cause**: Haven't created a recipe or saved ID

**Solution**:
1. Run "Create Recipe" request first
2. Copy `_id` from response
3. Set environment variable: Right-click → Edit → set recipe_id
4. Or use Pre-request Script on collection

---

### 🔴 Database Issues

#### Issue: `MongooseError: Cannot connect`

**Cause**: Incorrect MONGODB_URI

**Solution**:
```powershell
# Check MONGODB_URI in .env

# For local MongoDB:
MONGODB_URI=mongodb://localhost:27017/recipes_db

# For MongoDB Atlas:
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/recipes_db?retryWrites=true&w=majority
```

---

#### Issue: Data not persisting

**Cause**: Database connection lost or wrong database name

**Solution**:
1. Verify MongoDB is running
2. Check connection string
3. Ensure database name matches expectations
4. Review server logs for connection errors

---

### 🔴 Environment Issues

#### Issue: `.env` file not being read

**Cause**: File missing or not loaded

**Solution**:
```powershell
# Verify .env exists in project root

# Verify app.js has:
require('dotenv').config();

# Restart server after editing .env
npm start
```

---

#### Issue: `process.env.PORT is undefined`

**Cause**: PORT not in .env or .env not loaded

**Solution**:
```powershell
# Add to .env:
PORT=5000

# Restart server
npm start
```

---

## FAQ (Frequently Asked Questions)

### Q: How do I add a new field to recipes?

A: Edit `models/Recipe.js`:
```javascript
// Add new field to schema
const RecipeSchema = new mongoose.Schema({
  // ... existing fields ...
  newField: {
    type: String,
    required: false,
  },
}, { timestamps: true });
```

---

### Q: How do I add authentication?

A: Install JWT package and add middleware:
```powershell
npm install jsonwebtoken bcryptjs

# Then create middleware/authMiddleware.js
# Add to routes that need protection
```

---

### Q: Can I use this in production?

A: Yes, but add:
1. Environment: `NODE_ENV=production`
2. Authentication (JWT)
3. Rate limiting
4. Input sanitization
5. HTTPS setup
6. Error logging

---

### Q: How do I backup my recipes database?

A: Using MongoDB tools:
```powershell
# Export all recipes
mongoexport --db recipes_db --collection recipes --out recipes_backup.json

# Import recipes
mongoimport --db recipes_db --collection recipes < recipes_backup.json
```

---

### Q: Can I modify the response format?

A: Yes, edit controllers. Current format:
```json
{
  "success": boolean,
  "message": "string",
  "data": object,
  "pagination": object (optional)
}
```

---

### Q: How do I add pagination to my requests?

A: Use query parameters:
```
GET /api/recipes?page=1&limit=10
GET /api/recipes?page=2&limit=5
```

---

### Q: How do I filter recipes?

A: Use query parameters:
```
GET /api/recipes?difficulty=easy
GET /api/recipes?cuisine=Italian
GET /api/recipes?difficulty=medium&cuisine=French
```

---

### Q: How do I sort results?

A: Use sort parameter with `+` or `-`:
```
GET /api/recipes?sort=title           # A-Z
GET /api/recipes?sort=-title          # Z-A
GET /api/recipes?sort=cookingTime     # Ascending
GET /api/recipes?sort=-cookingTime    # Descending
```

---

### Q: Can I delete multiple recipes at once?

A: Current implementation deletes one at a time. To batch delete:
1. Add new route: `DELETE /api/recipes`
2. Add controller: `deleteMultiple()`
3. Accept array of IDs in body

---

### Q: How do I enable HTTPS?

A: Update `server.js`:
```javascript
const https = require('https');
const fs = require('fs');

const options = {
  key: fs.readFileSync('path/to/key.pem'),
  cert: fs.readFileSync('path/to/cert.pem')
};

https.createServer(options, app).listen(PORT, () => {...});
```

---

### Q: Can I use this without Postman?

A: Yes! Use any HTTP client:
```powershell
# Using cURL
curl http://localhost:5000/api/recipes

# Using Invoke-WebRequest (PowerShell)
Invoke-WebRequest -Uri http://localhost:5000/api/recipes -Method GET

# Using any web browser for GET requests
http://localhost:5000/api/recipes
```

---

### Q: How do I clear all recipes?

A: Delete them one by one or reset database:
```powershell
# MongoDB command
db.recipes.deleteMany({})

# Or delete via Postman/cURL for each ID
```

---

## Performance Tips

### 1. Database Indexing
```javascript
// Add to Recipe schema
RecipeSchema.index({ title: 1 });
RecipeSchema.index({ difficulty: 1 });
RecipeSchema.index({ cuisine: 1 });
```

### 2. Pagination
Always use pagination for large datasets:
```
GET /api/recipes?page=1&limit=10  // Good
GET /api/recipes                  // Not optimal for large data
```

### 3. Response Compression
```javascript
const compression = require('compression');
app.use(compression());
```

### 4. Caching
Consider caching popular queries to Redis

---

## Security Checklist

- [ ] Set NODE_ENV=production
- [ ] Use HTTPS in production
- [ ] Implement authentication (JWT)
- [ ] Add rate limiting
- [ ] Sanitize inputs
- [ ] Use environment variables for secrets
- [ ] Enable CORS restrictions
- [ ] Add input validation
- [ ] Use MongoDB password authentication
- [ ] Keep dependencies updated

---

## Getting Help

1. **Check Documentation**: Read README.md and API_DOCUMENTATION.md
2. **Review Code**: Check comments in controller and model files
3. **Check Logs**: Look at server console output
4. **Test Endpoint**: Use Postman or cURL to test
5. **Verify Data**: Check MongoDB for actual data

---

## Still Need Help?

1. **Re-read**: QUICKSTART.md for basic setup
2. **Check**: API_DOCUMENTATION.md for endpoint details
3. **Review**: POSTMAN_SETUP.md for testing guide
4. **Debug**: Add console.log() to controllers
5. **Test**: Isolate the issue with simpler tests

---

**Remember**: Most issues are related to MongoDB not running or wrong connection string!

---

**Happy debugging! 🔧**
