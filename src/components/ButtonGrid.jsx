import Button from "./Button";

function ButtonGrid({ onClick, onClear, onDelete, onCalculate }) {
  const buttons = [
    "7", "8", "9", "/",
    "4", "5", "6", "*",
    "1", "2", "3", "-",
    "0", ".", "(", ")",
    "+", "sin(", "cos(", "tan(",
    "log(", "ln(", "√(", "π",
    "e"
  ];

  return (
    <div className="button-grid">
      {buttons.map((btn, index) => (
        <Button key={index} label={btn} onClick={onClick} />
      ))}

      <button className="btn delete" onClick={onDelete}>
        C
      </button>

      <button className="btn equal" onClick={onCalculate}>
        =
      </button>

      <button className="btn clear" onClick={onClear}>
        AC
      </button>
    </div>
  );
}

export default ButtonGrid;