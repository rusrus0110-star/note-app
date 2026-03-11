import React from "react";
import styles from "./styles.module.css";

const Header = () => {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <h1 className={styles.title}>📝 My Notes App</h1>
        <p className={styles.subtitle}>Organize your thoughts and ideas</p>
      </div>
    </header>
  );
};

export default Header;
