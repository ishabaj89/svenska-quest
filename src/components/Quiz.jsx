import { useState, useCallback, useEffect, useRef } from "react";
import { wordsByLevel } from "../data/words.js";
import QuestionCard from "./QuestionCard";
import AnswerButton from "./AnswerButton";
import Feedback from "./Feedback";
import Timer from "./Timer";

const SECONDS_PER_QUESTION = 15;
const POINTS_PER_ANSWER = 10;
const TIME_UP = "Time up";

// Returns a new shuffled copy, the original list is not changed
function shuffle(list) {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Turns the round's words ({ swedish, english }) into questions with 4 answers.
// Wrong answers come from the same topic and level, so they look believable.
function buildQuestions(words, topic, level) {
  const pool = wordsByLevel[topic]?.[level] ?? [];
  const allEnglish = [...new Set([...words, ...pool].map((word) => word.english))];

  return words.map((word) => {
    const wrongAnswers = shuffle(allEnglish.filter((english) => english !== word.english)).slice(0, 3);
    return {
      word: word.swedish,
      correct: word.english,
      answers: shuffle([word.english, ...wrongAnswers]),
    };
  });
}

// words = the 10 words App loaded for this round
function Quiz({ topic, level, words = [], onComplete, onCancel }) {
  // Built once when the quiz starts, so the answers don't reshuffle on every render
  const [questions] = useState(() => buildQuestions(words, topic, level));

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [correctCount, setCorrectCount] = useState(0);
  const [wrongWords, setWrongWords] = useState([]);
  const [totalSeconds, setTotalSeconds] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState("");
  const [showFeedback, setShowFeedback] = useState(false);

  // When the current question appeared, to measure the answer time
  const questionStart = useRef(0);
  useEffect(() => {
    questionStart.current = Date.now();
  }, [currentQuestion]);

  const question = questions[currentQuestion];
  const isLast = currentQuestion === questions.length - 1;

  const recordAnswer = useCallback(
    (answer, seconds) => {
      setSelectedAnswer(answer);
      setShowFeedback(true);
      setTotalSeconds((total) => total + seconds);

      if (answer === question.correct) {
        setScore((s) => s + POINTS_PER_ANSWER);
        setCorrectCount((c) => c + 1);
        setStreak(streak + 1);
        setBestStreak((best) => Math.max(best, streak + 1));
      } else {
        setStreak(0);
        setWrongWords((list) => [...list, { sv: question.word, en: question.correct }]);
      }
    },
    [question, streak]
  );

  const handleTimeUp = useCallback(() => {
    if (selectedAnswer === "") recordAnswer(TIME_UP, SECONDS_PER_QUESTION);
  }, [selectedAnswer, recordAnswer]);

  function checkAnswer(answer) {
    if (selectedAnswer !== "") return;
    const seconds = Math.min(SECONDS_PER_QUESTION, (Date.now() - questionStart.current) / 1000);
    recordAnswer(answer, seconds);
  }

  function nextQuestion() {
    if (!isLast) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer("");
      setShowFeedback(false);
      return;
    }

    // Last question: hand the result to App, which saves it and shows the Results page
    onComplete({
      score,
      correct: correctCount,
      total: questions.length,
      bestStreak,
      averageTime: totalSeconds / questions.length,
      wrongWords,
    });
  }

  // Leaving in the middle of a round loses the progress, so ask first
  function goHome() {
    const started = currentQuestion > 0 || selectedAnswer !== "";
    if (started && !window.confirm("Leave the quiz? Your progress in this round will be lost.")) return;
    onCancel();
  }

  if (questions.length === 0) {
    return (
      <div className="quiz-container">
        <p>No words were found for this topic and level.</p>
        <button type="button" className="next-button" onClick={onCancel}>
          ← Back to home
        </button>
      </div>
    );
  }

  return (
    <div className="quiz-container">
      <div className="quiz-top">
        <div className="quiz-top-row">
          <button type="button" className="quiz-home-button" onClick={goHome}>
            ← Home
          </button>
          <span>
            Question {currentQuestion + 1} / {questions.length}
          </span>
        </div>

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
          {/* key = new Timer for every question, so it starts from full time again */}
          <Timer
            key={currentQuestion}
            seconds={SECONDS_PER_QUESTION}
            onTimeUp={handleTimeUp}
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
              {isLast ? "See results →" : "Next Question →"}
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
            <p>Correct answer: +{POINTS_PER_ANSWER} pts</p>
            <p>Wrong answer: 0 pts</p>
          </div>
        </aside>
      </div>
    </div>
  );
}

export default Quiz;
