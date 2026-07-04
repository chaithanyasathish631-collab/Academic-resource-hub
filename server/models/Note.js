const mongoose = require('mongoose');

const NoteSchema = new mongoose.Schema({
  title: { type: String, required: true },
  subject: { type: String, required: true },
  module: { type: Number, required: true },
  link: { type: String, required: true },
  latexSnippet: { type: String }
});

module.exports = mongoose.model('Note', NoteSchema);