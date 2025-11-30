import Options from './Options';

function Question({ question , dispatch , answer }) {
  return (
    <div className="question">
      <h4>{question.question}</h4>
      <Options question={question} answer={answer} dispatch={dispatch} />
    </div>
  );
}

export default Question;
