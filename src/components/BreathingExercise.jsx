import React, { useEffect, useState, useRef } from "react";
import "./BreathingExercise.css";

function BreathingExercise() {
  const [isRunning, setIsRunning] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(120); // 2 mins
  const [phase, setPhase] = useState("inhale"); // inhale or exhale
  const timerRef = useRef(null);
  const phaseRef = useRef(null);

  useEffect(() => {
    if (!isRunning) {
      clearInterval(timerRef.current);
      clearInterval(phaseRef.current);
      return;
    }

    // ⏳ 1-second countdown timer
    timerRef.current = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          clearInterval(phaseRef.current);
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // 🔁 Toggle phase every 5 seconds
    phaseRef.current = setInterval(() => {
      setPhase((prev) => (prev === "inhale" ? "exhale" : "inhale"));
    }, 5000);

    return () => {
      clearInterval(timerRef.current);
      clearInterval(phaseRef.current);
    };
  }, [isRunning]);

  const formatTime = (secs) => {
    const min = String(Math.floor(secs / 60)).padStart(2, "0");
    const sec = String(secs % 60).padStart(2, "0");
    return `${min}:${sec}`;
  };

  return (
    <div className="breathing-exercise-container">
      <div className={`circle ${isRunning ? phase : ""}`}></div>
      <p className="phase-text">
        {isRunning ? (phase === "inhale" ? "Inhale..." : "Exhale...") : "Ready to Begin"}
      </p>
      <p className="timer-text">{formatTime(secondsLeft)}</p>
      <button
        className="breathing-btn"
        onClick={() => {
          setIsRunning(!isRunning);
          if (!isRunning) {
            setSecondsLeft(120); // Reset on start
            setPhase("inhale");  // Start with inhale
          }
        }}
      >
        {isRunning ? "Stop" : "Start"}
      </button>
    </div>
  );
}

export default BreathingExercise;