import React, { useEffect, useState } from "react";

const Timer = () => {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);
  }, [isRunning]);

  return (
    <div style={{ textAlign: "center", marginTop: "20px" }}>
      <h2>Timer</h2>
      <p>{seconds} seconds</p>

      <button onClick={() => setIsRunning(true)}>Start</button>
      <button onClick={() => setIsRunning(false)} style={{ marginLeft: "8px" }}>
        Stop
      </button>
      <button
        onClick={() => {
          setSeconds(0);
          setIsRunning(false);
        }}
        style={{ marginLeft: "8px" }}
      >
        Reset
      </button>
    </div>
  );
};

export default Timer;



