import express from 'express';
import cors from 'cors';
import { v4 as uuidv4 } from 'uuid';

const app = express();
app.use(cors());
app.use(express.json());

// TODO: Create an array to store users (each user has { id, name })
const users = [];

// TODO: Create an array to store messages (each message has { userId, name, text, time })
const messages = [];

// ============================================================================
// POST /users — register a new user
// ============================================================================
app.post('/users', (req, res) => {
  // TODO: Get the 'name' from req.body
  const { name } = req.body;

  // TODO: Validate that name is provided
  // If not, return status 400 with an error message: { error: "Name is required" }
  if (!name) {
    return res.status(400).json({ error: "Name is required" });
  }

  // TODO: Generate a unique ID using uuidv4()
  const id = // YOUR CODE HERE

  // TODO: Create a user object with id and name
  const user = // YOUR CODE HERE

  // TODO: Add the user to the users array
  // YOUR CODE HERE

  // TODO: Return status 201 with the user object
  return res.status(201).json(user);
});

// ============================================================================
// POST /messages — send a message
// ============================================================================
app.post('/messages', (req, res) => {
  // TODO: Get userId and text from req.body
  const { userId, text } = // YOUR CODE HERE

  // TODO: Validate that both userId and text are provided
  // If not, return status 400 with error: { error: "userId and text are required" }
  // YOUR CODE HERE

  // TODO: Find the user with the given userId in the users array
  // Hint: Use users.find(...)
  const user = // YOUR CODE HERE

  // TODO: If user is not found, return status 404 with error: { error: "User not found" }
  // YOUR CODE HERE

  // TODO: Create a message object with:
  //   - userId
  //   - name (from the user object)
  //   - text
  //   - time (use new Date().toISOString())
  const msg = // YOUR CODE HERE

  // TODO: Add the message to the messages array
  // YOUR CODE HERE

  // TODO: Return status 201 with the message object
  // YOUR CODE HERE
});

// ============================================================================
// GET /messages — get all messages
// ============================================================================
app.get('/messages', (req, res) => {
  // TODO: Return the messages array as JSON
  // YOUR CODE HERE
});

// ============================================================================
// Start the server
// ============================================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Chat server listening on port ${PORT}`);
});
