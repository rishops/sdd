# Comparison of spec-kit and sdd Repositories

This document provides a comparison between the `spec-kit` and `sdd` repositories.

## spec-kit

The `spec-kit` repository provides a comprehensive toolkit for "Spec-Driven Development." It is designed to be a general-purpose tool that can be used with a variety of AI agents.

### Key Features:

- **Spec-Driven Development:** A paradigm where specifications are executable.
- **`specify-cli`:** A command-line tool for initializing projects and managing dependencies.
- **Flexible Workflow:**
    1. `specify init`: Initialize a new project.
    2. `/speckit.constitution`: Define project principles.
    3. `/speckit.specify`: Describe the desired application.
    4. `/speckit.plan`: Define the technology stack.
    5. `/speckit.tasks`: Break down the work into actionable tasks.
    6. `/speckit.implement`: Execute the implementation plan.
- **Broad AI Agent Support:** Supports a wide range of AI agents, including Claude Code, GitHub Copilot, Gemini CLI, and more.
- **Detailed Documentation:** Extensive documentation with examples, a core philosophy, and troubleshooting guides.
- **Python-based Installation:** Uses the `uv` package manager for installation.

## sdd

The `sdd` repository is a Gemini CLI extension that implements a "Spec-Driven Development" workflow specifically for the Gemini CLI.

### Key Features:

- **Gemini CLI Integration:** Tightly integrated with the Gemini CLI for a seamless user experience.
- **Structured Workflow:**
    1. `/scaffold`: Create a new SDD project.
    2. `/principals`: Define project principles in `GEMINI.md`.
    3. `/specify`: Define the specification in `SPEC.md`.
    4. `/plan`: Generate a `PLAN.md` from the specification.
    5. `/tasks`: Break down the plan into tasks in `TASKS.md`.
    6. `/implement`: Get assistance with implementing a specific task.
- **Gemini-centric:** Designed to work exclusively with the Gemini CLI.
- **Concise Documentation:** The documentation is focused on the extension's commands and usage.
- **Gemini Extension Installation:** Installed using the `gemini extension install` command.

## Comparison Summary

| Feature | spec-kit | sdd |
|---|---|---|
| **Scope** | General-purpose toolkit for various AI agents. | Specific extension for the Gemini CLI. |
| **Installation** | Python's `uv` package manager. | `gemini extension install` command. |
| **Commands** | `specify init`, `/speckit.*` commands. | `/scaffold`, `/principals`, `/specify`, etc. |
| **Flexibility** | High, with support for multiple AI agents. | Low, tightly integrated with the Gemini CLI. |
| **Maturity** | Appears more mature with detailed documentation and a broader vision. | A more focused and streamlined experience for Gemini CLI users. |
