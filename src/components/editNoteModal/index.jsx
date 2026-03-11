import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { editNote } from "../../redux/actions";
import Modal from "../ui/modal";
import Input from "../ui/input";
import Textarea from "../ui/textArea";
import Button from "../ui/button";
import styles from "./styles.module.css";

function EditNoteModal({ isOpen, onClose, note }) {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [errors, setErrors] = useState({});
  const dispatch = useDispatch();

  const validate = () => {
    const newErrors = {};
    if (!title.trim()) {
      newErrors.title = "Title is required";
    }
    if (!content.trim()) {
      newErrors.content = "Content is required";
    }
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    dispatch(
      editNote(note.id, {
        title: title.trim(),
        content: content.trim(),
      }),
    );

    onClose();
  };

  const handleClose = () => {
    setErrors({});
    onClose();
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    if (errors.title) {
      setErrors((prev) => ({ ...prev, title: "" }));
    }
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: "" }));
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={handleClose} title="Edit Note">
      <form onSubmit={handleSubmit} className={styles.form}>
        <Input
          label="Title"
          type="text"
          placeholder="Enter note title..."
          value={title}
          onChange={handleTitleChange}
          error={errors.title}
        />
        <Textarea
          label="Content"
          placeholder="Write your note here..."
          value={content}
          onChange={handleContentChange}
          error={errors.content}
        />
        <div className={styles.actions}>
          <Button type="button" variant="secondary" onClick={handleClose}>
            Cancel
          </Button>
          <Button type="submit" variant="success">
            Save Changes
          </Button>
        </div>
      </form>
    </Modal>
  );
}

export default EditNoteModal;
