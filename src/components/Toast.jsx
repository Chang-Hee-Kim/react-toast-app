import React from 'react';

const Toast = ({ message, onClose, isVisible }) => {
  return (
    <div className={`toast-wrapper ${isVisible ? 'visible' : ''}`}>
      <div className="toast-glass">
        <div className="toast-icon">✨</div>
        <div className="toast-message">{message}</div>
        <button className="toast-button" onClick={onClose}>
          Dismiss
        </button>
      </div>
    </div>
  );
};

export default Toast;
