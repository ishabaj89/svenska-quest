import { useState, useCallback } from "react";
import QuestionCard from "./QuestionCard";
import AnswerButton from "./AnswerButton";
import Feedback from "./Feedback";
import Timer from "./Timer";

function Quiz() {
  const questions = [
    {
      word: "ett päron",
      answers: ["an apple", "a pear", "a plum", "a peach"],
      correct: "a pear"
    },
    {
      word: "en hund",
      answers: ["a cat", "a bird", "a dog", "a fish"],
      correct: "a dog"
    },
    {
      word: "ett äpple",
      answers: ["an apple", "a banana", "an orange", "a pear"],
      correct: "an apple"
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [timerReset, setTimerReset] = useState(0);

  const question = questions[currentQuestion];

  const handleTimeUp = useCallback(() => {
    if (selectedAnswer === "") {
      setSelectedAnswer("Time up");
      setStreak(0);
      setShowFeedback(true);
    }
  }, [selectedAnswer]);

  function checkAnswer(answer) {
    if (selectedAnswer !== "") return;

    setSelectedAnswer(answer);
    setShowFeedback(true);

    if (answer === question.correct) {
      setScore(score + 10);
      setStreak(streak + 1);
    } else {
      setStreak(0);
    }
  }

  function nextQuestion() {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
      setTimerReset(timerReset + 1);
    } else {
      setGameOver(true);
    }
  }

  function restartQuiz() {
    setCurrentQuestion(0);
    setScore(0);
    setStreak(0);
    setSelectedAnswer("");
    setShowFeedback(false);
    setGameOver(false);
    setTimerReset(timerReset + 1);
  }

  if (gameOver) {
    return (
      <div className="quiz-container">
        <h2>Quiz completed! 🎉</h2>
        <h3>Your score: {score}</h3>
        <button className="next-button" onClick={restartQuiz}>
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-top">
        <span>
          Question {currentQuestion + 1} / {questions.length}
        </span>

        <div className="progress">
          <div
            className="progress-fill"
            style={{
              width: `${((currentQuestion + 1) / questions.length) * 100}%`
            }}
          ></div>
        </div>
      </div>

      <div className="quiz-layout">
        <div className="quiz-main">
          <Timer
            onTimeUp={handleTimeUp}
            reset={timerReset}
            paused={selectedAnswer !== ""}
          />

          <QuestionCard word={question.word} />

          <div className="answers">
            {question.answers.map((answer) => {
              let color = "";

              if (selectedAnswer !== "") {
                if (answer === question.correct) {
                  color = "correct";
                } else if (answer === selectedAnswer) {
                  color = "wrong";
                }
              }

              return (
                <AnswerButton
                  key={answer}
                  answer={answer}
                  color={color}
                  disabled={selectedAnswer !== ""}
                  onClick={() => checkAnswer(answer)}
                />
              );
            })}
          </div>

          {showFeedback && (
            <Feedback
              correct={selectedAnswer === question.correct}
            />
          )}

          {showFeedback && (
            <button className="next-button" onClick={nextQuestion}>
              {currentQuestion === questions.length - 1
                ? "Finish Quiz"
                : "Next Question →"}
            </button>
          )}
        </div>

        <aside className="score-panel">
          <h3>Score</h3>
          <h2>{score}</h2>

          <div className="streak-box">
            <h4>🔥 Streak</h4>
            <p>{streak} correct answers</p>
          </div>

          <div className="scoring-box">
            <h4>Scoring</h4>
            <p>Correct answer: +10 pts</p>
            <p>Wrong answer: 0 pts</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Quiz;
