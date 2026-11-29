---
name: quixes-clean-code
description: Use when writing, changing or reviewing any code, to keep changes small, readable and free of dead or speculative code.
---

# Clean code

## Rules

- Make the smallest change that meets the task. Do not refactor, rename or reformat code the task does not need.
- Name things for what they mean in the domain. A reader should not need a comment to learn what a name holds.
- Keep a function to one job. Split it when you need "and" to describe it.
- Handle every error you can act on, and let the rest reach a place that can. Never swallow an error in an empty catch.
- Do not add an abstraction, option or extension point before a second real use exists.
- Delete dead code, unused imports and commented-out code that your change leaves behind.
- Replace a magic number or string with a named constant when its meaning is not obvious at the use.
- Match the style of the surrounding code. A linter or formatter the project uses has the last word.
- Write a comment for why, not what. Keep it true when the code changes.

## Review checklist

- Does the diff contain anything the task did not ask for? Name it.
- Can any branch, parameter or file be removed without changing behaviour?
- Is every new error path handled or deliberately passed on, and is the failure visible to someone?
- Would a new team member understand each new name without opening another file?
- Are there duplicated blocks that should be one function, and only where they change for the same reason?
