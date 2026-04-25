import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import chatHandler from './api/chat.js';
import civicHandler from './api/civic.js';

const app = express();
app.use(cors());
app.use(express.json());

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  await chatHandler(req, res);
});

// Civic endpoint
app.get('/api/civic', async (req, res) => {
  await civicHandler(req, res);
});

const PORT = 3001;
app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
