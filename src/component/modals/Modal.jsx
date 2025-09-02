import React from "react";

const Modal = ({ problem, onClose, children }) => {
  if (!problem) return null;

  return (
    <div
      className="fixed w-[60vw] h-[500px] top-[17%] left-[70%] transform -translate-x-1/2 -translate-y-1/
    2 flex"
    >
      <div className="bg-[white] border-2 border-solid border-black rounded-lg p-[10px] shadow-lg relative text-[15px] h-[100%] w-[70%]">
        <button
          onClick={onClose}
          className="absolute top-0 left-0 text-gray-500 hover:text-black right-[1vw]"
        >
          ✕
        </button>
        {children}
      </div>
      
    </div>
  );
};

export default Modal;
