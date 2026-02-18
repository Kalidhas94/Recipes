# 🚀 Quick Start Guide

Get the Recipes API up and running in 5 minutes!

## Step 1: Start MongoDB

### Local MongoDB:
```powershell
# If installed locally, start MongoDB service
# Windows: Services → MongoDB Server → Start
# Or run mongod from command line
mongod
```

### MongoDB Atlas (Cloud):
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Update `.env` with your connection string

## Step 2: Install Dependencies

```powershell
cd "c:\Users\kalid\OneDrive\Desktop\Project\Recipes"
npm install
```

## Step 3: Configure Environment

The `.env` file is already configured for local development. If needed, edit:

```env
MONGODB_URI=mongodb://localhost:27017/recipes_db
PORT=5000
NODE_ENV=development
```

## Step 4: Start the Server

```powershell
npm start
```

Expected output:
```
╔═══════════════════════════════════════╗
║     Recipes API Server Started        ║
║         Running on Port 5000          ║
║     Environment: development          ║
╚═══════════════════════════════════════╝
```

## Step 5: Test the API

### Using Postman:
1. Import `POSTMAN_COLLECTION.json` into Postman
2. Set environment to "Recipes Development"
3. Run the Health Check request
4. Follow the POSTMAN_SETUP guide

### Using cURL:
```powershell
# Test health
curl http://localhost:5000/api/health

# Get all recipes
curl http://localhost:5000/api/recipes
```

## Key Endpoints

- **Health Check**: `GET /api/health`
- **Create Recipe**: `POST /api/recipes`
- **Get All**: `GET /api/recipes`
- **Get by ID**: `GET /api/recipes/:id`
- **Update**: `PUT /api/recipes/:id`
- **Delete**: `DELETE /api/recipes/:id`

## Documentation Files

- **README.md** - Complete project overview
- **API_DOCUMENTATION.md** - Detailed API reference
- **POSTMAN_SETUP.md** - Postman testing guide
- **POSTMAN_COLLECTION.json** - Ready-to-import Postman collection

## Project Structure

```
controllers/      → Business logic (CRUD operations)
models/          → Database schemas (Recipe model)
routes/          → API endpoints
middleware/      → Error handling
config/          → Database configuration
app.js          → Express setup
server.js       → Server entry point
```

## Troubleshooting

| Issue | Solution |
|-------|----------|
| Connection refused | Check MongoDB is running |
| Port already in use | Change PORT in .env |
| Module not found | Run `npm install` |
| Database errors | Check MONGODB_URI in .env |

## Next Steps

1. ✅ Follow POSTMAN_SETUP.md to learn API testing
2. ✅ Read API_DOCUMENTATION.md for detailed endpoint info
3. ✅ Create sample recipes and explore filtering
4. ✅ Try pagination with `?page=1&limit=5`

---

**You're all set! Happy cooking! 🍳**
