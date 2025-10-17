import { tool, ModelContextProtocol } from '@modelcontextprotocol/sdk';
import * as fs from 'fs';
import * as path from 'path';
import open from 'open';

export default class SddExtension {
    @tool('Initializes a new spec-driven development project.')
    async scaffold(project: string): Promise<string> {
        try {
            let projectPath = process.cwd();
            if (project !== 'here' && project !== '.') {
                projectPath = path.join(projectPath, project);
                if (fs.existsSync(projectPath)) {
                    return `Error: Project directory '${project}' already exists.`
                }
                fs.mkdirSync(projectPath);
            }

            const templateDir = path.join(__dirname, '..', 'templates');
            const templates = fs.readdirSync(templateDir);

            for (const template of templates) {
                const sourcePath = path.join(templateDir, template);
                const destPath = path.join(projectPath, template);
                fs.copyFileSync(sourcePath, destPath);
            }

            if (project === 'here' || project === '.') {
                return `Successfully initialized project in the current directory.`;
            }
            return `Successfully initialized project: ${project}`;
        } catch (error) {
            return `Error initializing project: ${(error as Error).message}`;
        }
    }

    @tool('Opens the principles file for editing.')
    async principals(): Promise<string> {
        try {
            const filePath = path.join(process.cwd(), 'GEMINI.md');
            if (!fs.existsSync(filePath)) {
                return `Error: GEMINI.md file not found in the current directory.`
            }
            await open(filePath);
            return 'Opening principles file...';
        } catch (error) {
            return `Error opening principles file: ${(error as Error).message}`;
        }
    }

    @tool('Opens the specification file for editing.')
    async specify(): Promise<string> {
        try {
            const filePath = path.join(process.cwd(), 'SPEC.md');
            if (!fs.existsSync(filePath)) {
                return `Error: SPEC.md file not found in the current directory.`
            }
            await open(filePath);
            return 'Opening specification file...';
        } catch (error) {
            return `Error opening specification file: ${(error as Error).message}`;
        }
    }

    @tool('Generates a plan from the specification.')
    async plan(): Promise<string> {
        try {
            const specPath = path.join(process.cwd(), 'SPEC.md');
            if (!fs.existsSync(specPath)) {
                return `Error: SPEC.md file not found in the current directory.`
            }

            const templatePath = path.join(__dirname, '..', 'templates', 'PLAN.md');
            const templateContent = fs.readFileSync(templatePath, 'utf-8');

            const planPath = path.join(process.cwd(), 'PLAN.md');
            fs.writeFileSync(planPath, templateContent);

            return 'Successfully generated PLAN.md';
        } catch (error) {
            return `Error generating plan: ${(error as Error).message}`;
        }
    }

    @tool('Generates tasks from the plan.')
    async tasks(): Promise<string> {
        try {
            const planPath = path.join(process.cwd(), 'PLAN.md');
            if (!fs.existsSync(planPath)) {
                return `Error: PLAN.md file not found in the current directory.`
            }

            const templatePath = path.join(__dirname, '..', 'templates', 'TASKS.md');
            const templateContent = fs.readFileSync(templatePath, 'utf-8');

            const tasksPath = path.join(process.cwd(), 'TASKS.md');
            fs.writeFileSync(tasksPath, templateContent);

            return 'Successfully generated TASKS.md';
        } catch (error) {
            return `Error generating tasks: ${(error as Error).message}`;
        }
    }

    @tool('Implements a specific task.')
    async implement(task: string): Promise<string> {
        return `Please implement task: ${task}`;
    }
}

ModelContextProtocol.register(new SddExtension());