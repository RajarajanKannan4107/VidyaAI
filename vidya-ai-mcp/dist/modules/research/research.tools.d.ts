import { ExecutionContext } from '@nitrostack/core';
export declare class ResearchTools {
    searchPapers(input: any, ctx: ExecutionContext): Promise<{
        topic: any;
        count: number;
        papers: {
            id: string;
            title: string;
            authors: string[];
            abstract: string;
            imageUrl: string;
        }[];
    }>;
    summarizePaper(input: any, ctx: ExecutionContext): Promise<{
        paperId: any;
        summary: any;
        keyFindings: any;
    }>;
    generateCitation(input: any, ctx: ExecutionContext): Promise<{
        citation: string;
        style: any;
        paperId: any;
    }>;
    buildLiteratureMap(input: any, ctx: ExecutionContext): Promise<{
        nodes: any;
        edges: any[];
        paperCount: any;
    }>;
}
//# sourceMappingURL=research.tools.d.ts.map