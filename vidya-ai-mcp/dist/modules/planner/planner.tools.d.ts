import { ExecutionContext } from '@nitrostack/core';
export declare class PlannerTools {
    addExamSchedule(input: any, ctx: ExecutionContext): Promise<{
        scheduleId: any;
        userId: any;
        subject: any;
        examDate: any;
    }>;
    generateRoadmap(input: any, ctx: ExecutionContext): Promise<{
        userId: any;
        roadmap: any;
        itemCount: any;
    }>;
    attachResourceLink(input: any, ctx: ExecutionContext): Promise<{
        topic: any;
        youtubeUrl: string;
    }>;
    getTodoList(input: any, ctx: ExecutionContext): Promise<{
        userId: any;
        date: any;
        tasks: {
            id: any;
            description: any;
            isAiSuggested: any;
            completed: any;
        }[];
    }>;
    addCustomTask(input: any, ctx: ExecutionContext): Promise<{
        taskId: any;
        userId: any;
        date: any;
        description: any;
    }>;
    completeTask(input: any, ctx: ExecutionContext): Promise<{
        taskId: any;
        completed: boolean;
        coinsAwarded: number;
    }>;
}
//# sourceMappingURL=planner.tools.d.ts.map