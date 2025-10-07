# CS390 Chat API - Pair Programming Assignment

Build a simple REST API for a chat application with your partner!

## Setup

```bash
npm install
```

## Your Task (Work Together!)

Complete the TODOs in `server.js` to implement:

- `POST /users` - Register a user
- `POST /messages` - Send a message  
- `GET /messages` - Get all messages

## Run Your Server

```bash
npm start
```

Server starts on http://localhost:3000

## Test Your Implementation

**Option 1: Same Computer**

1. Open `test-api.html` in multiple browser windows/tabs
2. Join as different users in each window
3. Chat between windows to test your API!

**Option 2: Remote Partners** (using ngrok)

```bash
# One partner runs:
npx ngrok http 3000

# Share the ngrok URL with your partner
# Both open test-api.html and update the API URL
```

**Option 3: curl**

```bash
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice"}'
```

## Pair Programming Tips

- **Driver:** Types the code
- **Navigator:** Reviews, suggests, catches errors
- **Switch roles** every 15-20 minutes
- **Both test** by opening chat windows

## Need Help?

Ask your instructor or work through the TODOs step by step!
