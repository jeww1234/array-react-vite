import { problemData } from "./OriginObject";

const CardGrid = ({ setSelectedProblem }) => {
  return (
    <>
      <div className="grid grid-cols-3 gap-4">
        {problemData.map((data) => (
          <div
            key={data.id}
            className="min-h-[200px] box-border p-[1.5em] border-1 border-solid-[blue]"
            onClick={() => setSelectedProblem(data)}
          >
            <h3>{data.title}</h3>
            <h4 className="text-[red]">힌트 : {data.category}</h4>
          </div>
        ))}
      </div>
    </>
  );
};

export default CardGrid;
