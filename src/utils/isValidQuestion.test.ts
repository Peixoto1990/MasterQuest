import { describe, it, expect } from "vitest";
import { isValidQuestion } from "./isValidQuestion";

describe('Função utilitária isValidQuestion', () => {
    const sixMonthsAgo = new Date();
    sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6);
    it('Deve retornar true, ao não receber parâmetros', () => {
        expect(isValidQuestion()).toBe(true);
    });

    it('Deve retornar false, após o parâmetro ser passado como uma string sem formato de data', () => {
        expect(isValidQuestion("Aluilson")).toBe(false);
    })
    
    it('Deve retornar false, ao receber parâmetro indicando última utilização em menos de 5 meses', () => {
        expect(isValidQuestion("2026-02-13")).toBe(false);
    });

    it('Deve retornar true, ao receber parâmetro indicando última utilização em mais de 5 meses', () => {
        expect(isValidQuestion(sixMonthsAgo.toISOString())).toBe(true);
    });
})