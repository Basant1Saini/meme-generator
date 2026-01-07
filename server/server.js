const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

// Routes
app.use('/api/memes', require('./routes/memes'));

app.get('/', (req, res) => {
  res.json({ message: 'Meme Generator API' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});