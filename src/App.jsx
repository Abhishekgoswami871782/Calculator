import { useState } from "react";
import "./App.css";
import ButtonContainer from "./components/ButtonContainer";
import Display from "./components/Display";

function App() {
  let [calVal, setCalVel] = useState("");

  const onBuutonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVel("");
    } else if (buttonText === "=") {
      const result = eval(calVal);
      setCalVel(result);
    } else {
      const newDisplayVlue = calVal + buttonText;
      setCalVel(newDisplayVlue);
    }
  };

  return (
    <div className="calculator">
      <Display DisplayVal={calVal}></Display>
      <ButtonContainer onBuutonClick={onBuutonClick}></ButtonContainer>
    </div>
  );
}

export default App;
