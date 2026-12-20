# CLI and data contracts

- Error paths print to stderr, exit non-zero, and leave stdout empty. Exit 0 ok / 1 gate breach / 2 bad use or HTML write failure.
- JSON records are exactly `{file, line, col, name, complexity, coverage, crap}`.
- `coverage: null` forces `crap: null`; nulls occur only when no coverage file was loaded. A function with no coverage entry counts as 0% with a computed CRAP whenever a coverage file is given.
- `--max-crap` exits 2 only when no coverage data was loaded at all.
- `--exclude <glob>` is repeatable. Globs use Node's `path.matchesGlob` and match the cwd-relative, forward-slash `file` path. `*` and `**` skip dot-named files and folders unless the pattern names the dot, folder patterns need `/**`, and a src folder outside the cwd shows as `../`, so such patterns must start with `../` (no `./` or absolute paths). Excluded files are dropped before analysis, so they never appear in any format or count toward `--max-crap`. An empty value or a missing value exits 2. A pattern that matches nothing is not an error. There are no default exclusions.
- Out of scope (do not add): `--group-by`, per-file rollup, config file, watch mode, non-lcov formats, `.jsx`, running test runners.
- `--format html [--out <path>]` writes a single self-contained HTML file (default `crap-report.html` in the working directory). It lists all functions sorted by CRAP descending with nulls last. Stdout stays empty. Exit codes behave exactly as in the other modes. The JSON record shape is unchanged.
