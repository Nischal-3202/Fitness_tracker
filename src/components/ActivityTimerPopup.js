import React, { useState, useEffect } from "react";
import "./ActivityTimerPopup.css"; // Create this CSS file for styling

function ActivityTimerPopup({ onClose, onComplete, timeGoal, currentTime, updateCurrentTime }) {
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let timer = null;
    if (isRunning) {
      timer = setInterval(() => {
        updateCurrentTime((prevTime) => {
          if (prevTime + 1 >= timeGoal) {
            setIsRunning(false);
            onComplete(); // Trigger when goal reached!
          }
          return prevTime + 1;
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isRunning, timeGoal, onComplete, updateCurrentTime]);

  const handleStart = () => setIsRunning(true);
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    updateCurrentTime(0);
  };

  return (
    <div className="overlay">
      <div className="popup-content">
        <h2>Activity Timer</h2>
        <p>{currentTime} / {timeGoal} mins</p>
        <div className="button-group">
          <button onClick={handleStart}>Start</button>
          <button onClick={handlePause}>Pause</button>
          <button onClick={handleReset}>Reset</button>
        </div>
        <button className="close-btn" onClick={onClose}>Close</button>
      </div>
    </div>
  );
}

export default ActivityTimerPopup;