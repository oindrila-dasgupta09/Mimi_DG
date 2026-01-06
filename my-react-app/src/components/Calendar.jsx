import React, { useState } from 'react';

const Calendar = () => {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());

  const currentDate = today.getDate();

  // First day of selected month
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();

  // Total days in selected month
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();

  const monthNames = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear(prev => prev - 1);
    } else {
      setCurrentMonth(prev => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear(prev => prev + 1);
    } else {
      setCurrentMonth(prev => prev + 1);
    }
  };

  const days = [];

  // Empty slots before first day
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} style={styles.empty}></div>);
  }

  // Actual days
  for (let day = 1; day <= daysInMonth; day++) {
    const isToday =
      day === currentDate &&
      currentMonth === today.getMonth() &&
      currentYear === today.getFullYear();

    days.push(
      <div
        key={day}
        style={{
          ...styles.day,
          backgroundColor: isToday ? "#4CAF50" : "#f2f2f2",
          color: isToday ? "white" : "black"
        }}
      >
        {day}
      </div>
    );
  }

  return (
    <div style={styles.calendar}>
      <div style={styles.header}>
        <button onClick={handlePrevMonth}>◀</button>
        <h2>{monthNames[currentMonth]} {currentYear}</h2>
        <button onClick={handleNextMonth}>▶</button>
      </div>

      <div style={styles.weekdays}>
        {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(day => (
          <div key={day} style={styles.weekday}>{day}</div>
        ))}
      </div>

      <div style={styles.days}>
        {days}
      </div>
    </div>
  );
};

const styles = {
  calendar: {
    width: "320px",
    margin: "20px auto",
    textAlign: "center",
    fontFamily: "Arial",
    border: "1px solid #ddd",
    padding: "10px",
    borderRadius: "8px"
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center"
  },
  weekdays: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    fontWeight: "bold",
    marginTop: "10px"
  },
  weekday: {
    padding: "5px"
  },
  days: {
    display: "grid",
    gridTemplateColumns: "repeat(7, 1fr)",
    gap: "5px",
    marginTop: "5px"
  },
  day: {
    padding: "10px",
    borderRadius: "4px",
    cursor: "pointer"
  },
  empty: {
    padding: "10px"
  }
};

export default Calendar;
