import type { Difficulty, Question } from "../types";
import { getDifficultySchema } from "./getDifficultySchema";
import { isValidQuestion } from "./isValidQuestion";
import QuestionData from '../services/questions_mock.json';

const shuffle = (questionsArray: Question[] = []): Question[] => {
    const arr = [...questionsArray];
    for (let i: number = arr.length - 1; i > 0; i--) {
        const randomIndex = Math.floor(Math.random() * (i + 1));
        [arr[i], arr[randomIndex]] = [arr[randomIndex], arr[i]];
    }

    return arr;
}

const getQuestionsByLevel = (questions: Question[] = [], level: string = "easy", subject: string = "Matemática", schema: number = 5): Question[] => {
    const questionsBySubject = shuffle(questions.filter((qu) => qu.difficulty === level && qu.subject === subject));
    const validQuestionsByDate = questionsBySubject.filter((q) => isValidQuestion(q.lastUsedAt));

    let selected = validQuestionsByDate.slice(0, schema);

    if (selected.length < schema) {
        const remaining = questionsBySubject.filter((q) => !selected.find((qu) => qu.id === q.id));
        selected = [...selected, ...remaining.slice(0, schema - selected.length)];
    }

    return selected;
}

const getQuestions = (questions: Question[] = QuestionData as Question[], difficulty: Difficulty = "easy", subject: string = "Matemática"): Question[] => {
    const schema = getDifficultySchema(difficulty);
    const easyQuestions = getQuestionsByLevel(questions, "easy", subject, schema[0]);
    const mediumQuestions = getQuestionsByLevel(questions, "medium", subject, schema[1]);
    const hardQuestions = getQuestionsByLevel(questions, "hard", subject, schema[2]);

    return shuffle([...easyQuestions, ...mediumQuestions, ...hardQuestions]);
}

export { getQuestions }