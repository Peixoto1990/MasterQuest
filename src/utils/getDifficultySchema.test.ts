import { describe, it, expect } from "vitest";
import { getDifficultySchema } from "./getDifficultySchema";

describe('Função utilitária getDifficultySchema, criada para buscar o esquema de questões, de acordo com a dificuldade escolhida', () => {
    it('Deve retornar o esquema padrão (easy), após ser chamada sem parâmetros', () => {
        expect(getDifficultySchema()).toEqual([5, 4, 1]);
    });

    it('Deve retornar os demais esquemas, conforme parâmetros', () => {
        expect(getDifficultySchema("medium")).toEqual([3, 5, 2]);
        expect(getDifficultySchema("hard")).toEqual([2, 3, 5]);
    });
});