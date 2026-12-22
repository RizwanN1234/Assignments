// In-memory notes array with 3 pre-loaded notes
let notes = [
  {
    id: 1,
    title: "Welcome Note",
    content: "This is the first pre-loaded note.",
    category: "General",
    createdAt: new Date().toISOString(),
  },
  {
    id: 2,
    title: "Shopping List",
    content: "Milk, eggs, bread, and coffee.",
    category: "Personal",
    createdAt: new Date().toISOString(),
  },
  {
    id: 3,
    title: "Project Ideas",
    content: "Build a REST API with Express and test with Postman.",
    category: "Work",
    createdAt: new Date().toISOString(),
  },
];

// GET /api/notes — return all notes
const getAllNotes = (req, res) => {
  res.status(200).json({
    success: true,
    count: notes.length,
    data: notes,
  });
};

// GET /api/notes/:id — return a single note by ID
const getNoteById = (req, res) => {
  const id = Number(req.params.id);
  const note = notes.find((n) => n.id === id);

  if (!note) {
    return res.status(404).json({
      success: false,
      message: `Note with id ${id} not found`,
    });
  }

  res.status(200).json({
    success: true,
    data: note,
  });
};

// POST /api/notes — create a new note
const createNote = (req, res) => {
  const { title, content, category } = req.body;

  // Basic validation
  if (!title || !content) {
    return res.status(400).json({
      success: false,
      message: "Title and content are required",
    });
  }

  const newNote = {
    id: Date.now(), // unique ID as required
    title,
    content,
    category: category || "General",
    createdAt: new Date().toISOString(),
  };

  notes.push(newNote);

  res.status(201).json({
    success: true,
    message: "Note created successfully",
    data: newNote,
  });
};

// PUT /api/notes/:id — update a note by ID
const updateNote = (req, res) => {
  const id = Number(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Note with id ${id} not found`,
    });
  }

  const { title, content, category } = req.body;

  // Update only the fields that were provided
  notes[noteIndex] = {
    ...notes[noteIndex],
    title: title ?? notes[noteIndex].title,
    content: content ?? notes[noteIndex].content,
    category: category ?? notes[noteIndex].category,
    updatedAt: new Date().toISOString(),
  };

  res.status(200).json({
    success: true,
    message: "Note updated successfully",
    data: notes[noteIndex],
  });
};

// DELETE /api/notes/:id — delete a note by ID
const deleteNote = (req, res) => {
  const id = Number(req.params.id);
  const noteIndex = notes.findIndex((n) => n.id === id);

  if (noteIndex === -1) {
    return res.status(404).json({
      success: false,
      message: `Note with id ${id} not found`,
    });
  }

  const deleted = notes.splice(noteIndex, 1)[0];

  res.status(200).json({
    success: true,
    message: "Note deleted successfully",
    data: deleted,
  });
};

module.exports = {
  getAllNotes,
  getNoteById,
  createNote,
  updateNote,
  deleteNote,
};