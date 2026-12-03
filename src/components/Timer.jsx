import { useState, useEffect } from "react";

function Timer({ onTimeUp, reset, paused }) {
  const [time, setTime] = useState(15);

  useEffect(() => {
    setTime(15);
  }, [reset]);

  useEffect(() => {
    if (paused) return;

    if (time === 0) {
      onTimeUp();
      return;
    }

    const timer = setTimeout(() => {
      setTime(time - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [time, paused, onTimeUp]);

  return (
    <div className="timer">
      <span>⏱ {time}s</span>

      <div className="timer-bar">
        <div
          className={time <= 5 ? "timer-red" : "timer-green"}
          style={{ width: `${(time / 15) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}

export default Timer;
