# week2-node-express

Week 2 assignment — Build & Deploy Your API with Node.js + Express.

## Requirements checklist

| Requirement | Status |
|---|---|
| `GET /` → static HTML page | ✅ |
| `POST /user` → "Hello, [name]!" | ✅ |
| `GET /user/:id` → "User [id] profile" | ✅ |
| JSON body parsing | ✅ |
| 400 error for missing fields | ✅ |
| `.env` for PORT | ✅ |
| Bonus: custom logger middleware | ✅ |

## Setup

```bash
npm install
cp .env.example .env
npm start          # production
npm run dev        # auto-reload with nodemon
```

## Test with curl

```bash
# Static HTML page
curl http://localhost:3000/

# POST /user (valid)
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com"}'

# POST /user (missing email → 400)
curl -X POST http://localhost:3000/user \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'

# GET /user/:id
curl http://localhost:3000/user/42
```

## Git & GitHub

```bash
git init
git add .
git commit -m "Initial commit: Week 2 Express API"
git remote add origin https://github.com/<your-username>/week2-node-express.git
git push -u origin main
```
