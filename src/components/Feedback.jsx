function Feedback({ correct }) {
  return (
    <div className={correct ? "feedback-correct" : "feedback-wrong"}>
      {correct ? (
        <h3>Rätt! 🎉 Well done!</h3>
      ) : (
        <h3>Nästan! 😊 Try again next time!</h3>
      )}
    </div>
  );
}
 
export default Feedback;
 
 