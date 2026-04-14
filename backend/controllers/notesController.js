const db = require('../db/database');

// 📥 Get all notes
exports.getNotes = (req, res) => {
  const rows = db.prepare("SELECT * FROM notes").all();
  res.json(rows);
};

// ➕ Create note
exports.createNote = (req, res) => {
  const { title, content, tags } = req.body;

  const result = db.prepare(
    "INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)"
  ).run(title, content, tags || '');

  res.json({ id: result.lastInsertRowid });
};

// ✏️ Update note + save history
exports.updateNote = (req, res) => {
  const { title, content, tags } = req.body;
  const id = req.params.id;

  db.prepare(
    "INSERT INTO history (note_id, content) VALUES (?, ?)"
  ).run(id, content);

  db.prepare(
    "UPDATE notes SET title=?, content=?, tags=? WHERE id=?"
  ).run(title, content, tags || '', id);

  res.json({ updated: true });
};

// ❌ Delete note
exports.deleteNote = (req, res) => {
  const id = req.params.id;

  db.prepare("DELETE FROM notes WHERE id=?").run(id);

  res.json({ deleted: true });
};

// 📜 Get history of a note
exports.getHistory = (req, res) => {
  const noteId = req.params.id;

  const rows = db.prepare(
    "SELECT * FROM history WHERE note_id=? ORDER BY created_at DESC"
  ).all(noteId);

  res.json(rows);
};