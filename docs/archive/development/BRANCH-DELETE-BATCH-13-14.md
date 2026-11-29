# Branch cleanup — Batches 13 and 14 (the old pile)

2026-11-29. After John cleared the old pile, the 35 pull requests #278 to #331 were closed and their commits preserved on `main` (history-only merge in #433, merge commit `36f5711aaa797b0f737ececff71d486a3199da87`). This batch removes their now-redundant branch names. The frozen tips are in [BRANCH-CLEANUP-20261129.json](BRANCH-CLEANUP-20261129.json): 20 in batch 13, 15 in batch 14.

## Gates (Batch 12's, unchanged)
Run through `scripts/reviewed-branch-cleanup-manifest.py`: the archive ref must be unmoved; each branch must still be at its frozen SHA; none may be attached to an open PR or protected; each tip must already be reachable from `main` or the archive branch; all deletions in a batch go in one atomic `git push` with a lease on every SHA. `preview` is the default and changes nothing.

## External dependency review (done Nov 29)
- Vercel: no domain is bound to a git branch (6 domains, all `gitBranch: null`) and the project has no custom environments.
- Repository: no workflow, script, config or API file mentions any of the 35 branch names.
- Open PRs #392 and #401 use other branches and are not in the manifest; a test enforces this.
- Dry run: both batches pass `preview` against live GitHub (all 35 verified, no refs changed).

## To run (owner, from GitHub Actions)
1. Merge this PR.
2. Actions > "Reviewed branch cleanup — old pile" > Run workflow on `main`: batch 13, `preview`. Expect 20 VERIFIED lines.
3. Run again: batch 13, `DELETE-BATCH-13`.
4. Repeat for batch 14 (15 branches) with `DELETE-BATCH-14`.
Merging this PR deletes nothing.
