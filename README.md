# Spec-Driven Development (SDD) Extension for Gemini CLI

This extension brings a native Spec-Driven Development (SDD) workflow to the Gemini CLI, inspired by the methodology of building software from a detailed specification.

## Description

This extension provides a structured workflow for developing software based on a specification. It guides you through initializing a project, defining principles, creating a specification, planning the implementation, breaking it down into tasks, and finally, implementing those tasks with AI assistance.

## The Spec-Driven Development Methodology

Spec-Driven Development (SDD) is a software development methodology where the specification is the central artifact that drives the entire development process. The key principles of SDD are:

*   **The Specification is the Source of Truth:** The specification is a detailed document that describes the features, requirements, and behavior of the software. It is the single source of truth for the entire team.
*   **Plan-First:** Before any code is written, a detailed technical plan is generated from the specification. This plan outlines the architecture, components, data models, and other technical details.
*   **Task-Oriented Workflow:** The plan is broken down into small, actionable tasks. Each task represents a single unit of work that can be implemented and tested independently.
*   **AI-Assisted Implementation:** AI coding assistants are used to help with the implementation of tasks. The AI is guided by the specification and the plan to ensure that the implementation is consistent with the requirements.

## Prerequisites

-   [Gemini CLI](https://geminicli.com/docs/installation)
-   Node.js (v16 or higher)
-   npm (v8 or higher)
-   Git

## Installation

### From a remote repository

To install the Spec-Driven Development extension from the Git repository, use the following command:

```bash
gemini extension install https://github.com/rishops/sdd
```

### From a local directory

After building the extension, you can install it from your local directory:

```bash
gemini extension install .
```

## Usage

The SDD workflow is composed of a series of commands that guide you through the development process:

1.  **Scaffold a new feature:**
    Use the `/scaffold` command to create a new feature branch and directory. This will also create the initial set of specification and planning documents.
    ```bash
    /scaffold "My New Feature"
    ```

2.  **Define the principles:**
    Use the `/principals` command to open the `GEMINI.md` file. This file is for defining the core principles and development workflow of your project.
    ```bash
    /principals
    ```

3.  **Define the specification:**
    Use the `/specify` command to open the `SPEC.md` file. Here, you will define the detailed specification of what you are building. Use user stories, acceptance criteria, and non-functional requirements to create a comprehensive specification.
    ```bash
    /specify
    ```

4.  **Generate a plan:**
    Use the `/plan` command to generate a `PLAN.md` file from your specification. This command uses the AI to create a technical implementation plan based on your specification.
    ```bash
    /plan
    ```

5.  **Generate tasks:**
    Use the `/tasks` command to break down the plan into actionable tasks in a `TASKS.md` file. This command also uses the AI to generate the tasks.
    ```bash
    /tasks
    ```

6.  **Implement tasks:**
    Use the `/implement` command to get assistance with implementing a specific task from your `TASKS.md` file. The AI will generate the code for the specified task.
    ```bash
    /implement T001
    ```

## Development

To set up the development environment and test the extension locally, follow these steps:

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/rishops/sdd
    cd sdd
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Build the extension:**
    ```bash
    npm run build
    ```

4.  **Link the extension for local development:**
    This will allow you to use the extension locally without having to reinstall it after every change.
    ```bash
    gemini extension link .
    ```

### Testing

To run the tests for the extension, use the following command:

```bash
npm run test
```

## Contributing

Contributions are welcome! Please feel free to open an issue or submit a pull request on the project's repository.

## License

This project is licensed under the MIT License.