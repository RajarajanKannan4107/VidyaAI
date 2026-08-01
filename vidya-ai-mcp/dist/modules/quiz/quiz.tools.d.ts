import { ExecutionContext } from '@nitrostack/core';
export declare class QuizTools {
    generateQuiz(input: any, ctx: ExecutionContext): Promise<{
        topic: any;
        difficulty: any;
        count: any;
        questions: any;
    }>;
    gradeAnswer(input: any, ctx: ExecutionContext): Promise<{
        correct: boolean;
        feedback: string;
    }>;
    getQuizHistory(input: any, ctx: ExecutionContext): Promise<{
        sessionId: any;
        quizzes: any[];
    }>;
    completeQuiz(input: any, ctx: ExecutionContext): Promise<{
        sessionId: any;
        score: number;
        coinsAwarded: number;
    }>;
}
//# sourceMappingURL=quiz.tools.d.ts.map