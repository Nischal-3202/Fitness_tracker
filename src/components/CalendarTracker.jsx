import React, { useState, useEffect } from 'react';
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, addDays, isSameMonth, isSameDay } from 'date-fns';
import './CalendarTracker.css';

const CalendarTracker = () => {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(null);
  const [memos, setMemos] = useState({});
  const [noteInput, setNoteInput] = useState('');
  const [showAllMemos, setShowAllMemos] = useState(false);

  useEffect(() => {
    const savedMemos = localStorage.getItem("calendarMemos");
    if (savedMemos) {
      setMemos(JSON.parse(savedMemos));
    }
  }, []);

  const handleDayClick = (day) => {
    const key = format(day, 'yyyy-MM-dd');
    setSelectedDate(day);
    setNoteInput(memos[key] || '');
  };

  const saveMemo = () => {
    const key = format(selectedDate, 'yyyy-MM-dd');
    const updatedMemos = {
      ...memos,
      [key]: noteInput,
    };
    setMemos(updatedMemos);
    localStorage.setItem("calendarMemos", JSON.stringify(updatedMemos));
    setNoteInput('');
    setSelectedDate(null); // return to calendar view
  };

  const renderHeader = () => (
    <div className="calendar-header">
      <button onClick={() => setCurrentMonth(addDays(currentMonth, -30))}>&lt;</button>
      <h2 className="text-lg font-bold">{format(currentMonth, 'MMMM yyyy')}</h2>
      <button onClick={() => setCurrentMonth(addDays(currentMonth, 30))}>&gt;</button>
    </div>
  );

  const renderDays = () => {
    const days = [];
    const startDate = startOfWeek(startOfMonth(currentMonth));
    const endDate = endOfWeek(endOfMonth(currentMonth));
    let day = startDate;

    const weekdayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

    while (day <= endDate) {
      const week = [];
      const weekStart = day;
      for (let i = 0; i < 7; i++) {
        const copy = day;
        const formattedDate = format(copy, 'd');
        const fullKey = format(copy, 'yyyy-MM-dd');
        const isCurrentMonth = isSameMonth(copy, currentMonth);

        week.push(
          <div
            key={copy}
            onClick={() => handleDayClick(copy)}
            className={`calendar-day ${isSameDay(copy, selectedDate) ? 'selected' : isCurrentMonth ? 'current' : 'other'} ${memos[fullKey] ? 'logged' : ''}`}
          >
            <div>{formattedDate}</div>
            {memos[fullKey] && <div className="w-1.5 h-1.5 rounded-full bg-green-400 mt-1"></div>}
          </div>
        );
        day = addDays(day, 1);
      }
      days.push(<div key={weekStart.toISOString()} className="calendar-week">{week}</div>);
    }

    return (
      <div className="space-y-2 p-2">
        <div className="calendar-weekdays">
          {weekdayLabels.map((label) => <div key={label}>{label}</div>)}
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
          <p className="mb-1">Add note for {format(selectedDate, 'MMMM d, yyyy')}:</p>
          <textarea
            className="calendar-textarea"
            rows="3"
            value={noteInput}
            onChange={(e) => setNoteInput(e.target.value)}
          ></textarea>
          <div className="calendar-note-save">
            <button className="calendar-save-button" onClick={saveMemo}>Save</button>
            <button
              className="calendar-save-button"
              style={{ marginLeft: '0.5rem', backgroundColor: '#555' }}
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
          {!selectedDate && (
            <div style={{ marginTop: '1rem' }}>
              <button
                onClick={() => setShowAllMemos(prev => !prev)}
                className="calendar-save-button"
              >
                {showAllMemos ? 'Hide Memos' : 'View Memos'}
              </button>

              {showAllMemos && (
                <div className="memo-list" style={{ marginTop: '1rem', padding: '0.5rem', backgroundColor: '#222', borderRadius: '8px' }}>
                  <h4 className="text-md font-semibold mb-2">Saved Memos:</h4>
                  {Object.entries(memos).map(([date, memo]) => (
                    <div key={date} style={{ marginBottom: '0.5rem' }}>
                      <strong>{date}</strong>: {memo}
                    </div>
                  ))}
                  {Object.keys(memos).length === 0 && <p>No memos saved.</p>}
                </div>
              )}
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default CalendarTracker