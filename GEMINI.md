# Spec-Driven Development Extension

This extension provides a native Spec-Driven Development (SDD) workflow in the Gemini CLI.

## Workflow

The SDD workflow consists of the following steps:

1.  **Initialize a new project:** Use the `/scaffold` command to create a new SDD project.
2.  **Define the principles:** Use the `/principals` command to open the `GEMINI.md` file and define the project's principles.
3.  **Define the specification:** Use the `/specify` command to open the `SPEC.md` file and define the project's specification.
4.  **Generate a plan:** Use the `/plan` command to generate a `PLAN.md` file from the specification.
5.  **Generate tasks:** Use the `/tasks` command to generate a `TASKS.md` file from the plan.
6.  **Implement tasks:** Use the `/implement` command to implement a specific task.

## Commands

### `/scaffold <project-name>`

Initializes a new SDD project in a directory with the given name.

### `/principals`

Opens the `GEMINI.md` file in the default editor.

### `/specify`

Opens the `SPEC.md` file in the default editor.

### `/plan`

Generates a `PLAN.md` file from the `SPEC.md` file.

### `/tasks`

Generates a `TASKS.md` file from the `PLAN.md` file.

### `/implement <task-number>`

Provides a prompt for implementing the specified task.