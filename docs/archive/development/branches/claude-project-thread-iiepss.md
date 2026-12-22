# Branch handoff: picture queue round 3, second batch (P-051 to P-081), December 22, 2026

- **PR:** #605
- **Branch:** `claude/project-thread-iiepss`
- **Purpose:** add the picture agent's portraits for queue P-051 to P-081 to the site.

## Shipped
- `images/` masters and 400px `-face.webp` crops for 31 people: the Morantine, Arvane, Solara, Rhovane, Kelvant, Varek and Selvane residents and officials, the regional and Torenthian reporters, and Adel Weyland.
- `_data/worldRegistry.json`: `chart.portrait` for all 31. Pronouns locked from the portraits for the 18 people whose published text uses none; pronouns already recorded from published text for Rin Corliss, Sela Hart, Mara Drennan and Reva Hallin are now locked.
- Trackers: look-sheets in `02-characters.md`, queue rows done in `PICTURE-QUEUE.md`, generated `KNOWN-NAMES.md` and image inventory.

## Checks run
- build, check:assets, check:world-registry, test:world-registry, test:assets, test:sites, test:world-names, test:world: all pass.

## Remaining
- Round 3 still has P-082 to P-088 (founding generation) and the places P-089 to P-092. The ballot portraits P-093 to P-118 come first (ballot page live January 4).
- Two pairs look alike at thumbnail size: Rin Corliss and Maren Dael, Hesper Dunmore and Yena Corran. John (2026-12-22) asked for one of each pair to be redone after the ballot portraits: Maren Dael (P-119) and Yena Corran (P-120). The current pictures stay up until the redos arrive.
- The queue lines for Maren Vey, Mira Kael and Sanne Korbas mentioned a notebook; the pictures have none. Accepted as is.

## Branch disposition
Pending: deleted by the rolling cleanup after merge.
