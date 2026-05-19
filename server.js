import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// In-memory data storage (for demo purposes)
let messages = [
  {
    id: 1,
    content: "Hey! Just wanted to say you're doing an amazing job with your projects. Keep it up!",
    sender: "A",
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    likes: 12,
    replies: 3
  },
  {
    id: 2,
    content: "Your anonymous messaging app idea is really cool. Can't wait to see it live!",
    sender: "B",
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    likes: 8,
    replies: 1
  },
  {
    id: 3,
    content: "Just dropping by to say hello! Hope you're having a great day.",
    sender: "C",
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    likes: 5,
    replies: 0
  }
];

let user = {
  id: 1,
  username: "anonymous_user",
  displayName: "Anonymous User",
  bio: "Receiving anonymous messages from friends and strangers. Share your link to get started!",
  avatarUrl: "",
  messageCount: 24,
  likeCount: 156,
  replyCount: 42,
  allowMessages: true,
  showTimestamps: true,
  enableNotifications: true
};

// Routes
app.get('/', (req, res) => {
  res.json({ message: 'Anonymous Messaging API' });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Get all messages
app.get('/api/messages', (req, res) => {
  res.json(messages);
});

// Get a single message by ID
app.get('/api/messages/:id', (req, res) => {
  const message = messages.find(m => m.id === parseInt(req.params.id));
  if (message) {
    res.json(message);
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});

// Create a new message
app.post('/api/messages', (req, res) => {
  const { content, sender } = req.body;
  
  if (!content || !sender) {
    return res.status(400).json({ error: 'Content and sender are required' });
  }

  const newMessage = {
    id: messages.length + 1,
    content,
    sender,
    timestamp: new Date().toISOString(),
    likes: 0,
    replies: 0
  };

  messages.unshift(newMessage);
  user.messageCount++;
  
  res.status(201).json(newMessage);
});

// Like a message
app.post('/api/messages/:id/like', (req, res) => {
  const message = messages.find(m => m.id === parseInt(req.params.id));
  if (message) {
    message.likes++;
    res.json(message);
  } else {
    res.status(404).json({ error: 'Message not found' });
  }
});

// Get user profile
app.get('/api/user', (req, res) => {
  res.json(user);
});

// Update user profile
app.put('/api/user', (req, res) => {
  const updates = req.body;
  user = { ...user, ...updates };
  res.json(user);
});

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
