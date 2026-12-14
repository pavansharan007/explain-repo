# Task summary CLI

## 1. TL;DR and mental model

This Node.js CLI reads a task file and prints counts as JSON. The CLI owns file and terminal I/O. A parser establishes the task record contract, then a pure summary function counts those records. Start with the CLI to see the entire happy path in four lines. [`cli.mjs`](cli.mjs)

## 2. Annotated repo map

```text
task-summary/
├── cli.mjs              Reads the input file and writes to the terminal
├── parse-tasks.mjs      Validates and converts lines into task records
├── summarize-tasks.mjs Counts records by status
└── tasks.txt           Sample input with one done task and two open tasks
```

| File | Role and relationship |
| --- | --- |
| [`cli.mjs`](cli.mjs) | Calls the parser and passes its result to the summary function. |
| [`parse-tasks.mjs`](parse-tasks.mjs) | Produces `{ status, title }` records and rejects invalid rows. |
| [`summarize-tasks.mjs`](summarize-tasks.mjs) | Computes `{ total, done, open }` from validated records. |
| [`tasks.txt`](tasks.txt) | Provides input to the CLI when passed as the first argument. |

## 3. Architecture and module boundaries

```mermaid
flowchart LR
  CLI["CLI"] -->|reads| Input["Task file"]
  CLI -->|passes file text| Parser["Task parser"]
  CLI -->|passes validated records| Counter["Summary function"]
  CLI -->|writes JSON or an error| Terminal["Terminal"]
```

`main` connects independent parsing and counting functions. This keeps the task format in one place and lets either function be exercised without reading a file. [`cli.mjs`](cli.mjs) · [`parse-tasks.mjs`](parse-tasks.mjs) · [`summarize-tasks.mjs`](summarize-tasks.mjs)

## 4. End-to-end file-to-file flows

### Summarize a valid file

```mermaid
sequenceDiagram
  participant CLI as cli.mjs
  participant FS as Node filesystem
  participant Parser as parse-tasks.mjs
  participant Summary as summarize-tasks.mjs
  CLI->>FS: readFile(inputPath, utf8)
  FS-->>CLI: File contents
  CLI->>Parser: parseTasks(contents)
  Parser-->>CLI: Validated task records
  CLI->>Summary: summarizeTasks(tasks)
  Summary-->>CLI: total, done, open
```

1. `main` takes the first argument as a path, reads UTF-8 text, and passes the result to the parser. Lines 5–11 in [`cli.mjs`](cli.mjs).
2. `parseTasks` skips blank lines and accepts `done` or `open` with a title. Each accepted line becomes a task record. Lines 1–18 in [`parse-tasks.mjs`](parse-tasks.mjs).
3. `summarizeTasks` counts `done` records and derives the open count by subtraction. Its caller serializes and prints the object. Lines 1–4 in [`summarize-tasks.mjs`](summarize-tasks.mjs) and line 12 in [`cli.mjs`](cli.mjs).

### Reject a malformed row

```mermaid
sequenceDiagram
  participant CLI as cli.mjs
  participant Parser as parse-tasks.mjs
  participant Terminal as stderr
  CLI->>Parser: parseTasks(contents)
  Parser-->>CLI: Throws Error with input line number
  CLI->>Terminal: Prints error and sets exit code 1
```

1. `parseTasks` throws at the first malformed row, preserving its one-based line number from the original file. Lines 4–11 in [`parse-tasks.mjs`](parse-tasks.mjs).
2. The rejected `main` promise reaches its catch handler. The handler prints the message to stderr and sets exit code `1`. Lines 15–18 in [`cli.mjs`](cli.mjs).

## 5. Key abstractions, state, and configuration

A task record carries its status and title. Records stay in memory for the duration of a single command. The input file is the only external state, and the first command-line argument selects it. [`parse-tasks.mjs`](parse-tasks.mjs) · [`cli.mjs`](cli.mjs)

## 6. Gotchas, invariants, and dev workflow

The summary assumes every status besides `done` is `open`. Update the parser and counter together if you add a third status. [`parse-tasks.mjs`](parse-tasks.mjs) · [`summarize-tasks.mjs`](summarize-tasks.mjs)

From this directory, run `node cli.mjs tasks.txt`. The sample prints `{"total":3,"done":1,"open":2}`.

## 7. Suggested reading order and next steps

1. Read `main` to see I/O and error ownership. [`cli.mjs`](cli.mjs)
2. Read `parseTasks` to find the accepted syntax and task record shape. [`parse-tasks.mjs`](parse-tasks.mjs)
3. Read `summarizeTasks` to see which invariant depends on the parser. [`summarize-tasks.mjs`](summarize-tasks.mjs)
