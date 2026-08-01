var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { ToolDecorator as Tool, z } from '@nitrostack/core';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { createClient } from '@supabase/supabase-js';
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');
const supabase = createClient(process.env.SUPABASE_URL || '', process.env.SUPABASE_ANON_KEY || '');
export class ChatTools {
    async chatWithContext(input, ctx) {
        ctx.logger.info('Chat with context', { sessionId: input.sessionId });
        try {
            const model = genAI.getGenerativeModel({ model: 'gemini-2.0-flash' });
            // Build context from research summaries
            let contextText = '';
            if (input.researchSummaries && input.researchSummaries.length > 0) {
                contextText = `Based on the following research summaries:\n\n${input.researchSummaries.join('\n\n')}\n\n`;
            }
            const prompt = `${contextText}User: ${input.userMessage}

Provide a helpful, educational response as Vidya, an AI tutor.`;
            const result = await model.generateContent(prompt);
            const assistantMessage = result.response.text();
            // Store conversation in Supabase
            const { error: userError } = await supabase
                .from('chat_history')
                .insert({
                session_id: input.sessionId,
                role: 'user',
                message: input.userMessage,
                created_at: new Date().toISOString()
            });
            const { error: assistantError } = await supabase
                .from('chat_history')
                .insert({
                session_id: input.sessionId,
                role: 'assistant',
                message: assistantMessage,
                created_at: new Date().toISOString()
            });
            if (userError || assistantError) {
                ctx.logger.error('Error storing chat history', { userError: userError?.message, assistantError: assistantError?.message });
            }
            return {
                sessionId: input.sessionId,
                userMessage: input.userMessage,
                assistantMessage
            };
        }
        catch (error) {
            ctx.logger.error('Error in chat', { error: error instanceof Error ? error.message : String(error) });
            throw error;
        }
    }
}
__decorate([
    Tool({
        name: 'chat_with_context',
        description: 'Chat with Vidya (AI assistant) using stored research summaries as context. Stores conversation in Supabase.',
        inputSchema: z.object({
            sessionId: z.string().describe('The session ID for context'),
            userMessage: z.string().describe('The user\'s message'),
            researchSummaries: z.array(z.string()).optional().describe('Optional array of research summaries for context')
        }),
        examples: {
            request: {
                sessionId: 'session_001',
                userMessage: 'What are the key applications?',
                researchSummaries: ['Summary 1', 'Summary 2']
            },
            response: {
                sessionId: 'session_001',
                userMessage: 'What are the key applications?',
                assistantMessage: 'Based on the research...'
            }
        }
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, Object]),
    __metadata("design:returntype", Promise)
], ChatTools.prototype, "chatWithContext", null);
//# sourceMappingURL=chat.tools.js.map