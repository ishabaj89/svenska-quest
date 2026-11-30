
function Icons({ word }) {
  function speakWord() {
    const speech = new SpeechSynthesisUtterance(word);
    speech.lang = "sv-SE";
    window.speechSynthesis.speak(speech);
  }

  return (
    <button className="speaker-button" onClick={speakWord}>
      🔊
    </button>
  );
}

export default Icons;
