import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { deleteNote } from "../../redux/actions";
import NoteForm from "../noteForm";
import NoteList from "../noteList";
import EditNoteModal from "../editNoteModal";
import styles from "./styles.module.css";

function Main() {
  const [editingNote, setEditingNote] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const dispatch = useDispatch();

  const handleEdit = (note) => {
    setEditingNote(note);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      dispatch(deleteNote(id));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingNote(null);
  };

  return (
    <main className={styles.main}>
      <div className={styles.container}>
        <NoteForm />
        <NoteList onEdit={handleEdit} onDelete={handleDelete} />
      </div>

      {editingNote && (
        <EditNoteModal
          key={editingNote.id}
          isOpen={isModalOpen}
          onClose={handleCloseModal}
          note={editingNote}
        />
      )}
    </main>
  );
}

export default Main;
