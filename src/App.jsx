import React from "react";
import FocusInput from "./FocusInput";
import PreviousCounter from "./PreviousCounter";
import TimerLogger from "./TimerLogger";

const App = () => {
  return (
    <div>
      <FocusInput />
      <PreviousCounter />
      <TimerLogger />
    </div>
  );
};

export default App;
