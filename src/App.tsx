import QuestionData from './services/questions_mock.json';
import type { Question } from './types';
import { getQuestions } from './utils/getQuestions';
import { isValidQuestion } from './utils/isValidQuestion';

function App() {
  const questions = QuestionData as Question[];
  console.log(getQuestions(QuestionData as Question[], "medium", "Geografia"));

  const dataQ = questions.filter((q) => q.subject === "Matemática" && isValidQuestion(q.lastUsedAt))
  return (
    <div className="container m-auto">
      <h1 className="text-3xl font-bold text-blue-600 print:text-black">Teste</h1>
      <button className="bg-blue-800/70 border-4 text-amber-100 border-red-600 py-0.5 px-2 cursor-pointer hover:bg-amber-100 hover:text-amber-700 transition-all duration-300 hover:scale-150 hover:animate-bounce">teste</button>
      <ul>
        {dataQ.map((q) => <li key={q.id}>{q.statement}
          <ul>
            {q.options.map((op) => <li key={op+q.id}>{op}</li>)}
          </ul>
        </li>)}
      </ul>
    </div>
  )
}

export default App;
