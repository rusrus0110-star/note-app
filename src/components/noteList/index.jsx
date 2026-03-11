import React from "react";
import { useSelector } from "react-redux";
import NoteItem from "../noteItem";
import styles from "./styles.module.css";

function NoteList({ onEdit, onDelete }) {
  const notes = useSelector((state) => state.notes);

  if (notes.length === 0) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>📝</div>
        <h3 className={styles.emptyTitle}>No notes yet</h3>
        <p className={styles.emptyText}>
          Create your first note to get started!
        </p>
      </div>
    );
  }

  return (
    <div className={styles.noteList}>
      <h2 className={styles.listTitle}>Your Notes ({notes.length})</h2>
      <div className={styles.notesGrid}>
        {notes.map((note) => (
          <NoteItem
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
}

export default NoteList;
