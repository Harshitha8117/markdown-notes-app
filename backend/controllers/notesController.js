const db = require('../db/database');

// 📥 Get all notes
exports.getNotes = (req, res) => {
  db.all("SELECT * FROM notes", [], (err, rows) => {
    if (err) return res.status(500).json(err);
    res.json(rows);
  });
};

// ➕ Create note
exports.createNote = (req, res) => {
  console.log("CREATE BODY:", req.body); // 🔥 ADD

  const { title, content, tags } = req.body;

  db.run(
    "INSERT INTO notes (title, content, tags) VALUES (?, ?, ?)",
    [title, content, tags || ''], // 🔥 SAFE DEFAULT
    function (err) {
      if (err) {
        console.error("CREATE ERROR:", err); // 🔥 ADD
        return res.status(500).json(err);
      }
      res.json({ id: this.lastID });
    }
  );
};

// ✏️ Update note + save history
exports.updateNote = (req, res) => {
  console.log("UPDATE BODY:", req.body); // 🔥 ADD

  const { title, content, tags } = req.body;
  const id = req.params.id;

  db.run(
    "INSERT INTO history (note_id, content) VALUES (?, ?)",
    [id, content]
  );

  db.run(
    "UPDATE notes SET title=?, content=?, tags=? WHERE id=?",
    [title, content, tags || '', id], // 🔥 SAFE
    function (err) {
      if (err) {
        console.error("UPDATE ERROR:", err); // 🔥 ADD
        return res.status(500).json(err);
      }
      res.json({ updated: true });
    }
  );
};

// ❌ Delete note
exports.deleteNote = (req, res) => {
  const id = req.params.id;

  db.run("DELETE FROM notes WHERE id=?", [id], function (err) {
    if (err) {
  console.error("DB ERROR:", err);  // 🔥 ADD THIS
  return res.status(500).json(err);
}
    res.json({ deleted: true });
  });
};

// 📜 Get history of a note
exports.getHistory = (req, res) => {
  const noteId = req.params.id;

  db.all(
    "SELECT * FROM history WHERE note_id=? ORDER BY created_at DESC",
    [noteId],
    (err, rows) => {
      if (err) return res.status(500).json(err);
      res.json(rows);
    }
  );
};