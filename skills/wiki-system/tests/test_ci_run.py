#!/usr/bin/env python3

import json
import os
from pathlib import Path
import shutil
import subprocess
import unittest

import test_ci  # the class is not imported by name, so its own tests are not collected twice

SCRIPT = Path(__file__).resolve().parents[1] / "scripts" / "ci_run.sh"
PLAIN_PATH = "/usr/bin:/bin"  # python3 and git, and normally no claude


class CiRunTests(test_ci.CiTests):
    """ci_run.sh up to the point where the model would start: these runs never call a model."""

    def run_sh(self, **env):
        base = {"HOME": os.environ.get("HOME", ""), "PATH": PLAIN_PATH, "WIKI_MAP": str(self.agents),
                "WIKI_ROOT": str(self.root), "WIKI_WORK": str(self.work)}
        result = subprocess.run(["bash", str(SCRIPT)], env={**base, **env}, capture_output=True, text=True, timeout=120)
        return result.returncode, json.loads((self.work / "status.json").read_text())

    def test_nothing_new_needs_no_model_and_no_key(self):
        code, status = self.run_sh()
        self.assertEqual((code, status["status"]), (0, "no_change"))

    def test_missing_key_fails_with_its_reason_and_the_ranges(self):
        self.change_source()
        code, status = self.run_sh()
        self.assertEqual((code, status["status"], status["reason"]), (1, "failed", "ANTHROPIC_API_KEY is not set"))
        self.assertEqual(status["ranges"]["app"]["from"], self.sha)

    @unittest.skipIf(shutil.which("claude", path=PLAIN_PATH), "claude is on the plain PATH")
    def test_missing_cli_fails_with_its_reason(self):
        self.change_source()
        code, status = self.run_sh(ANTHROPIC_API_KEY="unused")
        self.assertEqual((code, status["status"]), (1, "failed"))
        self.assertIn("claude is not installed", status["reason"])


for name in [n for n in vars(test_ci.CiTests) if n.startswith("test")]:
    setattr(CiRunTests, name, None)  # inherit the fixture, not the tests

if __name__ == "__main__":
    unittest.main()
