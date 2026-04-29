import { describe, it, expect } from "vitest";
import { getQuestions } from "./getQuestions";
import QuestionData from '../services/questions_mock.json';
import type { Difficulty, Question } from '../types/question';

const getQuestionsByDifficulty = (mock = QuestionData as Question[], level: Difficulty = "easy", subject: string = "Matemática") => {
    const questions = getQuestions(mock, level, subject);
    const easy = questions.filter((q) => q.difficulty === "easy");
    const medium = questions.filter((q) => q.difficulty === "medium");
    const hard = questions.filter((q) => q.difficulty === "hard");
    const subj = questions.length > 0 ? questions[0].subject : "";

    return {easy, medium, hard, subj};
};

describe('Função utilitária getQuestions. Função que deve retornar as questões sorteadas, de acordo com matéria escolhida e esquema de dificuldade', () => {
    it('Deve retornar 10 questões da matéria matemática, com o esquema fácil [5 questões easy, 4 questões medium e 1 questão hard]', () => {
        const {easy, medium, hard, subj} = getQuestionsByDifficulty();
        expect(easy).toHaveLength(5);
        expect(medium).toHaveLength(4);
        expect(hard).toHaveLength(1);
        expect(subj).toBe("Matemática");
    });

    it('Deve retornar 10 questões da matéria Geografia, com o esquema médio [3 questões easy, 5 questões medium e 2 questão hard]', () => {
        const {easy, medium, hard, subj} = getQuestionsByDifficulty(QuestionData as Question[], "medium", "Geografia");
        expect(easy).toHaveLength(3);
        expect(medium).toHaveLength(5);
        expect(hard).toHaveLength(2);
        expect(subj).toBe("Geografia");
    });

    it('Deve retornar 10 questões da matéria História, com o esquema difícil [2 questões easy, 3 questões medium e 5 questão hard]', () => {
    const {easy, medium, hard, subj} = getQuestionsByDifficulty(QuestionData as Question[], "hard", "História");
        expect(easy).toHaveLength(2);
        expect(medium).toHaveLength(3);
        expect(hard).toHaveLength(5);
        expect(subj).toBe("História");
    });

    it('Não deve retornar questões duplicadas na mesma chamada', () => {
        const questions = getQuestions(QuestionData as Question[], "easy", "Matemática");
        const ids = questions.map(q => q.id);
        const uniqueIds = new Set(ids);

        expect(uniqueIds.size).toBe(ids.length);
    });

});