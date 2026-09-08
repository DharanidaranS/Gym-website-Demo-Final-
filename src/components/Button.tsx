import React from 'react';
import styles from './Button.module.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  return (
    <button 
      className={`${styles.btn} ${styles[variant]} ${className || ''}`} 
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
