import React, { useState, useEffect } from "react";
import "./SleepEnergy.css";
import BreathingExercise from "./BreathingExercise";
import ThunderboltProgress from "./ThunderboltProgress";
function SleepEnergySection({ mood, nutritionData, nutritionGoal }) {
  const [sleepStartHour, setSleepStartHour] = useState("12");
  const [sleepStartMinute, setSleepStartMinute] = useState("00");
  const [sleepStartPeriod, setSleepStartPeriod] = useState("AM");

  const [sleepEndHour, setSleepEndHour] = useState("12");
  const [sleepEndMinute, setSleepEndMinute] = useState("00");
  const [sleepEndPeriod, setSleepEndPeriod] = useState("AM");

  const [energyLevel, setEnergyLevel] = useState(null);

  useEffect(() => {
    const savedSleepData = JSON.parse(localStorage.getItem("sleepData"));
    if (savedSleepData) {
      setSleepStartHour(savedSleepData.sleepStartHour || "12");
      setSleepStartMinute(savedSleepData.sleepStartMinute || "00");
      setSleepStartPeriod(savedSleepData.sleepStartPeriod || "AM");

      setSleepEndHour(savedSleepData.sleepEndHour || "12");
      setSleepEndMinute(savedSleepData.sleepEndMinute || "00");
      setSleepEndPeriod(savedSleepData.sleepEndPeriod || "AM");

      if (savedSleepData.energyLevel) {
        setEnergyLevel(savedSleepData.energyLevel);
      }
    }
  }, []);

  useEffect(() => {
    const sleepData = {
      sleepStartHour: sleepStartHour || "12",
      sleepStartMinute: sleepStartMinute || "00",
      sleepStartPeriod: sleepStartPeriod || "AM",
      sleepEndHour: sleepEndHour || "12",
      sleepEndMinute: sleepEndMinute || "00",
      sleepEndPeriod: sleepEndPeriod || "AM",
      energyLevel,
    };
    localStorage.setItem("sleepData", JSON.stringify(sleepData));
  }, [sleepStartHour, sleepStartMinute, sleepStartPeriod, sleepEndHour, sleepEndMinute, sleepEndPeriod, energyLevel]);

  const to24HourFormat = (hour, minute, period) => {
    let h = parseInt(hour, 10);
    if (period === "PM" && h !== 12) h += 12;
    if (period === "AM" && h === 12) h = 0;
    return `${String(h).padStart(2, "0")}:${minute}`;
  };

  const calculateSleepDuration = () => {
    const start = new Date(`1970-01-01T${to24HourFormat(sleepStartHour, sleepStartMinute, sleepStartPeriod)}`);
    const end = new Date(`1970-01-01T${to24HourFormat(sleepEndHour, sleepEndMinute, sleepEndPeriod)}`);
    let diff = (end - start) / (1000 * 60 * 60);
    if (diff < 0) diff += 24; // handle overnight
    return diff.toFixed(1);
  };

  const estimateEnergy = () => {
    const sleepHours = parseFloat(calculateSleepDuration());
    const moodScore = {
      Happy: 2, Cheerful: 2, Drained: -1, Angry: -2, Tired: -1,
      Positive: 2, Content: 1, Anxious: -1, Irritated: -1, Upset: -2
    };

    const moodPoints = moodScore[mood] || 0;
    const nutritionScore = nutritionData.calories >= nutritionGoal ? 1 : -1;
    const sleepScore = sleepHours >= 7 ? 2 : sleepHours >= 5 ? 1 : -1;

    const total = moodPoints + sleepScore + nutritionScore;

    if (total >= 3) setEnergyLevel("High");
    else if (total >= 1) setEnergyLevel("Moderate");
    else setEnergyLevel("Low");
  };

  return (
    <div className="sleep-energy-section-box">
      <div className="sleep-energy-row">
        {/* 💤 Sleep Input */}
        <div className="sleep-card">
          <h4>Sleep Time</h4>
          <div className="sleep-inputs">
            <label>
              From:
              <div className="custom-time-picker">
                <select value={sleepStartHour} onChange={(e) => setSleepStartHour(e.target.value)}>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                      {String(i + 1).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                :
                <select value={sleepStartMinute} onChange={(e) => setSleepStartMinute(e.target.value)}>
                  {Array.from({ length: 60 }, (_, i) => (
                    <option key={i} value={String(i).padStart(2, '0')}>
                      {String(i).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <select value={sleepStartPeriod} onChange={(e) => setSleepStartPeriod(e.target.value)}>
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </label>

            <label style={{ width: "100%" }}>
              To:
              <div className="custom-time-picker">
                <select value={sleepEndHour} onChange={(e) => setSleepEndHour(e.target.value)}>
                  {Array.from({ length: 12 }, (_, i) => (
                    <option key={i + 1} value={String(i + 1).padStart(2, '0')}>
                      {String(i + 1).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                :
                <select value={sleepEndMinute} onChange={(e) => setSleepEndMinute(e.target.value)}>
                  {Array.from({ length: 60 }, (_, i) => (
                    <option key={i} value={String(i).padStart(2, '0')}>
                      {String(i).padStart(2, '0')}
                    </option>
                  ))}
                </select>
                <select value={sleepEndPeriod} onChange={(e) => setSleepEndPeriod(e.target.value)}>
                  <option value="AM">AM</option>
                  <option value="PM">PM</option>
                </select>
              </div>
            </label>
          </div>
          <div className="sleep-duration">
            Duration: {calculateSleepDuration()} hours
          </div>
        </div>

        {/* ⚡ Energy Range Estimator */}
        <div className="energy-card">
          <h4>Energy Range</h4>
          <button className="estimate-btn" onClick={estimateEnergy}>
            Estimate Energy Level
          </button>
            {energyLevel && (
              <div className="energy-result">
              <ThunderboltProgress level={energyLevel} />
        </div>
        )}
        </div>

        {/* 🌬️ Breathing Exercise */}
        <div className="breathing-card">
          <h4>Breathing Exercise</h4>
          <BreathingExercise />
        </div>
      </div>
    </div>
  );
}

export default SleepEnergySection;