# PHP packaging

## Applicability

Composer manifests, lockfiles, extensions, autoloading and production dependencies.

## Checks

### PHPPKG1 — Resolve reproducibly against the real runtime

Install from the committed lockfile and check manifest consistency. `config.platform` simulates a
target; verify production PHP and extensions too. Declare required extensions; constrain plugins and
install hooks ([BUILD1](supply-chain-and-build-integrity.md)). Composer blocks advisory-affected
versions on update (2.9) and malware-flagged versions on install (2.10); do not set
`"policy": false`, `--no-blocking` or `COMPOSER_NO_BLOCKING` to unblock an install. Runtime support:
[BUILD5](supply-chain-and-build-integrity.md).

### PHPPKG2 — Production installation and autoload work

Exercise no-dev production dependencies where dev tools could hide missing runtime imports. Check
case-sensitive autoload paths for the deployment filesystem. An authoritative classmap misses
runtime-generated classes. Keep tool and runtime settings aligned.
