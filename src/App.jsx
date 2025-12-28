import React, { useState } from 'react';
import Toast from './components/Toast';

function App() {
  const [showToast, setShowToast] = useState(false);

  const handleShowToast = () => {
    setShowToast(true);
    // Optional: Auto-hide after a few seconds if desired, but user specifically asked for a button to close it.
    // I will stick to manual close for now as per "누르면 토스트메시지가 사라지게 만들어줘" (make it disappear when pressed).
  };

  const handleCloseToast = () => {
    setShowToast(false);
  };

  return (
    <div className="app-container">
      <div className="content-card">
        <h1>React Toast Demo</h1>
        <p>Experience our premium notification system.</p>
        <button className="primary-button" onClick={handleShowToast}>
          Show Toast
        </button>
      </div>

      <Toast
        message="Hello! This is a premium toast notification."
        isVisible={showToast}
        onClose={handleCloseToast}
      />
    </div>
  );
}

export default App;
