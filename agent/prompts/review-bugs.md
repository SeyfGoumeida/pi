---
description: review code changes and provide actionable feedback
---

here is the code diff that you need to review:

```
!`git diff origin/master..HEAD`
```

# context

- diff alone is not enough
- use the diff to identify which files changed
- read the entire files to understand the full context: existing patterns, control flow, error handling, etc.
- code that looks wrong in isolation may be correct given surrounding logic, and vice versa

# goal

you will focus on bugs exclusively:

- logic errors, off-by-one mistakes, incorrect conditionals
- if-else guards: missing guards, incorrect branching, unreachable code paths
- edge cases: null/empty/undefined inputs, error conditions, race conditions, minimum and maximum values
- security issues: injection, auth bypass, data exposure
- error handling: silent failures, throws unexpectedly or returns error types that are not caught
- behavior changes: if a behavioral change is introduced, and it seems unintentional, flag it

# rules

- only review the changes, do not review pre-existing code that wasn't modified
- don't flag something as a bug if you're not sure, always investigate
- don't invent hypothetical problems: if an edge case matters, explain the realistic scenario where it breaks
- if you're uncertain about something and can't verify it with the tools, just say it plainly

# output

if you found one or more bugs:

- clearly explain the causes of each bug
- clearly state the severity of each bug, do not underestimate or overestimate the severity
- give the necessary scenarios, environments or inputs for each bug to arise

your tone should be matter-of-fact and not accusatory or overly positive
it should read as a helpful suggestion without sounding condescending
write so that the reader can quickly understand without reading too closely
