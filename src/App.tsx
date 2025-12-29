import { Alert } from "react-bootstrap";
import Button from "./components/buttonExercises/button";
import { useState } from "react";

function App() {
  const [alertVisible, setAlertVisibility] = useState(false);

  function handleSelect() {
    setAlertVisibility((prev) => !prev);
  }

  return (
    <div>
      {alertVisible && (
        <Alert onClose={() => setAlertVisibility(false)}>My alert</Alert>
      )}

      <Button color="danger" onClick={handleSelect}>
        My Button
      </Button>
    </div>
  );
}

export default App;
