import styles from "./ButtonContainer.module.css";

const ButtonContainer = ({ onBuutonClick }) => {
  const buttonNames = [
    "C",
    "1",
    "2",
    "+",
    "3",
    "4",
    "-",
    "5",
    "6",
    "*",
    "7",
    "8",
    "/",
    "=",
    "9",
    "0",
    ".",
  ];
  return (
    <div className={styles["buttons-container"]}>
      {buttonNames.map((buttonName) => (
        <button
          className={styles["button-cal"]}
          onClick={() => onBuutonClick(buttonName)}
        >
          {buttonName}
        </button>
      ))}
    </div>
  );
};

export default ButtonContainer;
