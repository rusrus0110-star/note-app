import { ADD_NOTE, DELETE_NOTE, EDIT_NOTE } from './actions';

const initialState = {
  notes: []
};

const notesReducer = (state = initialState, action) => {
  switch (action.type) {
    case ADD_NOTE:
      return {
        ...state,
        notes: [...state.notes, { ...action.payload, id: Date.now() }]
      };
    
    case DELETE_NOTE:
      return {
        ...state,
        notes: state.notes.filter(note => note.id !== action.payload)
      };
    
    case EDIT_NOTE:
      return {
        ...state,
        notes: state.notes.map(note =>
          note.id === action.payload.id
            ? { ...note, ...action.payload.updatedNote }
            : note
        )
      };
    
    default:
      return state;
  }
};

export default notesReducer;