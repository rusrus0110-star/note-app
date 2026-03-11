import React from "react";
import Button from "../ui/button";
import styles from "./styles.module.css";

function NoteItem({ note, onEdit, onDelete }) {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
      });
    } catch {
      return "Just now";
    }
  };

  const handleEdit = () => {
    onEdit(note);
  };

  const handleDelete = () => {
    onDelete(note.id);
  };

  return (
    <div className={styles.noteItem}>
      <div className={styles.noteHeader}>
        <h3 className={styles.noteTitle}>{note.title}</h3>
        <span className={styles.noteDate}>{formatDate(note.createdAt)}</span>
      </div>
      <p className={styles.noteContent}>{note.content}</p>
      <div className={styles.noteActions}>
        <Button variant="secondary" onClick={handleEdit}>
          Edit
        </Button>
        <Button variant="danger" onClick={handleDelete}>
          Delete
        </Button>
      </div>
    </div>
  );
}

export default NoteItem;
