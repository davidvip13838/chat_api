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
  const id = uuidv4();

  // TODO: Create a user object with id and name
  const user = { id, name };

  // TODO: Add the user to the users array
  users.push(user);

  // TODO: Return status 201 with the user object
  return res.status(201).json(user);
});

// ============================================================================
// POST /messages — send a message
// ============================================================================
app.post('/messages', (req, res) => {
  // TODO: Get userId and text from req.body
  const { userId, text } = req.body;

  // TODO: Validate that both userId and text are provided
  // If not, return status 400 with error: { error: "userId and text are required" }
  if (!userId || !text) {
    return res.status(400).json({ error: "userId and text are required" });
  }

  // TODO: Find the user with the given userId in the users array
  // Hint: Use users.find(...)
  const user = users.find(user => user.id === userId);
  if (!user) {
    return res.status(404).json({ error: "User not found" });
  }


  // TODO: Create a message object with:
  //   - userId
  //   - name (from the user object)
  //   - text
  //   - time (use new Date().toISOString())
  const msg = { userId, name: user.name, text, time: new Date().toISOString() };

  // TODO: Add the message to the messages array
  messages.push(msg);

  // TODO: Return status 201 with the message object
  return res.status(201).json(msg);
});

// ============================================================================
// GET /messages — get all messages
// ============================================================================
app.get('/messages', (req, res) => {
  // TODO: Return the messages array as JSON
  return res.json(messages);
});

// ============================================================================
// Start the server
// ============================================================================
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Chat server listening on port ${PORT}`);
});
