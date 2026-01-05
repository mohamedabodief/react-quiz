import { useQuiz } from '../contexts/QuizContext';
import Options from './Options';

function Question() {
  const { questions, answer, dispatch, index } = useQuiz();
  const question = questions[index];
  return (
    <div className="question">
      <h4>{question.question}</h4>
      <Options question={question} answer={answer} dispatch={dispatch} />
    </div>
  );
}

export default Question;
