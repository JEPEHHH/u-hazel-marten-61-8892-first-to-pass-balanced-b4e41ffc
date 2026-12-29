# First to pass: balanced brackets checker

Solution for the [make.fun competition](https://make.fun/c/u-hazel-marten-61-8892-first-to-pass-balanced-b4e41ffc).

## What it does

Reads a UTF-8 text file and outputs one verdict per line:
- `pass` when every bracket opened on that line is closed on the same line, in correct order
- `fail` otherwise

Counts only `() [] {}` brackets; all other characters are ignored.

## Run

```bash
node solve.js input.txt
```

## License

MIT
