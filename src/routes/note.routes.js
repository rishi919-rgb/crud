const express = require('express');
const NoteRouter = express.Router();
const { 
  createNote, 
  createBulkNotes, 
  getAllNotes, 
  getNoteById, 
  replaceNote, 
  updateNote, 
  deleteNote, 
  deleteBulkNotes 
} = require('../controllers/note.controller');

NoteRouter.post('/', createNote);
NoteRouter.post('/bulk', createBulkNotes);
NoteRouter.get('/', getAllNotes);
NoteRouter.get('/:id', getNoteById);
NoteRouter.put('/:id', replaceNote);
NoteRouter.patch('/:id', updateNote);
NoteRouter.delete('/:id', deleteNote);
NoteRouter.delete('/bulk', deleteBulkNotes);

module.exports = NoteRouter;