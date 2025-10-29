import React, { useState, useEffect } from "react";
import {
  format,
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  addDays,
  addMonths,
  subMonths,
  isSameMonth,
  isSameDay,
} from "date-fns";
import "./CalendarTracker.css";

const CalendarTracker = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [memos, setMemos] = useState({});
  const [noteInput, setNoteInput] = useState("");
  const [showAllMemos, setShowAllMemos] = useState(false);

  useEffect(() => {
    const savedMemos = localStorage.getItem("calendarMemos");
    if (savedMemos) {
      setMemos(JSON.parse(savedMemos));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem("calendarMemos", JSON.stringify(memos));
  }, [memos]);

  const handleDayClick = (day) => {
    setSelectedDate(day);
    const key = format(day, "yyyy-MM-dd");
    setNoteInput(memos[key] || "");
  };

  const saveMemo = () => {
    if (!selectedDate) return;
    const key = format(selectedDate, "yyyy-MM-dd");
    setMemos((prev) => ({ ...prev, [key]: noteInput.trim() }));
    setNoteInput("");
    setSelectedDate(null);
  };

  const deleteMemo = () => {
    if (!selectedDate) return;
    const key = format(selectedDate, "yyyy-MM-dd");
    const updatedMemos = { ...memos };
    delete updatedMemos[key];
    setMemos(updatedMemos);
    setNoteInput("");
    setSelectedDate(null);
  };

  const renderHeader = () => (
    <div className="calendar-header">
      <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} aria-label="Previous Month">
        &lt;
      </button>
      <h2 className="text-lg font-bold" aria-live="polite">{format(currentMonth, "MMMM yyyy")}</h2>
      <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} aria-label="Next Month">
        &gt;
      </button>
    </div>
  );

  const renderDays = () => {
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const endDate = endOfWeek(endOfMonth(currentMonth));
    const weekdayLabels = ["S", "M", "T", "W", "T", "F", "S"];
    const days = [];
    let day = startDate;

    while (day <= endDate) {
      const week = [];
      const weekStart = day; // capture start date for this week

      for (let i = 0; i < 7; i++) {
        const currentDay = day; // freeze the reference
        const formattedDate = format(currentDay, "d");
        const key = format(currentDay, "yyyy-MM-dd");
        const isCurrentMonth = isSameMonth(currentDay, currentMonth);
        const isToday = isSameDay(currentDay, new Date());

        week.push(
          <div
            key={key}
            className={`calendar-day 
              ${isSameDay(currentDay, selectedDate) ? "selected" : ""}
              ${isCurrentMonth ? "current" : "other"} 
              ${memos[key] ? "logged has-memo" : ""}
              ${isToday ? "today" : ""}
            `}
            onClick={() => handleDayClick(currentDay)}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleDayClick(currentDay);
              }
            }}
            aria-label={`${format(currentDay, "MMMM d, yyyy")}${memos[key] ? ", has memo" : ""}${isToday ? ", today" : ""}${isSameDay(currentDay, selectedDate) ? ", selected" : ""}`}
          >
            <div>{formattedDate}</div>
            {memos[key] && (
              <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1" aria-hidden="true"></div>
            )}
          </div>
        );
        day = addDays(day, 1);
      }
      days.push(
        <div key={weekStart.toISOString()} className="calendar-week">
          {week}
        </div>
      );
    }

    return (
      <div className="space-y-2 p-2">
        <div className="calendar-weekdays" aria-hidden="true">
          {weekdayLabels.map((label) => (
            <div key={label}>{label}</div>
          ))}
        </div>
        {days}
      </div>
    );
  };

  return (
    <div className="calendar-wrapper">
      <h3 className="text-xl font-semibold mb-2">Calendar Tracker</h3>

      {selectedDate ? (
        <div className="calendar-note-section">
          <p className="mb-1">
            Add note for {format(selectedDate, "MMMM d, yyyy")}:
          </p>
          <textarea
            className="calendar-textarea"
            rows="3"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
            aria-label={`Note for ${format(selectedDate, "MMMM d, yyyy")}`}
          ></textarea>
          <div className="calendar-note-save">
            <button className="calendar-save-button" onClick={saveMemo} disabled={noteInput.trim() === ""}>
              Save
            </button>
            {memos[format(selectedDate, "yyyy-MM-dd")] && (
              <button
                className="calendar-save-button"
                style={{ marginLeft: "0.5rem", backgroundColor: "#d9534f" }}
                onClick={deleteMemo}
              >
                Delete
              </button>
            )}
            <button
              className="calendar-save-button"
              style={{ marginLeft: "0.5rem", backgroundColor: "#555" }}
              onClick={() => setSelectedDate(null)}
            >
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <>
          {renderHeader()}
          {renderDays()}

          <div style={{ marginTop: "1rem" }}>
            <button
              onClick={() => setShowAllMemos((prev) => !prev)}
              className="calendar-save-button"
              aria-expanded={showAllMemos}
              aria-controls="memo-list"
            >
              {showAllMemos ? "Hide Memos" : "View Memos"}
            </button>

            {showAllMemos && (
              <div
                id="memo-list"
                className="memo-list"
                style={{
                  marginTop: "1rem",
                  padding: "0.5rem",
                  backgroundColor: "#222",
                  borderRadius: "8px",
                }}
              >
                <h4 className="text-md font-semibold mb-2">Saved Memos:</h4>
                {Object.keys(memos).length > 0 ? (
                  Object.entries(memos).map(([date, memo]) => (
                    <div
                      key={date}
                      style={{
                        marginBottom: "0.5rem",
                        borderBottom: "1px solid #444",
                        paddingBottom: "0.3rem",
                      }}
                    >
                      <strong>{date}</strong>: {memo}
                    </div>
                  ))
                ) : (
                  <p>No memos saved.</p>
                )}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
};

export default CalendarTracker;