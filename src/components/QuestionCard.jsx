function QuestionCard({ word }) {
  function speakWord() {
    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "sv-SE";
    window.speechSynthesis.speak(speech);
  }

  return (
    <div className="question-card">
      <p>What does this word mean?</p>

      <h1>{word}</h1>

      <button className="speaker-button" onClick={speakWord}>
        🔊
      </button>

      <p>Tap the correct translation</p>
    </div>
  );
}

export default QuestionCard;
