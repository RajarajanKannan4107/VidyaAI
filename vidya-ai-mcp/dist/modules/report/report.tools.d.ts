import { ExecutionContext } from '@nitrostack/core';
export declare class ReportTools {
    generateReport(input: any, ctx: ExecutionContext): Promise<{
        sessionId: any;
        userId: any;
        summary: {
            topic: any;
            papersReviewed: number;
            quizScore: any;
            quizCoinsEarned: any;
            lectureCompleted: boolean;
            chatMessagesCount: number;
            totalCoinsEarned: any;
            currentStreak: any;
        };
        generatedAt: string;
    }>;
}
//# sourceMappingURL=report.tools.d.ts.map