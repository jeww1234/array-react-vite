import React from "react";
import { animals } from "./OriginList";



const List = () => {
  return (
    <div className="w-[25%]">
      <div className="text-center h-[10vh] flex items-center justify-center">
        <h1 className="mt-[1vh] mb-[1vh]">원본 리스트</h1>
      </div>
      <div className="max-h-[600px] border border-solid border-black p-[10px] text-sm overflow-y-auto">
        <ul className="list-disc pl-2 space-y-1">
          {animals.map((animal, index) => (
            <li key={index}>{animal}</li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default List;
