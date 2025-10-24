import { tool, ModelContextProtocol, run_shell_command } from '@modelcontextprotocol/sdk';
import * as fs from 'fs';
import * as path from 'path';
import open from 'open';

export default class SddExtension {
    context!: any;

    @tool('Initializes a new feature.')
    async scaffold(feature: string): Promise<string> {
        try {
            let featureNumber = 1;
            const counterFile = path.join(process.cwd(), '.feature-counter');
            if (fs.existsSync(counterFile)) {
                featureNumber = parseInt(fs.readFileSync(counterFile, 'utf-8')) + 1;
            }

            const featureName = feature.toLowerCase().replace(/\s+/g, '-');
            const branchName = `feature/${featureNumber}-${featureName}`;

            const commandResult = await run_shell_command({ command: `git checkout -b ${branchName}` });

            if (commandResult.stderr) {
                return `Error creating branch: ${commandResult.stderr}`;
            }

            const featureDir = path.join(process.cwd(), featureName);
            if (fs.existsSync(featureDir)) {
                return `Error: Feature directory '${featureName}' already exists.`
            }
            fs.mkdirSync(featureDir);

            const templateDir = path.join(__dirname, '..', 'templates');
            const templates = fs.readdirSync(templateDir);

            for (const template of templates) {
                const sourcePath = path.join(templateDir, template);
                const destPath = path.join(featureDir, template);
                fs.copyFileSync(sourcePath, destPath);
            }

            fs.writeFileSync(counterFile, featureNumber.toString());

            return `Successfully created feature branch '${branchName}' and initialized feature directory '${featureName}'.`;
        } catch (error) {
            return `Error initializing feature: ${(error as Error).message}`;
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

            const specContent = fs.readFileSync(specPath, 'utf-8');

            const planTemplatePath = path.join(__dirname, '..', 'templates', 'PLAN.md');
            const planTemplate = fs.readFileSync(planTemplatePath, 'utf-8');

            const prompt = `Based on the following specification, please generate a plan using the provided template.\n\nSPECIFICATION:\n${specContent}\n\nPLAN TEMPLATE:\n${planTemplate}`;

            const planContent = await this.context.get(ModelContextProtocol).generate(prompt);

            const planPath = path.join(process.cwd(), 'PLAN.md');
            fs.writeFileSync(planPath, planContent);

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

            const planContent = fs.readFileSync(planPath, 'utf-8');

            const tasksTemplatePath = path.join(__dirname, '..', 'templates', 'TASKS.md');
            const tasksTemplate = fs.readFileSync(tasksTemplatePath, 'utf-8');

            const prompt = `Based on the following plan, please generate a list of tasks using the provided template.\n\nPLAN:\n${planContent}\n\nTASKS TEMPLATE:\n${tasksTemplate}`;

            const tasksContent = await this.context.get(ModelContextProtocol).generate(prompt);

            const tasksPath = path.join(process.cwd(), 'TASKS.md');
            fs.writeFileSync(tasksPath, tasksContent);

            return 'Successfully generated TASKS.md';
        } catch (error) {
            return `Error generating tasks: ${(error as Error).message}`;
        }
    }

    @tool('Implements a specific task.')
    async implement(taskNumber: string): Promise<string> {
        try {
            const tasksPath = path.join(process.cwd(), 'TASKS.md');
            if (!fs.existsSync(tasksPath)) {
                return `Error: TASKS.md file not found in the current directory.`
            }

            const tasksContent = fs.readFileSync(tasksPath, 'utf-8');
            const tasks = tasksContent.split('\n').filter(line => line.startsWith('- [ ]'));

            const taskToImplement = tasks.find(t => t.includes(taskNumber));

            if (!taskToImplement) {
                return `Error: Task ${taskNumber} not found.`
            }

            const prompt = `Please generate the code for the following task:\n\n${taskToImplement}`;

            const generatedCode = await this.context.get(ModelContextProtocol).generate(prompt);

            return `Generated code for task ${taskNumber}:\n\n${generatedCode}`;
        } catch (error) {
            return `Error implementing task: ${(error as Error).message}`;
        }
    }
}

ModelContextProtocol.register(new SddExtension());