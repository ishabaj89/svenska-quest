 
function AnswerButton({ answer, color, onClick, disabled }) {
  return (
    <button
      className={`answer-button ${color}`}
      onClick={onClick}
      disabled={disabled}
    >
      {answer}
    </button>
  );
}
 
export default AnswerButton;
 
 