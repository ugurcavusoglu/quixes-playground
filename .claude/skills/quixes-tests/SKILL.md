---
name: quixes-tests
description: Use when adding or changing behaviour, fixing a bug or reviewing a pull request, to make sure each change is proven by a test that would fail without it.
---

# Tests

## Rules

- Every change in behaviour comes with a test that fails without the change and passes with it.
- A bug fix starts with a test that reproduces the bug.
- Test behaviour through the public interface, not private details, so a refactor does not break the tests.
- Cover the edge cases the change touches: empty input, the limits, wrong input and the error path.
- Keep tests deterministic: no real network, no real clock, no random values without a fixed seed, no order dependence.
- Never weaken, skip or delete a test to make a change pass. If a test is wrong, fix it in its own commit and say why.
- Run the project's test command before opening a pull request, and say in the pull request that it passed.

## Review checklist

- Is there a test for each new branch of behaviour, and does it assert the result, not only that nothing threw?
- Would the new test fail if the change were reverted?
- Did any existing test get weaker: a removed assertion, a wider tolerance, a new skip?
- Are mocks limited to what the test does not own (network, clock, third parties)?
- Are test names sentences that say what is expected?
