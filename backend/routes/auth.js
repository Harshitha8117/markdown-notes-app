const express = require('express');
const router = express.Router();

const users = [
  { username: "admin", password: "1234" }
]; // temp storage

router.post('/register', (req, res) => {
  const { username, password } = req.body;
  users.push({ username, password });
  res.json({ message: 'User registered' });
});

router.post('/login', (req, res) => {
  const { username, password } = req.body;

  const user = users.find(
    u => u.username === username && u.password === password
  );

  if (!user) return res.status(401).json({ message: 'Invalid credentials' });

  res.json({ message: 'Login success' });
});

module.exports = router;