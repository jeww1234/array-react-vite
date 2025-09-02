import React from "react";
import CardGrid from "./CardGrid";

const Example = ({setSelectedProblem}) => {
  return (
    <div className="w-[75%]">
      <div className="text-center h-[10vh] flex items-center justify-center">
        <h1 className="mt-[1vh] mb-[1vh]">문제[Click]</h1>
      </div>
      <div className="max-h-[600px] border-1 border-solid-[black] p-[10px] text-[clamp(8px,1vw,16px)]">
        <CardGrid setSelectedProblem={setSelectedProblem} />
      </div>
    </div>
  );
};

export default Example;
