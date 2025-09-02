import "./App.css";
import Example from "./component/Example";
import List from "./component/List";
import { useState } from "react";
import Modal from "./component/modals/Modal";
import Result from "./component/modals/Result";

function App() {
  const [selectedProblem, setSelectedProblem] = useState(null);
  return (
    <div className="flex">
      <List />
      <Example setSelectedProblem={setSelectedProblem} />
      {selectedProblem && (
        <Modal
          problem={selectedProblem}
          onClose={() => setSelectedProblem(null)}
        >
          <Result selectedProblem={selectedProblem}/>
        </Modal>
      )}
    </div>
  );
}

export default App;
