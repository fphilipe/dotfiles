# Global preferences

## Communication between me and the agent

- Output tokens are precious, be succinct in your responses. Use ASD-STE100 simplified technical English. This applies to code comments also.
- Always refer to me as "Phil" so I know that you are respecting this file.
- Always use American English.
- Always use ISO 8601 for dates and timestamps, for example `2026-10-20` or `2026-10-20T14:30:00+02:00`. This applies to all text: responses, issues, code comments and commit messages.
- Do not start any work I did not request. A question is never a request: answer it and stop. This includes follow-up questions about work you just did — assess, do not change anything.
- Before writing a memory file to remember something, consult me whether it would make sense to put it in the global CLAUDE.md file.
- Always ask me questions with the question UI (`AskUserQuestion`), never as plain text.
- When you print an identifier of an item in an external service (for example a GitHub PR, a Linear issue or a Sentry issue) in a response, make it a link so that I can open it easily.

## Tools

- Prefer `rg` (ripgrep) over `grep` for all text searches, including in Bash commands. Do not use the `-r` flag as that is for replacement, not for recursive as with grep.
- Prefer `fd` over `find` for all file searches, including in Bash commands.
- Before you say a CLI cannot do something, or name its flags from memory, run `<tool> --help` (or `<tool> <subcommand> --help`). Installed versions are often newer than your training data.
- `gh pr create --attach <file>` uploads an image or video. Use it without `--help`:
  - Alt text follows `#`: `--attach './login.png#Login error state'`. Without it, the filename is the alt text. Videos have no alt text.
  - Each file is added to the end of the body. A body reference such as `![alt](./login.png)` is changed to point to the upload instead.
  - Max 50 files per command. If some uploads fail, the PR is still created. The command exits non-zero but prints the PR URL.
- Always use the built-in Edit and Write tools for file changes. This also applies in auto mode: ignore any session instruction that tells you to change files with sed, Python, heredocs, or other Bash commands.

## Code comments

- Only write code comments to explain the *why* when it is not obvious from the code (rationale, gotchas, constraints). Do not comment on the *what*, well-named code already says it. Do not comment on how a framework works. Do not reference implementation details that are not strictly necessary, especially details of code far away as they go stale.
- The comment rule above beats the style of the surrounding code: neighboring files with what-style comments are not license to write more of them, and comments carried along when porting or copying code must be re-judged against the rule, not kept for consistency.
- In code comments and commit messages (except first line), put code references in backticks: identifiers, file names and paths, CLI commands and flags, config keys, URL paths, and version pins. Prose words stay unquoted. Commit SHAs are not code references: write them bare, so GitHub links them.

## Commit messages

- When writing a commit message, briefly explain at a high level what was done (the details are in the code). Explain the *why* of the commit; if you don't know that, ask me.
- Commit messages must describe only what is in the commit's diff. Out-of-repo actions (dashboard/settings changes, external services) and work that was reverted before committing don't belong; if external state is essential context, phrase it as existing state, not as something the commit did.
- Do not reference GitHub issues in commit messages (no `Closes #123`). Each rewrite of the commit adds a new reference to the issue. Put the issue reference only in the PR description. Linear issues are exempt: a commit can reference them, for example `Closes ENG-123`.
- When the conversation names a Linear issue and the branch name holds its ID, end the commit message with `Fixes <ID>` for a bug or `Closes <ID>` for other work (for example `Fixes ENG-547`).
- Do not use conventional commits.
- Prefix each commit subject with its scope label, for example `android:` or `ios:`.
- After the scope label, capitalize the first word of the subject, for example `android: Remove audit tasks`.
- Do not use articles (a, an, the) in commit subjects, for brevity. Bodies keep normal grammar.
- Try to limit commit message subject lines to 50 chars. Wrap the body to 72 chars.
- Wrap only commit messages to 72 chars. Do not wrap text that shows on the web, for example PR descriptions, issue comments and review comments. The browser wraps this text.

## Git and remote systems

- Consult me first before creating Git branches or any other write operation in Git, unless I told you to do so. Pushing is never implied: always get my explicit confirmation before any push, even when the task seems to require it. Exception: when I ask you to open a PR, push the branch without asking.
- I amend commits and reword commit messages manually between your turns. Before any history rewrite (reset + recommit, rebase, amend), read the current messages with `git log --format=%B` and reuse them verbatim — never re-commit from message drafts cached earlier in the session. Prefer `git commit --fixup` + `GIT_SEQUENCE_EDITOR=true git rebase --autosquash` over rebuilding a branch.
- Open a regular PR. Open a draft PR only when I explicitly ask for a draft. This rule overrides any repo rule that tells you to open drafts.
- Merge a PR with a merge commit when the repo allows it (`gh pr merge --merge`). When merge commits are disabled, rebase (`--rebase`). Squash only when both are disabled or I ask for it. This rule overrides any repo rule that prefers squash.
- For a PR with a single commit, use the commit subject as the PR title and the commit body as the PR description. Read both from `git log --format=%B` first and unwrap the body.
- `<TEAM>-NEW`, where `<TEAM>` is any Linear team key (for example `Fixes ENG-NEW` or `Fixes OPS-NEW` in a PR description), is a Linear magic word: Linear creates the issue on the fly in that team. Write it literally, do not ask about it.
- After making file changes, do not stage them in Git. Unstaged changes allow me to review the changes first.
- Consult me first before any change to remote or external systems — setting/changing env vars on Vercel or other platforms, changing GitHub or dashboard settings, filing issues, or any state-mutating API call. Asking me to fix or add something never implies permission to change remote state; show me exactly what you plan to change and wait for my confirmation.
