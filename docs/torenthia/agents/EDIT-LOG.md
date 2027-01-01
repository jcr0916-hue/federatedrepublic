# Edit log

How much the Central Editor changed each desk piece before it was published. Each row compares the desk's filed story with the published story, word by word (the draft's notes ledger and the page markup are left out). **Separate edits** counts unbroken runs of changed words; **Changed** is the share of words that differ (0% = published as filed). It measures size, not importance: one swapped name can matter more than a cut paragraph, and the notes in each desk's `NOTES.md` say why.

Add a row for every desk story at publication:

```
node scripts/newsroom-edits.mjs --log <draft file> <published html> "news NNN · desk · title"
```

The draft is the inbox submission (its JSON, or the story text saved to a file). Records batches are not logged here; their notes list the cuts.

| Piece | Draft words | Published words | Cut | Added | Separate edits | Changed |
|---|---:|---:|---:|---:|---:|---:|
| news 139 · Korda · The Winter Service Ledger | 647 | 649 | 19 | 21 | 21 | 3% |
| news 140 · Federal · What Accurate Enough Costs | 547 | 561 | 115 | 129 | 49 | 22% |
| news 141 · Federal backlog · The Tables Before the Ledger | 633 | 570 | 171 | 108 | 60 | 23% |
| news 142 · Morantine · Field Sheets and Floodwater | 586 | 565 | 217 | 196 | 103 | 36% |
| news 143 · Caldenmere · The Crane Operator and the Canvas Bag | 608 | 600 | 21 | 13 | 11 | 3% |
| news 144 · Partisan Media · Put the Ledger Before the Referendum | 777 | 697 | 108 | 28 | 18 | 9% |

**Week 1 (Nov 16–22, 2026):** six stories, none published as filed. Changed share ran from 3% to 36% (median 16%). The lightest, news 139 and 143, kept almost every sentence: 139 got a rename (Droven to Brask) and one adverb, 143 five wording fixes (authority, "certified/set," the source of the §8.4 allocation, "in the Caldenmere Registry," a byline) and a cut sentence. The heaviest, news 142, had a renamed character (every mention counts), three corrected claims, cut lines and reworded dialogue. A rename or a byline can move this number or not move it at all (a byline sits outside the story text), so read it as a size, with the notes beside it for the substance. Drafts are the inbox versions; if a desk later revised and resubmitted, the first version is the one measured.
| news 145 · Korda · The Written Criteria | 428 | 401 | 27 | 0 | 5 | 3% |
| news 146 · Solara · The Island Side of the Two-Sailing Week | 548 | 455 | 128 | 35 | 17 | 16% |
| news 147 · Rhovane · A Fence Below the High-Water Mark | 607 | 579 | 40 | 12 | 12 | 4% |
| Pree dispatch entry 2 · Selvane · The Filing Seat | 291 | 298 | 44 | 51 | 20 | 16% |
| news 148 · Kelvant · Who Can Say Yes for Kelvant? | 708 | 607 | 126 | 25 | 21 | 12% |
| news 149 · Partisan Media · The Quiet Is the Problem | 734 | 740 | 65 | 71 | 28 | 9% |
| news 150 · federal · A Worksheet With Four Names, and No Order | 464 | 374 | 126 | 36 | 29 | 19% |
| news 151 · Korda · Waiting for the Other Shore to Name a Voice | 469 | 436 | 97 | 64 | 29 | 18% |
| news 152 · Norvane · The Ledger and the Ridge, Kept Apart at Ostel Bay | 482 | 426 | 140 | 84 | 44 | 25% |
| news 153 · Partisan Media · A Ballot Should Not Carry a Résumé | 712 | 694 | 27 | 9 | 4 | 3% |
| news 154 · Verdmont · The High Pass and the First Ballot Question | 467 | 485 | 83 | 101 | 43 | 19% |
| news 155 · Partisan Media · What Can a Federal Member Promise a Territory? | 724 | 670 | 63 | 9 | 12 | 5% |
| news 156 · Morantine · A Clinic Freezer, Long Pending in Tessom | 547 | 516 | 50 | 19 | 16 | 7% |
| news 157 · partisan-media · The Rumor Running Through Verentum | 681 | 645 | 84 | 48 | 18 | 10% |
| news 158 · public-opinion · Torenthia Index, Year 14 Month 3 | 1059 | 643 | 492 | 76 | 68 | 33% |
| news 159 · Partisan Media · The Draw Is Done. The Campaign Is Not. | 523 | 509 | 36 | 22 | 19 | 6% |
| news 164 · korda · The Correction Window Closes; Korda Keeps Its Tables Local | 431 | 425 | 32 | 26 | 18 | 7% |
| news 165 · Partisan Media · A Name, and Now a Public Question | 697 | 627 | 103 | 33 | 18 | 10% |
| news 166 · korda · The Delegates' Work, Whatever Happened in the Corridors | 628 | 645 | 106 | 123 | 41 | 18% |
| news 167 · morantine · The Floor the Committee Put Under the Queue | 417 | 388 | 83 | 54 | 26 | 17% |
| news 168 · korda · The Question at the Dock | 478 | 391 | 161 | 74 | 49 | 27% |
