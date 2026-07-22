// ============================================================
// ALL SITE CONTENT LIVES HERE. To add an article, copy an existing
// object below, give it a unique `id` (used in the URL), and fill
// in the fields. That's the only file you need to touch.
// ============================================================

const ARTICLES = [
  // ---------------- REVIEWS ----------------
  {
    id: "ashfall-kingdoms-review", type: "review",
    genre: "rpg", genreLabel: "FANTASY RPG", score: "9.2",
    title: "Ashfall Kingdoms",
    dek: "A map you can hold in your head, and forty hours that never once feel padded.",
    byline: "Aiman Raza", readTime: "14 min read", date: "JUL 20",
    body: `Ashfall Kingdoms trades open-world bloat for careful, hand-placed density. Every ruin hides something worth finding, and the choice-driven main quest resists the urge to sand off its own consequences.

It's the rare RPG that gets shorter, not longer, the more you think about what to cut. A hundred hours in, and it still surprises me — the back third of the game recontextualizes decisions from the opening hours in ways that feel earned rather than gimmicky.

The combat system won't win any awards for originality, but it doesn't need to. It's a sturdy frame built to support the writing, and the writing is doing the heavy lifting here.`,
  },
  {
    id: "chrome-vipers-review", type: "review",
    genre: "shooter", genreLabel: "SHOOTER", score: "8.4",
    title: "Chrome Vipers",
    dek: "Weapon-swapping this fast shouldn't feel this readable. Somehow it does.",
    byline: "Devon Okafor", readTime: "9 min read", date: "JUL 17",
    body: `Chrome Vipers' whole identity rests on a swap-cancel mechanic that, on paper, sounds like it should be unreadable chaos.

In practice the sound design and hit-stop timing make every cancel legible even in an 8-player scrum. The campaign is forgettable — a three-hour tutorial dressed up as a story mode — but the multiplayer is where the game actually lives.

If you've bounced off similar swap-based shooters before, it's worth giving this one a real shot. The onboarding is better than the genre's reputation would suggest.`,
  },
  {
    id: "pixel-brigade-review", type: "review",
    genre: "indie", genreLabel: "INDIE PLATFORMER", score: "8.9",
    title: "Pixel Brigade",
    dek: "A love letter to run-and-gun classics that never leans on nostalgia alone.",
    byline: "Sana Malik", readTime: "7 min read", date: "JUL 14",
    body: `Pixel Brigade knows exactly which decade it's borrowing from, and then refuses to stop there — the squad-swap mechanic in the back half of the game is a genuinely new idea bolted cleanly onto an old frame.

Six hours, not a wasted one. The final boss gauntlet asks you to combine everything you've learned about swapping mid-air, and it's the best fifteen minutes the genre has produced in years.`,
  },
  {
    id: "meadowlight-review", type: "review",
    genre: "sim", genreLabel: "COZY SIM", score: "7.8",
    title: "Meadowlight",
    dek: "The most relaxing game about debt management you'll play this year.",
    byline: "Priya Nathan", readTime: "8 min read", date: "JUL 10",
    body: `Meadowlight undersells itself as a cozy farming sim when it's really a spreadsheet with a soul.

The pacing sags around hour twenty once every system has been unlocked, but the first fifteen hours are as good as anything in the genre. The seasonal event writing, in particular, deserves more attention than it's gotten.`,
  },
  {
    id: "wraith-protocol-review", type: "review",
    genre: "shooter", genreLabel: "STEALTH", score: "8.1",
    title: "Wraith Protocol",
    dek: "Every alarm you trigger becomes a puzzle instead of a failure state.",
    byline: "Devon Okafor", readTime: "10 min read", date: "JUL 06",
    body: `Where most stealth games punish a blown cover with a reload, Wraith Protocol lets the chaos become its own kind of solvable problem.

It's a smart twist that makes the genre's tensest moment feel like an opportunity instead of a mistake. The AI's search patterns are readable enough to plan around, which is exactly what a game built on this idea needs.`,
  },
  {
    id: "iron-choir-review", type: "review",
    genre: "rpg", genreLabel: "MECHA ACTION", score: "8.6",
    title: "Iron Choir",
    dek: "The mech customization is deep enough to hide a second game inside it.",
    byline: "Aiman Raza", readTime: "11 min read", date: "JUL 02",
    body: `Iron Choir's story is functional at best, but the frame-building system alone justifies the price.

Swapping a single actuator can change your entire playstyle mid-run, and the game trusts you to figure out why rather than explaining it with a tooltip. That trust is rare, and it pays off.`,
  },

  // ---------------- NEWS ----------------
  {
    id: "halcyon-forge-sequel-tease", type: "news", tag: "Studio News", date: "JUL 18",
    title: "Halcyon Forge teases sequel to Ashfall Kingdoms with a single cryptic frame",
    body: `No release window, no title card — just eleven seconds of concept art posted to the studio's usually-dormant social account.

Fans have already started cataloguing every visible detail, from the color of the banner in the background to a partially-obscured symbol that some are connecting to a location teased in the first game's post-credits scene.`,
  },
  {
    id: "chrome-vipers-delay", type: "news", tag: "Delay", date: "JUL 15",
    title: "Chrome Vipers publisher pushes next season to spring, cites 'polish over pace'",
    body: `The delay comes after a rocky launch season plagued by matchmaking issues.

The publisher says the extra months will go toward server infrastructure rather than new content, a distinction the community has largely welcomed after a string of content-focused delays across the genre this year.`,
  },
  {
    id: "shared-engine-initiative", type: "news", tag: "Industry", date: "JUL 12",
    title: "Three mid-size studios announce a shared engine initiative",
    body: `Pooling engine development costs across studios that would otherwise be competitors is an unusual move — but not an unprecedented one, as smaller teams look for ways to compete with AAA production budgets.

The initiative is expected to open its tooling to other studios by next year.`,
  },
  {
    id: "handheld-sales-quarter", type: "news", tag: "Hardware", date: "JUL 09",
    title: "Handheld sales climb for the third straight quarter",
    body: `Portable-first releases are becoming a real design consideration rather than an afterthought, according to the latest quarterly hardware breakdown.

Several studios have confirmed they're now prototyping on handheld hardware first, porting up to consoles second — a reversal of the usual order.`,
  },
  {
    id: "meadowlight-mod-milestone", type: "news", tag: "Community", date: "JUL 05",
    title: "Meadowlight's modding scene hits 10,000 uploads in under a year",
    body: `What started as texture swaps has turned into entirely new seasonal event chains, built and maintained entirely by the community.

The developers have said they're watching the most popular mods closely, and haven't ruled out officially adopting a few of the most ambitious ones.`,
  },

  // ---------------- OPINION ----------------
  {
    id: "difficulty-sliders-opinion", type: "opinion", date: "JUL 19",
    title: "Difficulty sliders aren't the compromise we keep pretending they are",
    dek: "The industry still talks about accessible difficulty like it's a concession. It's a design tool, and the games treating it that way are better for it.",
    body: `There's a persistent idea that adjustable difficulty somehow dilutes a designer's intent. But the best implementations — sliders for individual mechanics rather than one blunt setting — actually let more of the intended experience through, not less.

It's time we stopped treating "easy mode" as an apology and started treating granular difficulty controls as what they actually are: a more precise way of delivering the experience a designer meant to create in the first place.`,
  },
  {
    id: "40-hour-rpg-opinion", type: "opinion", date: "JUL 11",
    title: "The 40-hour RPG is a budget decision, not a design one",
    dek: "Most open-world bloat isn't a creative choice. It's a marketing line on a box.",
    body: `Playtime-as-value-proposition has quietly become the default pitch for big-budget RPGs, and it shows in the pacing.

The games willing to end at twenty hours are, disproportionately, the ones people actually remember a year later. Length sells at launch; density is what gets a game talked about five years on.`,
  },
  {
    id: "review-scores-opinion", type: "opinion", date: "JUL 03",
    title: "Review scores are a blunt instrument, and we should say so more often",
    dek: "A number next to a review flattens a hundred small judgment calls into one digit. That's fine, as long as everyone remembers it's a summary, not a verdict.",
    body: `We keep the score system on this site because readers ask for it, not because it captures nuance well.

Read the review. The number is a bookmark, not the argument — a way to sort a list, not a substitute for the eight hundred words that explain why it's there.`,
  },
];

// Small helpers used by both index.html and article.html
function getArticle(id) {
  return ARTICLES.find(a => a.id === id);
}
function getByType(type) {
  return ARTICLES.filter(a => a.type === type);
}
