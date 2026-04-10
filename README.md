# CRUD Operations API

A simple Node.js + Express + MongoDB (Mongoose) project for product CRUD operations.

## Tech Stack
- Node.js
- Express
- MongoDB
- Mongoose

## Project Structure
```text
CRUD_Operations/
├── controller/
│   └── product.controller.js
├── models/
│   └── product.model.js
├── routes/
│   └── product.routes.js
├── index.js
├── .env
├── .gitignore
└── package.json
```

## Setup
1. Install dependencies:
```bash
npm install
```

2. Create/update `.env`:
```env
PORT=3000
MONGO_URI=your_mongodb_connection_string_here
```

3. Start the server:
```bash
node index.js
```

Server runs on:
`http://localhost:3000`

## API Endpoints
Base URL: `http://localhost:3000/api/products`

1. Create Product  
`POST /`

2. Get All Products  
`GET /`

3. Get Product By ID  
`GET /:id`

4. Update Product  
`PUT /:id`

5. Delete Product  
`DELETE /:id`

## Sample Product JSON
```json
{
  "name": "Laptop",
  "quantity": 10,
  "price": 70000,
  "image": "https://example.com/laptop.png"
}
```

## Notes
- `node_modules` is ignored via `.gitignore`.
- Keep secrets like DB credentials in `.env` and never commit them.
