import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "../../redux/actions";
import Input from "../ui/input";
import Textarea from "../ui/textArea";
import Button from "../ui/button";
import styles from "./styles.module.css";

const NoteForm = () => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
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
      addNote({
        title: title.trim(),
        content: content.trim(),
        createdAt: new Date().toISOString(),
      }),
    );

    // Сбрасываем форму после успешного добавления
    setTitle("");
    setContent("");
    setErrors({});
  };

  const handleTitleChange = (e) => {
    setTitle(e.target.value);
    // Убираем ошибку когда пользователь начинает печатать
    if (errors.title) {
      setErrors((prev) => ({ ...prev, title: "" }));
    }
  };

  const handleContentChange = (e) => {
    setContent(e.target.value);
    // Убираем ошибку когда пользователь начинает печатать
    if (errors.content) {
      setErrors((prev) => ({ ...prev, content: "" }));
    }
  };

  return (
    <div className={styles.formContainer}>
      <h2 className={styles.formTitle}>Create New Note</h2>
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
        <Button type="submit" variant="primary">
          Add Note
        </Button>
      </form>
    </div>
  );
};

export default NoteForm;
