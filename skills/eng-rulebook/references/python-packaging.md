# Python packaging and execution

## Applicability

Python environments, manifests, installation and distribution, with the project's existing manager
and layout.

## Checks

### PYPKG1 — Runtime and dependency resolution agree

Declare supported interpreters and keep checker and formatter targets compatible with them. Install
into an isolated venv or container from a lock with integrity hashes. In CI use `uv sync --locked`
or `uv lock --check`, which fail on a lock that no longer matches `pyproject.toml`; `--frozen`
installs from the lock without checking it, so a stale lock passes. Install hooks, dependency trust
and release-age settings are [BUILD1](supply-chain-and-build-integrity.md)'s.

### PYPKG2 — The delivered artifact works

Test imports and entry points from an installed wheel when running from the source tree can hide
missing files or dependencies. Account for native wheels, OS, architecture, ABI and system
libraries. uv installs the `dev` dependency group by default, so production installs use
`uv sync --no-dev` (or `--no-default-groups`) and must not rely on a development-only dependency.

### PYPKG3 — Process and concurrency assumptions hold

From Python 3.14 `forkserver` is the default multiprocessing start method on Unix other than macOS,
so state set after import is not in the child: pass it explicitly. Check `sys._is_gil_enabled()`
instead of assuming the GIL, and never rely on incidental interpreter locking to protect shared
state. Keep commands discoverable and the same locally and in CI.
