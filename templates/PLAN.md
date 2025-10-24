# Implementation Plan: [FEATURE]

**Branch**: `[###-feature-name]` | **Date**: [DATE] | **Spec**: [link]
**Input**: Feature specification from `SPEC.md`

## Summary

[Extract from feature spec: primary requirement + technical approach from research]

## Technical Context

<!--
  ACTION REQUIRED: Replace the content in this section with the technical details
  for the project. The structure here is presented in advisory capacity to guide
  the iteration process.
-->

**Language/Version**: [e.g., TypeScript 5.x, Node.js 20.x or NEEDS CLARIFICATION]  
**Primary Dependencies**: [e.g., @modelcontext/google-generative-ai, zod or NEEDS CLARIFICATION]  
**Storage**: [if applicable, e.g., N/A]  
**Testing**: [e.g., jest or NEEDS CLARIFICATION]  
**Target Platform**: [e.g., Gemini CLI or NEEDS CLARIFICATION]
**Project Type**: [e.g., CLI Extension or NEEDS CLARIFICATION]  
**Performance Goals**: [e.g., N/A or NEEDS CLARIFICATION]  
**Constraints**: [e.g., Must work within Gemini CLI environment or NEEDS CLARIFICATION]  
**Scale/Scope**: [e.g., ~10 commands or NEEDS CLARIFICATION]

## Project Structure

### Documentation (this feature)

```
./
├── GEMINI.md
├── SPEC.md
├── PLAN.md
└── TASKS.md
```

### Source Code (repository root)
<!--
  ACTION REQUIRED: Replace the placeholder tree below with the concrete layout
  for this feature.
-->

```
src/
├── commands/
├── index.ts
└── decs.d.ts

test/
└── sdd.test.ts
```