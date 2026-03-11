// Action Types
export const ADD_NOTE = 'ADD_NOTE';
export const DELETE_NOTE = 'DELETE_NOTE';
export const EDIT_NOTE = 'EDIT_NOTE';

// Action Creators
export const addNote = (note) => ({
  type: ADD_NOTE,
  payload: note
});

export const deleteNote = (id) => ({
  type: DELETE_NOTE,
  payload: id
});

export const editNote = (id, updatedNote) => ({
  type: EDIT_NOTE,
  payload: { id, updatedNote }
});