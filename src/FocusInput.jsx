import React, { useRef } from "react";

const FocusInput = () => {
  const inputref = useRef();
  const handleRef = () => {
    inputref.current.focus();
  };
  return (
    <div>
      <input ref={inputref} placeholder="click the button to focus me" />
      <button onClick={handleRef}>Focus input</button>
    </div>
  );
};

export default FocusInput;
