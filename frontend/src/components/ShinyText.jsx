import React from 'react';
import './ShinyText.css';

const ShinyText = ({ children, className = '', speed = 3 }) => {
  return (
    <span 
      className={`shiny-text ${className}`}
      style={{ '--shine-speed': `${speed}s` }}
    >
      {children}
    </span>
  );
};

export default ShinyText;
