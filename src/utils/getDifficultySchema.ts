import type { Difficulty } from "../types";

const getDifficultySchema = (difficulty: Difficulty = "easy"): number[] => {
    if (difficulty === "medium") return [3, 5, 2];
    if (difficulty === "hard") return [2, 3, 5];
    return [5, 4, 1];
};

export { getDifficultySchema };