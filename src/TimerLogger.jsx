import React, { useRef } from "react";

const TimerLogger = () => {
  const inputRef = useRef(0);
  const inputvalueRef = () => {
    inputRef.current += 1;
    console.log(`value of input ref is ${inputRef.current}`);
  };
  return (
    <div>
      <button onClick={inputvalueRef}>Timer Event</button>
    </div>
  );
};

export default TimerLogger;
