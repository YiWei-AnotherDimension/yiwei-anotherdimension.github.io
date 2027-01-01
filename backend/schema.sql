CREATE TABLE IF NOT EXISTS gallery_notes (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  body TEXT NOT NULL CHECK (length(body) BETWEEN 1 AND 120),
  tint INTEGER NOT NULL CHECK (tint BETWEEN 0 AND 4),
  created_at TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now'))
);
CREATE INDEX IF NOT EXISTS gallery_notes_by_time ON gallery_notes(created_at);
