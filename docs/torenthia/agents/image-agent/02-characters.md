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

### Adel Weyland — career civil servant in the civic-domain budget work (not a minister)
Registry pronouns: she (locked 2026-12-22 from the portrait; news 141 uses none). Portrait: `Adel-Weyland.png` (queue P-078, added 2026-12-22).
**Prompt block:** a Latina woman who appears in her late thirties, dark hair in a low bun, dark brown eyes, composed slight smile, wearing a plain gray blazer over a white top, plain slate-blue backdrop. Distinct from Edda Marsh.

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

### Della Morrow — Federal Appellate Court judge
Registry pronouns: she. No robe, gavel or courtroom in any picture; that she is talked about for the Supreme Court is internal and must not be hinted at. Portrait: `Della-Morrow.png` (queue P-138, added 2026-12-29).
**Prompt block:** a South Asian woman who appears in her early sixties, dark hair heavily streaked with silver drawn into a low bun, no glasses, small jeweled stud earrings, dark brown eyes, fuller face, serious level gaze, wearing a charcoal suit jacket over a pale gray pleated blouse, plain neutral gray backdrop. Distinct from Anja Serin: keep the darker hair, the fuller face and the charcoal jacket.

### Elara Norbrook — appellate lawyer in Rhondel; former federal prosecutor
Registry pronouns: she. No robe, gavel or courtroom in any picture; that she is talked about for the Supreme Court is internal and must not be hinted at. Portrait: `Elara-Norbrook.png` (queue P-139, added 2026-12-29).
**Prompt block:** a white woman who appears in her early fifties, light brown shoulder-length layered hair with a side part, green-hazel eyes, small plain hoop earrings, faint closed-mouth smile, wearing an open slate-blue jacket over a navy ribbed sweater, plain cool gray backdrop.

### Winifred Olwick — presiding judge of the Verdmont Territorial Tribunal
Registry pronouns: she. No robe, gavel or courtroom in any picture; that she is talked about for the Supreme Court is internal and must not be hinted at. Portrait: `Winifred-Olwick.png` (queue P-140, added 2026-12-29).
**Prompt block:** a Latina woman who appears in her early sixties, short wavy gray hair, dark brown eyes, sun-weathered lined skin, small gold hoop earrings, steady gaze, wearing a dark green wool jacket over an open-collar white shirt, plain warm gray backdrop.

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

## Founding generation (historical)

Shown as they looked at the founding, in present-day clothes.

### Mira Venn — Commonwealth administrator who chaired much of the merger work
Registry pronouns: she. Portrait: `Mira-Venn.png` (queue P-082, added 2026-12-23).
**Prompt block:** a Black woman who appears in her mid fifties, short natural gray-streaked hair, thin round metal-rimmed glasses, dark brown eyes, warm closed-mouth smile, wearing a dark green wool jacket over a cream collared shirt, plain warm gray backdrop. Distinct from Adela Renn: keep the round glasses and the cream shirt.

### Edran Vale — Harren union advocate and founding senator
Registry pronouns: he. Portrait: `Edran-Vale.png` (queue P-083, added 2026-12-23).
**Prompt block:** a white man who appears in his early seventies, thick swept-back wavy white hair, heavy brows, lined narrow face, pale blue eyes, stern gaze, wearing a dark suit, white shirt and navy tie, plain dark slate backdrop.

### Tomas Arven — Vardan negotiator and lasting critic of federal concentration
Registry pronouns: he (locked 2026-12-23). Portrait: `Tomas-Arven.png` (queue P-084, added 2026-12-23).
**Prompt block:** a Latino man who appears in his late fifties, dark side-swept hair graying at the temples, lean lined face, clean-shaven, brown eyes, skeptical furrowed expression, wearing a charcoal suit jacket over an open-collar light gray shirt with no tie, plain neutral gray backdrop.

### Sela Oran — Calden records specialist who put the National Record System into service
Registry pronouns: she. Portrait: `Sela-Oran.png` (queue P-085, added 2026-12-23).
**Prompt block:** an East Asian woman who appears in her early thirties, short black layered hair swept to one side, dark brown eyes, slight closed-mouth smile, wearing a blue knit cardigan over a cream top, plain cool gray backdrop. Distinct from Sela Breck and Sela Hart.

### Anja Serin — former Vardan foreign minister; the first Legat Consul
Registry pronouns: she (locked 2026-12-23 from the portrait; published text uses none). Portrait: `Anja-Serin.png` (queue P-086, added 2026-12-23).
**Prompt block:** a South Asian woman who appears in her early sixties, silver hair drawn back into a low chignon, small pearl stud earrings, dark brown eyes, dark brows, composed direct gaze, wearing a navy blazer over a pale gray top, plain dark slate backdrop. Distinct from Ilka Saremi and Mara Drennan: keep the silver chignon and the navy blazer.

### Leva Coren — from Selvane; the first full-authority Civic Consul
Registry pronouns: he (locked 2026-12-23 from the portrait; The First Twelve Years changed from "her" to match). Portrait: `Leva-Coren.png` (queue P-087, added 2026-12-23).
**Prompt block:** a Southeast Asian man who appears in his mid forties, short side-swept black hair, clean-shaven, dark brown eyes, calm faint smile, wearing a gray suit, white shirt and light blue tie, plain neutral gray backdrop.

### Ressa Korr — the first Legislative Monitor
Registry pronouns: he. Portrait: `Ressa-Korr.png` (queue P-088, added 2026-12-23).
**Prompt block:** a North African man who appears in his late fifties, close-cropped gray hair, dark brows, clean-shaven, brown eyes, steady faint smile, wearing a dark charcoal suit, white shirt and dark teal tie, plain warm brown-gray backdrop.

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

### Lianna Ferrow — Governor of Arvane
Registry pronouns: she. Portrait: `Lianna-Ferrow.png` (queue P-121, added 2026-12-23).
**Prompt block:** a South Asian woman who appears in her early fifties, thick shoulder-length black hair with a wide gray streak at the front, small gold hoop earrings, dark brown eyes, composed faint smile, wearing a charcoal blazer over a pale blue open-collar blouse, plain warm gray backdrop.

### Odell Vancor — Secretary of Elections of Arvane
Registry pronouns: he. Portrait: `Odell-Vancor.png` (queue P-122, added 2026-12-23).
**Prompt block:** a Black man who appears in his mid sixties, bald, short white beard, thin round wire-rimmed glasses, brown eyes, calm faint smile, wearing a brown herringbone tweed jacket over an open-collar cream shirt with no tie, plain neutral gray backdrop. Distinct from Dunn Erest and Kester Dray: keep the wire glasses, white beard and tweed.

### Mirin Vantel — State Controller of Arvane
Registry pronouns: she. Portrait: `Mirin-Vantel.png` (queue P-123, added 2026-12-23).
**Prompt block:** a white woman who appears in her late thirties, short tousled dark auburn hair, black rectangular glasses, gray-green eyes, light freckles, level gaze, wearing a plain black blazer over a heather-gray top, plain dark slate backdrop.

### Verity Marwell — Governor of Norvane
Registry pronouns: she. Portrait: `Verity-Marwell.png` (queue P-124, added 2026-12-23).
**Prompt block:** a Latina woman who appears in her late forties, dark brown hair pulled back in a low knot, weathered lightly freckled skin, dark brown eyes, serious unsmiling gaze, wearing a navy wool coat with a wide collar over a gray ribbed sweater, plain cool gray backdrop. Distinct from Rilla Wexler and Dessa Orin: keep the wool coat and gray sweater.

### Emrys Teague — Deputy Governor of Norvane
Registry pronouns: he. Portrait: `Emrys-Teague.png` (queue P-125, added 2026-12-23).
**Prompt block:** a white man who appears in his mid fifties, short reddish-brown hair receding at the temples, trimmed red beard going gray at the chin, blue-gray eyes, ruddy freckled skin, wearing an olive cotton jacket over an open-collar light blue shirt, plain warm gray backdrop. Distinct from Rin Corliss: keep the graying chin, the olive jacket and the collared shirt.

### Sena Croll — presiding officer of the Norvane Assembly
Registry pronouns: she. Portrait: `Sena-Croll.png` (queue P-126, added 2026-12-23).
**Prompt block:** an East Asian woman who appears in her early sixties, straight silver hair to just below the chin with a center part, dark brown eyes, composed gaze, wearing a burgundy blazer over a charcoal top, plain neutral gray backdrop. Distinct from Sora Iver: keep the all-silver hair and the burgundy blazer.

### Senna Darel — Chair of the Merath Executive Council in Year 9 (historical)
Registry pronouns: she. Portrait: `Senna-Darel.png` (queue P-128, added 2026-12-27).
**Prompt block:** a Southeast Asian woman who appears in her mid to late fifties, short black hair swept back with gray at the temples, dark brown eyes, serious level gaze, wearing a dark green cotton work jacket over an open-collar cream shirt, plain neutral gray backdrop. Distinct from Sena Croll: keep the short dark hair and the green jacket.

### Rosamund Tighe — Governor of Aldenmere
Registry pronouns: she. Portrait: `Rosamund-Tighe.png` (queue P-129, added 2026-12-27).
**Prompt block:** a Black woman who appears in her mid fifties, close-cropped curly gray hair, brown eyes, small pearl-like silver stud earrings, composed faint smile, wearing a navy blazer over an open-collar white shirt, plain warm gray backdrop. Distinct from Adela Renn: keep the fuller salt-and-pepper hair and the navy blazer.

### Amadou Birkett — Lieutenant Governor of Aldenmere
Registry pronouns: he. Portrait: `Amadou-Birkett.png` (queue P-130, added 2026-12-27).
**Prompt block:** a Black man who appears in his early sixties, short gray hair, trimmed gray mustache, rectangular tortoiseshell glasses, brown eyes, warm faint smile, wearing a brown suit, cream shirt and a green tie, plain neutral gray backdrop.

### Augustin Fairlie — Speaker of the Aldenmere State Assembly
Registry pronouns: he. Portrait: `Augustin-Fairlie.png` (queue P-131, added 2026-12-27).
**Prompt block:** a white man who appears in his late forties, untidy receding sandy hair, light graying stubble, blue-gray eyes, lined forehead, serious gaze, wearing a rumpled tan cotton jacket over an open-collar blue shirt with no tie, plain cool gray backdrop.

### Zofia Umber — State Auditor of Aldenmere
Registry pronouns: she. Portrait: `Zofia-Umber.png` (queue P-132, added 2026-12-27).
**Prompt block:** a white woman who appears in her late thirties or early forties, straight dark blond bob to the jaw with a side part, thin oval gold-rimmed glasses, hazel eyes, level unsmiling gaze, wearing a plain black crew-neck sweater, plain dark slate backdrop. Distinct from Halsey Maddox: keep the gold glasses and the black sweater.

### Thandiwe Okoro — Chair of the Merath Executive Council
Registry pronouns: she. Portrait: `Thandiwe-Okoro.png` (queue P-133, added 2026-12-27).
**Prompt block:** a Black woman who appears in her mid to late forties, natural black curly hair pulled back low, small gold hoop earrings, dark brown eyes, direct serious gaze, wearing a dark red blazer over a gray ribbed top, plain neutral gray backdrop.

### Cyprian Penhallow — Popular Councillor, Merath Executive Council
Registry pronouns: he. Portrait: `Cyprian-Penhallow.png` (queue P-134, added 2026-12-27).
**Prompt block:** a white man who appears in his mid sixties, thick wavy white hair, heavy gray mustache, pale blue eyes, weathered ruddy skin, stern gaze, wearing a dark brown canvas work jacket over a blue and brown plaid flannel shirt, plain warm gray backdrop.

### Ignace Bellamy — Popular Councillor, Merath Executive Council
Registry pronouns: he. Portrait: `Ignace-Bellamy.png` (queue P-135, added 2026-12-27).
**Prompt block:** a Latino man who appears in his mid fifties, short swept-back salt-and-pepper hair, clean-shaven, heavy dark eyebrows, dark brown eyes, faint smile, wearing a charcoal suit jacket over an open-collar white shirt with no tie, plain cool gray backdrop.

### Nkemi Quillon — Assembly Councillor, Merath Executive Council
Registry pronouns: she. Portrait: `Nkemi-Quillon.png` (queue P-136, added 2026-12-27).
**Prompt block:** a Black woman who appears in her mid to late thirties, long black braids tied back, dark brown eyes, calm faint smile, wearing a light gray cardigan over a teal blouse, plain slate-blue backdrop.

### Osric Langholm — Assembly Councillor, Merath Executive Council
Registry pronouns: he. Portrait: `Osric-Langholm.png` (queue P-137, added 2026-12-27).
**Prompt block:** an East Asian man who appears in his early forties, neat side-parted black hair, black rectangular glasses, dark brown eyes, faint smile, wearing a dark gray crew-neck sweater over a white collared shirt, plain neutral gray backdrop.

### Mael Tarrow — Kelvant State senator, lakeshore border district
Registry pronouns: he (locked 2026-12-22 from the portrait; news 148 uses none). Portrait: `Mael-Tarrow.png` (queue P-065, added 2026-12-22).
**Prompt block:** an Indigenous man who appears in his early sixties, long gray hair tied back, dark brown eyes, strong lined face, grave steady gaze, wearing a dark charcoal suit jacket over an open-collar white shirt with no tie, plain dark slate backdrop.

### Olenna Orrow — lawyer in the Kelvant Governor's office
Registry pronouns: she. Portrait: `Olenna-Orrow.png` (queue P-066, added 2026-12-22).
**Prompt block:** a Black woman who appears in her early forties, straight chin-length black hair with a side part, dark brown eyes, small pearl stud earrings, composed expression, wearing a charcoal suit jacket over an open-collar white blouse, plain neutral gray backdrop.

### Tannis Cobb — lawyer who advises the Kelvant State Assembly
Registry pronouns: he (locked 2026-12-22 from the portrait; news 148 uses none). Portrait: `Tannis-Cobb.png` (queue P-067, added 2026-12-22).
**Prompt block:** a white man who appears in his late fifties, receding light-brown hair, round tortoiseshell glasses, blue-gray eyes, clean-shaven, wearing a navy suit, light blue shirt and navy tie, plain warm gray backdrop. Distinct from Elian Rusk.

### Sora Iver — county counsel, Lorvale County, Kelvant
Registry pronouns: she. Portrait: `Sora-Iver.png` (queue P-068, added 2026-12-22).
**Prompt block:** an East Asian woman who appears in her early fifties, chin-length graying bob, dark brown eyes, small stud earrings, slight composed smile, wearing a gray blazer over a charcoal top, plain cool gray backdrop.

### Renn Alder — Sellen County budget officer, Varek
Registry pronouns: he. Portrait: `Renn-Alder.png` (queue P-071, added 2026-12-22).
**Prompt block:** a white man who appears in his early fifties, thinning brown hair, thin-framed reading glasses low on the nose with a dark cord, brown eyes, clean-shaven, wearing a dark brown knit sweater vest over a light blue button-down shirt, plain warm gray backdrop. Distinct from Renn Asdal.

### Edric Marn — Sellen County councillor, Varek
Registry pronouns: he (locked 2026-12-22 from the portrait; news 140 uses none). Portrait: `Edric-Marn.png` (queue P-072, added 2026-12-22).
**Prompt block:** a Southeast Asian man who appears in his mid sixties, gray hair combed back, dark brown eyes, clean-shaven, steady expression, wearing a brown herringbone sport coat over an open-collar white shirt with no tie, plain neutral gray backdrop.

### Talia Serr — Sellen County road-maintenance supervisor, Varek
Registry pronouns: she. Portrait: `Talia-Serr.png` (queue P-073, added 2026-12-22).
**Prompt block:** an Indigenous woman who appears in her late forties, dark hair pulled back in a short ponytail with loose strands, dark brown eyes, firm calm gaze, wearing a black insulated jacket under a plain yellow-green high-visibility vest with gray reflective bands and no text, plain cool gray backdrop. Distinct from Vessa Tann.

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

### Nellis Dacre — reporter, The Tessom Chronicle (Morantine)
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Nellis-Dacre.png` (queue P-054, added 2026-12-22).
**Prompt block:** a white man who appears in his early sixties, tousled graying light-brown hair, thin round wire-rimmed glasses, short gray stubble beard, blue eyes, wearing a brown corduroy jacket over an open-collar white shirt, plain warm gray backdrop.

### Maren Vey — reporter, The Westport Ledger (Arvane)
Registry pronouns: she (locked 2026-12-22 from the portrait; her bylines use none). Portrait: `Maren-Vey.png` (queue P-058, added 2026-12-22).
**Prompt block:** a Middle Eastern woman who appears in her late forties, thick dark wavy hair past the shoulders with a gray streak at one temple, dark brown eyes, small stud earrings, steady gaze, wearing an olive blazer over a black top, plain neutral gray backdrop. Distinct from Maren Dael.

### Janna Lorne — reporter, The Ostara Register (Solara)
Registry pronouns: she (locked 2026-12-22 from the portrait; her bylines use none). Portrait: `Janna-Lorne.png` (queue P-060, added 2026-12-22).
**Prompt block:** a white woman who appears in her early fifties, short tousled gray-blond hair, blue-gray eyes, level gaze, wearing a navy zip rain jacket over a black top, plain slate-blue backdrop.

### Bren Aldane — reporter, The Rhovane Post
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Bren-Aldane.png` (queue P-064, added 2026-12-22).
**Prompt block:** a South Asian man who appears in his mid fifties, thick gray-streaked dark hair, black rectangular glasses, gray mustache, dark brown eyes, wearing a black quilted zip jacket over a charcoal t-shirt, plain neutral gray backdrop.

### Joran Pike — reporter, The Lakeland Gazette (Kelvant)
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Joran-Pike.png` (queue P-069, added 2026-12-22).
**Prompt block:** a Latino man who appears in his late twenties, short thick curly black hair, light stubble and mustache, dark brown eyes, wearing a blue denim jacket over a gray hoodie, plain neutral gray backdrop.

### Maren Dael — reporter, The Kellor Courant (Varek)
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Maren-Dael.png` (redo, queue P-119, 2026-12-23; replaced the P-074 picture, which looked too much like Rin Corliss).
**Prompt block:** a Black man who appears in his early forties, long black locs tied back behind the shoulders, clean-shaven, thin round metal-rimmed glasses, dark brown eyes, faint closed-mouth smile, wearing a rust-orange crew-neck sweater over a white collared shirt, plain warm gray backdrop. Distinct from Kalle Orris and Selden Marek: keep the tied-back locs, the round glasses and the rust sweater.

### Mira Kael — reporter in Rhondel, The Torenthian (eastern lake, Korda, foreign affairs)
Registry pronouns: she (locked 2026-12-22 from the portrait; her bylines use none). Portrait: `Mira-Kael.png` (queue P-076, added 2026-12-22).
**Prompt block:** a South Asian woman who appears in her early thirties, very long dark wavy hair over one shoulder, dark brown eyes, level gaze, wearing an olive rain jacket over a black top, plain cool gray backdrop. Distinct from Aleth Fenn.

### Yena Corran — diplomatic correspondent in Verentum, The Torenthian
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Yena-Corran.png` (redo, queue P-120, 2026-12-23; replaced the P-077 picture, which looked too much like Hesper Dunmore).
**Prompt block:** a Pacific Islander man who appears in his early fifties, broad face, shaved head, short gray goatee with a darker mustache, black rectangular glasses, dark brown eyes, faint smile, wearing a light gray suit, white shirt and burgundy tie, plain dark slate backdrop. Distinct from Neris Vann and Elian Rusk.

### Lena Vale — reporter, The Norvane Ledger
Registry pronouns: she (locked 2026-12-22 from the portrait; her bylines use none). Portrait: `Lena-Vale.png` (queue P-079, added 2026-12-22).
**Prompt block:** a white woman who appears in her early forties, straight light-brown hair just past the shoulders, blue-gray eyes, light freckles, serious gaze, wearing a dark charcoal wool coat over a black top, plain cool gray backdrop.

### Elias Venn — reporter, The Corindal Ledger
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Elias-Venn.png` (queue P-080, added 2026-12-22).
**Prompt block:** a Middle Eastern man who appears in his late sixties, short white hair, short full white beard, dark eyebrows, dark brown eyes, wearing a navy quilted zip jacket over a cream sweater, plain warm gray backdrop.

### Sanne Korbas — reporter, The Verdmont Crier
Registry pronouns: he (locked 2026-12-22 from the portrait; his bylines use none). Portrait: `Sanne-Korbas.png` (queue P-081, added 2026-12-22).
**Prompt block:** a white man who appears in his mid forties, short dark brown hair, full dark beard with a little gray, gray-brown eyes, serious gaze, wearing a dark charcoal fleece zip jacket over a black t-shirt, plain cool gray backdrop.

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

### Davin Albery — budget liaison, Morantine territorial administration
Registry pronouns: he. Portrait: `Davin-Albery.png` (queue P-051, added 2026-12-22).
**Prompt block:** a Latino man who appears in his early forties, short wavy black hair, neat dark mustache, dark brown eyes, calm direct gaze, wearing a light blue collared shirt and a dark navy tie with no jacket, plain neutral gray backdrop.

### Wynn Haddow — retired teacher in Tessom, Morantine
Registry pronouns: he. Portrait: `Wynn-Haddow.png` (queue P-052, added 2026-12-22).
**Prompt block:** a Black man who appears in his early seventies, close-cropped white hair, short full white beard, dark brown eyes, lined forehead, faint kind smile, wearing a brown ribbed cardigan over a brown and cream checked shirt, plain warm gray backdrop.

### Tova Ferrin — survey coordinator, Morantine territorial works office
Registry pronouns: she. Portrait: `Tova-Ferrin.png` (queue P-053, added 2026-12-22).
**Prompt block:** an East Asian woman who appears in her early thirties, black hair pulled back in a low ponytail with a few loose strands, dark brown eyes, slight smile, wearing a khaki field vest with chest pockets over a gray long-sleeve shirt, plain cool gray backdrop.

### Rin Corliss — Westport chandlery owner, Arvane
Registry pronouns: he (from published text, news 134). Portrait: `Rin-Corliss.png` (queue P-055, added 2026-12-22).
**Prompt block:** a white man who appears in his mid forties, short tousled sandy-brown hair, full short red-brown beard, blue-gray eyes, ruddy freckled skin, wearing a navy ribbed fisherman's sweater, plain cool gray backdrop.

### Sela Hart — clinic courier on the Ostara–Westport ferry run, Arvane
Registry pronouns: she (from published text, news 134). Portrait: `Sela-Hart.png` (queue P-056, added 2026-12-22).
**Prompt block:** a Black woman who appears in her mid twenties, black braids pulled back behind the shoulders, dark brown eyes, calm level gaze, wearing a black padded zip jacket with no logo over a black top, plain neutral gray backdrop. Distinct from Sela Breck.

### Mara Drennan — Westport resident with family in Ostara, Arvane
Registry pronouns: she (from published text, news 134). Portrait: `Mara-Drennan.png` (queue P-057, added 2026-12-22).
**Prompt block:** a South Asian woman who appears in her early sixties, dark hair heavily streaked with silver and pulled back in a bun, dark brown eyes, small stud earrings, gentle closed-mouth smile, wearing a soft gray-blue shawl over a cream cable-knit sweater, plain warm gray backdrop.

### Reva Hallin — freight ledger clerk at an Ostara seafood exporter, Solara
Registry pronouns: she (from published text, news 146). Portrait: `Reva-Hallin.png` (queue P-059, added 2026-12-22).
**Prompt block:** a Pacific Islander woman who appears in her late thirties, very long dark wavy hair in a low ponytail over one shoulder, dark brown eyes, slight smile, wearing a dark teal insulated vest over a white collared work shirt, plain cool gray backdrop.

### Tove Merral — Lendower resident suing over a shoreline fence, Rhovane
Registry pronouns: she. Portrait: `Tove-Merral.png` (queue P-061, added 2026-12-22).
**Prompt block:** a white woman who appears in her mid sixties, short white hair with a side-swept fringe, blue eyes, composed expression, wearing a quilted dark green zip jacket over a cream top, plain warm gray backdrop.

### Hesper Dunmore — Lendower resident, Rhovane
Registry pronouns: he. Portrait: `Hesper-Dunmore.png` (queue P-062, added 2026-12-22).
**Prompt block:** an East Asian man who appears in his late forties, short black hair graying at the sides, dark brown eyes, clean-shaven, neutral expression, wearing a charcoal wool overshirt over a white t-shirt, plain cool gray backdrop.

### Halle Rourke — lakeshore resident of Lendower, Rhovane
Registry pronouns: she (locked 2026-12-22 from the portrait; news 158 uses none). Portrait: `Halle-Rourke.png` (queue P-063, added 2026-12-22).
**Prompt block:** a Black woman who appears in her late thirties, natural black hair cropped short, dark brown eyes, warm slight smile, wearing a chunky oatmeal-gray knit sweater, plain cool gray backdrop.

### Ysolde Hollin — city bus driver in Rhondel, Kelvant
Registry pronouns: she (locked 2026-12-22 from the portrait; news 162 uses none). Portrait: `Ysolde-Hollin.png` (queue P-070, added 2026-12-22).
**Prompt block:** a woman of mixed background who appears in her mid forties, dark curly hair pulled back with loose curls around the face, light brown skin, brown eyes, slight smile, wearing a plain navy crew-neck work sweater with no badge or text, plain cool gray backdrop.

### Joleen Darv — retired bridge tender in Elm Ford, Selvane
Registry pronouns: she (locked 2026-12-22 from the portrait; news 158 uses none). Portrait: `Joleen-Darv.png` (queue P-075, added 2026-12-22).
**Prompt block:** a white woman who appears in her mid seventies, short white curls, pale blue eyes, deeply lined freckled face, warm slight smile, chin resting lightly on one hand with a plain ring, wearing a blue-gray cardigan over a cream, navy and red plaid shirt, plain warm gray backdrop.

## Ballot candidates (spring Year 14)

The 29 district and Senate candidates on the reader ballot with portraits made for it (queue P-093 to P-118, added 2026-12-23, and the three Korda candidates P-141 to P-143, added 2026-12-29; race, party and guide line are in `election-tracker/M16-BALLOT.md`). **No pronouns are recorded from these portraits, and the ballot and voter guide show none (John, 2026-12-20).** "Man" and "woman" in a prompt block describe only how the picture looks, so the face can be repeated; they are not canon, so do not state a gender in a caption. Where a published story already uses a pronoun, the entry says so.

### Veris Mellen — Selvane-3 candidate
Pronouns: none recorded. Portrait: `Veris-Mellen.png` (queue P-093, added 2026-12-23).
**Prompt block:** a South Asian man who appears in his mid fifties, short wavy graying black hair, thick dark brows, dark brown eyes, clean-shaven, faint smile, wearing a brown corduroy jacket over an open-collar slate-blue shirt, plain cool gray backdrop.

### Aldo Prent — Selvane-3 candidate
Pronouns: none recorded. Portrait: `Aldo-Prent.png` (queue P-094, added 2026-12-23).
**Prompt block:** a Black woman who appears in her late thirties, short curly black hair parted at the side, brown eyes, slight smile, small gold hoop earrings, wearing a burgundy knit cardigan over an open-collar cream shirt, plain neutral gray backdrop.

### Jena Corbe — Selvane-3 candidate
Pronouns: none recorded. Portrait: `Jena-Corbe.png` (queue P-095, added 2026-12-23).
**Prompt block:** a white woman who appears in her mid thirties, straight copper-red bob, green eyes, light freckles, thin round metal-rimmed glasses, wearing a charcoal blazer over a teal-green collared shirt, plain neutral gray backdrop.

### Seth Arland — Selvane-3 candidate
Pronouns: none recorded. Portrait: `Seth-Arland.png` (queue P-096, added 2026-12-23).
**Prompt block:** a white man who appears in his late forties, wavy dark-brown hair graying at the temples, full beard going gray at the chin, brown eyes, wearing an olive-brown work jacket with a brown corduroy collar over a blue and tan plaid shirt, plain neutral gray backdrop.

### Fara Ondrell — Selvane-3 candidate
Pronouns: none recorded. Portrait: `Fara-Ondrell.png` (queue P-097, added 2026-12-23).
**Prompt block:** a white woman who appears in her mid forties, dark-brown wavy hair with gray strands pinned up loosely with strands falling at the sides, hazel-brown eyes, wearing an olive tweed jacket with a rust and brown plaid scarf, plain neutral gray backdrop.

### Tamsin Hadley — Selvane Senate candidate
Pronouns: published text uses "she" (Pree Dispatch). Portrait: `Tamsin-Hadley.png` (queue P-098, added 2026-12-23).
**Prompt block:** an East Asian woman who appears in her early sixties, short swept silver-gray hair, dark brown eyes, small silver hoop earrings, slight smile, wearing a navy blazer over an open-collar cream blouse, plain neutral gray backdrop. Distinct from Sora Iver: keep the short crop and the navy blazer.

### Sera Lant — Selvane Senate candidate
Pronouns: none recorded. Portrait: `Sera-Lant.png` (queue P-099, added 2026-12-23).
**Prompt block:** a Latino man who appears in his early thirties, short thick straight black hair, dark brown eyes, clean-shaven, warm slight smile, wearing a mustard crew-neck sweater over a white collared shirt, plain neutral gray backdrop.

### Dunn Erest — Selvane Senate candidate
Pronouns: none recorded. Portrait: `Dunn-Erest.png` (queue P-100, added 2026-12-23).
**Prompt block:** a Black man who appears in his late fifties, shaved head, clean-shaven, thin dark rectangular half-rim glasses, brown eyes, wearing a charcoal suit, pale blue shirt and burgundy tie, plain neutral gray backdrop. Distinct from Selden Marek: keep the tie and the gray backdrop.

### Halis Ashby — Selvane Senate candidate
Pronouns: none recorded. Portrait: `Halis-Ashby.png` (queue P-101, added 2026-12-23).
**Prompt block:** a white woman who appears in her late twenties, short tousled platinum-blonde pixie cut, blue eyes, rosy round face, slight smile, wearing a rust-orange ribbed crew-neck sweater, plain neutral gray backdrop.

### Renna Ostrow — Orath, Dorven seat candidate
Pronouns: published text uses "she" (news 116). Portrait: `Renna-Ostrow.png` (queue P-102, added 2026-12-23).
**Prompt block:** a Pacific Islander woman who appears in her late forties, long wavy black hair with gray at the front swept over one shoulder, dark brown eyes, slight smile, wearing a plum blazer over a light gray top, plain neutral gray backdrop.

### Dev Marrick — Orath, Dorven seat candidate
Pronouns: published text uses "he" (news 116). Portrait: `Dev-Marrick.png` (queue P-103, added 2026-12-23).
**Prompt block:** a South Asian man who appears in his early forties, short curly black hair, receding hairline, thick black mustache, dark brown eyes, wearing a dark olive-gray wool jacket over an open-collar pale blue checked shirt, plain neutral gray backdrop.

### Fenwick Lund — Orath, Dorven seat candidate
Pronouns: published text uses "he" (news 116). Portrait: `Fenwick-Lund.png` (queue P-104, added 2026-12-23).
**Prompt block:** a white man who appears in his early seventies, side-swept white hair, white brows, ruddy broad face, slight smile, wearing a dark green cardigan over an open-collar cream button-down shirt, plain warm gray backdrop.

### Aldis Merrin — Orath Senate candidate
Pronouns: none recorded. Portrait: `Aldis-Merrin.png` (queue P-105, added 2026-12-23).
**Prompt block:** a Black woman who appears in her mid fifties, short natural black hair graying at the sides, oval tortoiseshell glasses, gold hoop earrings, brown eyes, wearing a slate-blue blazer over an open-collar cream blouse, plain neutral gray backdrop.

### Wynne Larken — Orath Senate candidate
Pronouns: none recorded. Portrait: `Wynne-Larken.png` (queue P-106, added 2026-12-23).
**Prompt block:** a white woman who appears in her early forties, thick shoulder-length curly auburn-brown hair with a center part, brown eyes, slight smile, wearing a dark teal crew-neck sweater over a cream collared shirt, plain warm gray backdrop. Distinct from Maren Vey: keep the hair auburn-brown and the teal sweater.

### Brennick Shaw — Orath Senate candidate
Pronouns: none recorded. Portrait: `Brennick-Shaw.png` (queue P-107, added 2026-12-23).
**Prompt block:** an East Asian man who appears in his late thirties, tousled black hair falling over the forehead, dark brown eyes, clean-shaven, wearing a dark brown jacket over a slate-blue crew-neck T-shirt, plain neutral gray backdrop.

### Ilka Saremi — Solara, Ostara district candidate
Pronouns: none recorded. Portrait: `Ilka-Saremi.png` (queue P-108, added 2026-12-23).
**Prompt block:** a Middle Eastern woman who appears in her early fifties, short wavy black hair streaked with gray, dark brown eyes, small gold stud earrings, wearing a charcoal blazer over a mustard band-collar blouse, plain dark slate backdrop.

### Anse Dorvallo — Solara, Ostara district candidate
Pronouns: published text uses "he" (news 119). Portrait: `Anse-Dorvallo.png` (queue P-109, added 2026-12-23).
**Prompt block:** a Latino man who appears in his early fifties, slicked-back graying dark hair, gray goatee and mustache, brown eyes, wearing a navy blazer over an open-collar lavender shirt, plain warm gray backdrop.

### Mira Tollan — Solara, Ostara district candidate
Pronouns: none recorded. Portrait: `Mira-Tollan.png` (queue P-110, added 2026-12-23).
**Prompt block:** a woman of mixed background who appears in her early thirties, dark-brown curly hair in a low side ponytail with loose curls at the face, light brown freckled skin, hazel eyes, wearing a burgundy wool blazer over a gray top, plain pale warm gray backdrop. Distinct from Ysolde Hollin.

### Joss Brenner — Solara, Ostara district candidate
Pronouns: none recorded. Portrait: `Joss-Brenner.png` (queue P-111, added 2026-12-23).
**Prompt block:** a white man who appears in his mid fifties, thinning reddish-brown hair graying at the sides, sandy mustache, blue-gray eyes, freckled weathered skin, wearing a navy quarter-zip sweater over a pale gray collared shirt, plain cool gray backdrop.

### Teo Varrin — Solara, Ostara district candidate
Pronouns: none recorded. Portrait: `Teo-Varrin.png` (queue P-112, added 2026-12-23).
**Prompt block:** a Black man who appears in his late twenties, short black hair with faded sides, short chin beard, dark brown eyes, slight smile, wearing a dark olive overshirt over a cream T-shirt, plain warm gray backdrop.

### Halsey Maddox — Caldenmere, Calden Harbor district candidate
Pronouns: published text uses "she" (news 120, 125, 143; changed from "he" 2026-12-23 when John kept this portrait). Portrait: `Halsey-Maddox.png` (queue P-113, added 2026-12-23).
**Prompt block:** a white woman who appears in her mid forties, straight light-brown chin-length bob, gray-green eyes, lightly weathered freckled skin, wearing a blue denim work jacket over a taupe T-shirt, plain neutral gray backdrop.

### Cordel Wainwright — Caldenmere, Calden Harbor district candidate
Pronouns: none recorded. Portrait: `Cordel-Wainwright.png` (queue P-114, added 2026-12-23).
**Prompt block:** a South Asian man who appears in his early sixties, wavy gray hair, thin round dark-rimmed glasses, clean-shaven round face, wearing a navy suit, pale gray shirt and burgundy tie, plain warm gray backdrop. Distinct from Bren Aldane: keep him clean-shaven, in suit and tie.

### Hester Tarrant — Caldenmere, Calden Harbor district candidate
Pronouns: none recorded. Portrait: `Hester-Tarrant.png` (queue P-115, added 2026-12-23).
**Prompt block:** a Southeast Asian woman who appears in her mid sixties, chin-length wavy gray hair, dark brown eyes, sun-weathered skin, wearing a navy knit cardigan over a rust collared shirt, plain warm gray-brown backdrop.

### Jonas Welby — Caldenmere, Calden Harbor district candidate
Pronouns: none recorded. Portrait: `Jonas-Welby.png` (queue P-116, added 2026-12-23).
**Prompt block:** a Middle Eastern man who appears in his early forties, short curly black hair, full black beard graying at the chin, heavy dark brows, brown eyes, wearing a charcoal shawl-collar cardigan over an open-collar chambray shirt, plain neutral gray backdrop.

### Linnea Stanmore — Caldenmere Senate candidate
Pronouns: none recorded. Portrait: `Linnea-Stanmore.png` (queue P-117, added 2026-12-23).
**Prompt block:** a South Asian woman who appears in her mid thirties, long straight black hair with a center part, thin dark rectangular glasses, dark brown eyes, wearing an olive-gray blazer over a cream top, plain neutral gray backdrop.

### Kester Dray — Caldenmere Senate candidate
Pronouns: none recorded. Portrait: `Kester-Dray.png` (queue P-118, added 2026-12-23).
**Prompt block:** a Black man who appears in his late fifties, close-cropped gray hair, full short gray-white beard, brown eyes, freckled weathered skin, wearing a navy canvas work jacket over a brick-red collared shirt, plain neutral gray backdrop.

### Vaylen Thorpe — Korda, North Lake District candidate
Pronouns: none recorded. Portrait: `Vaylen-Thorpe.png` (queue P-141, added 2026-12-29).
**Prompt block:** a Black man who appears in his early thirties, short black curly hair with faded sides, clean-shaven with a trace of stubble, dark brown eyes, slight smile, wearing a burgundy zip-front canvas work jacket over a heather gray T-shirt, plain neutral gray backdrop. Distinct from Teo Varrin: keep him without a beard, in the burgundy jacket.

### Gideon Hobart — Korda, North Lake District candidate
Pronouns: none recorded. Portrait: `Gideon-Hobart.png` (queue P-142, added 2026-12-29).
**Prompt block:** a white man who appears in his early fifties, receding light brown hair combed to one side, round tortoiseshell glasses, blue-gray eyes, full clean-shaven face, faint smile, wearing a navy shawl-collar cardigan over an open-collar light blue button-down shirt, plain warm gray backdrop. Distinct from Renn Alder: keep the tortoiseshell glasses worn high, the fuller face and the navy cardigan.

### Sennet Ludlow — Korda, North Lake District candidate
Pronouns: none recorded. Portrait: `Sennet-Ludlow.png` (queue P-143, added 2026-12-29).
**Prompt block:** an Indigenous man who appears in his mid forties, long black hair with a few gray strands tied back in a low ponytail, dark mustache, dark brown eyes, strong brow, serious gaze, wearing a slate-blue work shirt open over a cream T-shirt, plain cool gray backdrop. Distinct from Mael Tarrow: keep the black hair, the mustache and the work shirt.

## Removed portraits

Six portrait files were deleted from the library on the editor's direction (Nov 29, PR #437): the five that belonged to no registry entry (Halden Rews, Ivenne Casta, Nadia Sorrel, Renata Kell, Thomas Verel) and the file for the removed character Rosalind Kade. Halden Rews and Nadia Sorrel were registered on Dec 5 and their portraits were restored on Dec 17 (look-sheets above). Do not look for, describe or recreate the other four. **Rosalind Kade stays on the avoid list:** the name must never appear. The civics teacher is Maren Sollis.

## People with no portrait yet

Every other registry person (for example most local Dispatch voices off the Who's Who chart) has no portrait. A picture of one of them needs a description from the editor. When the editor supplies one, do the image, then give the finished prompt block in your return note so it can be added to this file. A line in the editor's picture queue (IDs like P-001) counts as that description and as approval to design the person.

One person on the Who's Who chart has no portrait yet (2027-01-01). Earlier queue entries are finished; their look-sheets are in the groups above.

- **Garrick Colwell** (P-144, `Garrick-Colwell.png`). Justice of the Varek Supreme Court. Registry pronouns: he. Planned look: Middle Eastern man, late 50s, thick silver-gray hair combed back, clean-shaven, no glasses, dark olive jacket over a cream shirt, no tie, cool slate backdrop.

## When the editor asks for "a person" with no name

Make an unnamed person in the house look, and say in the return note that the person is unnamed. Do not give the face a resemblance to any listed person. Avoid reusing a listed person's hair, clothing and backdrop combination.
