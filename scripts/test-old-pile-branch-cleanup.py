#!/usr/bin/env python3
"""The old-pile manifest names exactly the 35 closed #278-#331 branches, and nothing else."""
import importlib.util
import json
import re
from pathlib import Path
from unittest import TestCase, main

ROOT=Path(__file__).resolve().parent.parent
MANIFEST=ROOT/"docs/archive/development/BRANCH-CLEANUP-20261129.json"
NOTE=ROOT/"docs/archive/development/OLD-PILE-CLEANUP-20261129.md"
KEEP_OPEN={"feature/territorial-compacts-profile-links-20261124","multimedia-index"}  # #392 and #401
spec=importlib.util.spec_from_file_location("manifest_cleanup",ROOT/"scripts/reviewed-branch-cleanup-manifest.py")
cleanup=importlib.util.module_from_spec(spec)
spec.loader.exec_module(cleanup)

class OldPileManifest(TestCase):
    def setUp(self):
        self.data=json.loads(MANIFEST.read_text())
        self.repo=self.data["repository"]
        self.all={}
        for number in (13,14):
            self.all.update(cleanup.load_batch(MANIFEST,number,self.repo))

    def test_thirty_five_branches_in_two_batches(self):
        self.assertEqual([b["number"] for b in self.data["batches"]],[13,14])
        self.assertEqual(len(self.all),35)

    def test_no_permanent_or_open_pr_branch(self):
        self.assertFalse(set(self.all)&{"main","archive/legacy-project-material"})
        self.assertFalse(set(self.all)&KEEP_OPEN)

    def test_tips_match_the_preservation_note(self):
        note=NOTE.read_text()
        for name,sha in self.all.items():
            self.assertIn(f"`{name}` | `{sha[:12]}`",note,name)

    def test_workflow_requires_matching_confirmation(self):
        workflow=(ROOT/".github/workflows/reviewed-branch-cleanup-old-pile.yml").read_text()
        self.assertIn("default: preview",workflow)
        self.assertEqual(sorted(set(re.findall(r"DELETE-BATCH-\d+",workflow))),["DELETE-BATCH-13","DELETE-BATCH-14"])

if __name__=="__main__": main()
