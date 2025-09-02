import { problemData } from "./OriginObject";

const CardGrid = ({setSelectedProblem}) => {
  
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {problemData.map((data) => (
          <div
            key={data.id}
            className="min-h-[200px] box-border p-[1.5em] border-1 border-solid-[blue]"
            onClick={() => setSelectedProblem(data)}
          >
            {data.title}
          </div>
        ))}
      </div>
    </>
  );
};

export default CardGrid;
