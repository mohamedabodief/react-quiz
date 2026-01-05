import { useQuiz } from "../contexts/QuizContext";

function FinishScreen() {
  const { points, highscore, dispatch, maxPossiblePoints } = useQuiz();
  const precentage = (points / maxPossiblePoints) * 100;

  let emoji;
  if (precentage === 100) emoji = '🏆';
  if (precentage >= 80 && precentage < 100) emoji = '🎉';
  if (precentage >= 50 && precentage < 80) emoji = '😊';
  if (precentage >= 0 && precentage < 50) emoji = '🤨';
  if (precentage === 0) emoji = '😢';

  return (
    <>
      <p className="result">
        <span>{emoji}</span> You scored {points} out of {maxPossiblePoints} (
        {Math.ceil(precentage)}%)
      </p>
      <p className="highscore">Highscore: {highscore}</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: 'restart' })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishScreen;
