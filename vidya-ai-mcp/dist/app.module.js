var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { McpApp, Module, ConfigModule } from '@nitrostack/core';
import { CalculatorModule } from './modules/calculator/calculator.module.js';
import { ResearchModule } from './modules/research/research.module.js';
import { QuizModule } from './modules/quiz/quiz.module.js';
import { LectureModule } from './modules/lecture/lecture.module.js';
import { ChatModule } from './modules/chat/chat.module.js';
import { ReportModule } from './modules/report/report.module.js';
import { ViCoinsModule } from './modules/vicoins/vicoins.module.js';
import { PlannerModule } from './modules/planner/planner.module.js';
import { SystemHealthCheck } from './health/system.health.js';
/**
 * Root Application Module
 *
 * This is the main module that bootstraps the MCP server.
 * It registers all feature modules and health checks.
 */
let AppModule = class AppModule {
};
AppModule = __decorate([
    McpApp({
        module: AppModule,
        server: {
            name: 'vidyaai-mcp',
            version: '1.0.0'
        },
        logging: {
            level: 'info'
        }
    }),
    Module({
        name: 'app',
        description: 'Root application module',
        imports: [
            ConfigModule.forRoot(),
            CalculatorModule,
            ResearchModule,
            QuizModule,
            LectureModule,
            ChatModule,
            ReportModule,
            ViCoinsModule,
            PlannerModule
        ],
        providers: [
            // Health Checks
            SystemHealthCheck,
        ]
    })
], AppModule);
export { AppModule };
//# sourceMappingURL=app.module.js.map