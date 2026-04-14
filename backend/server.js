const express = require('express');
const cors = require('cors');
const notesRoutes = require('./routes/notes');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors({
  origin: '*'
}));
app.use(express.json());

app.use('/notes', notesRoutes);
app.use('/auth', authRoutes);

app.get('/', (req, res) => {
  res.send('🚀 Backend is running successfully');
});

app.listen(5000, () => {
  console.log('Server running on port 5000');
});