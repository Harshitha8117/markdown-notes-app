const express = require('express');
const cors = require('cors');
const notesRoutes = require('./routes/notes');
const authRoutes = require('./routes/auth');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/notes', notesRoutes);
app.use('/auth', authRoutes);

app.listen(5000, () => {
  console.log('Server running on port 5000');
});