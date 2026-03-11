import React from 'react';
import styles from './styles.module.css';

function Button({ children, onClick, variant = 'primary', type = 'button', ...props }) {
  return (
    <button
      className={`${styles.button} ${styles[variant]}`}
      onClick={onClick}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export default Button;
