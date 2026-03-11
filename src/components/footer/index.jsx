import React from "react";
import styles from "./styles.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <p className={styles.text}>
          © {new Date().getFullYear()} My Notes App. Built with React & Redux.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
