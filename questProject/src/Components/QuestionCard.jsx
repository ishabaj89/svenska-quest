
import Icons from "./Icons";

function QuestionCard({ word }) {
  return (
    <div className="question-card">
      <p>What does this word mean?</p>

      <h1>{word}</h1>

      <Icons word={word} />

      <p>Tap the correct translation</p>
    </div>
  );
}

export default QuestionCard;
