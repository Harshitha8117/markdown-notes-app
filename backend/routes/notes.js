const express = require('express');
const router = express.Router();
const controller = require('../controllers/notesController');

// CRUD
router.get('/', controller.getNotes);
router.post('/', controller.createNote);
router.put('/:id', controller.updateNote);
router.delete('/:id', controller.deleteNote);

// History
router.get('/history/:id', controller.getHistory);

module.exports = router;