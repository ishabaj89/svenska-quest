import { useState, useEffect } from "react";

// Counts down from `seconds`. Quiz gives every question a new Timer (with a key),
// so it always starts from full time without needing a reset.
function Timer({ seconds = 15, onTimeUp, paused }) {
  const [time, setTime] = useState(seconds);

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
          style={{ width: `${(time / seconds) * 100}%` }}
        ></div>
      </div>
    </div>
  );
}

export default Timer;
