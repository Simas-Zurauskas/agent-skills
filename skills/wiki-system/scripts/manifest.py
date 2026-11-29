#!/usr/bin/env python3
"""List the files a copy of this skill needs (every tracked file except tests), one per line.

release.sh writes the list to MANIFEST, which cloud_fetch.sh reads to download a release.
"""

from pathlib import Path
import subprocess
import sys

SKILL = Path(__file__).resolve().parents[1]


def files():
    listed = subprocess.run(["git", "-C", str(SKILL), "ls-files", "-z", "--", "."], capture_output=True,
                            check=True, timeout=30).stdout.decode().split("\0")
    keep = []
    for path in filter(None, listed):
        parts = Path(path).parts
        if parts[0] == "tests" or "__pycache__" in parts or path.endswith(".pyc") or parts[-1] == ".DS_Store":
            continue
        keep.append(path)
    return sorted(set(keep) | {"MANIFEST"})


if __name__ == "__main__":
    sys.stdout.write("".join(f"{path}\n" for path in files()))
