import { ExecutionContext } from '@nitrostack/core';
export declare class ViCoinsTools {
    awardCoins(input: any, ctx: ExecutionContext): Promise<{
        userId: any;
        coinsAwarded: any;
        totalCoins: any;
        streak: number;
        source: any;
    }>;
    startPomodoroSession(input: any, ctx: ExecutionContext): Promise<{
        sessionId: string;
        userId: any;
        taskId: any;
        durationMinutes: number;
        startedAt: string;
    }>;
    endPomodoroSession(input: any, ctx: ExecutionContext): Promise<{
        sessionId: any;
        minutesCompleted: any;
        coinsEarned: any;
    }>;
    getUserCoins(input: any, ctx: ExecutionContext): Promise<{
        userId: any;
        totalCoins: any;
        currentStreak: any;
        lastActiveDate: any;
    }>;
    getLeaderboard(input: any, ctx: ExecutionContext): Promise<{
        leaderboard: {
            rank: number;
            userId: any;
            username: any;
            totalCoins: any;
            currentStreak: any;
        }[];
        count: number;
    }>;
}
//# sourceMappingURL=vicoins.tools.d.ts.map