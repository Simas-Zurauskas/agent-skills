"""Unattended prepare/conclude at the CLI boundary, without a model (result.json is written by the test)."""

import json
from pathlib import Path
import subprocess
import unittest

from test_changed import MARKER, MapFixture


class CiTests(MapFixture):
    def setUp(self):
        super().setUp()
        self.wiki = self.agents.parent
        self.work = Path(self.tmp.name) / "work"
        self.wgit("init", "-q")
        self.wgit("config", "user.email", "fixture@example.invalid")
        self.wgit("config", "user.name", "Fixture")
        self.wgit("add", ".")
        self.wgit("commit", "-qm", "map")

    def wgit(self, *args):
        result = subprocess.run(["git", "-C", str(self.wiki), *args], capture_output=True, text=True, timeout=20)
        self.assertEqual(result.returncode, 0, result.stderr)
        return result

    def ci(self, command, *extra, expected=0):
        result = self.cli("ci.py", command, self.agents, "--work", self.work, *extra)
        self.assertEqual(result.returncode, expected, result.stderr or result.stdout)
        return result

    def plan(self):
        return json.loads((self.work / "prepare.json").read_text())

    def status(self):
        return json.loads((self.work / "status.json").read_text())

    def result(self, **fields):
        self.work.mkdir(exist_ok=True)
        (self.work / "result.json").write_text(json.dumps({"outcome": "updated", "summary": "s", "pages": [],
                                                           "limitations": [], **fields}))

    def change_source(self):
        self.write(self.repo / "src/old/file.ts", "export const version = 2;\n")
        self.git("commit", "-qam", "change")

    def test_unchanged_source_skips_the_model_and_concludes_no_change(self):
        before = (self.agents / ".state.json").read_bytes()
        self.ci("prepare")
        self.assertEqual(self.plan()["decision"], "skip")
        self.assertTrue(self.plan()["current"])
        self.ci("conclude")
        self.assertEqual(self.status()["status"], "no_change")
        self.assertEqual((self.agents / ".state.json").read_bytes(), before)

    def test_new_commit_without_relevant_change_advances_the_baseline(self):
        self.git("commit", "-q", "--allow-empty", "-m", "no file changes")
        self.ci("prepare")
        self.assertEqual(self.plan()["decision"], "skip")
        self.assertFalse(self.plan()["current"])
        self.ci("conclude")
        state = json.loads((self.agents / ".state.json").read_text())
        self.assertEqual(state["repos"]["app"]["sha"], self.git("rev-parse", "HEAD").stdout.strip())

    def test_changed_source_needs_the_model_and_records_the_range(self):
        self.change_source()
        self.ci("prepare")
        plan = self.plan()
        self.assertEqual(plan["decision"], "update")
        head = self.git("rev-parse", "HEAD").stdout.strip()
        self.assertEqual(plan["ranges"]["app"], {"from": self.sha, "to": head})
        self.assertIn("app/src/old/file.ts", (self.work / "brief.md").read_text())

    def test_brief_lists_pages_over_the_size_budget(self):
        self.write(self.agents / "areas/old.md", MARKER + "# Old\n" + " ".join(["word"] * 2001) + "\n")
        self.wgit("commit", "-qam", "long page")
        self.change_source()
        self.ci("prepare")
        brief = (self.work / "brief.md").read_text()
        self.assertIn("Pages over the size budget", brief)
        self.assertIn("areas/old.md: 2013 generated words, over soft budget 2000", brief)

    def long_page(self, words=2001):
        self.write(self.agents / "areas/old.md", MARKER + "# Old\n" + " ".join(["word"] * words) + "\n")

    def test_an_over_budget_page_that_grew_is_listed_for_repair_and_reported_not_refused(self):
        self.long_page()
        self.wgit("commit", "-qam", "long page")
        self.change_source()
        self.ci("prepare")
        self.assertEqual(self.ci("grown").stdout, "")
        self.long_page(2050)
        self.assertIn("ERROR areas/old.md is over the size budget and grew from 2013 to 2062", self.ci("grown").stdout)
        self.result(pages=["areas/old.md"])
        self.ci("conclude")
        status = self.status()
        self.assertEqual(status["status"], "updated")
        self.assertIn("areas/old.md is over the size budget and grew from 2013 to 2062 generated words",
                      status["limitations"])

    def test_an_over_budget_index_that_grew_is_listed_for_repair(self):
        index = self.agents / "index.md"
        text = index.read_text()
        self.write(index, text + " ".join(["word"] * 1500) + "\n")
        self.wgit("commit", "-qam", "long index")
        self.change_source()
        self.ci("prepare")
        self.assertIn("over soft budget 1500", (self.work / "brief.md").read_text())
        self.assertEqual(self.ci("grown").stdout, "")
        self.write(index, text + " ".join(["word"] * 1501) + "\n")
        self.assertIn("ERROR index.md is over the size budget and grew", self.ci("grown").stdout)

    def test_an_over_budget_page_cut_back_is_not_listed(self):
        self.long_page()
        self.wgit("commit", "-qam", "long page")
        self.change_source()
        self.ci("prepare")
        self.long_page(2000)
        self.assertEqual(self.ci("grown").stdout, "")

    def test_brief_says_nothing_about_size_when_pages_are_within_budget(self):
        self.change_source()
        self.ci("prepare")
        self.assertNotIn("size budget", (self.work / "brief.md").read_text())

    def test_structure_error_alone_needs_the_model(self):
        self.write(self.agents / "areas/old.md", MARKER + "# Old\n[gone](../missing.md)\n")
        self.wgit("commit", "-qam", "broken link")
        self.ci("prepare")
        self.assertEqual(self.plan()["decision"], "update")
        self.assertTrue(self.plan()["structure_errors"])

    def test_page_edit_concludes_updated_and_advances_the_baseline(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.agents / "areas/old.md", MARKER + "# Old\nVersion two.\n")
        self.result(pages=["areas/old.md"])
        self.ci("conclude")
        status = self.status()
        self.assertEqual(status["status"], "updated")
        self.assertEqual(status["pages"], ["AGENTS/areas/old.md"])
        state = json.loads((self.agents / ".state.json").read_text())
        self.assertEqual(state["repos"]["app"]["sha"], self.git("rev-parse", "HEAD").stdout.strip())

    def test_missing_result_fails_without_advancing(self):
        self.change_source()
        self.ci("prepare")
        before = (self.agents / ".state.json").read_bytes()
        self.ci("conclude", expected=1)
        self.assertEqual(self.status()["status"], "failed")
        self.assertIn("result.json", self.status()["reason"])
        self.assertEqual((self.agents / ".state.json").read_bytes(), before)

    def test_model_reported_failure_is_passed_on(self):
        self.change_source()
        self.ci("prepare")
        self.result(outcome="failed", summary="could not read the router")
        self.ci("conclude", expected=1)
        self.assertEqual(self.status()["reason"], "could not read the router")

    def test_edit_outside_the_map_fails(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.wiki / "notes.md", "owner notes\n")
        self.result()
        self.ci("conclude", expected=1)
        self.assertIn("notes.md", self.status()["reason"])

    def test_task_prompt_written_during_the_run_fails(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.wiki / "TASK-WORKFLOW-PROMPT.md", "prompt\n")
        self.result()
        self.ci("conclude", expected=1)
        self.assertIn("TASK-WORKFLOW-PROMPT.md", self.status()["reason"])

    def test_feature_page_written_during_the_run_fails(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.wiki / "TASK-WORKFLOW-PROMPT.md", "prompt\n")
        self.write(self.wiki / "specs/saved-searches.md", "# Saved searches\n")
        self.result()
        self.ci("conclude", expected=1)
        self.assertIn("specs/saved-searches.md", self.status()["reason"])

    def test_file_in_the_map_that_is_not_a_managed_page_fails(self):
        # A name an agent loads as instructions, the same name deeper in, and an ordinary unlisted page.
        self.change_source()
        self.ci("prepare")
        before = (self.agents / ".state.json").read_bytes()
        for name in ["CLAUDE.md", "areas/AGENTS.md", "areas/extra.md"]:
            with self.subTest(name=name):
                self.write(self.agents / name, MARKER + "# Extra\n")
                self.result()
                self.ci("conclude", expected=1)
                self.assertIn("AGENTS/" + name, self.status()["reason"])
                self.assertEqual((self.agents / ".state.json").read_bytes(), before)
                (self.agents / name).unlink()

    def test_instruction_file_name_listed_as_a_managed_page_fails(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.agents / "CLAUDE.md", MARKER + "# Extra\n")
        self.state["managed_pages"].append("CLAUDE.md")
        self.save_state()
        index = self.agents / "index.md"
        self.write(index, index.read_text() + "- [CLAUDE.md](CLAUDE.md)\n")
        self.result(pages=["CLAUDE.md"])
        self.ci("conclude", expected=1)
        self.assertEqual(self.status()["status"], "failed")

    def test_new_page_added_to_the_list_and_old_page_removed_from_it_conclude_updated(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.agents / "areas/billing.md", MARKER + "# Billing\n")
        (self.agents / "catches.md").unlink()
        pages = self.state["managed_pages"]
        pages.remove("catches.md")
        pages.append("areas/billing.md")
        self.save_state()
        self.write(self.agents / "index.md", MARKER + "# Map\n" + "\n".join(
            f"- [{page}]({page})" for page in pages if page != "index.md") + "\n")
        self.result(pages=["areas/billing.md"])
        self.ci("conclude")
        self.assertEqual(self.status()["status"], "updated")


    def adopt_specs_with_a_ticket_on_no_page(self):
        self.write(self.wiki / "specs/README.md", "# Specs\n")
        self.write(self.wiki / "tasks/ABC-1/TICKET.md", "what was asked\n")
        self.wgit("add", ".")
        self.wgit("commit", "-qm", "specs")

    def test_status_lists_feature_page_warnings_after_an_update(self):
        self.adopt_specs_with_a_ticket_on_no_page()
        self.change_source()
        self.ci("prepare")
        self.result()
        self.ci("conclude")
        self.assertEqual(self.status()["spec_warnings"], ["tasks/ABC-1: on no page under specs/"])

    def test_status_lists_feature_page_warnings_when_nothing_changed(self):
        self.adopt_specs_with_a_ticket_on_no_page()
        self.ci("prepare")
        self.ci("conclude")
        self.assertEqual(self.status()["status"], "no_change")
        self.assertEqual(self.status()["spec_warnings"], ["tasks/ABC-1: on no page under specs/"])

    def test_ignore_file_added_beside_an_existing_task_prompt_fails(self):
        self.write(self.wiki / "TASK-WORKFLOW-PROMPT.md", "prompt\n")
        self.wgit("add", ".")
        self.wgit("commit", "-qm", "prompt")
        self.change_source()
        self.ci("prepare")
        self.write(self.wiki / "tasks/.gitignore", "*.png\n")
        self.result()
        self.ci("conclude", expected=1)
        self.assertIn("tasks/.gitignore", self.status()["reason"])

    def test_preexisting_change_outside_the_map_is_tolerated(self):
        self.write(self.wiki / "tasks/001/PLAN.md", "draft\n")
        self.change_source()
        self.ci("prepare")
        self.result()
        self.ci("conclude")
        self.assertNotIn("tasks/001/PLAN.md", self.status()["pages"])

    def test_source_edit_fails(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.repo / "src/old/file.ts", "export const version = 3;\n")
        self.result()
        self.ci("conclude", expected=1)
        self.assertIn("source checkout changed", self.status()["reason"])

    def test_dirty_map_refuses_to_start(self):
        self.write(self.agents / "areas/old.md", MARKER + "# Edited by hand\n")
        self.ci("prepare", expected=1)
        self.assertIn("uncommitted", self.status()["reason"])

    def test_model_stop_reason_is_reported(self):
        self.change_source()
        self.ci("prepare")
        (self.work / "claude.json").write_text(json.dumps(
            {"type": "result", "subtype": "error_max_budget_usd", "total_cost_usd": 2.01, "num_turns": 40}))
        self.ci("conclude", expected=1)
        status = self.status()
        self.assertIn("error_max_budget_usd", status["reason"])
        self.assertEqual(status["model"]["total_cost_usd"], 2.01)


    def test_citing_a_generated_file_does_not_block_finalize(self):
        self.write(self.repo / "src/old/types.d.ts", "export type V = 1;\n")
        self.git("add", ".")
        self.git("commit", "-qm", "types")
        self.ci("prepare")
        self.write(self.agents / "areas/old.md", MARKER + "# Old\nTypes live in `app/src/old/types.d.ts`.\n")
        self.result(pages=["areas/old.md"])
        self.ci("conclude")
        self.assertEqual(self.status()["status"], "updated")

    def cut_short(self, name, subtype):
        self.change_source()
        self.ci("prepare")
        self.write(self.agents / "areas/old.md", MARKER + "# Old\nHalf an edit.\n")
        self.result()
        (self.work / "claude.json").write_text(json.dumps({"subtype": "success"}))
        (self.work / name).write_text(json.dumps({"subtype": subtype}))
        self.ci("conclude", expected=1)
        self.assertIn(subtype, self.status()["reason"])
        self.assertEqual(json.loads((self.agents / ".state.json").read_text())["repos"]["app"]["sha"], self.sha)

    def test_update_cut_short_after_writing_its_result_publishes_nothing(self):
        self.cut_short("claude.json", "error_max_turns")

    def test_repair_pass_cut_short_publishes_nothing(self):
        self.cut_short("claude-repair-1.json", "error_max_budget_usd")

    def test_prepare_writes_the_diff_for_the_model(self):
        self.change_source()
        self.ci("prepare")
        diff = Path(self.plan()["diffs"]["app"]).read_text()
        self.assertIn("+export const version = 2;", diff)
        self.assertIn("changes-app.diff", (self.work / "brief.md").read_text())

    def test_brief_says_when_the_diff_was_cut(self):
        self.change_source()
        self.ci("prepare")
        self.assertNotIn("(cut:", (self.work / "brief.md").read_text())
        self.assertEqual(self.plan()["diffs_cut"], {})
        self.write(self.repo / "src/old/big.ts", "\n".join(f"export const v{i} = {i};" for i in range(30000)) + "\n")
        self.git("add", ".")
        self.git("commit", "-qm", "large change")
        self.ci("prepare")
        plan = self.plan()
        self.assertEqual(Path(plan["diffs"]["app"]).stat().st_size, 400_000)
        self.assertGreater(plan["diffs_cut"]["app"], 400_000)
        self.assertIn("changes-app.diff` (cut: holds the first 400 KB of", (self.work / "brief.md").read_text())

    def test_model_api_error_is_named(self):
        self.change_source()
        self.ci("prepare")
        (self.work / "claude.json").write_text(json.dumps(
            {"type": "result", "subtype": "success", "is_error": True, "result": "Invalid API key · Fix external API key"}))
        self.ci("conclude", expected=1)
        self.assertIn("Invalid API key", self.status()["reason"])

    def test_repair_pass_cost_is_added(self):
        self.change_source()
        self.ci("prepare")
        self.write(self.agents / "areas/old.md", MARKER + "# Old\nVersion two.\n")
        self.result()
        (self.work / "claude.json").write_text(json.dumps({"subtype": "success", "total_cost_usd": 0.2, "num_turns": 20}))
        (self.work / "claude-repair-1.json").write_text(json.dumps({"subtype": "success", "total_cost_usd": 0.05, "num_turns": 4}))
        self.ci("conclude")
        model = self.status()["model"]
        self.assertTrue(model["repair_pass"])
        self.assertAlmostEqual(model["total_cost_usd"], 0.25)
        self.assertEqual(model["num_turns"], 24)


if __name__ == "__main__":
    unittest.main()
