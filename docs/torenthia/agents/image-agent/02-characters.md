# 02 Characters: look-sheets for people who already have a portrait

Training file for the Torenthia picture agent.

## How to use this file

1. Find the person by name. The role and pronouns come from the cast registry (`_data/worldRegistry.json`). If the registry records no pronouns, the entry says so; use "the person" and match the existing portrait, and do not state a gender in captions.
2. Copy the **Prompt block** into the image prompt **word for word**. Add the pose, framing and background lines from the recipe file. Never drop or reword the block; the block is what keeps the face the same from one picture to the next.
3. Everything in a block was read from the person's existing portrait file in `images/`. The portraits are the source of truth. If a new picture does not look like the portrait, regenerate.
4. If the person is not in this file, do not invent a look. Ask the editor.
5. After generating, compare the eyes, hair color and mouth with the portrait. A new picture that drifts on any of them is a miss; regenerate. If a block keeps missing the same trait, tell the editor so the trait can be added to the block.

Ages are the apparent age in the portrait ("appears about"), not canon. Canon does not fix ages or ethnicity for anyone here. Do not add either to a caption.

---

## Federal officials and candidates

### Elin Thoss — Civic Consul (since Year 13, Month 9)
Registry pronouns: she. Portrait: `Elin-Thoss.png` (also `Elin-Thoss-Press-Conference.png`, not described here; check it before making a press-style picture. Since 2026-12-01 its podium front is plain wood: the old seal was removed, and no seal should be added to podiums unless it is the current seal).
**Prompt block:** a woman who appears in her fifties, gray-streaked brown hair pulled back from her face, pale skin, light eyes, calm and level expression, wearing a gray tweed jacket over a taupe knit top, plain light gray studio backdrop.

### Casimir Rehn — outgoing Legat Consul
Registry pronouns: he. Portrait: `casimir-rehn.png`. Note: the portrait shows a dark formal uniform with ribbons and shoulder boards. That uniform is not established anywhere in the record. Use it for this person if asked for a matching portrait; do not extend it to other officials.
**Prompt block:** a man who appears about sixty, short graying dark hair, light eyes, composed serious expression, wearing a dark formal uniform jacket with a white collared shirt, dark tie, shoulder boards and a small row of ribbons, dark slate studio backdrop.

### Ines Carrow — Director of Foreign Affairs; Legat Consul candidate
Registry pronouns: she. Portrait: `Ines-Carrow.png`. Established office is Director of Foreign Affairs (never "intelligence director").
**Prompt block:** a woman who appears in her forties or fifties, sleek chin-length black bob with a clean line, pale skin, direct level gaze, wearing a dark blazer over a dark top, hands folded on a wooden table in front of her, plain light gray backdrop.

### Seren Mak — Rhovane-based Assembly member; Legat Consul candidate
Registry pronouns: she. Portrait: `Seren-Mak.png`.
**Prompt block:** a woman who appears in her forties, dark skin, glossy shoulder-length dark hair in a neat bob with a thin braid at the side, small gold earrings, composed serious expression, wearing a teal blazer over a matching teal top with a small lapel pin, plain gray backdrop.

### Tobias Vael — Varek and northern-Harren voice; Legat Consul candidate
Registry pronouns: he. Portrait: `Tobias-Vael.png`.
**Prompt block:** a man who appears in his fifties or sixties, short gray hair, weathered lined face, direct unsmiling gaze, wearing a navy crew-neck sweater over a plaid collared shirt, plain light gray backdrop.

### Pell Sandris — Legat Consul candidate
Registry pronouns: he. Portrait: `Pell-Sandris.png`. Never "Jorin Sandris".
**Prompt block:** a man who appears in his thirties or forties, dark tousled hair, short dark beard, steady serious expression, wearing a navy blazer over a pale blue open-collar shirt, dark slate studio backdrop.

### Aldous Fenn — Caldenmere senator
Registry pronouns: he. Portrait: `Aldous-Fenn.png`. Unrelated to the journalist Aleth Fenn.
**Prompt block:** a man who appears in his sixties or seventies, swept-back dark hair graying at the sides, tan skin, deep-set eyes, composed and self-assured expression, wearing a navy suit, white shirt, navy tie with a small gold anchor pattern and a white pocket square, plain warm beige backdrop.

### Dessa Orin — Korda Assembly delegate
Registry pronouns: she. Portrait: `Dessa-Orin.png`.
**Prompt block:** a woman who appears in her forties or fifties, dark hair pulled back, tan skin, level serious gaze, wearing a charcoal blazer over a navy t-shirt, seated on a plain chair with her arms crossed, plain warm gray backdrop.

### Jalen Mire — Korda delegate, lake-corridor district
Registry pronouns: he. Portrait: `Jalen-Mire.png` (queue P-001, added 2026-12-15).
**Prompt block:** a Black man who appears in his late thirties or forties, close-cropped black hair, short dark beard and mustache, dark brown eyes, calm level gaze with a faint closed-mouth smile, wearing an olive-green field jacket open over a light blue chambray shirt with an open collar, plain cool gray backdrop.

### Tomas Rell — Korda delegate, inland agricultural district
Registry pronouns: he. Portrait: `Tomas-Rell.png` (queue P-002, added 2026-12-15).
**Prompt block:** a white man who appears in his early sixties, weathered and lined face with ruddy skin, unruly short gray hair, short gray beard, pale blue eyes, steady direct gaze, wearing an oatmeal crew-neck wool sweater over a faded blue work shirt, plain warm gray backdrop.

### Sorene Vell — Korda Territorial Assembly member, southern lakefront
Registry pronouns: she (locked 2026-12-16; matches published text). Portrait: `Sorene-Vell.png` (queue P-026, added 2026-12-16).
**Prompt block:** a white woman who appears in her early forties, thick wavy auburn hair to the shoulders, freckles, gray-green eyes, level direct gaze, wearing an olive-green hooded rain jacket half-zipped over a gray t-shirt, plain neutral gray backdrop.

### Marit Hosk — Assembly Speaker
Registry pronouns: she. Portrait: `Marit-Hosk.png` (queue P-006, added 2026-12-15).
**Prompt block:** a white woman who appears in her late fifties or sixties, chin-length silver-gray bob parted at the side, light blue eyes, composed level gaze with a faint closed-mouth smile, wearing a charcoal suit jacket over a plain white top with a very fine silver necklace, plain neutral gray backdrop.

### Lucan Brandt — Senate Speaker
Registry pronouns: he. Portrait: `Lucan-Brandt.png` (queue P-007, added 2026-12-15).
**Prompt block:** a Black man who appears in his mid sixties, short close-cropped gray hair, trimmed full gray beard and mustache, dark brown eyes, serious steady gaze, wearing a dark charcoal suit, white shirt and a deep burgundy tie, plain dark slate backdrop.

---

### Nadia Sorrel — former Civic Consul (until Year 13, Month 9)
Registry pronouns: she (locked 2026-12-17 from the portrait). Portrait: `Nadia-Sorrel.png` (deleted in PR #437 before she was registered; restored from git 2026-12-17).
**Prompt block:** a woman who appears in her mid fifties, shoulder-length dark brown hair worn loose with a side part, warm olive skin, brown eyes, faint composed smile, small pearl drop earrings and a fine pendant necklace, wearing a navy blazer over a white V-neck blouse, dark charcoal mottled backdrop.

### Halden Rews — Minister for Territorial Infrastructure
Registry pronouns: he (locked 2026-12-17 from the portrait). Portrait: `Halden-Rews.png` (deleted in PR #437 before he was registered; restored from git 2026-12-17). Of Korda.
**Prompt block:** a man who appears in his early fifties, short dark brown hair graying at the temples and receding slightly, fair skin, hazel eyes, serious level gaze with a closed mouth, wearing a navy suit, pale blue shirt and a dark navy pin-dot tie, plain light warm gray backdrop.

## Monitors and judiciary

### Reya Solt — Executive Monitor
Registry pronouns: she (locked 2026-12-04). The portrait shows a woman. Portrait: `Reya-Solt.png`.
**Prompt block:** a woman who appears in her forties, dark shoulder-length wavy hair with warm highlights, brown eyes, calm direct expression, wearing a dark blazer over a white blouse, dark slate studio backdrop.

### Aldric Feyn — Legislative Monitor
Registry pronouns: not recorded. The portrait shows a man. Portrait: `Aldric-Feyn.png`. Not the same person as Aldous Fenn.
**Prompt block:** a man who appears in his fifties or sixties, short gray hair, dark rectangular glasses, thoughtful expression, face turned slightly to one side, wearing a navy blazer over a pale blue open-collar shirt, dark slate studio backdrop.

### Kessa Vray — Judicial Monitor
Registry pronouns: she. Portrait: `Kessa-Vray.png`.
**Prompt block:** a woman who appears in her forties, dark curly hair pinned up, warm brown skin, calm direct gaze, wearing a navy blazer over a cream blouse, plain warm beige backdrop.

### Herbert Sole — retired Selvane federal appellate judge; counsel for corridor petitioners
Registry pronouns: he. Portrait: `Herbert-Sole.png`. A future Supreme Court nomination is an internal intention and must not be hinted at in any picture.
**Prompt block:** a man who appears in his seventies, swept-back silver-gray hair, gray mustache, lined face, gentle knowing half-smile, wearing a dark jacket over a gray vest and gray shirt with a loosened gray tie, plain warm beige backdrop, face turned slightly.

### Edda Marsh — career public auditor; the Speakers' joint nominee for Executive Monitor
Registry pronouns: she. Portrait: `Edda-Marsh.png` (queue P-008, added 2026-12-15). On Who's Who since her nomination record (M08) published (PR #584, 2026-12-18).
**Prompt block:** a woman of North African or Middle Eastern appearance who appears in her mid fifties, graying dark curly hair loosely pinned back with a few loose strands, thin rimless reading glasses, light olive skin, quiet direct gaze with a slight closed-mouth smile, wearing a dark green knit cardigan over a cream blouse, plain warm gray backdrop.

### The Supreme Court bench
All nine justices have portraits (added 2026-12-01). Group picture: `Supreme-Court-Bench.png` (1536x1024, all nine). Published pages call the associate justices by surname only.

### Ola Vrentis — Supreme Court justice; wrote the Corindal and Korda majorities
Registry pronouns: she. Portrait: `Ola-Vrentis.png`.
**Prompt block:** a woman who appears in her late sixties, short cropped silver-white curly hair, dark brown skin, small earrings, composed slight smile, wearing a black blazer over a charcoal turtleneck, plain gray studio backdrop.

### Pael Doran — Supreme Court justice; threshold-first dissenter
Registry pronouns: he. Portrait: `Pael-Doran.png`.
**Prompt block:** a man who appears in his fifties, short dark hair graying at the temples, light olive skin, serious level gaze, wearing a charcoal suit, white shirt and burgundy tie, plain gray studio backdrop.

### Desmond Careth — Supreme Court justice; joined Doran in both dissents
Registry pronouns: he. Portrait: `Desmond-Careth.png`.
**Prompt block:** a man who appears in his seventies, short white hair and a full white beard, dark brown skin, round tortoiseshell glasses, calm serious expression, wearing a black suit, white shirt and dark gray tie, warm tan backdrop.

### Thea Norven — Supreme Court justice; switched sides between Corindal and Korda (no published explanation)
Registry pronouns: she. Portrait: `Thea-Norven.png`.
**Prompt block:** a woman who appears in her fifties, shoulder-length black hair with gray strands, light skin, dark eyes, steady neutral expression, wearing a navy blazer over an open-collared white shirt, pale gray backdrop.

### Matthis Aldren — Supreme Court justice; joined Vrentis in both
Registry pronouns: he. Portrait: `Matthis-Aldren.png`.
**Prompt block:** a man who appears in his fifties, short dark hair, dark brown skin, trimmed mustache, firm expression, wearing a charcoal jacket over an open-collared light blue shirt, light gray backdrop.

### Sabine Corse — Supreme Court justice; joined Vrentis in both
Registry pronouns: she. Portrait: `Sabine-Corse.png`.
**Prompt block:** a woman who appears in her sixties, shoulder-length curly gray hair, pale skin, light eyes, faint smile, wearing a navy blazer over a gray turtleneck, dark slate backdrop.

### Rafe Halvath — Supreme Court justice; joined Vrentis in both
Registry pronouns: he. Portrait: `Rafe-Halvath.png`.
**Prompt block:** a man who appears in his seventies, balding with short white hair at the sides, pale ruddy skin, stern expression, wearing a brown tweed jacket, white shirt and dark green tie, taupe backdrop.

### Noor Imen — Supreme Court justice; joined Vrentis in both
Registry pronouns: she. Portrait: `Noor-Imen.png`.
**Prompt block:** a woman who appears in her late forties or fifties, dark hair pulled back, medium-brown skin, thin-framed glasses, composed expression, wearing a black jacket over a white blouse, warm taupe backdrop.

### Idris Mevra — Supreme Court justice; joined Vrentis in both
Registry pronouns: he. Portrait: `Idris-Mevra.png`.
**Prompt block:** a man who appears in his forties, short curly dark hair, medium-brown skin, short beard stubble, serious expression, wearing a black jacket over an open-collared white shirt, plain gray backdrop.

---

## State officials

### Elian Rusk — Governor of Kelvant
Registry pronouns: he. Portrait: `Elian-Rusk.png` (queue P-010, added 2026-12-15).
**Prompt block:** an East Asian man who appears in his late fifties or sixties, short swept-back black hair graying at the sides, thin rimless glasses, serious composed gaze, wearing a navy suit, white shirt and a dark teal tie, plain dark slate backdrop.

### Hollis Grant — Lieutenant Governor of Kelvant
Registry pronouns: he. Portrait: `Hollis-Grant.png` (queue P-009, added 2026-12-15).
**Prompt block:** a white man who appears in his early forties, short wavy brown hair swept back, clean-shaven, blue-gray eyes, confident direct gaze with a faint smile, wearing a navy suit jacket over a white open-collar shirt with no tie, plain neutral gray backdrop.

### Rilla Wexler — Kelvant State senator, Rhondel district
Registry pronouns: she. Portrait: `Rilla-Wexler.png` (queue P-005, added 2026-12-15).
**Prompt block:** a Latina woman who appears in her early fifties, dark brown hair streaked with gray pulled back loosely, small pearl stud earrings, warm brown eyes, composed direct gaze with a faint closed-mouth smile, wearing a navy blazer over a cream top, plain neutral gray backdrop.

### Adela Renn — Governor of Selvane
Registry pronouns: she (locked 2026-12-15 from the portrait). Portrait: `Adela-Renn.png` (queue P-011, added 2026-12-15).
**Prompt block:** a Black woman who appears in her mid sixties, short natural gray hair, dark brown eyes, calm assured gaze with a slight closed-mouth smile, wearing a deep green blazer over a cream top, plain warm gray backdrop.

### Farren Kells — Deputy Governor of Selvane
Registry pronouns: he (locked 2026-12-15 from the portrait). Portrait: `Farren-Kells.png` (queue P-012, added 2026-12-15).
**Prompt block:** a Latino man who appears in his mid forties, thick dark wavy hair worn a little long, light stubble with a short mustache, dark brown eyes, relaxed direct gaze with a faint closed-mouth smile, wearing a charcoal gray suit jacket over a pale open-collar shirt with no tie, plain light gray backdrop.

### Leren Voss — Chief Administrator of Selvane
Registry pronouns: she (locked 2026-12-15 from the portrait). Portrait: `Leren-Voss.png` (queue P-013, added 2026-12-15). Not Dara Voss (no relation); keep the faces distinct.
**Prompt block:** a Southeast Asian woman who appears in her late thirties or early forties, black hair pulled back in a low bun, dark brown eyes, calm reserved expression with a faint closed-mouth smile, wearing a plain black blazer over a white crew-neck top, plain neutral gray backdrop.

### Dannick Rove — former Corindal State senator, Halvard County
Registry pronouns: he (locked 2026-12-16 from the portrait). Portrait: `Dannick-Rove.png` (queue P-027, added 2026-12-16).
**Prompt block:** a white man who appears about seventy, bald with a fringe of short white hair, pale blue eyes, deeply lined face, stern composed gaze, wearing a brown herringbone tweed jacket, cream shirt and a dark green knit tie, plain warm gray backdrop.

### Brea Callen — former Corindal State senator, Thornwood County
Registry pronouns: she (locked 2026-12-16 from the portrait). Portrait: `Brea-Callen.png` (queue P-028, added 2026-12-16).
**Prompt block:** a Black woman who appears in her late sixties, short curly silver-white hair with reading glasses pushed up on her head, small pearl earrings, warm brown eyes, kind direct gaze with a gentle smile, wearing a burgundy cardigan over a cream blouse with a Peter Pan collar, plain warm gray backdrop.

### Selda Wren — former Corindal State senator, Brackett County
Registry pronouns: she (locked 2026-12-16 from the portrait). Portrait: `Selda-Wren.png` (queue P-029, added 2026-12-16). A generation younger than Rove and Callen.
**Prompt block:** a South Asian woman who appears in her mid forties, long black hair with a few gray strands in a single side braid over her shoulder, dark brown eyes, composed direct gaze with a faint closed-mouth smile, wearing a black blazer over a deep teal top, plain neutral gray backdrop.

### Selda Marr — Governor of Caldenmere in Year 9 (historical)
Registry pronouns: she. Portrait: `Selda-Marr.png` (queue P-033, added 2026-12-18). Unrelated to Selda Wren and Brea Callen; keep the faces distinct.
**Prompt block:** a Black woman who appears in her late fifties, shoulder-length gray locs with darker roots, dark brown eyes, composed direct gaze with a faint closed-mouth smile, small gold stud earrings, wearing a deep plum jacket over a black top, plain neutral gray backdrop.

### Oren Halvek — Governor of Corindal in Year 10 (historical)
Registry pronouns: he. Portrait: `Oren-Halvek.png` (queue P-034, added 2026-12-18). Clearly a different man from Dannick Rove.
**Prompt block:** a white man who appears in his mid sixties, thinning white hair combed back, round wire-rimmed glasses, light blue eyes, ruddy complexion, steady serious gaze, wearing a gray suit, white shirt and a burgundy tie, plain warm gray backdrop.

### Aric Vane — Governor of Harren in Year 11 (historical)
Registry pronouns: he. Portrait: `Aric-Vane.png` (queue P-040, replaced 2026-12-18; the earlier P-035 face looked too much like a real politician and is gone). Keep him distinct from Elian Rusk and from any real public figure.
**Prompt block:** a Southeast Asian man who appears in his early fifties, short black hair swept back and graying at the temples, a short neat salt-and-pepper beard and mustache, dark brown eyes, steady direct gaze with a faint closed-mouth smile, wearing a charcoal suit, a light blue shirt and a dark green tie, plain warm gray backdrop.

---

## Press and broadcast

### Petra Vend — main political correspondent (straight reporting)
Registry pronouns: she. Portrait: `Petra-Vend.png`.
**Prompt block:** a woman who appears in her thirties or forties, dark curly hair pinned up, olive skin, alert direct expression, wearing a dark denim-style jacket over an olive shirt and cream vest, holding a small digital recorder in one hand and a spiral notebook with a pen in the other, plain light gray backdrop.

### Dara Voss — RNN institutional and analytical reporting
Registry pronouns: not recorded. The portrait shows a woman. Portrait: `Dara-Voss.png`. Voss moved from The Torenthian to RNN on purpose.
**Prompt block:** a woman who appears in her thirties or forties, long wavy dark brown hair, polished broadcast-ready look, slight confident smile, wearing a black blazer over a black top with a small lavalier microphone clipped at the neckline, neutral gray studio backdrop.

### Lenne Akar — procedural, factual local reporting
Registry pronouns: she. Portrait: `Lenne-Akar.png`.
**Prompt block:** a woman who appears in her fifties, dark skin, short layered black bob, small hoop earring and a thin gold necklace, head tilted slightly, faint warm smile, wearing a black blazer, plain gray backdrop.

### Corwin Hale — Orath and Dorven local angle
Registry pronouns: he. Portrait: `Corwin-Hale.png`.
**Prompt block:** a man who appears in his seventies, thin gray hair, wire-rimmed glasses pushed up on his forehead, deeply lined face, wry half-smile, wearing a green and blue plaid collared shirt with the sleeves rolled, plain warm gray backdrop.

### Mara Iset — Korda Press writer
Registry pronouns: she (locked 2026-12-15 from the portrait and her published profile). Portrait: `Mara-Iset.png` (queue P-003, added 2026-12-15).
**Prompt block:** an East Asian woman who appears in her thirties, straight shoulder-length black hair parted slightly off center, dark brown eyes, composed expression with a slight closed-mouth smile, wearing a black zip jacket over a plain white t-shirt with a white lanyard and a blank white badge, holding a black spiral notebook against her side, plain light gray backdrop.

### Aleth Fenn — northern correspondent, The Torenthian
Registry pronouns: he (locked 2026-12-15 from the portrait). Portrait: `Aleth-Fenn.png` (queue P-004, added 2026-12-15). No relation to Aldous Fenn; keep the two faces distinct.
**Prompt block:** a South Asian man who appears in his early thirties, short tousled black hair, short dark stubble beard and mustache, dark brown eyes, relaxed direct gaze with a slight smile, wearing a dark green hooded weatherproof jacket half-zipped over a gray t-shirt, plain dark slate backdrop.

### Renn Asdal — RNN anchor (The Asdal Report)
Registry pronouns: he (locked 2026-12-16 from the portrait). Portrait: `Renn-Asdal.png` (queue P-025, added 2026-12-16).
**Prompt block:** a Middle Eastern man who appears about forty, short dark hair graying slightly at the temples, neatly trimmed dark beard and mustache, dark brown eyes, confident direct gaze with a faint closed-mouth smile, wearing a navy suit, white shirt and a blue tie with a small lavalier microphone clipped to the tie, plain dark slate backdrop.

### Nella Rusk — opinion writer, The Torenthian
Registry pronouns: she (locked 2026-12-18 from the portrait). Portrait: `Nella-Rusk.png` (queue P-036, added 2026-12-18). Unrelated to Governor Elian Rusk.
**Prompt block:** a Latina woman who appears in her early thirties, shoulder-length curly dark brown hair, brown eyes, calm direct gaze with a slight closed-mouth smile, wearing a mustard cardigan over a black top, plain neutral gray backdrop.

### Halen Druse — opinion writer, The Verentum Review
Registry pronouns: he (locked 2026-12-18 from the portrait). Portrait: `Halen-Druse.png` (queue P-037, added 2026-12-18). Keep distinct from Elian Rusk and Halden Rews.
**Prompt block:** an East Asian man who appears in his early sixties, thick white hair swept back, no glasses, dark brown eyes, measured direct gaze, wearing a brown tweed blazer over an open-collar blue shirt, plain warm gray backdrop.

### Ilsa Varn — opinion writer, The Common Interest
Registry pronouns: she (locked 2026-12-18 from the portrait). Portrait: `Ilsa-Varn.png` (queue P-038, added 2026-12-18).
**Prompt block:** a white woman who appears in her late twenties, short dark brown tousled pixie cut, hazel-green eyes, small silver hoop earrings, cool direct gaze, wearing an olive bomber jacket over a black t-shirt, plain cool gray backdrop.

### Selden Marek — opinion writer, The Meridian Standard
Registry pronouns: he (locked 2026-12-18 from the portrait). Portrait: `Selden-Marek.png` (queue P-039, added 2026-12-18). Clearly a different look from Lucan Brandt.
**Prompt block:** a Black man who appears in his mid forties, shaved head, black rectangular-rimmed glasses, dark brown eyes, serious steady gaze, wearing a black turtleneck under a charcoal blazer, plain dark slate backdrop.

---

### Sela Breck — reporter, The Korda Press
Registry pronouns: she (locked 2026-12-20 from the portrait; her bylines use none). Portrait: `Sela-Breck.png` (queue P-049, added 2026-12-20).
**Prompt block:** an Indigenous woman who appears in her early forties, straight black hair just past the shoulders, dark brown eyes, calm level gaze, wearing a black zip rain shell over a black top, plain neutral gray backdrop. Distinct from Mara Iset, also of The Korda Press.

## Dispatch voices

### Maren Sollis — Corindal civics teacher
Registry pronouns: she. Portrait: `Maren-Sollis.png`. There is only one civics teacher; never invent another.
**Prompt block:** a woman who appears in her fifties, shoulder-length wavy medium-brown hair, dark skin with a few freckles, blue-gray eyes, dark rectangular glasses, steady kind expression with the mouth closed or barely parted, wearing a dark gray cardigan over a navy top with a small plain round silver pin, plain light warm-gray backdrop.
Test note (2026-11-29): the first regenerated version gave brown eyes, redder hair and a more open mouth. Eye color and the glasses frame are part of the face; the block now names them.

### Yelka Sarn — Morantine hardware and feed-store owner
Registry pronouns: not recorded. The portrait shows a woman. Portrait: `Yelka-Sarn.png`.
**Prompt block:** a woman who appears in her fifties, dark hair streaked with gray pulled back, weathered tan face, direct calm expression, wearing an olive corduroy work jacket over a blue chambray shirt, plain warm taupe backdrop.

---

### Neris Vann — Calden harbor pilot (Dispatch)
Registry pronouns: he (locked 2026-12-16 from the portrait). Portrait: `Neris-Vann.png` (queue P-030, added 2026-12-16).
**Prompt block:** a Pacific Islander man who appears in his early thirties, short thick curly black hair, dark brown eyes, sun-weathered skin, calm steady gaze, wearing a navy zip work jacket with a chest pocket and no insignia over a gray t-shirt, plain cool gray backdrop.

### Ottoline Pree — Weller County deputy registrar, Selvane (Dispatch)
Registry pronouns: she (locked 2026-12-16 from the portrait). Portrait: `Ottoline-Pree.png` (queue P-031, added 2026-12-16).
**Prompt block:** a white woman who appears in her late twenties, chin-length light brown hair, round thin-rimmed glasses, light freckles, friendly direct gaze with a slight smile, wearing a gray knit cardigan over a white t-shirt and a fine pendant necklace, plain neutral gray backdrop.

### Elian Brask — Korda inland market farmer
Registry pronouns: she (locked 2026-12-18 from the portrait; news 139 and 145 changed from "he" to match). Portrait: `Elian-Brask.png` (queue P-032, added 2026-12-18). Unrelated to Governor Elian Rusk.
**Prompt block:** an Indigenous woman who appears in her early fifties, long dark hair streaked with gray in a low braid over one shoulder, dark brown eyes, weathered sun-browned face, steady direct gaze, wearing a tan canvas work jacket over a red and navy plaid flannel shirt, plain warm gray backdrop.

### Bern Calloway — Korda inland grain operator, petition signer
Registry pronouns: he. Portrait: `Bern-Calloway.png` (queue P-041, added 2026-12-20).
**Prompt block:** a white man who appears in his late sixties, sunburned and deeply lined face, thin tousled gray hair, pale blue eyes, short white stubble, wearing a worn brown canvas chore coat over a faded denim shirt, plain mottled warm gray backdrop.

### Kalle Orris — Varenne Station dockhand, Korda
Registry pronouns: he (from published text). Portrait: `Kalle-Orris.png` (queue P-042, added 2026-12-20).
**Prompt block:** a Black man who appears in his early thirties, short twists under a black knit watch cap, short beard and mustache, dark brown eyes, steady direct gaze, wearing a black waterproof work jacket over a gray hoodie, plain cool gray backdrop.

### Vessa Tann — Upper Lake Road grader operator, Korda
Registry pronouns: she. Portrait: `Vessa-Tann.png` (queue P-043, added 2026-12-20).
**Prompt block:** a white woman who appears in her mid forties, straight blond hair tucked behind her ears, wind-reddened cheeks, blue eyes, wearing a dark insulated work jacket under a plain yellow-green high-visibility vest with no text, plain cool gray backdrop.

### Cael Nessen — stallholder at the Varenne Station ferry landing, Korda
Registry pronouns: he (locked 2026-12-20 from the portrait; news 158 uses none). Portrait: `Cael-Nessen.png` (queue P-044, added 2026-12-20).
**Prompt block:** a Southeast Asian man who appears in his late fifties, round face, short graying black hair, dark eyes, faint easy smile, wearing a black quilted vest over a red and gray plaid flannel shirt, plain warm gray backdrop.

### Brannoc Teel — warehouse clerk at North Freight Landing, Korda
Registry pronouns: he (locked 2026-12-20 from the portrait; news 160 uses none). Portrait: `Brannoc-Teel.png` (queue P-045, added 2026-12-20).
**Prompt block:** a South Asian man who appears in his late twenties, short dark wavy hair, full neatly trimmed black beard, dark brown eyes, wearing a gray fleece pullover, plain neutral gray backdrop.

### Imre Sallow — Upper Lake Road schoolteacher, Korda
Registry pronouns: he (locked 2026-12-20 from the portrait; news 160 uses none). Portrait: `Imre-Sallow.png` (queue P-046, added 2026-12-20).
**Prompt block:** a Middle Eastern man who appears in his late thirties, dark curly hair, thin dark-rimmed rectangular glasses, short dark beard and mustache, warm brown eyes, wearing a navy shawl-collar cardigan over a light blue collared shirt, plain warm gray backdrop.

### Wenna Rhule — net-mender on Korda's southern lakefront
Registry pronouns: she (locked 2026-12-20 from the portrait; news 161 uses none). Portrait: `Wenna-Rhule.png` (queue P-047, added 2026-12-20).
**Prompt block:** a Latina woman who appears in her early sixties, weathered lined face, dark hair heavily streaked with gray and tied back, dark brown eyes, wearing a thick cream cable-knit wool sweater, plain cool gray backdrop.

### Dov Kettering — grain-elevator operator in interior Korda
Registry pronouns: he (locked 2026-12-20 from the portrait; news 161 uses none). Portrait: `Dov-Kettering.png` (queue P-048, added 2026-12-20).
**Prompt block:** a Black man who appears in his mid fifties, shaved head, short gray beard and mustache, dark brown eyes, steady gaze, wearing a tan canvas barn coat over an olive work shirt, plain warm gray backdrop. Distinct from Jalen Mire.

### Brita Holt — director, Tessom Community Health Clinic, Morantine
Registry pronouns: she. Portrait: `Brita-Holt.png` (queue P-050, added 2026-12-20).
**Prompt block:** a white woman who appears in her late fifties, short ash-blond hair, tortoiseshell reading glasses pushed up on her head, blue eyes, small pearl earrings, wearing a navy cardigan over a white collared blouse with a blank white lanyard badge, plain warm gray backdrop.

## Removed portraits

Six portrait files were deleted from the library on the editor's direction (Nov 29, PR #437): the five that belonged to no registry entry (Halden Rews, Ivenne Casta, Nadia Sorrel, Renata Kell, Thomas Verel) and the file for the removed character Rosalind Kade. Halden Rews and Nadia Sorrel were registered on Dec 5 and their portraits were restored on Dec 17 (look-sheets above). Do not look for, describe or recreate the other four. **Rosalind Kade stays on the avoid list:** the name must never appear. The civics teacher is Maren Sollis.

## People with no portrait yet

Every other registry person (for example most local Dispatch voices off the Who's Who chart) has no portrait. A picture of one of them needs a description from the editor. When the editor supplies one, do the image, then give the finished prompt block in your return note so it can be added to this file. A line in the editor's picture queue (IDs like P-001) counts as that description and as approval to design the person.

### Queued for a first portrait (round 3, P-041 to P-088, added 2026-12-19)

P-041 to P-050 were made 2026-12-20; their look-sheets are above (Sela Breck under Press, the rest under Dispatch voices).

These Who's Who people have no portrait yet. Each has a queue line, which is the editor's description and approval to design them. The planned look below is a suggestion, not canon; once the portrait is made, replace the entry with a full look-sheet (prompt block read from the portrait) and move it to its group above. Published text describes none of these faces, so nothing here can contradict the record. Pronouns marked "picture decides" are recorded from the finished portrait.

- **Davin Albery** (P-051, `Davin-Albery.png`). Budget liaison in the territorial administration; Morantine. Registry pronouns: he. Planned look: Latino man, early 40s, short dark hair, neat mustache, light blue shirt and dark tie, no jacket, neutral gray backdrop.
- **Wynn Haddow** (P-052, `Wynn-Haddow.png`). Retired teacher in Tessom; Morantine. Registry pronouns: he. Planned look: Black man, early 70s, close-cropped white hair, short white beard, brown cardigan over a checked shirt, warm gray backdrop.
- **Tova Ferrin** (P-053, `Tova-Ferrin.png`). Survey coordinator in the territorial works office; Morantine. Registry pronouns: she. Planned look: East Asian woman, early 30s, hair in a ponytail, khaki field vest over a long-sleeve shirt, cool gray backdrop.
- **Nellis Dacre** (P-054, `Nellis-Dacre.png`). Reporter for The Tessom Chronicle; Morantine. Registry pronouns: none yet (picture decides). Planned look: white man, early 60s, wire-rimmed glasses, gray stubble, brown corduroy jacket, warm gray backdrop.
- **Rin Corliss** (P-055, `Rin-Corliss.png`). Runs a Westport chandlery supplying island-bound goods; Arvane. Registry pronouns: he. Planned look: white man, mid 40s, red-brown beard, navy fisherman's sweater, cool gray backdrop.
- **Sela Hart** (P-056, `Sela-Hart.png`). Clinic courier whose samples ride the Ostara–Westport ferry; Arvane. Registry pronouns: she. Planned look: Black woman, mid 20s, braids pulled back, padded courier jacket with no logo, neutral gray backdrop.
- **Mara Drennan** (P-057, `Mara-Drennan.png`). Westport resident with family in Ostara; Arvane. Registry pronouns: she. Planned look: South Asian woman, early 60s, silver-streaked hair in a bun, soft shawl over a sweater, warm gray backdrop.
- **Maren Vey** (P-058, `Maren-Vey.png`). Reporter for The Westport Ledger; Arvane. Registry pronouns: none yet (picture decides). Planned look: Middle Eastern woman, late 40s, dark wavy hair to the shoulders, olive blazer, holding a reporter's notebook, neutral gray backdrop.
- **Reva Hallin** (P-059, `Reva-Hallin.png`). Freight ledger clerk at an Ostara seafood exporter; Solara. Registry pronouns: she. Planned look: Pacific Islander woman, late 30s, long dark hair in a low ponytail, insulated vest over a work shirt, cool gray backdrop.
- **Janna Lorne** (P-060, `Janna-Lorne.png`). Reporter for The Ostara Register; Solara. Registry pronouns: none yet (picture decides). Planned look: white woman, early 50s, short gray-blond hair, navy rain jacket, cool slate backdrop.
- **Tove Merral** (P-061, `Tove-Merral.png`). Lendower resident suing over a shoreline fence; Rhovane. Registry pronouns: she. Planned look: white woman, mid 60s, short white hair, quilted green jacket, warm gray backdrop.
- **Hesper Dunmore** (P-062, `Hesper-Dunmore.png`). Lendower resident; Rhovane. Registry pronouns: he. Planned look: East Asian man, late 40s, short black hair graying at the sides, wool overshirt, cool gray backdrop.
- **Halle Rourke** (P-063, `Halle-Rourke.png`). Lakeshore resident of Lendower; Rhovane. Registry pronouns: none yet (picture decides). Planned look: Black woman, late 30s, natural hair cropped short, chunky knit sweater, cool gray backdrop.
- **Bren Aldane** (P-064, `Bren-Aldane.png`). Reporter for The Rhovane Post; Rhovane. Registry pronouns: none yet (picture decides). Planned look: South Asian man, mid 50s, glasses, gray mustache, dark quilted jacket, neutral gray backdrop.
- **Mael Tarrow** (P-065, `Mael-Tarrow.png`). State senator for a lakeshore border district; Kelvant. Registry pronouns: none yet (picture decides). Planned look: Indigenous man, early 60s, long gray hair tied back, dark suit, open collar, dark slate backdrop.
- **Olenna Orrow** (P-066, `Olenna-Orrow.png`). Lawyer in the Governor's office; Kelvant. Registry pronouns: she. Planned look: Black woman, early 40s, chin-length straight hair, charcoal suit, neutral gray backdrop.
- **Tannis Cobb** (P-067, `Tannis-Cobb.png`). Lawyer who advises the State Assembly; Kelvant. Registry pronouns: none yet (picture decides). Planned look: white man, late 50s, receding hair, tortoiseshell glasses, navy suit, warm gray backdrop.
- **Sora Iver** (P-068, `Sora-Iver.png`). County counsel for Lorvale County; Kelvant. Registry pronouns: she. Planned look: East Asian woman, early 50s, graying bob, gray blazer, cool gray backdrop.
- **Joran Pike** (P-069, `Joran-Pike.png`). Reporter for The Lakeland Gazette; Kelvant. Registry pronouns: none yet (picture decides). Planned look: Latino man, late 20s, short curly hair, light stubble, denim jacket over a hoodie, neutral gray backdrop.
- **Ysolde Hollin** (P-070, `Ysolde-Hollin.png`). City bus driver in Rhondel; Kelvant. Registry pronouns: none yet (picture decides). Planned look: woman of mixed background, mid 40s, curly hair pulled back, plain navy work sweater with no badge or text, cool gray backdrop.
- **Renn Alder** (P-071, `Renn-Alder.png`). Sellen County budget officer; Varek. Registry pronouns: he. Planned look: white man, early 50s, thinning brown hair, reading glasses on a cord, sweater vest over a shirt, warm gray backdrop.
- **Edric Marn** (P-072, `Edric-Marn.png`). Sellen County councillor; Varek. Registry pronouns: none yet (picture decides). Planned look: Southeast Asian man, mid 60s, gray hair combed back, sport coat, no tie, neutral gray backdrop.
- **Talia Serr** (P-073, `Talia-Serr.png`). Sellen County road-maintenance supervisor; Varek. Registry pronouns: she. Planned look: Indigenous woman, late 40s, dark hair in a short ponytail, insulated jacket with a plain high-visibility vest (no text), cool gray backdrop.
- **Maren Dael** (P-074, `Maren-Dael.png`). Reporter for The Kellor Courant; Varek. Registry pronouns: none yet (picture decides). Planned look: white man, early 40s, short beard, dark crew-neck sweater, neutral gray backdrop.
- **Joleen Darv** (P-075, `Joleen-Darv.png`). Retired bridge tender in Elm Ford; Selvane. Registry pronouns: none yet (picture decides). Planned look: white woman, mid 70s, short white curls, cardigan over a plaid shirt, warm gray backdrop.
- **Mira Kael** (P-076, `Mira-Kael.png`). Reporter for The Torenthian; Republic. Registry pronouns: none yet (picture decides). Planned look: South Asian woman, early 30s, long dark hair, rain jacket, holding a reporter's notebook, cool gray backdrop.
- **Yena Corran** (P-077, `Yena-Corran.png`). Reporter for The Torenthian; Republic. Registry pronouns: none yet (picture decides). Planned look: East Asian man, early 50s, neat graying hair, dark suit, no tie, dark slate backdrop.
- **Adel Weyland** (P-078, `Adel-Weyland.png`). Career civil servant in the civic-domain budget work; Republic. Registry pronouns: none yet (picture decides). Planned look: Latina woman, late 30s, dark hair in a low bun, plain gray blazer, cool slate backdrop.
- **Lena Vale** (P-079, `Lena-Vale.png`). Reporter for The Norvane Ledger; Norvane. Registry pronouns: none yet (picture decides). Planned look: white woman, early 40s, straight light-brown hair to the collar, dark wool coat, cool gray backdrop.
- **Elias Venn** (P-080, `Elias-Venn.png`). Reporter for The Corindal Ledger; Corindal. Registry pronouns: none yet (picture decides). Planned look: Middle Eastern man, late 60s, short white beard, navy quilted jacket over a sweater, warm gray backdrop.
- **Sanne Korbas** (P-081, `Sanne-Korbas.png`). Reporter for The Verdmont Crier; Verdmont. Registry pronouns: none yet (picture decides). Planned look: white man, mid 40s, full dark beard, dark fleece jacket, holding a reporter's notebook, cool gray backdrop.
- **Mira Venn** (P-082, `Mira-Venn.png`). Commonwealth administrator who chaired much of the merger work; Republic. Registry pronouns: she. Planned look: Black woman, mid 50s, short natural gray-streaked hair, round glasses, dark green jacket, warm gray backdrop.
- **Edran Vale** (P-083, `Edran-Vale.png`). Harren figure in the union decision; a founding senator; Republic. Registry pronouns: he. Planned look: white man, early 70s, white hair, heavy brows, dark suit and tie, dark slate backdrop.
- **Tomas Arven** (P-084, `Tomas-Arven.png`). Vardan negotiator and lasting critic of federal concentration; Republic. Registry pronouns: he. Planned look: Latino man, late 50s, dark hair graying, skeptical expression, charcoal suit, no tie, neutral gray backdrop.
- **Sela Oran** (P-085, `Sela-Oran.png`). Calden records specialist who put the National Record System into service; Republic. Registry pronouns: she. Planned look: East Asian woman, early 30s, short black hair, cardigan over a plain top, cool gray backdrop.
- **Anja Serin** (P-086, `Anja-Serin.png`). Former Vardan foreign minister; the first Legat Consul; Republic. Registry pronouns: none yet (picture decides). Planned look: South Asian woman, early 60s, silver hair in a chignon, formal navy jacket, dark slate backdrop.
- **Leva Coren** (P-087, `Leva-Coren.png`). From Selvane; the first full-authority Civic Consul; Republic. Registry pronouns: none yet (picture decides). Planned look: Southeast Asian man, mid 40s, short black hair, gray suit, light blue tie, neutral gray backdrop.
- **Ressa Korr** (P-088, `Ressa-Korr.png`). The first Legislative Monitor; Republic. Registry pronouns: he. Planned look: North African man, late 50s, close-cropped gray hair, dark suit, warm gray backdrop.

## When the editor asks for "a person" with no name

Make an unnamed person in the house look, and say in the return note that the person is unnamed. Do not give the face a resemblance to any listed person. Avoid reusing a listed person's hair, clothing and backdrop combination.
