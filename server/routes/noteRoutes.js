const express = require('express');
const router = express.Router();
const Note = require('../models/Note'); // Ensure this path to your model is correct

// POST: Save a new note
// This will be accessible at http://localhost:5000/api/notes
router.post('/', async (req, res) => {
    try {
        console.log("Data received from frontend:", req.body);
        
        const newNote = new Note({
            title: req.body.title,
            subject: req.body.subject,
            module: req.body.module,
            link: req.body.link
        });

        const savedNote = await newNote.save();
        res.status(201).json(savedNote);
    } catch (err) {
        console.error("Database Save Error:", err.message);
        res.status(400).json({ error: err.message });
    }
});

// Optional: GET: Fetch all notes (so you can see them on your dashboard)
// This handles the GET (what you saw in the browser)
router.get('/', async (req, res) => {
    const notes = await Note.find();
    res.json(notes);
});

// This handles the POST (what the button does)
router.post('/', async (req, res) => {
    const newNote = new Note(req.body);
    await newNote.save();
    res.status(201).json(newNote);
});

// DELETE: Remove a note by ID
// DELETE a note by its ID
router.delete('/:id', async (req, res) => {
    try {
        const deletedNote = await Note.findByIdAndDelete(req.params.id);
        if (!deletedNote) {
            return res.status(404).json({ message: "Note not found" });
        }
        res.status(200).json({ message: "Note deleted successfully" });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;