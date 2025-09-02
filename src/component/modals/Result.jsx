import React, { useEffect, useState } from "react";
import { animals as originAnimals } from "../OriginList";

const Result = ({ selectedProblem }) => {
  console.log("data", selectedProblem.title);
  const [currentAnimals, setCurrentAnimals] = useState([...originAnimals]);
  const [resultValue, setResultValue] = useState(null);
  useEffect(() => {
    if (!selectedProblem) return;

    const animals = [...originAnimals];


    let resultValue;
    try {
      const func = new Function("animals", selectedProblem.code);
      const result = func(animals);
      setCurrentAnimals(animals);
      setResultValue(result);
    } catch (err) {
      resultValue = `Error: ${err.message}`;
      console.log(resultValue)
      setResultValue(`Error: ${err.message}`);
    }
  }, [selectedProblem]);

  if (!selectedProblem) return null;

  return (
    <div className="p-[1em] flex">
      <div>
        <h3>결과[배열]</h3>
        <div className="text-[12px]">
          <div className="max-h-[350px] border border-solid border-black p-[0.5em] text-sm overflow-y-auto">
            <ul className="list-disc pl-[0px] space-y-1">
              {currentAnimals.map((animal, index) => (
                <li key={index}>{animal}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      <div className="flex flex-col p-[2em]">
        <div>
          <h2>코드</h2>
          <p>{selectedProblem.code.replace(/^return\s+/, "")}</p>
        </div>
        <div>
          <h2>설명</h2>
          <p>{selectedProblem.solution}</p>
        </div>
        <div>
          <h2>리턴 값</h2>
          <p>{String(resultValue)}</p>
        </div>
      </div>
    </div>
  );
};

export default Result;
